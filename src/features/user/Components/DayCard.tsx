import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FaGripLines, FaMapMarkerAlt, FaEdit, FaExchangeAlt } from "react-icons/fa";
import type { Control, UseFormRegister, UseFormSetValue } from "react-hook-form";
import { useWatch } from "react-hook-form";
import type { PackageDaysSchema } from "../../../shared/schemas/package.schema";
import TextEditor from "./TextEditor";
import { useState } from "react";
import TourSelectionModal from "./TourSelectionModal";
import { useUserPackageStore } from "../store/useUserPackage";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import type { Tour } from "../types/types";

interface DayCardProps {
    id: string;
    index: number;
    register: UseFormRegister<PackageDaysSchema>;
    control: Control<PackageDaysSchema>;
    setValue: UseFormSetValue<PackageDaysSchema>;
    isOverlay?: boolean;
    tourId?: string;
}

export default function DayCard({
    id,
    index,
    register,
    control,
    setValue,
    isOverlay,
}: DayCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const [isTourModalOpen, setIsTourModalOpen] = useState(false);
    const packageId = useUserPackageStore((state) => state.packageId);

    const day = useWatch({
        control,
        name: `days.${index}`,
    });

    const { data: tours } = useCrud({
        queryKey: ["tours", packageId ?? ""],
        endpoint: `/tours/package/${packageId}`,
        enabled: !!packageId,
    });

    if (!day) return null;

    const selectedTour = (day.type === "TOUR" && Array.isArray(tours)) ? tours.find((t: Tour) => t.id === day.tourId) : null;

    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
        zIndex: isDragging ? 50 : "auto",
        opacity: isDragging ? 0.3 : 1,
    };

    const overlayStyle = {
        transform: "scale(1.05)",
        zIndex: 100,
        boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    };

    const toggleType = () => {
        const newType = day.type === "TOUR" ? "CUSTOM" : "TOUR";
        setValue(`days.${index}.type`, newType);
        if (newType === "CUSTOM") {
            setValue(`days.${index}.customText`, "");
            setValue(`days.${index}.customDescription`, "");
        } else {
            setValue(`days.${index}.tourId`, "");
        }
    };

    return (
        <div
            ref={setNodeRef}
            style={isOverlay ? overlayStyle : style}
            className={`bg-white border rounded-3xl shadow-sm overflow-hidden flex flex-col h-full transition-all duration-300 ${isDragging ? "border-primary/50 shadow-2xl" : "border-gray-100"
                } ${isOverlay ? "border-primary ring-4 ring-primary/10" : "hover:border-gray-200 hover:shadow-md"}`}
        >
            {/* Header / Drag Handle */}
            <div className="bg-gray-50/50 p-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {!isOverlay && (
                        <div
                            {...attributes}
                            {...listeners}
                            className="cursor-grab active:cursor-grabbing p-2 hover:bg-white rounded-xl transition-all text-gray-400 hover:text-primary hover:shadow-sm"
                        >
                            <FaGripLines size={14} />
                        </div>
                    )}
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                                {index + 1}
                            </span>
                        </div>
                        <span className="text-sm font-bold text-gray-800">
                            {day.type === "TOUR" ? "رحلة سياحية" : "يوم مخصص"}
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={toggleType}
                    className="group flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-[11px] font-bold text-gray-600 hover:bg-primary hover:border-primary hover:text-white transition-all shadow-sm active:scale-95"
                >
                    <FaExchangeAlt size={10} className="group-hover:rotate-180 transition-transform duration-500" />
                    تحويل
                </button>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col min-h-0">
                {day.type === "CUSTOM" ? (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-2">وصف اليوم</label>
                            <textarea
                                {...register(`days.${index}.customText`)}
                                className="w-full p-4 bg-background/40 backdrop-blur-xl border border-white/10 rounded-2xl transition-all duration-300 outline-none text-sm min-h-24 resize-none placeholder:text-text-dim/40 focus:bg-background/80 focus:border-primary focus:ring-4 focus:ring-primary/5 shadow-sm"
                                placeholder="أدخل وصفاً مشوقاً لليوم..."
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-2">تفاصيل اليوم</label>
                            <div className="rounded-2xl border border-gray-100 overflow-hidden">
                                <TextEditor
                                    content={day?.customDescription}
                                    placeholder="ابدأ بكتابة التفاصيل هنا..."
                                    onUpdate={(html) => setValue(`days.${index}.customDescription`, html)}
                                />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col justify-center min-h-75">
                        {selectedTour ? (
                            <div className="group relative h-full flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-primary/30 transition-all">
                                <div className="aspect-16/10 overflow-hidden relative">
                                    <img
                                        src={selectedTour.photo}
                                        alt={selectedTour.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                    <div className="absolute bottom-4 left-4 right-4 text-white">
                                        <h4 className="font-black text-lg leading-tight line-clamp-2">{selectedTour.name}</h4>
                                    </div>
                                </div>
                                <div className="p-4 flex-1 flex flex-col">
                                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">
                                        {selectedTour.description}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setIsTourModalOpen(true)}
                                        className="mt-auto w-full flex items-center justify-center gap-2 py-2.5 bg-gray-50 text-gray-700 font-bold rounded-xl hover:bg-primary hover:text-white transition-all text-sm"
                                    >
                                        <FaEdit size={14} />
                                        تغيير الرحلة
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gray-50/50 p-8 rounded-2xl border-2 border-dashed border-gray-100 flex flex-col items-center text-center gap-6 group hover:border-primary/20 hover:bg-primary/5 transition-all">
                                <div className="w-16 h-16 bg-white shadow-sm text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all">
                                    <FaMapMarkerAlt size={24} />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-800">يرجى اختيار رحلة سياحية</h4>
                                    <p className="text-xs text-gray-400 mt-2 max-w-50 leading-relaxed">
                                        اختر من بين العديد من الرحلات السياحية المتوفرة لتضيفها ليومك
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsTourModalOpen(true)}
                                    className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-black rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
                                >
                                    <FaEdit size={14} />
                                    اختيار رحلة
                                </button>
                            </div>
                        )}

                        <TourSelectionModal
                            isOpen={isTourModalOpen}
                            onClose={() => setIsTourModalOpen(false)}
                            onSelect={(tourId) => setValue(`days.${index}.tourId`, tourId)}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
