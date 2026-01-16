import { AnimatePresence, motion } from "framer-motion";
import type { UseFormRegister, Path, FieldErrors } from "react-hook-form";
import { FaLink, FaPlus, FaTrash } from "react-icons/fa";
import FormInput from "../../../shared/components/common/FormInput/FormInput";
import type { NoteItem } from "../types/types";
import type { PackageNotesSchema, NoteItemSchema, CityNoteSchema } from "../../../shared/schemas/package.schema";
import FormTextarea from "../../../shared/components/common/FormTextarea/FormTextarea";
import { IoIosInformationCircleOutline } from "react-icons/io";

interface FieldListProps {
    title: string;
    icon: React.ReactNode;
    items: NoteItemSchema[] | NoteItem[];
    onAdd: () => void;
    onRemove: (index: number) => void;
    register: UseFormRegister<PackageNotesSchema>;
    basePath: string;
    errors?: FieldErrors<CityNoteSchema>['hotels'];
    type?: string | undefined;
}

export default function FieldList({ title, icon, items, onAdd, onRemove, register, basePath, errors, type }: FieldListProps) {
    return (
        <div className="bg-surface/30 rounded-2xl p-4 border border-white/5 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-bold text-text flex items-center gap-2 text-sm">
                    <span className="text-primary">{icon}</span>
                    {title}
                </h4>
                <button
                    type="button"
                    onClick={onAdd}
                    className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-all"
                    title="إضافة عنصر"
                >
                    <FaPlus size={10} />
                </button>
            </div>

            <div className="space-y-2 flex-1 relative min-h-25">
                <AnimatePresence initial={false}>
                    {items.map((_, i: number) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0, scale: 0.9 }}
                            className="group relative bg-black/20 rounded-xl p-2 border border-white/5 hover:border-primary/30 transition-colors"
                        >
                            <div className="space-y-2">
                                <FormInput
                                    label="الاسم"
                                    icon={<IoIosInformationCircleOutline />}
                                    name={`${basePath}.${i}.name`}
                                    placeholder="الاسم"
                                    register={register(`${basePath}.${i}.name` as Path<PackageNotesSchema>)}
                                    required
                                    error={errors?.[i]?.name}
                                    className="bg-transparent px-2 text-sm border-none shadow-none focus:bg-transparent focus:ring-0"
                                />
                                <div className="border-t border-white/5 pt-1">
                                    <FormInput
                                        label="الرابط"
                                        name={`${basePath}.${i}.link`}
                                        placeholder="الرابط (اختياري)"
                                        register={register(`${basePath}.${i}.link` as Path<PackageNotesSchema>)}
                                        required
                                        error={errors?.[i]?.link}
                                        icon={<FaLink className="text-[10px] text-text-dim" />}
                                        className="bg-transparent py-1 text-xs border-none shadow-none focus:bg-transparent focus:ring-0 placeholder:text-text-dim/30"
                                    />
                                </div>

                                {
                                    type == "hotels" && (
                                        <div>
                                            <div>
                                                <FormInput
                                                    label="المسافة"
                                                    name={`${basePath}.${i}.distance`}
                                                    placeholder="المسافة"
                                                    register={register(`${basePath}.${i}.distance` as Path<PackageNotesSchema>)}
                                                    required={false}
                                                    error={errors?.[i]?.distance}
                                                    icon={<FaLink className="text-[10px] text-text-dim" />}
                                                    className="bg-transparent py-1 text-xs border-none shadow-none focus:bg-transparent focus:ring-0 placeholder:text-text-dim/30"
                                                />
                                            </div>
                                            <div>
                                                <FormTextarea
                                                    label="نوع الغرفة"
                                                    name={`${basePath}.${i}.roomType`}
                                                    placeholder="نوع الغرف"
                                                    register={register(`${basePath}.${i}.roomType` as Path<PackageNotesSchema>)}
                                                    required={false}
                                                    error={errors?.[i]?.roomType}
                                                    icon={<FaLink className="text-[10px] text-text-dim" />}
                                                />
                                            </div>
                                            <div>
                                                <FormInput
                                                    label="عدد الليالي"
                                                    name={`${basePath}.${i}.nights`}
                                                    type="number"
                                                    placeholder="عدد الليالي"
                                                    register={register(`${basePath}.${i}.nights` as Path<PackageNotesSchema>, { valueAsNumber: true })}
                                                    required={false}
                                                    error={errors?.[i]?.nights}
                                                    icon={<FaLink className="text-[10px] text-text-dim" />}
                                                    className="bg-transparent py-1 text-xs border-none shadow-none focus:bg-transparent focus:ring-0 placeholder:text-text-dim/30"
                                                />
                                            </div>
                                        </div>
                                    )
                                }

                            </div>

                            <button
                                type="button"
                                onClick={() => onRemove(i)}
                                className="absolute -left-2 -top-2 w-6 h-6 bg-red-500 rounded-full text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-10 scale-75 hover:scale-100"
                            >
                                <FaTrash size={10} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {items.length === 0 && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-text-dim/20 pointer-events-none">
                        <div className="text-2xl mb-2 opacity-20">{icon}</div>
                        <p className="text-xs">لا توجد عناصر</p>
                    </div>
                )}
            </div>
        </div>
    );
}
