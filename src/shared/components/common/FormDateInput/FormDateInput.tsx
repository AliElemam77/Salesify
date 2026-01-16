import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { LuCalendarDays } from "react-icons/lu";

interface FormDateInputProps {
    label: string;
    name: string;
    register?: UseFormRegisterReturn;
    error?: FieldError;
    required: boolean;
    defaultValue?: string;
}

export default function FormDateInput({
    label,
    name,
    register,
    error,
    required = false,
    defaultValue,
}: FormDateInputProps) {
    return (
        <div className="flex flex-col gap-2 w-full text-right" dir="rtl">
            <label
                htmlFor={name}
                className="text-sm font-bold text-text-secondary flex items-center gap-1.5 px-1"
            >
                <LuCalendarDays className="text-primary/80" />
                {label}
                {required && <span className="text-danger animate-pulse">*</span>}
            </label>

            <motion.div
                className="relative group w-full isolate"
            >
                <input
                    id={name}
                    type="date"
                    {...register}
                    defaultValue={defaultValue}
                    className={`relative z-10 w-full px-5 py-4 bg-background/40 backdrop-blur-xl border rounded-2xl transition-all duration-300 outline-none text-text placeholder:text-text-dim/40
            glass-effect
            hover:bg-background/60
            focus:bg-background/80
            scheme-dark
            ${error
                            ? "border-danger/60 focus:border-danger focus:ring-0 shadow-lg shadow-danger/5"
                            : "border-white/10 focus:border-primary focus:ring-0 shadow-none hover:shadow-lg focus:shadow-2xl focus:shadow-primary/30 transition-shadow duration-300"
                        }
          `}
                />

                {/* Crisp Glow - triggers on focus and hover to prevent 'hidden' feeling */}
                <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-primary/30 to-secondary/30 opacity-0 group-hover:opacity-30 group-focus-within:opacity-100 blur-2xl z-0 transition-all duration-500" />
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
