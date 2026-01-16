import GeneralInfoForm from "./GeneralInfoForm";
import { motion, type Variants } from "framer-motion";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";

interface Props {
  onSuccess: () => void;
}

export default function GeneralInfoSection({ onSuccess }: Props) {
  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-surface border border-border-light rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Decorative Header */}
      <div className="relative  p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative z-10"
        >
          <SectionHeader
            title="المعلومات العامة"
            description="املأ المعلومات العامة حول الباقة"
          />
        </motion.div>
      </div>

      {/* Form Content */}
      <GeneralInfoForm onSuccess={onSuccess} />
    </motion.div>
  );
}
