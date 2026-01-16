import { useState } from "react";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaEdit, FaTrash } from "react-icons/fa";
import EditCompanyModal from "./EditCompanyModal";

/**
 * form inputs :
 * header image
 * cover image
 * footer image
 * company name
 * company link
 */

interface ICompany {
  id: string;
  name: string;
  website: string;
  template: string;
  cover: string;
  watermark: string;
}

interface IFormInput {
  name: string;
  website: string;
  template: FileList;
  cover: FileList;
  watermark: FileList;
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
  template: z.instanceof(FileList).refine((files) => files.length > 0, {
    message: "قالب الشركة مطلوب",
  }),
  cover: z.instanceof(FileList).refine((files) => files.length > 0, {
    message: "صورة الكڤر مطلوبة",
  }),
  watermark: z.instanceof(FileList).refine((files) => files.length > 0, {
    message: "صورة العلامة المائية مطلوبة",
  }),
});

export default function CreateCompany() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<ICompany | null>(null);

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<IFormInput>({
    resolver: zodResolver(schema),
  });

  const {
    data: companies,
    createItem: createCompany,
    deleteItem: deleteCompany,
  } = useCrud({
    endpoint: "/companies",
    queryKey: "companies",
  });

  const onSubmit = async (data: IFormInput) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("website", data.website);
    if (data.template && data.template[0])
      formData.append("template", data.template[0]);
    if (data.cover && data.cover[0]) formData.append("cover", data.cover[0]);
    if (data.watermark && data.watermark[0])
      formData.append("watermark", data.watermark[0]);
    await createCompany(formData).then(() => {
      reset();
    });
  };

  const handleEdit = (company: ICompany) => {
    setSelectedCompany(company);
    setIsEditModalOpen(true);
  };

  return (
    <>
      <div className="flex flex-col gap-10 max-w-6xl mx-auto">
        <SectionHeader title="إنشاء شركة" description="إنشاء شركة جديدة" />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5 bg-surface p-5 rounded-lg"
        >
          <FormInput
            register={register("name")}
            placeholder="أدخل اسم الشركة"
            label="اسم الشركة"
            name="companyName"
            type="text"
            required
            error={errors.name}
          />
          <FormInput
            register={register("website")}
            placeholder="أدخل رابط الشركة"
            label="رابط الشركة"
            name="companyLink"
            type="url"
            required
            error={errors.website}
          />

          {/* 3 image inputs */}
          <div className="flex items-center gap-5">
            {/* header image */}
            <FormInput
              register={register("template")}
              label="قالب الشركة"
              name="template"
              type="file"
              required
              accept="image/*"
              error={errors.template}
            />
            {/* cover image */}
            <FormInput
              register={register("cover")}
              label="صورة الكڤر"
              name="coverImage"
              type="file"
              required
              accept="image/*"
              error={errors.cover}
            />
            {/* footer image */}
            <FormInput
              register={register("watermark")}
              label="علامة مائية"
              name="watermarkImage"
              type="file"
              required
              accept="image/*"
              error={errors.watermark}
            />
          </div>
          <button
            disabled={isSubmitting}
            className="bg-primary disabled:bg-primary/80 text-white p-2 rounded-lg hover:bg-primary/80 cursor-pointer transition-all "
          >
            {isSubmitting ? "جاري التحميل..." : "إنشاء"}
          </button>
        </form>

        {/* all companies */}
        {companies?.companies.length > 0 && (
          <div className="flex flex-col gap-6">
            <SectionHeader
              title="جميع الشركات"
              description="هنا يمكنك إدارة شركاتك"
            />

            <div className="grid grid-cols-1 gap-6">
              {companies?.companies.map((company: ICompany, index: number) => (
                <div
                  key={index}
                  className="group bg-surface border border-border-light rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  {/* Header Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={company.template}
                      alt={company.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  {/* Cover + Footer */}
                  <div className="grid grid-cols-2 gap-1 h-28">
                    <img
                      src={company.cover}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                    <img
                      src={company.watermark}
                      alt="Footer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4 flex items-end justify-between gap-2">
                    <div className="flex flex-col gap-2 w-2/3">
                      <h3 className="text-lg font-bold text-text-main p-2 bg-primary text-white w-fit rounded-lg">
                        {company.name}
                      </h3>

                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline break-all cursor-pointer w-fit"
                      >
                        {company.website}
                      </a>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <button
                        onClick={() => handleEdit(company)}
                        className="bg-primary text-white p-2 rounded-lg hover:bg-primary/80 cursor-pointer transition-all flex items-center gap-2"
                      >
                        <FaEdit />
                        تعديل
                      </button>
                      <button
                        onClick={() => deleteCompany(company.id)}
                        className="bg-danger text-white p-2 rounded-lg hover:bg-danger/80 cursor-pointer transition-all flex items-center gap-2"
                      >
                        <FaTrash />
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <EditCompanyModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        company={selectedCompany}
      />
    </>
  );
}
