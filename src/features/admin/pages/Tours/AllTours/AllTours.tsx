import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import { useState } from "react";
import Modal from "../../../../../shared/components/common/Modal/Modal";
import { useForm } from "react-hook-form";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import SearchInput from "../../../../../shared/components/common/SearchInput/SearchInput";
import { motion, AnimatePresence } from "framer-motion";
interface Tour {
  id: number;
  name: string;
  description: string;
  photo: string;
  city: {
    id: number;
    name: string;
  };
}

interface EditFormValues {
  name: string;
  description: string;
  photo: FileList;
  cityId: string;
}
export default function AllTours() {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedTourId, setSelectedTourId] = useState<number | null>(null);
  const [currentPhoto, setCurrentPhoto] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const {
    data: tours,
    deleteItem,
    updateItem,
    isLoading,
  } = useCrud<Tour[]>({
    queryKey: "tours",
    endpoint: "/tours",
    handleCloseModal: () => {
      setIsEditOpen(false);
      setSelectedTourId(null);
      setCurrentPhoto(null);
    },
  });

  const { data: cities } = useCrud({
    queryKey: "cities",
    endpoint: "/cities",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditFormValues>();

  const onSubmit = (data: EditFormValues) => {
    if (!selectedTourId) return;

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("cityId", data.cityId);

    if (data.photo && data.photo.length > 0) {
      formData.append("photo", data.photo[0]);
    }

    updateItem({
      id: selectedTourId.toString(),
      body: formData,
    });
  };

  const filteredTours = tours?.filter(
    (tour: Tour) =>
      tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <>
      {isEditOpen && (
        <Modal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedTourId(null);
            setCurrentPhoto(null);
          }}
          title="تعديل الجولة"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FormInput
              required
              label="اسم الجولة"
              name="name"
              register={register("name", {
                required: "اسم الجولة مطلوب",
                minLength: {
                  value: 3,
                  message: "اسم الجولة يجب أن يكون 3 أحرف على الأقل",
                },
              })}
              error={errors.name}
            />

            <FormInput
              required
              label="وصف الجولة"
              name="description"
              register={register("description", {
                required: "وصف الجولة مطلوب",
              })}
              error={errors.description}
            />

            {currentPhoto && (
              <div className="w-full h-40 rounded-xl overflow-hidden border border-white/10">
                <img
                  src={currentPhoto}
                  alt="الجولة الحالية"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <FormInput
              required
              label="صورة الجولة"
              name="photo"
              type="file"
              register={register("photo")}
              error={errors.photo}
            />

            <FormSelect
              label="المدينة"
              name="cityId"
              register={register("cityId", {
                required: "المدينة مطلوبة",
              })}
              options={
                cities?.map((city: { id: number; name: string }) => ({
                  value: city.id.toString(),
                  label: city.name,
                })) || []
              }
              error={errors.cityId}
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsEditOpen(false);
                  setSelectedTourId(null);
                  setCurrentPhoto(null);
                }}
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
      )}
      <div className="flex flex-col gap-10 max-w-6xl mx-auto">
        <SectionHeader
          title="جميع الجولات"
          description="إدارة جميع الجولات من هنا"
        />

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="ابحث عن جولة، وصف، أو مدينة..."
        />

        <div className="flex flex-col gap-4">
          {!isLoading ? (
            <AnimatePresence mode="popLayout">
              {filteredTours?.map((tour: Tour) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={tour.id}
                  className="flex items-center justify-between bg-surface-elevated p-6 rounded-2xl border border-border-light/20 hover:border-primary/50 transition-all shadow-sm group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shadow-md">
                      <img
                        src={tour.photo}
                        alt={tour.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-text group-hover:text-primary transition-colors">
                        {tour.name}
                      </h2>
                      <p className="text-sm text-text-muted line-clamp-1 max-w-md">
                        {tour.description}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md">
                        {tour.city.name}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedTourId(tour.id);
                        setCurrentPhoto(tour.photo);
                        setIsEditOpen(true);
                        reset({
                          name: tour.name,
                          description: tour.description,
                          cityId: tour.city.id.toString(),
                        });
                      }}
                      className="bg-primary/10 text-primary hover:bg-primary hover:text-white px-4 py-2 rounded-xl transition-all font-medium"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => deleteItem(tour.id)}
                      className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-xl transition-all font-medium"
                    >
                      حذف
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-surface-elevated p-6 rounded-2xl border border-border-light/20 animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-border-light/50" />
                  <div className="space-y-2">
                    <div className="h-5 w-48 bg-border-light/50 rounded-md" />
                    <div className="h-4 w-64 bg-border-light/30 rounded-md" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-10 w-20 bg-border-light/50 rounded-xl" />
                  <div className="h-10 w-20 bg-border-light/50 rounded-xl" />
                </div>
              </div>
            ))
          )}

          {!isLoading && filteredTours?.length === 0 && (
            <div className="text-center py-20 bg-surface-elevated rounded-2xl border border-dashed border-border-light/50">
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
