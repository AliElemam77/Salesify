import { Link } from "react-router-dom";
import { useState } from "react";
import SectionHeader from "../../../../shared/components/common/SectionHeader/SectionHeader";
import { Country } from "country-state-city";
import { useForm, useWatch } from "react-hook-form";
import { useCrud } from "../../../../shared/hooks/useCrudsQuery";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../../../shared/components/common/FormInput/FormInput";
import CheckboxGroup from "../../../../shared/components/common/FormCheckboxGroup/FormCheckboxGroup";
import Button from "../../../../shared/components/common/FormButton/Button";
import { FaSearch, FaSave } from "react-icons/fa";
interface FormValues {
  countries: string[];
}
import { z } from "zod";

const countrySchema = z.object({
  countries: z.array(z.string()).min(1, "يرجى اختيار دولة واحدة على الأقل"),
});

export default function CountryForm() {
  const countries = Country.getAllCountries();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(countrySchema),
  });
  // ----------------------
  // create country request
  const { createItem: createCountry } = useCrud({
    queryKey: "countries",
    endpoint: "/countries",
    enabled: false,
  });
  // ----------------------
  const selectedCountries = useWatch({
    control: control,
    name: "countries",
  });
  // ----------------------
  // search
  const [searchQuery, setSearchQuery] = useState("");
  // ----------------------
  // filter countries
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  // ----------------------
  // submit
  const onSubmit = (data: FormValues) => {
    const payload = {
      countries: data.countries.map((iso) => {
        const country = countries.find((c) => c.isoCode === iso);
        return {
          name: country?.name,
        };
      }),
    };

    createCountry(payload);
    reset();
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-end">
        <SectionHeader
          title="إنشاء دولة جديدة"
          description="اختر دولة واحدة أو أكثر لإضافتها"
        />
        <Link
          to="/all-countries"
          className="bg-primary text-white p-2 rounded-lg hover:bg-primary-hover"
        >
          عرض جميع الدول
        </Link>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-surface p-6 rounded-lg flex flex-col gap-4"
      >
        {/* Search & Statistics */}
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="flex-1">
            <FormInput
              label="البحث عن الدول"
              name="search"
              placeholder="ابدأ بكتابة اسم الدولة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              required={false}
              icon={<FaSearch />}
            />
          </div>
          <div className="bg-surface/50 border border-white/5 px-4 py-4 rounded-2xl flex items-center gap-3 backdrop-blur-md self-stretch md:self-auto glass-effect">
            <span className="text-primary font-bold">
              {filteredCountries.length}
            </span>
            <span className="text-text-muted text-xs font-medium">
              دول تم العثور عليها
            </span>
          </div>
        </div>

        {/* Countries Selection */}
        <CheckboxGroup
          label="اختر الدول لإضافتها"
          required
          dir="rtl"
          register={register("countries")}
          error={errors.countries}
          options={filteredCountries.map((c) => ({
            id: c.isoCode,
            name: c.name,
          }))}
        />

        <Button
          isSubmitting={false}
          disabled={!selectedCountries?.length}
          Icon={FaSave}
          text="إضافة الدول المختارة"
          submitText="جاري الإضافة..."
        />
      </form>
    </>
  );
}
