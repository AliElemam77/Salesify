import type { FieldError, Merge, UseFormRegisterReturn } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

interface Option {
  id: number | string;
  name: string;
}

interface CheckboxGroupProps {
  label: string;
  required: boolean;
  options: Option[];
  register: UseFormRegisterReturn;
  error?: Merge<FieldError, (FieldError | undefined)[]>;
  dir?: "rtl" | "ltr";
}

export default function CheckboxGroup({
  label,
  required,
  options,
  register,
  error,
  dir = "rtl",
}: CheckboxGroupProps) {
  return (
    <div className={`flex flex-col gap-3 w-full ${dir === "rtl" ? "text-right" : "text-left"}`} dir={dir}>
      <p className="text-sm font-bold text-text-secondary px-1">
        {label} {required && <span className="text-danger animate-pulse">*</span>}
      </p>

      <div
        className={`bg-surface/30 backdrop-blur-sm border rounded-3xl p-6 transition-all glass-effect
          ${error ? "border-danger/40 shadow-lg shadow-danger/5" : "border-border/40 shadow-sm shadow-black/10"}
        `}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-72 overflow-y-auto custom-scrollbar p-1">
          {options.map((option) => (
            <motion.label
              key={option.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex items-center gap-3 cursor-pointer p-4 border border-border/30 rounded-2xl transition-all duration-300 bg-surface/20 hover:bg-surface/40 hover:border-primary/40 glass-effect isolate"
            >
              <div className="relative z-10 flex items-center justify-center">
                <input
                  type="checkbox"
                  value={option.id}
                  {...register}
                  className="peer appearance-none w-5 h-5 border-2 border-border/50 rounded-lg checked:bg-primary checked:border-primary transition-all duration-300 cursor-pointer shadow-sm shadow-black/20"
                />
                <motion.svg
                  initial={false}
                  animate={{ scale: 1 }}
                  className="absolute w-3.5 h-3.5 text-background font-bold opacity-0 peer-checked:opacity-100 transition-all duration-300 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                </motion.svg>
              </div>
              <span className="relative z-10 text-sm font-bold text-text-secondary group-hover:text-text group-checked:text-primary transition-colors">{option.name}</span>

              {/* Background Glow on Hover/Focus */}
              <div className="absolute inset-0 rounded-2xl bg-primary/10 opacity-0 group-hover:opacity-100 blur-lg z-0 transition-opacity duration-300" />
            </motion.label>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs text-danger font-bold px-1"
          >
            {error.message?.toString()}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
