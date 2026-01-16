import { useState } from "react";
import { useForm } from "react-hook-form";
import { useCrud } from "../../../../shared/hooks/useCrudsQuery";
import SectionHeader from "../../../../shared/components/common/SectionHeader/SectionHeader";
import FormInput from "../../../../shared/components/common/FormInput/FormInput";
import Button from "../../../../shared/components/common/FormButton/Button";
import { FaTrash, FaPlus, FaSave } from "react-icons/fa";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/* =======================
   Types
======================= */

interface FormValues {
  services: {
    name: string;
  }[];
}

/* =======================
   Zod Schema (FIXED)
======================= */

const schema = z.object({
  services: z
    .array(
      z.object({
        name: z
          .string()
          .trim()
          .min(1, "يجب إدخال اسم الخدمة")
          .max(100, "اسم الخدمة يجب أن يكون أقل من 100 حرف"),
      })
    )
    .min(1, "يجب إدخال خدمة واحدة على الأقل"),
});

/* =======================
   Component
======================= */

export default function ServicesForm() {
  const [servicesInputs, setServicesInputs] = useState<string[]>([""]);

  const { createItem: createService } = useCrud({
    queryKey: "services",
    endpoint: "/services",
  });

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      services: [{ name: "" }],
    },
  });

  /* =======================
     Handlers
  ======================= */

  const syncServicesWithForm = (values: string[]) => {
    setValue(
      "services",
      values.map((name) => ({ name })),
      { shouldValidate: true }
    );
  };

  const handleServicesChange = (index: number, value: string) => {
    const updated = [...servicesInputs];
    updated[index] = value;
    setServicesInputs(updated);
    syncServicesWithForm(updated);
  };

  const addServicesInput = () => {
    const updated = [...servicesInputs, ""];
    setServicesInputs(updated);
    syncServicesWithForm(updated);
  };

  const removeServicesInput = (index: number) => {
    const updated = servicesInputs.filter((_, i) => i !== index);
    setServicesInputs(updated);
    syncServicesWithForm(updated);
  };

  const onSubmit = async (data: FormValues) => {
    await createService(data);
    reset();
    setServicesInputs([""]);
  };

  /* =======================
     UI
  ======================= */

  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        title="إنشاء خدمة جديدة"
        description="اتبع الخطوات أدناه لإنشاء خدمة جديدة"
      />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-surface border border-border-light/30 p-8 rounded-xl flex flex-col gap-6 shadow-lg"
      >
        <h2 className="text-2xl font-bold text-text">إضافة خدمات</h2>

        {servicesInputs.map((service, index) => (
          <div key={index} className="flex gap-4 items-center">
            <div className="flex-1">
              <FormInput
                label={index === 0 ? "اسم الخدمة" : ""}
                name={`service-${index}`}
                required
                value={service}
                onChange={(e) =>
                  handleServicesChange(index, e.target.value)
                }
                placeholder={`أدخل اسم الخدمة ${index + 1}`}
              />

              {/* Error per input */}
              {errors.services?.[index]?.name && (
                <p className="text-red-500 text-xs mt-4 font-bold">
                  {errors.services[index]?.name?.message}
                </p>
              )}
            </div>

            {servicesInputs.length > 1 && (
              <button
                type="button"
                onClick={() => removeServicesInput(index)}
                className="bg-danger/20 text-danger p-4 rounded-2xl hover:bg-danger hover:text-white transition-all duration-300 cursor-pointer mb-0.5 shadow-sm"
                title="إزالة الخدمة"
              >
                <FaTrash size={18} />
              </button>
            )}
          </div>
        ))}

    

        <button
          type="button"
          onClick={addServicesInput}
          className="w-fit flex items-center gap-2 px-6 py-3 border-2 border-primary/30 text-primary rounded-2xl hover:bg-primary/10 hover:border-primary hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 font-bold"
        >
          <FaPlus size={14} />
          إضافة خدمة أخرى
        </button>

        <Button
          disabled={isSubmitting}
          isSubmitting={isSubmitting}
          Icon={FaSave}
          text="حفظ جميع الخدمات"
          submitText="جاري الحفظ..."
          className="text-lg py-5"
        />
      </form>
    </div>
  );
}
