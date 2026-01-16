import { useState } from "react";
import Modal from "../../../shared/components/common/Modal/Modal";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import { motion } from "framer-motion";
import { useUserPackageStore } from "../store/useUserPackage";
import { FaMapMarkerAlt, FaPlus, FaSearch } from "react-icons/fa";
import FormInput from "../../../shared/components/common/FormInput/FormInput";

interface Tour {
    id: string;
    name: string;
    description: string;
    photo: string;
    cityId: string;
}

interface TourSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (tourId: string) => void;
}

export default function TourSelectionModal({
    isOpen,
    onClose,
    onSelect,
}: TourSelectionModalProps) {
    const [search, setSearch] = useState("");
    const packageId = useUserPackageStore((state) => state.packageId);

    const { data: tours, isLoading } = useCrud<Tour[]>({
        queryKey: ["tours", packageId ?? "", search],
        endpoint: `/tours/package/${packageId}`,
        enabled: isOpen && !!packageId,
    });

    const displayedTours = Array.isArray(tours) ? tours.filter(t =>
        t.name?.toLowerCase().includes(search.toLowerCase()) ||
        t.description?.toLowerCase().includes(search.toLowerCase())
    ) : [];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="اختر رحلة سياحية">
            <div className="space-y-4">
                <FormInput
                    label=""
                    name="search"
                    placeholder="ابحث عن رحلة..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    required={false}
                    icon={<FaSearch />}
                />

                <div className="max-h-100 overflow-y-auto space-y-2 pr-2">
                    {isLoading ? (
                        <div className="text-center p-4">جاري التحميل...</div>
                    ) : (
                        displayedTours?.map((tour: Tour) => (
                            <motion.div
                                key={tour.id}
                                whileHover={{ x: -8, backgroundColor: "rgba(var(--color-primary-rgb), 0.05)" }}
                                whileTap={{ x: -4 }}
                                onClick={() => {
                                    onSelect(tour.id);
                                    onClose();
                                }}
                                className="group flex items-center gap-4 p-3 border border-gray-100 rounded-2xl hover:bg-primary/5 hover:border-primary/20 cursor-pointer transition-all"
                            >
                                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-inner shrink-0 bg-gray-100">
                                    {tour.photo ? (
                                        <img src={tour.photo} alt={tour.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                                            <FaMapMarkerAlt />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-black text-gray-800 group-hover:text-primary transition-colors truncate">
                                        {tour.name}
                                    </h3>
                                    <p className="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                                        {tour.description}
                                    </p>
                                </div>
                                <div className="p-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    <FaPlus size={14} />
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </Modal>
    );
}
