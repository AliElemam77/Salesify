import { useQuery } from "@tanstack/react-query";
import api from "../../../lib/axiosInstance";

export default function usePackage() {
    const { data: packages, isPending: packagesPending } = useQuery({
        queryKey: ["packages"],
        queryFn: async () => {
            const res = await api.get("/packages");
            return res.data;
        },
        select: (data) => data?.data ?? [],
    });
    return { packages, packagesPending }
}
