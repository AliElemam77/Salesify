import { AnimatePresence, motion, type Variants } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import type { UseFormRegister } from "react-hook-form";
interface FormValues {
  include: string[];
  exclude: string[];
}
interface IncludesSevicesProps {
  register: UseFormRegister<FormValues>;
  includedServices: string[];
  excludedServices: string[];
  services: { id: string; name: string }[];
  containerVariants: Variants;
  cardVariants: Variants;
  checkboxVariants: Variants;
}

export default function IncludesSevices({
  register,
  includedServices,
  excludedServices,
  services,
  containerVariants,
  cardVariants,
  checkboxVariants,
}: IncludesSevicesProps) {
  return (
    <motion.div
      variants={containerVariants}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {services?.map((service: { id: string; name: string }) => {
        const isExcluded = excludedServices.includes(service.id);
        const isIncluded = includedServices.includes(service.id);

        return (
          <motion.label
            key={service.id}
            variants={cardVariants}
            whileHover={
              !isExcluded
                ? { y: -4, backgroundColor: "rgba(16, 185, 129, 0.08)" }
                : {}
            }
            whileTap={!isExcluded ? { y: -2 } : {}}
            className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden group ${
              isExcluded
                ? "border-border-light opacity-50 cursor-not-allowed bg-surface"
                : isIncluded
                ? "border-primary bg-primary/5 shadow-lg shadow-primary/20"
                : "border-border-light hover:border-primary hover:bg-primary/5 bg-background"
            }`}
          >
            {/* Animated background on hover */}
            {!isExcluded && (
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-primary/10 to-green-500/10"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            )}

            <motion.div
              animate={isIncluded ? "checked" : "unchecked"}
              variants={checkboxVariants}
              className="relative z-10"
            >
              <input
                type="checkbox"
                value={service.id}
                {...register("include")}
                disabled={isExcluded}
                className="accent-primary w-5 h-5 disabled:opacity-50 cursor-pointer"
              />
            </motion.div>
            <span
              className={`relative z-10 text-sm font-medium ${
                isIncluded ? "text-primary font-semibold" : "text-text"
              }`}
            >
              {service.name}
            </span>

            {/* Check indicator */}
            <AnimatePresence>
              {isIncluded && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="ml-auto relative z-10"
                >
                  <FaCheckCircle className="text-primary w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress indicator */}
            {isIncluded && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-primary via-green-500 to-primary origin-right"
              />
            )}
          </motion.label>
        );
      })}
    </motion.div>
  );
}
