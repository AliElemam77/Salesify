import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

interface Option {
  label: string;
  value: string | number;
}

interface FormSelectProps {
  label: string;
  name: string;
  options: Option[];
  placeholder?: string;
  register?: UseFormRegisterReturn;
  error?: FieldError;
  required?: boolean;
  disabled?: boolean;
  defaultValue?: string | number;
  icon?: React.ReactNode;
}

export default function FormSelect({
  label,
  name,
  options,
  placeholder,
  register,
  error,
  disabled = false,
  required = false,
  defaultValue,
  icon,
}: FormSelectProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label
        htmlFor={name}
        className="text-sm font-bold text-text-secondary flex items-center gap-1.5 px-1"
      >
        {icon && <span className="text-primary/80">{icon}</span>}
        {label}
        {required && <span className="text-danger animate-pulse">*</span>}
      </label>

      <motion.div className="relative group w-full isolate">
        <select
          disabled={disabled}
          id={name}
          {...register}
          defaultValue={defaultValue}
          className={`relative z-10 w-full px-5 py-4 bg-background/40  backdrop-blur-xl border rounded-2xl transition-all duration-300 outline-none text-text appearance-none cursor-pointer
            glass-effect
            hover:bg-background/60
            focus:bg-background/80
            ${
              error
                ? "border-danger/60 focus:border-danger focus:ring-0 shadow-lg shadow-danger/5"
                : "border-white/10 focus:border-primary focus:ring-0 shadow-none hover:shadow-lg focus:shadow-2xl focus:shadow-primary/30 transition-shadow duration-300"
            }
            ${disabled ? "bg-background/10 opacity-40 cursor-not-allowed" : ""}
          `}
        >
          <option value="" className="bg-background text-text-dim/40 ">
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-background text-text"
            >
              {option.label}
            </option>
          ))}
        </select>

        {/* Custom arrow icon for the select */}
        <div className="absolute end-5 top-1/2 -translate-y-1/2 pointer-events-none text-text-dim/60 group-focus-within:text-primary transition-all duration-300 group-hover:translate-y-[-40%] z-20">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Elegant Animated Border Background (Glow) */}
        {!disabled && (
          <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-primary/30 to-secondary/30 opacity-0 group-hover:opacity-30 group-focus-within:opacity-100 blur-2xl z-0 transition-all duration-500" />
        )}
      </motion.div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs text-danger font-bold px-1"
          >
            {error.message}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
