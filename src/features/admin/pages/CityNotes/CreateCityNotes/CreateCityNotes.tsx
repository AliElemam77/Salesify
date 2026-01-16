import { useForm } from "react-hook-form";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import ReusableDynamicInputs from "../../../../../shared/components/common/FormReusableDynamicInputs/FormReusableDynamicInputs";
import { Link } from "react-router-dom";

interface FormValues {
  content: string;
  cityId: string;
  hotels: { name: string; link?: string; roomType?: string; distance?: string; nights?: string }[];
  restaurants: { name: string; link?: string }[];
  attractions: { name: string; link?: string }[];
}

export default function CreateCityNotes() {
  const { register, handleSubmit, control, reset } = useForm<FormValues>({
    defaultValues: {
      hotels: [{ name: "", link: "", roomType: "", distance: "", nights: "" }],
      restaurants: [{ name: "", link: "" }],
      attractions: [{ name: "", link: "" }],
    },
  });

  const { data: cities } = useCrud({ queryKey: "cities", endpoint: "/cities" });
  const { createItem: createCityNote } = useCrud({
    queryKey: "cityNotes",
    endpoint: "/city-notes",
  });

  const onSubmit = (data: FormValues) => {
    createCityNote(data,{
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <div className="flex justify-between items-end">
        <SectionHeader
          title="ملاحظات المدن"
          description="املأ ملاحظات المدن حول الباقة"
        />
        <Link
          to="/all-city-notes"
          className="bg-primary text-white p-2 rounded-lg hover:bg-primary-hover transition-colors cursor-pointer"
        >
          عرض جميع ملاحظات المدن
        </Link>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-surface p-6 rounded-lg flex flex-col gap-4"
      >
        {/* Content + City */}
        <div className="flex gap-4">
          <FormInput
            label="المحتوى"
            name="content"
            register={register("content", { required: true })}
            type="text"
            placeholder="أدخل المحتوى"
            required
          />

          <FormSelect
            placeholder="اختر المدينة"
            label="المدينة"
            name="cityId"
            register={register("cityId", { required: true })}
            options={
              cities?.map((city: { id: string; name: string }) => ({
                value: city.id,
                label: city.name,
              })) || []
            }
            required
          />
        </div>

        {/* Hotels */}
        <ReusableDynamicInputs
          label="الفنادق"
          name="hotels"
          showDistance
          showNights
          showRoomType
          control={control}
          register={register}
          placeholder="اسم الفندق"
          showLink
        />

        {/* Restaurants */}
        <ReusableDynamicInputs
          label="المطاعم"
          name="restaurants"
          control={control}
          register={register}
          placeholder="اسم المطعم"
          showLink
        />

        {/* Attractions */}
        <ReusableDynamicInputs
          label="المعالم السياحية"
          name="attractions"
          control={control}
          register={register}
          placeholder="اسم المعلم السياحي"
          showLink
        />

        <button
          type="submit"
          className="bg-primary text-white p-2 rounded-lg hover:bg-primary-hover transition-colors"
        >
          إرسال
        </button>
      </form>
    </div>
  );
}
