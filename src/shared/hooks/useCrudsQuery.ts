/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axiosInstance";
import { toast } from "sonner";

interface UseCrudOptions<T> {
  queryKey: string | string[];
  endpoint: string | null;
  lastEndpoint?: string | null;
  enabled?: boolean;
  select?: (data: unknown) => T;
  staleTime?: number;
  handleCloseModal?: () => void;
}

export function useCrud<T = unknown>({
  queryKey,
  endpoint,
  lastEndpoint,
  enabled = true,
  staleTime = 300000,
  handleCloseModal,
}: UseCrudOptions<T>) {
  const queryClient = useQueryClient();

  // Convert queryKey to tuple array
  const formattedKey = Array.isArray(queryKey) ? queryKey : [queryKey];

  // Read / Fetch
  const { data, refetch, isLoading, isError, isRefetching } = useQuery({
    queryKey: formattedKey,
    enabled: enabled && !!endpoint,
    queryFn: async () => {
      if (!endpoint) return null;
      const res = await api.get(endpoint);
      return res.data;
    },
    select: (data) => data?.data ?? [],
    staleTime,
  });

  // Create
  const { mutateAsync: createItem, isPending: creating } = useMutation({
    mutationFn: async (body: unknown) => {
      const res = await api.post(endpoint!, body);
      return res.data;
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: formattedKey });
      toast.success(res.message || "Created successfully");
      handleCloseModal?.();
    },
    onError: (error: {
      response: {
        data: {
          error: string;
          message: string;
          errors: { field: string; message: string }[];
        };
      };
    }) => {
      if (error?.response?.data?.errors) {
        error.response.data.errors.forEach((error) => {
          toast.error(error.message);
        });
      } else {
        toast.error(
          error?.response?.data?.error || error.response.data.message
        );
      }
    },
  });

  // Delete
  const { mutateAsync: deleteItem, isPending: deleting } = useMutation({
    mutationFn: async (id: string | number | null) => {
      const res = await api.delete(`${endpoint}/${id}`);
      return res.data;
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: formattedKey });
      toast.success(res.message || "Deleted successfully");
    },
    onError: (err: {
      response: {
        data: {
          error: string;
          message: string;
          errors: { field: string; message: string }[];
        };
      };
    }) => {
      if (err?.response?.data?.errors) {
        err.response.data.errors.forEach((error) => {
          toast.error(error.message);
        });
      } else {
        toast.error(err?.response?.data?.error || err.response.data.message);
      }
    },
  });

  // Update
  const { mutateAsync: updateItem, isPending: updating } = useMutation({
    mutationFn: async ({ id, body }: { id: string; body: unknown }) => {
      const res = await api.patch(
        `${endpoint}/${id}/${lastEndpoint || ""}`,
        body
      );
      return res.data;
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: formattedKey });
      toast.success(res.message || "Updated successfully");
      handleCloseModal?.();
    },
    onError: (err: {
      response: {
        data: {
          error: string;
          message: string;
          errors: { field: string; message: string }[];
        };
      };
    }) => {
      if (err?.response?.data?.errors) {
        err.response.data.errors.forEach((error) => {
          toast.error(error.message);
        });
      } else {
        toast.error(err?.response?.data?.error || err.response.data.message);
      }
    },
  });

  // set data
  const setData = (updater: (oldData: T) => T) => {
    queryClient.setQueryData(formattedKey, (old: any) => {
      const current = old?.data ?? old;
      const updated = updater(current as T);

      return { ...old, data: updated };
    });
  };

  return {
    data,
    refetch,
    createItem,
    deleteItem,
    updateItem,
    isLoading,
    isError,
    creating,
    deleting,
    updating,
    isRefetching,
    setData,
    queryClient
  };
}
