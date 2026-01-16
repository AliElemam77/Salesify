import { Link } from "react-router-dom";
import { useCrud } from "../../../../shared/hooks/useCrudsQuery";
import FormSelect from "../../../../shared/components/common/FormSelect/FormSelect";
import SectionHeader from "../../../../shared/components/common/SectionHeader/SectionHeader";
import { useForm } from "react-hook-form";
import ReusableDynamicInputs from "../../../../shared/components/common/FormReusableDynamicInputs/FormReusableDynamicInputs";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

/* =======================
   Types
======================= */

interface FormValues {
  cities: { name: string }[];
  countryId: string;
}

/* =======================
   Zod Schema (FIXED)
======================= */

const schema = z.object({
  cities: z
    .array(
      z.object({
        name: z.string().min(1, "اسم المدينة مطلوب"),
      })
    )
    .min(1, "يجب إدخال مدينة واحدة على الأقل"),
  countryId: z.string().min(1, "الدولة مطلوبة"),
});

/* =======================
   Component
======================= */

export default function CityForm() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      cities: [{ name: "" }],
      countryId: "",
    },
  });

  const { createItem: createCity } = useCrud({
    queryKey: "cities",
    endpoint: "/cities",
  });

  const { data: countries, isLoading } = useCrud({
    queryKey: "countries",
    endpoint: "/countries",
  });

  const onSubmit = async (data: FormValues) => {
    await createCity(data);
    reset();
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-end">
        <SectionHeader
          title="إنشاء مدينة جديدة"
          description="اتبع الخطوات أدناه لإنشاء مدينة جديدة"
        />
        <Link
          to="/all-cities"
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors"
        >
          عرض جميع المدن
        </Link>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-surface p-6 rounded-lg flex flex-col gap-4"
      >
        {/* Cities */}
        <ReusableDynamicInputs
          label="أسماء المدن"
          name="cities"
          control={control}
          register={register}
          required
          placeholder="أدخل اسم المدينة"
        />

        {/* Country */}
        <FormSelect
          required
          disabled={isLoading}
          register={register("countryId")}
          label="الدولة"
          name="countryId"
          error={errors.countryId}
          options={
            countries?.map((country: { id: number; name: string }) => ({
              label: country.name,
              value: String(country.id),
            })) || []
          }
          placeholder="اختر الدولة"
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary text-white p-2 rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "جاري الإضافة..." : "إضافة المدن"}
        </button>
      </form>
    </>
  );
}
