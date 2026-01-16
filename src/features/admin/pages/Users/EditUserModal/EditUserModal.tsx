import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Modal from "../../../../../shared/components/common/Modal/Modal";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import { FaUserEdit } from "react-icons/fa";
import Button from "../../../../../shared/components/common/FormButton/Button";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useUserRole from "../../../../../shared/hooks/useUserRole";

/* ===================== Schema ===================== */
const schema = z.object({
  name: z
    .string()
    .min(3, "الاسم يجب أن يكون 3 أحرف على الأقل")
    .max(100, "الاسم يجب أن يكون 100 حرف على الأكثر"),
  email: z.email("بريد إلكتروني غير صالح"),
  role: z.string().min(1, "يجب اختيار دور للمستخدم"),
  companyId: z.string().optional(),
});

/* ===================== Types ===================== */
interface FormValues {
  name: string;
  email: string;
  role: string;
  companyId?: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  companyId?: string;
  company?: {
    id: string;
    name: string;
  };
}

/* ===================== Component ===================== */
export default function EditUserModal({
  openEditUserModal,
  setOpenEditUserModal,
  user,
}: {
  openEditUserModal: boolean;
  setOpenEditUserModal: (value: boolean) => void;
  user: User | null;
}) {
  const { isAdmin } = useUserRole();

  const { data: companies } = useCrud({
    queryKey: "companies",
    endpoint: "/companies",
  });

  const { updateItem: updateUser } = useCrud({
    queryKey: "users",
    endpoint: "/users",
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  /* ===================== Prefill Form ===================== */
  useEffect(() => {
    if (!user) return;

    reset({
      name: user.name,
      email: user.email,
      role: user.role,
      companyId: user.companyId || user.company?.id || "",
    });
  }, [user, reset]);

  /* ===================== Submit ===================== */
  const onSubmit = async (data: FormValues) => {
    if (!user) return;

    const payload: FormValues = {
      name: data.name,
      email: data.email,
      role: data.role,
      companyId: data.companyId,
    };

    await updateUser(
      { id: user.id, body: payload },
      {
        onSuccess: () => {
          setOpenEditUserModal(false);
          reset();
        },
      }
    );
  };

  /* ===================== UI ===================== */
  return (
    <Modal
      title="تعديل المستخدم"
      isOpen={openEditUserModal}
      onClose={() => setOpenEditUserModal(false)}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormInput
          label="الاسم"
          name="name"
          register={register("name")}
          error={errors.name}
          required
        />

        <FormInput
          label="البريد الإلكتروني"
          name="email"
          register={register("email")}
          error={errors.email}
          required
        />

        {!isAdmin && (
          <>
            <FormSelect
              label="الدور"
              name="role"
              register={register("role")}
              error={errors.role}
              required
              options={[
                { value: "ADMIN", label: "مسؤول" },
                { value: "USER", label: "سيلز" },
              ]}
            />

            <FormSelect
              label="الشركة"
              name="companyId"
              register={register("companyId")}
              error={errors.companyId}
              required
              options={
                companies?.companies?.map(
                  (company: { id: string; name: string }) => ({
                    value: company.id,
                    label: company.name,
                  })
                ) || []
              }
            />
          </>
        )}

        <Button
          type="submit"
          Icon={FaUserEdit}
          text="تحديث المستخدم"
          submitText="جاري التحديث..."
          isSubmitting={isSubmitting}
          disabled={isSubmitting}
        />
      </form>
    </Modal>
  );
}
