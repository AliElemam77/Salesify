import { useState } from "react";
import FormInput from "../../../../shared/components/common/FormInput/FormInput";
import FormSelect from "../../../../shared/components/common/FormSelect/FormSelect";
import FormTextarea from "../../../../shared/components/common/FormTextarea/FormTextarea";
import Button from "../../../../shared/components/common/FormButton/Button";
import SectionHeader from "../../../../shared/components/common/SectionHeader/SectionHeader";
import { FaPlus } from "react-icons/fa";
import { MdSearch, MdClose } from "react-icons/md";
import { useForm } from "react-hook-form";
import { useCrud } from "../../../../shared/hooks/useCrudsQuery";
import { useNavigate } from "react-router-dom";

interface FormValues {
  name: string;
  cityId: string;
  description: string;
  photo: FileList;
}

interface City {
  id: number;
  name: string;
  isActive: boolean;
  country: {
    id: number;
    name: string;
    isActive: boolean;
  };
}

export default function TourForm() {
  const [citySearch, setCitySearch] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  const { data: cities } = useCrud({
    queryKey: "cities",
    endpoint: "/cities",
  });

  const { createItem: createTour } = useCrud({
    queryKey: "tours",
    endpoint: "/tours",
    enabled: false,
  });

  // Filter cities based on search term
  const filteredCities = cities?.filter((city: City) =>
    city.name.toLowerCase().includes(citySearch.toLowerCase())
  );

  const onSubmit = async (data: FormValues) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("cityId", data.cityId);
    formData.append("description", data.description);
    formData.append("photo", data.photo[0]);

    await createTour(formData).then(() => {
      reset();
      setCitySearch("");
    });
  };

  const navigate = useNavigate();
  return (
    <>
      <div className="flex items-center justify-between">
        <SectionHeader
          title="إنشاء جولة جديدة"
          description="اتبع الخطوات أدناه لإنشاء جولة جديدة"
        />
        <button
          onClick={() => navigate("/all-tours")}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition cursor-pointer"
        >
          جميع الجولات
        </button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-surface p-6 rounded-lg flex flex-col gap-4"
      >
        <div className="flex w-full gap-4">
          {/* Tour Name */}
          <div className="flex-2">
            <FormInput
              label="اسم الجولة"
              name="name"
              required
              placeholder="أدخل اسم الجولة"
              register={register("name", {
                required: "اسم الجولة مطلوب",
                minLength: {
                  value: 3,
                  message: "اسم الجولة يجب أن يكون 3 أحرف على الأقل",
                },
              })}
              error={errors.name}
            />
          </div>

          {/* City with Search */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Search Input */}
            <div className="relative">
              <label className="block text-sm font-semibold text-text-main mb-2">
                بحث عن المدينة
              </label>
              <div className="relative">
                <MdSearch className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
                <input
                  type="text"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  placeholder="ابحث عن مدينة..."
                  className="w-full pr-10 pl-10 py-2.5 rounded-lg border border-border-light bg-surface-elevated text-text-main placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
                {citySearch && (
                  <button
                    type="button"
                    onClick={() => setCitySearch("")}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-surface-hover transition-colors"
                  >
                    <MdClose className="w-4 h-4 text-text-muted hover:text-text-main" />
                  </button>
                )}
              </div>
              {citySearch && (
                <p className="text-xs text-text-muted mt-1">
                  {filteredCities?.length || 0} مدينة متاحة
                </p>
              )}
            </div>

            {/* City Select */}
            <FormSelect
              error={errors.cityId}
              label="المدينة"
              name="city"
              required
              placeholder="اختر المدينة"
              register={register("cityId", {
                required: "المدينة مطلوبة",
              })}
              options={
                filteredCities?.map((city: City) => ({
                  value: city.id,
                  label: city.name,
                })) || []
              }
            />
          </div>
        </div>

        {/* Description */}
        <FormTextarea
          label="وصف الجولة"
          name="description"
          required
          placeholder="أدخل وصف الجولة..."
          register={register("description", {
            required: "الوصف مطلوب",
            minLength: {
              value: 10,
              message: "الوصف يجب أن يكون 10 أحرف على الأقل",
            },
          })}
          error={errors.description}
          rows={5}
        />

        {/* Image */}
        <FormInput
          label="صورة الجولة"
          name="photo"
          type="file"
          accept="image/*"
          required={false}
          register={register("photo")}
          error={errors.photo}
        />

        <Button
          disabled={isSubmitting}
          isSubmitting={isSubmitting}
          Icon={FaPlus}
          text="إضافة جولة"
          submitText="جاري الإضافة..."
        />
      </form>
    </>
  );
}
