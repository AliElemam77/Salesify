import type { UseFormRegister } from "react-hook-form";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { FaTimes } from "react-icons/fa";
interface FormValues {
  include: string[];
  exclude: string[];
}
interface ExcludesSevicesProps {
  register: UseFormRegister<FormValues>;
  includedServices: string[];
  excludedServices: string[];
  services: { id: string; name: string }[];
  containerVariants: Variants;
  cardVariants: Variants;
  checkboxVariants: Variants;
}

export default function ExcludesSevices({
  register,
  includedServices,
  excludedServices,
  services,
  containerVariants,
  cardVariants,
  checkboxVariants,
}: ExcludesSevicesProps) {
  return (
    <motion.div
      variants={containerVariants}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {services?.map((service: { id: string; name: string }) => {
        const isIncluded = includedServices.includes(service.id);
        const isExcluded = excludedServices.includes(service.id);

        return (
          <motion.label
            key={service.id}
            variants={cardVariants}
            whileHover={
              !isIncluded
                ? { y: -4, backgroundColor: "rgba(239, 68, 68, 0.08)" }
                : {}
            }
            whileTap={!isIncluded ? { y: -2 } : {}}
            className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden group ${
              isIncluded
                ? "border-border-light opacity-50 cursor-not-allowed bg-surface"
                : isExcluded
                ? "border-red-500 bg-red-50 shadow-lg shadow-red-500/20"
                : "border-border-light hover:border-red-400 hover:bg-red-50 bg-background"
            }`}
          >
            {/* Animated background on hover */}
            {!isIncluded && (
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-red-500/10 to-red-600/10"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            )}

            <motion.div
              animate={isExcluded ? "checked" : "unchecked"}
              variants={checkboxVariants}
              className="relative z-10"
            >
              <input
                type="checkbox"
                value={service.id}
                {...register("exclude")}
                disabled={isIncluded}
                className="accent-red-500 w-5 h-5 disabled:opacity-50 cursor-pointer"
              />
            </motion.div>
            <span
              className={`relative z-10 text-sm font-medium ${
                isExcluded ? "text-red-600 font-semibold" : "text-text"
              }`}
            >
              {service.name}
            </span>

            {/* X indicator */}
            <AnimatePresence>
              {isExcluded && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="ml-auto relative z-10"
                >
                  <FaTimes className="text-red-500 w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress indicator */}
            {isExcluded && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-red-500 via-red-600 to-red-500 origin-right"
              />
            )}
          </motion.label>
        );
      })}
    </motion.div>
  );
}
