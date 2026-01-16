import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";

import { motion } from "framer-motion";
import DaysPerviewForm from "./DaysPerviewForm";

interface Props {
  onSuccess: () => void;
}

export default function DaysPreview({ onSuccess }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-surface border border-border-light rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Decorative Header */}
      <div className="relative p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative z-10"
        >
          <SectionHeader
            title="معاينة الأيام"
            description="حدد المحتوى لكل يوم"
          />
        </motion.div>
      </div>

      {/* Form Content */}
      <DaysPerviewForm onSuccess={() => onSuccess()} />
    </motion.div>
  );
}
