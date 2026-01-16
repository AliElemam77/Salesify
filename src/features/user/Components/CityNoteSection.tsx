import { useState } from "react";
import type { Control, UseFormRegister, UseFormSetValue, FieldErrors } from "react-hook-form";
import { useWatch } from "react-hook-form";
import { FaCity, FaHotel, FaMapMarkerAlt, FaUtensils } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import TextEditor from "./TextEditor";
import type { PackageNotesSchema, CityNoteSchema } from "../../../shared/schemas/package.schema";
import FieldList from "./FieldList";

interface CityNoteSectionProps {
    index: number;
    cityName: string;
    control: Control<PackageNotesSchema>;
    register: UseFormRegister<PackageNotesSchema>;
    setValue: UseFormSetValue<PackageNotesSchema>;
    errors?: FieldErrors<CityNoteSchema>;
}

export default function CityNoteSection({ index, cityName, control, register, setValue, errors }: CityNoteSectionProps) {
    const [isOpen, setIsOpen] = useState(index === 0);
    const cityNote = useWatch({
        control,
        name: `cityNotes.${index}` as const,
    }) as CityNoteSchema | undefined;

    const addField = (type: 'hotels' | 'restaurants' | 'attractions') => {
        const current = cityNote?.[type] || [];
        setValue(`cityNotes.${index}.${type}`, [...current, { name: "", link: "", ...(type == 'hotels' ? { nights: 1, roomType: "", distance: "" } : {}) }]);
    };

    const removeField = (type: 'hotels' | 'restaurants' | 'attractions', itemIndex: number) => {
        const current = [...(cityNote?.[type] || [])];
        current.splice(itemIndex, 1);
        setValue(`cityNotes.${index}.${type}`, current);
    };

    return (
        <motion.div
            className={`bg-surface/40 border border-white/5 rounded-3xl overflow-hidden transition-all duration-300 ${isOpen ? 'ring-2 ring-primary/20 shadow-lg' : 'hover:bg-surface/60'}`}
        >
            {/* Accordion Header */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="p-6 flex items-center justify-between cursor-pointer select-none"
            >
                <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-surface text-text-secondary'}`}>
                        <FaCity />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-text">{cityName}</h3>
                        <p className="text-sm text-text-muted">
                            {cityNote?.hotels?.length || 0} فنادق • {cityNote?.restaurants?.length || 0} مطاعم • {cityNote?.attractions?.length || 0} معالم
                        </p>
                    </div>
                </div>

            </div>

            {/* Accordion Content */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 space-y-8 border-t border-white/5 mt-2">
                            {/* Editor */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-text-secondary">ملاحظات المدينة</label>
                                <div className="bg-black/20 rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-colors">
                                    <TextEditor
                                        content={cityNote?.content}
                                        placeholder={`اكتب تفاصيل وملاحظات عن ${cityName}...`}
                                        onUpdate={(html) => setValue(`cityNotes.${index}.content`, html)}
                                    />
                                </div>
                                {errors?.content && <p className="text-xs text-danger font-bold px-1">{errors.content.message}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FieldList
                                    title="الفنادق المقترحة"
                                    icon={<FaHotel />}
                                    items={cityNote?.hotels || []}
                                    onAdd={() => addField('hotels')}
                                    onRemove={(idx) => removeField('hotels', idx)}
                                    register={register}
                                    basePath={`cityNotes.${index}.hotels`}
                                    type="hotels"
                                    errors={errors?.hotels}
                                />
                                <FieldList
                                    title="المطاعم المميزة"
                                    icon={<FaUtensils />}
                                    items={cityNote?.restaurants || []}
                                    onAdd={() => addField('restaurants')}
                                    onRemove={(idx) => removeField('restaurants', idx)}
                                    register={register}
                                    basePath={`cityNotes.${index}.restaurants`}
                                    errors={errors?.restaurants}
                                />
                                <FieldList
                                    title="أهم المعالم"
                                    icon={<FaMapMarkerAlt />}
                                    items={cityNote?.attractions || []}
                                    onAdd={() => addField('attractions')}
                                    onRemove={(idx) => removeField('attractions', idx)}
                                    register={register}
                                    basePath={`cityNotes.${index}.attractions`}
                                    errors={errors?.attractions}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
