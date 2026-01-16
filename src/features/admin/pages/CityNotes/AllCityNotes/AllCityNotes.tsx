import { useState } from "react";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import Modal from "../../../../../shared/components/common/Modal/Modal";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import {
  FaEdit,
  FaTrash,
  FaExternalLinkAlt,
  FaHotel,
  FaUtensils,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";
import { useForm } from "react-hook-form";
import ReusableDynamicInputs from "../../../../../shared/components/common/FormReusableDynamicInputs/FormReusableDynamicInputs";
import SearchInput from "../../../../../shared/components/common/SearchInput/SearchInput";
import { motion, AnimatePresence } from "framer-motion";

interface CityNote {
  id: string;
  content: string;
  cityId: string;
  city: { id: string; name: string };
  hotels: { name: string; link?: string }[];
  restaurants: { name: string; link?: string }[];
  attractions: { name: string; link?: string }[];
}

export default function AllCityNotes() {
  const [selectedCityNote, setSelectedCityNote] = useState<CityNote | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: cityNotes,
    deleteItem,
    updateItem,
  } = useCrud({
    queryKey: "cityNotes",
    endpoint: "/city-notes",
  });

  const filteredCityNotes = cityNotes?.filter(
    (note: CityNote) =>
      note.city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.hotels?.some((h) =>
        h.name.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      note.restaurants?.some((r) =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      note.attractions?.some((a) =>
        a.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<CityNote>();

  const openEditModal = (cityNote: CityNote) => {
    setSelectedCityNote(cityNote);
    reset(cityNote);
  };

  const closeModal = () => {
    setSelectedCityNote(null);
  };

  const onSubmit = (data: CityNote) => {
    if (!selectedCityNote) return;

    updateItem(
      { id: selectedCityNote.id, body: data },
      {
        onSuccess: () => {
          closeModal();
        },
      }
    );
  };

  return (
    <>
      {/* Edit Modal */}
      <Modal
        isOpen={!!selectedCityNote}
        onClose={closeModal}
        title="تعديل ملاحظة المدينة"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <FormInput
            name="content"
            required
            label="ملاحظة المدينة"
            register={register("content", { required: "المحتوى مطلوب" })}
            error={errors.content}
          />

          <ReusableDynamicInputs
            label="الفنادق"
            name="hotels"
            control={control}
            register={register}
            showLink
          />
          <ReusableDynamicInputs
            label="المطاعم"
            name="restaurants"
            control={control}
            register={register}
            showLink
          />
          <ReusableDynamicInputs
            label="المعالم السياحية"
            name="attractions"
            control={control}
            register={register}
            showLink
          />

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 border rounded-lg"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-lg"
            >
              حفظ
            </button>
          </div>
        </form>
      </Modal>

      {/* City Notes List */}
      <div className="flex flex-col gap-10 max-w-6xl mx-auto p-6">
        <SectionHeader
          title="جميع ملاحظات المدن"
          description="عرض جميع ملاحظات المدن"
        />

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="ابحث عن مدينة، ملاحظة، فندق، أو مطعم..."
        />

        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCityNotes?.map((note: CityNote) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={note.id}
                className="relative bg-surface-elevated group border border-border-light/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:border-primary/30 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors" />

                {/* Actions */}
                <div className="absolute top-6 left-6 flex gap-2 z-10">
                  <button
                    onClick={() => openEditModal(note)}
                    className="p-3 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white transition-all shadow-sm"
                    title="تعديل"
                  >
                    <FaEdit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteItem(note.id)}
                    className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                    title="حذف"
                  >
                    <FaTrash className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="relative z-10 mb-6">
                  <h2 className="text-text font-black text-2xl group-hover:text-primary transition-colors mb-3">
                    {note.city.name}
                  </h2>
                  <div
                    className="text-text-muted font-medium leading-relaxed prose prose-sm max-w-none bg-surface/50 p-4 rounded-2xl border border-border-light/10"
                    dangerouslySetInnerHTML={{ __html: note.content }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                  {/* Hotels */}
                  {note.hotels?.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-primary uppercase tracking-wider">
                        <FaHotel className="text-lg" /> الفنادق
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {note.hotels.map((h, i) =>
                          h.link ? (
                            <a
                              key={i}
                              href={h.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all px-3 py-2 bg-primary/5 text-primary border border-primary/10 rounded-xl hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-xs font-bold"
                            >
                              {h.name} <FaExternalLinkAlt className="w-3 h-3" />
                            </a>
                          ) : (
                            <span
                              key={i}
                              className="break-all px-3 py-2 bg-primary/5 text-primary border border-primary/10 rounded-xl text-xs font-bold"
                            >
                              {h.name}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* Restaurants */}
                  {note.restaurants?.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-orange-500 uppercase tracking-wider">
                        <FaUtensils className="text-lg" /> المطاعم
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {note.restaurants.map((r, i) =>
                          r.link ? (
                            <a
                              key={i}
                              href={r.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all px-3 py-2 bg-orange-500/5 text-orange-500 border border-orange-500/10 rounded-xl hover:bg-orange-500 hover:text-white transition-all flex items-center gap-2 text-xs font-bold"
                            >
                              {r.name} <FaExternalLinkAlt className="w-3 h-3" />
                            </a>
                          ) : (
                            <span
                              key={i}
                              className="break-all px-3 py-2 bg-orange-500/5 text-orange-500 border border-orange-500/10 rounded-xl text-xs font-bold"
                            >
                              {r.name}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* Attractions */}
                  {note.attractions?.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-red-500 uppercase tracking-wider">
                        <FaMapMarkerAlt className="text-lg" /> المعالم
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {note.attractions.map((a, i) =>
                          a.link ? (
                            <a
                              key={i}
                              href={a.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="break-all px-3 py-2 bg-red-500/5 text-red-500 border border-red-500/10 rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center gap-2 text-xs font-bold"
                            >
                              {a.name} <FaExternalLinkAlt className="w-3 h-3" />
                            </a>
                          ) : (
                            <span
                              key={i}
                              className="break-all px-3 py-2 bg-red-500/5 text-red-500 border border-red-500/10 rounded-xl text-xs font-bold"
                            >
                              {a.name}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {(!filteredCityNotes || filteredCityNotes.length === 0) && (
          <div className="text-center py-24 bg-surface-elevated rounded-3xl border border-dashed border-border-light/50">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <HiSparkles className="text-primary w-12 h-12" />
            </div>
            <h3 className="text-2xl font-black text-text mb-3">
              {searchTerm
                ? `لم يتم العثور على نتائج للبحث عن "${searchTerm}"`
                : "لا توجد ملاحظات مدن بعد"}
            </h3>
            <p className="text-text-muted font-medium">
              {searchTerm
                ? "حاول البحث بكلمات أخرى"
                : "ستظهر ملاحظات المدن هنا بمجرد إضافتها"}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
