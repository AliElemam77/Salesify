import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { FaSearch, FaTimes, FaCheck, FaFilePdf, FaBoxOpen } from "react-icons/fa";
import api from "../../../lib/axiosInstance";
import { useUserPackageStore } from "../store/useUserPackage";
import Button from "../../../shared/components/common/FormButton/Button";
import { toast } from "sonner";

import type { PackageData } from "../types/types";
import PDFViewerModal from "./PDFViewerModal";

interface PackageSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function PackageSelectionModal({ isOpen, onClose }: PackageSelectionModalProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedPreviewPdf, setSelectedPreviewPdf] = useState<{ url: string; id: string } | null>(null);
    const { setSelectedPackageId, selectedPackageId } = useUserPackageStore();
    const navigate = useNavigate();
    const currentPackageId = selectedPackageId;

    // Fetch Standard Packages
    const { data: packages, isLoading } = useQuery<PackageData[]>({
        queryKey: ["standard-packages"],
        queryFn: async () => {
            const response = await api.get("/packages/standard");
            return response.data.data;
        },
        enabled: isOpen,
    });

    const filteredPackages = (packages || []).filter((pkg) => {
        const nameMatch = pkg.package.name.toLowerCase().includes(searchQuery.toLowerCase());
        const cityMatch = pkg.package.cities.some(city =>
            city.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        const countryMatch = pkg.package.country.name.toLowerCase().includes(searchQuery.toLowerCase());
        return nameMatch || cityMatch || countryMatch;
    });

    const handleSelectPackage = (pkg: PackageData) => {
        setSelectedPackageId(pkg.package.packageId);
        toast.success(`تم اختيار الباقة: ${pkg?.package?.name}`);
        onClose();
        navigate("/user-create-package");
    };

    const handlePreviewPdf = (pkg: PackageData, e: React.MouseEvent) => {
        e.stopPropagation();
        const pdfUrl = `${import.meta.env.VITE_BASE_API_URL}/packages/${pkg.package.packageId}/preview`;
        setSelectedPreviewPdf({ url: pdfUrl, id: pkg.package.packageId });
    };

    const modalContent = (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative z-10 w-full max-w-4xl max-h-[85vh] bg-surface rounded-3xl shadow-2xl border border-white/10 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-border-light bg-surface-elevated flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-text mb-1">اختر باقة</h2>
                                <p className="text-text-muted text-sm">قم باختيار باقة للعمل عليها أو معاينتها</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full bg-surface-light text-text-muted hover:bg-red-500/10 hover:text-red-500 transition-colors"
                            >
                                <FaTimes className="text-xl" />
                            </button>
                        </div>

                        {/* Search Bar */}
                        <div className="p-4 border-b border-border-light bg-surface">
                            <div className="relative">
                                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted" />
                                <input
                                    type="text"
                                    placeholder="ابحث عن اسم الباقة..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pr-12 pl-4 py-3 bg-surface-light border border-border-light rounded-xl text-text placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                />
                            </div>
                        </div>

                        {/* Packages Grid */}
                        <div className="flex-1 overflow-y-auto p-6 bg-surface-light/50">
                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center h-40 gap-4">
                                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent" />
                                    <p className="text-text-muted font-medium">جاري تحميل الباقات...</p>
                                </div>
                            ) : filteredPackages?.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {filteredPackages?.map((pkg: PackageData) => (
                                        <motion.div
                                            key={pkg.package.packageId}
                                            layoutId={pkg.package.packageId}
                                            whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
                                            className={`group relative p-5 rounded-2xl border transition-all cursor-pointer bg-white ${currentPackageId === pkg.package.packageId
                                                ? "border-primary ring-1 ring-primary shadow-lg shadow-primary/10"
                                                : "border-border-light hover:border-primary/50"
                                                }`}
                                            onClick={() => handleSelectPackage(pkg)}
                                        >
                                            {/* Selection Indicator */}
                                            {currentPackageId === pkg.package.packageId && (
                                                <div className="absolute top-3 left-3 bg-primary text-white p-1 rounded-full shadow-lg">
                                                    <FaCheck className="text-xs" />
                                                </div>
                                            )}

                                            <div className="flex items-start justify-between mb-3">
                                                <div className="p-3 bg-primary/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                                    <FaBoxOpen className="text-xl" />
                                                </div>
                                                <button
                                                    onClick={(e) => handlePreviewPdf(pkg, e)}
                                                    className="p-2 text-text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                                    title="معاينة PDF"
                                                >
                                                    <FaFilePdf className="text-lg" />
                                                </button>
                                            </div>

                                            <h3 className="font-bold text-black text-lg mb-1 line-clamp-1">{pkg.package.name}</h3>

                                            <div className="flex flex-wrap gap-1 mb-2">
                                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                                                    {pkg.package.country.name}
                                                </span>
                                                {pkg.package.cities.map(city => (
                                                    <span key={city.id} className="text-[10px] font-medium px-2 py-0.5 rounded bg-surface-light text-text-muted">
                                                        {city.name}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="flex items-center gap-3 text-sm text-text-muted mb-4 border-t border-dashed border-border-light pt-3">
                                                <span className="bg-surface-light px-2 py-1 rounded-md flex items-center gap-1">
                                                    <span>{pkg.package.daysCount} أيام</span>
                                                </span>
                                                <span className="bg-surface-light px-2 py-1 rounded-md">
                                                    {pkg.package.numOfPersons} أشخاص
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex flex-col">
                                                    {pkg.package.oldPrice !== pkg.package.newPrice && (
                                                        <span className="text-xs text-text-muted line-through">${pkg.package.oldPrice}</span>
                                                    )}
                                                    <span className="text-lg font-bold text-primary">${pkg.package.newPrice}</span>
                                                </div>
                                            </div>

                                            <div className="w-full">
                                                <Button
                                                    text={currentPackageId === pkg.package.packageId ? "تم الاختيار" : "اختيار الباقة"}
                                                    isSubmitting={false}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleSelectPackage(pkg);
                                                    }}
                                                    className={`w-full py-2 text-sm ${currentPackageId === pkg.package.packageId
                                                        ? "bg-green-500 hover:bg-green-600 shadow-green-500/20"
                                                        : ""
                                                        }`}
                                                />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-40 text-text-muted">
                                    <FaBoxOpen className="text-4xl mb-4 opacity-20" />
                                    <p>لا توجد باقات متاحة</p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-border-light bg-surface-elevated flex justify-end">
                            <button
                                onClick={onClose}
                                className="px-6 py-2 rounded-xl text-text-muted hover:bg-surface-light transition-colors font-medium"
                            >
                                إغلاق
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Nested PDF Viewer Modal */}
            {selectedPreviewPdf && (
                <PDFViewerModal
                    isOpen={!!selectedPreviewPdf}
                    onClose={() => setSelectedPreviewPdf(null)}
                    pdfUrl={selectedPreviewPdf.url}
                />
            )}
        </AnimatePresence>
    );

    return createPortal(modalContent, document.body);
}
