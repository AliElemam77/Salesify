import { motion, type Variants } from "framer-motion";
import { FaRocket } from "react-icons/fa";
import { LuLoader } from "react-icons/lu";
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};
export default function GeneralSubmitButton({
  isSubmitting,
}: {
  isSubmitting: boolean;
}) {
  return (
    <motion.div variants={itemVariants}>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="disabled:opacity-50 w-full bg-linear-to-r from-primary to-green-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex items-center justify-center gap-3 group relative overflow-hidden"
        disabled={isSubmitting}
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-white/20"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.5 }}
        />

        <span className="relative z-10">
          {isSubmitting ? "يتم التحميل..." : "الخطوة التالية"}
        </span>
        <motion.div
          animate={{ x: [0, -5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="relative z-10"
        >
          {isSubmitting ? (
            <LuLoader className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300 animate-spin" />
          ) : (
            <FaRocket className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
          )}
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
