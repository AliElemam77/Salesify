import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { useState, useEffect } from "react";
import Modal from "../../../../../shared/components/common/Modal/Modal";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import { useForm } from "react-hook-form";
import Loader from "../../../../../shared/components/common/Loader/Loader";
import SearchInput from "../../../../../shared/components/common/SearchInput/SearchInput";
import { motion, AnimatePresence } from "framer-motion";

interface City {
  id: string;
  name: string;
  isActive: boolean;
  country: {
    id: string;
    name: string;
    isActive: boolean;
  };
}

interface EditFormValues {
  name: string;
  countryId: string;
}

export default function AllCities() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: cities,
    isLoading,
    deleteItem,
    updateItem,
  } = useCrud({
    endpoint: "/cities",
    queryKey: "cities",
  });

  const { data: countries } = useCrud({
    endpoint: "/countries",
    queryKey: "countries",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditFormValues>();

  useEffect(() => {
    if (selectedCity) {
      reset({
        name: selectedCity.name,
        countryId: selectedCity.country.id,
      });
    }
  }, [selectedCity, reset]);

  const onSubmit = (data: EditFormValues) => {
    if (!selectedCity) return;

    updateItem({
      id: selectedCity.id,
      body: data,
    }).then(() => {
      setIsOpen(false);
    });
  };

  const filteredCities = cities?.filter(
    (city: City) =>
      city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      {/* Edit City Modal */}
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="تعديل المدينة"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <FormInput
            required
            label="اسم المدينة"
            name="name"
            register={register("name", {
              required: "اسم المدينة مطلوب",
              minLength: {
                value: 3,
                message: "اسم المدينة يجب أن يكون 3 أحرف على الأقل",
              },
            })}
            error={errors.name}
          />

          <FormSelect
            label="الدولة"
            name="countryId"
            register={register("countryId", {
              required: "الدولة مطلوبة",
            })}
            options={
              countries?.map((country: { id: string; name: string }) => ({
                value: country.id,
                label: country.name,
              })) || []
            }
            error={errors.countryId}
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border rounded-lg"
            >
              إلغاء
            </button>

            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-lg"
            >
              حفظ
            </button>
          </div>
        </form>
      </Modal>

      {/* Cities List */}
      <div className="flex flex-col gap-10 max-w-6xl mx-auto">
        <SectionHeader
          title="جميع المدن"
          description="إدارة جميع المدن من هنا"
        />

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="ابحث عن مدينة أو دولة..."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCities?.map((city: City) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={city.id}
                className="flex items-center justify-between gap-4 bg-surface-elevated p-6 rounded-2xl border border-border-light/20 hover:border-primary/50 transition-all shadow-sm group"
              >
                <div>
                  <p className="text-lg font-bold text-text group-hover:text-primary transition-colors">
                    {city.name}
                  </p>
                  <p className="text-sm text-text-muted">{city.country.name}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedCity(city);
                      reset({
                        name: city.name,
                        countryId: city.country.id,
                      });
                      setIsOpen(true);
                    }}
                    className="bg-primary/10 text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-xl transition-all font-medium"
                  >
                    تعديل
                  </button>

                  <button
                    onClick={() => deleteItem(city.id)}
                    className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-xl transition-all font-medium"
                  >
                    حذف
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredCities?.length === 0 && (
            <div className="col-span-full text-center py-20 bg-surface-elevated rounded-2xl border border-dashed border-border-light/50">
              <p className="text-text-muted">
                لم يتم العثور على نتائج للبحث "{searchTerm}"
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
