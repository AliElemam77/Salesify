import Modal from "../../../../../shared/components/common/Modal/Modal";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { useForm } from "react-hook-form";
import Button from "../../../../../shared/components/common/FormButton/Button";
import { FaUserPlus } from "react-icons/fa";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useUserRole from "../../../../../shared/hooks/useUserRole";

const schema = z.object({
  name: z
    .string()
    .min(3, "الاسم يجب أن يكون 3 أحرف على الأقل")
    .max(100, "الاسم يجب أن يكون 100 حرف على الأكثر"),
  email: z.email("بريد إلكتروني غير صالح"),
  role: z.string().min(1, "يجب اختيار دور واحد على الأقل"),
  companyId: z.string().min(1, "يجب اختيار شركة واحدة على الأقل"),
});
interface FormValues {
  name: string;
  email: string;
  role: string;
  companyId: string;
}
export default function AddUserModal({
  openAddUserModal,
  setOpenAddUserModal,
}: {
  openAddUserModal: boolean;
  setOpenAddUserModal: (value: boolean) => void;
}) {
  const { data: companies } = useCrud({
    queryKey: ["companies"],
    endpoint: "/companies",
  });

  const { createItem: createUser } = useCrud({
    queryKey: "users",
    endpoint: "/users/invite",
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });
  const onSubmit = async (data: FormValues) => {
    await createUser(data, {
      onSuccess: () => {
        setOpenAddUserModal(false);
        reset();
      },
    });
  };
  const { isAdmin } = useUserRole();
  const roleOptions = isAdmin
    ? [{ value: "USER", label: "سيلز" }]
    : [
        { value: "ADMIN", label: "مسؤول" },
        { value: "USER", label: "سيلز" },
      ];

  return (
    <Modal
      isOpen={openAddUserModal}
      onClose={() => setOpenAddUserModal(false)}
      title="إضافة مستخدم"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 ">
        <FormInput
          register={register("name")}
          label="الاسم"
          error={errors.name}
          name="name"
          placeholder="أدخل الاسم"
          required
        />
        <FormInput
          register={register("email")}
          error={errors.email}
          label="البريد الإلكتروني"
          name="email"
          placeholder="أدخل البريد الإلكتروني"
          required
        />
        <FormSelect
          register={register("role")}
          error={errors.role}
          label="الدور"
          name="role"
          placeholder="اختر الدور"
          required
          options={roleOptions}
        />
        <FormSelect
          register={register("companyId")}
          error={errors.companyId}
          label="الشركة"
          name="companyId"
          placeholder="اختر الشركة"
          required
          options={
            companies?.companies.map(
              (company: { id: string; name: string }) => ({
                value: company.id,
                label: company.name,
              })
            ) || []
          }
        />
        <Button
          isSubmitting={isSubmitting}
          Icon={FaUserPlus}
          type="submit"
          text="إضافة مستخدم"
          submitText="جاري الإضافة..."
          disabled={isSubmitting}
        />
      </form>
    </Modal>
  );
}
