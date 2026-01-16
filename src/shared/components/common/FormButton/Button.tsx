import type { IconType } from "react-icons/lib";
import { motion, AnimatePresence } from "framer-motion";
import type { MouseEventHandler } from "react";

interface ButtonProps {
  isSubmitting: boolean;
  Icon?: IconType;
  text: string;
  submitText?: string;
  className?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "submit" | "button" | "reset";
}

export default function Button({
  isSubmitting,
  Icon,
  text,
  submitText,
  className = "",
  disabled = false,
  onClick,
  type = "submit",
}: ButtonProps) {
  const isDisabled = isSubmitting || disabled;

  return (
    <motion.button
      whileHover={!isDisabled ? { scale: 1.02, y: -2 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`relative w-full py-4 px-8 mt-4 rounded-2xl font-bold text-white overflow-hidden transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group shadow-xl hover:shadow-primary/20 ${className}`}
    >
      {/* Dynamic Background with Glow */}
      <div className="absolute inset-0 bg-linear-to-r from-primary via-primary-light to-secondary transition-transform duration-700 group-hover:scale-110" />

      {/* Animated Shine Sweep */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex items-center justify-center gap-3 text-lg">
        <AnimatePresence mode="wait">
          {isSubmitting ? (
            <motion.div
              key="submitting"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-3"
            >
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span className="tracking-wide">{submitText}</span>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2"
            >
              <span className="tracking-wide">{text}</span>
              <motion.div
                animate={
                  isSubmitting
                    ? {}
                    : {
                        x: [0, -4, 0],
                        transition: {
                          repeat: Infinity,
                          duration: 1.5,
                          ease: "easeInOut",
                        },
                      }
                }
              >
                {Icon && <Icon className="text-xl" />}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.button>
  );
}
