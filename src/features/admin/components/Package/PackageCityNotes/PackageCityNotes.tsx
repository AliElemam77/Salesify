import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaSearch } from "react-icons/fa";

import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import ExistingNotes from "./ExistingNotes";
import ManualNotes from "./ManualNotes";

export interface FormValues {
  cityId: string;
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

interface PackageCityNotesProps {
  onSuccess: () => void;
}

export default function PackageCityNotes({ onSuccess }: PackageCityNotesProps) {
  const [mode, setMode] = useState<"manual" | "Existing">("manual");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<FormValues>({
    defaultValues: {
      cityId: "",
      content: "",
      hotels: [{ name: "", link: "", roomType: "", distance: "" }],
      restaurants: [{ name: "", link: "" }],
      attractions: [{ name: "", link: "" }],
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface border border-border-light rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-8 border-b border-border-light/50 bg-linear-to-r from-surface to-surface-hover/30">
        <SectionHeader
          title="ملاحظات المدن"
          description="قم بتكوين التفاصيل المخصصة لكل مدينة في باقتك"
        />

        {/* Mode Switcher */}
        <div className="flex p-1 bg-background rounded-2xl w-fit mt-6 border border-border-light/50">
          <button
            onClick={() => setMode("manual")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              mode === "manual"
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "text-text-muted hover:text-text-main"
            }`}
          >
            <FaPlus className="w-3.5 h-3.5" />
            إنشاء جديد
          </button>
          <button
            onClick={() => setMode("Existing")}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              mode === "Existing"
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "text-text-muted hover:text-text-main"
            }`}
          >
            <FaSearch className="w-3.5 h-3.5" />
            استخدام قالب
          </button>
        </div>
      </div>

      <div className="p-8">
        <AnimatePresence mode="wait">
          {mode === "Existing" ? (
            // existing notes
            <ExistingNotes reset={reset} setMode={setMode} />
          ) : (
            // manual form
            <ManualNotes
              register={register}
              handleSubmit={handleSubmit}
              control={control}
              errors={errors}
              onSuccess={onSuccess}
              reset={reset}
              watch={watch}
              isSubmitting={isSubmitting}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
