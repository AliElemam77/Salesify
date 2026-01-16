import { motion } from "framer-motion";
import { FaCheckCircle, FaRocket, FaSpinner } from "react-icons/fa";

export default function PackageServicesSubmitButton({
  isSubmitting,
}: {
  isSubmitting: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="mt-8"
    >
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={!isSubmitting ? { scale: 1.05 } : {}}
        whileTap={!isSubmitting ? { scale: 0.95 } : {}}
        className="w-full bg-linear-to-r from-primary to-green-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {/* Animated background */}
        {!isSubmitting && (
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          />
        )}

        <span className="relative z-10 flex items-center gap-3">
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <FaSpinner className="w-5 h-5" />
              </motion.div>
              جاري الحفظ...
            </>
          ) : (
            <>
              <FaCheckCircle className="w-5 h-5" />
              حفظ والتالي
              <motion.div
                animate={{ x: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <FaRocket className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
              </motion.div>
            </>
          )}
        </span>
      </motion.button>
    </motion.div>
  );
}
