import { motion } from "framer-motion";
import { FaSpinner } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
import { usePackageDaysStore } from "../../../store/usePackageDaysStore";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import type { UseFormReset } from "react-hook-form";
import type { FormValues } from "./PackageCityNotes";

interface ExistingNotesProps {
  setMode: (mode: "manual" | "Existing") => void;
  reset: UseFormReset<FormValues>;
}
export default function ExistingNotes({ setMode, reset }: ExistingNotesProps) {
  const { packageId } = usePackageDaysStore();

  const { data: existingNotes, isLoading: loadingTemplates } = useCrud({
    endpoint: `city-notes/package/${packageId}`,
    queryKey: "existing-city-notes",
  });

  interface CityNote {
    cityId: string;
    id: string;
    city: { id: string; name: string };
    content: string;
    hotels: {
      name: string;
      link: string;
      roomType?: string;
      distance?: string;
    }[];
    restaurants: { name: string; link: string }[];
    attractions: { name: string; link: string }[];
  }
  const handleSelectTemplate = (note: CityNote) => {
    reset({
      cityId: note.cityId,
      content: note.content,
      hotels: note.hotels?.length
        ? note.hotels.map((h) => ({
            name: h.name,
            link: h.link || "",
            roomType: h.roomType || "",
            distance: h.distance || "",
          }))
        : [{ name: "", link: "", roomType: "", distance: "" }],
      restaurants: note.restaurants?.length
        ? note.restaurants.map((r) => ({
            name: r.name,
            link: r.link || "",
          }))
        : [{ name: "", link: "" }],
      attractions: note.attractions?.length
        ? note.attractions.map((a) => ({
            name: a.name,
            link: a.link || "",
          }))
        : [{ name: "", link: "" }],
    });
    setMode("manual");
  };
  return (
    <motion.div
      key="template-grid"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loadingTemplates ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-text-muted">
            <FaSpinner className="w-8 h-8 animate-spin mb-4 text-primary" />
            <p>جاري تحميل القوالب...</p>
          </div>
        ) : existingNotes && existingNotes.length > 0 ? (
          existingNotes.map((note: CityNote) => (
            <motion.div
              key={note.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectTemplate(note)}
              className="p-5 bg-background border border-border-light rounded-2xl cursor-pointer hover:border-primary transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                  {note.city?.name || "عام"}
                </span>
                <FaFileAlt className="text-text-dim group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm text-text-main line-clamp-2 font-medium">
                {note.content.replace(/<[^>]*>/g, "")}
              </p>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-background/50 rounded-3xl border-2 border-dashed border-border-light">
            <p className="text-text-muted">
              لم يتم العثور على قوالب لهذه الباقة.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
