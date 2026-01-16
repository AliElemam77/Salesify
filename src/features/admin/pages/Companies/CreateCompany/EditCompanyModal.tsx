import { useEffect } from "react";
import { useForm, type FieldError } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Modal from "../../../../../shared/components/common/Modal/Modal";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { FaEdit } from "react-icons/fa";

interface ICompany {
  id: string;
  name: string;
  website: string;
  template: string;
  cover: string;
  watermark: string;
}

interface EditFormValues {
  name: string;
  website: string;
  template?: FileList;
  cover?: FileList;
  watermark?: FileList;
}

const schema = z.object({
  name: z
    .string()
    .min(3, { message: "الاسم يجب أن يكون 3 أحرف على الأقل" })
    .max(100, { message: "الاسم يجب أن يكون 100 حرف على الأكثر" }),
  website: z
    .url({ message: "يرجى إدخال رابط صحيح" })
    .min(3, { message: "الموقع يجب أن يكون 3 أحرف على الأقل" })
    .max(100, { message: "الموقع يجب أن يكون 100 حرف على الأكثر" }),
  template: z.any().optional(),
  cover: z.any().optional(),
  watermark: z.any().optional(),
});

interface EditCompanyModalProps {
  isOpen: boolean;
  onClose: () => void;
  company: ICompany | null;
}

export default function EditCompanyModal({
  isOpen,
  onClose,
  company,
}: EditCompanyModalProps) {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EditFormValues>({
    resolver: zodResolver(schema) as never,
  });

  const { updateItem: updateCompany } = useCrud({
    endpoint: "/companies",
    queryKey: "companies",
  });

  useEffect(() => {
    if (company) {
      reset({
        name: company.name,
        website: company.website,
      });
    }
  }, [company, reset]);

  const onSubmit = async (data: EditFormValues) => {
    if (!company) return;

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("website", data.website);

    if (data.template && data.template.length > 0) {
      formData.append("template", data.template[0]);
    }
    if (data.cover && data.cover.length > 0) {
      formData.append("cover", data.cover[0]);
    }
    if (data.watermark && data.watermark.length > 0) {
      formData.append("watermark", data.watermark[0]);
    }

    await updateCompany({ id: company.id, body: formData }).then(() => {
      onClose();
    });
  };

  return (
    <Modal title="تعديل الشركة" isOpen={isOpen} onClose={onClose}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5 p-2"
      >
        <FormInput
          register={register("name")}
          placeholder="أدخل اسم الشركة"
          label="اسم الشركة"
          name="name"
          type="text"
          required={true}
          error={errors.name}
        />
        <FormInput
          register={register("website")}
          placeholder="أدخل رابط الشركة"
          label="رابط الشركة"
          name="website"
          type="url"
          required={true}
          error={errors.website}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormInput
            register={register("template")}
            label="تغيير قالب الشركة"
            name="template"
            type="file"
            accept="image/*"
            required={false}
            error={errors.template as unknown as FieldError}
          />
          <FormInput
            register={register("cover")}
            label="تغيير الكفر"
            name="cover"
            type="file"
            accept="image/*"
            required={false}
            error={errors.cover as unknown as FieldError}
          />
          <FormInput
            register={register("watermark")}
            label="تغيير العلامة المائية"
            name="watermark"
            type="file"
            accept="image/*"
            required={false}
            error={errors.watermark as unknown as FieldError}
          />
        </div>

        <button
          disabled={isSubmitting}
          className="bg-primary disabled:bg-primary/80 text-white p-3 rounded-xl hover:bg-primary/80 cursor-pointer transition-all flex items-center justify-center gap-2 font-bold"
        >
          {isSubmitting ? (
            "جاري الحفظ..."
          ) : (
            <>
              <FaEdit />
              تحديث البيانات
            </>
          )}
        </button>
      </form>
    </Modal>
  );
}
