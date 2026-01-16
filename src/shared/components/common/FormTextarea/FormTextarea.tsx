import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

interface FormTextareaProps {
    label: string;
    name: string;
    placeholder?: string;
    register?: UseFormRegisterReturn;
    error?: FieldError;
    required: boolean;
    defaultValue?: string;
    rows?: number;
    disabled?: boolean;
    icon?: React.ReactNode;
}

export default function FormTextarea({
    label,
    name,
    placeholder,
    register,
    error,
    required = false,
    defaultValue,
    rows = 4,
    disabled = false,
    icon,
}: FormTextareaProps) {
    return (
        <div className="flex flex-col gap-2 w-full">
            <label
                htmlFor={name}
                className="text-sm font-bold text-text-secondary flex items-center gap-1.5 px-1"
            >
                {label}
                {required && <span className="text-danger animate-pulse">*</span>}
            </label>

            <motion.div
                className="relative group w-full isolate"
            >
                <textarea
                    id={name}
                    placeholder={placeholder}
                    {...register}
                    defaultValue={defaultValue}
                    disabled={disabled}
                    rows={rows}
                    className={`relative z-10 w-full px-5 py-4 bg-background/40 backdrop-blur-xl border rounded-2xl transition-all duration-300 outline-none text-text placeholder:text-text-dim/40 resize-none
            glass-effect
            hover:bg-background/60
            focus:bg-background/80
            ${error
                            ? "border-danger/60 focus:border-danger focus:ring-0 shadow-lg shadow-danger/5"
                            : "border-white/10 focus:border-primary focus:ring-0 shadow-none hover:shadow-lg focus:shadow-2xl focus:shadow-primary/30 transition-shadow duration-300"
                        }
            ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-text"}
          `}
                />

                {icon && (
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        {icon}
                    </div>
                )}

                {/* Crisp Glow - triggers on focus and hover to prevent 'hidden' feeling */}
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
