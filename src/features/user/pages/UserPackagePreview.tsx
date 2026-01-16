import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useUserPackageStore } from "../store/useUserPackage";
import PDFSlider from "../components/PDFSlider";
import {
    FaCheck,
    FaRocket,
    FaFilePdf,
} from "react-icons/fa";
import Button from "../../../shared/components/common/FormButton/Button";
import { useNavigate } from "react-router-dom";
import PDFViewerModal from "../components/PDFViewerModal";
import api from "../../../lib/axiosInstance";

export default function UserPackagePreview() {
    const { clearPackage, packageId } = useUserPackageStore();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPage, setSelectedPage] = useState(1);
    const [isFinishing, setIsFinishing] = useState(false);
    const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
    const navigate = useNavigate();

    // Construct the PDF URL from backend
    const baseURL = import.meta.env.VITE_BASE_API_URL;
    const pdfUrl = `${baseURL}/packages/${packageId}/preview`;

    // useEffect(() => {
    //     return () => {
    //         clearPackage();
    //     };
    // }, [clearPackage]);

    const handleOpenFullView = (pageNumber: number) => {
        setSelectedPage(pageNumber);
        setIsModalOpen(true);
    };

    const handleFinishPackage = async () => {
        setIsFinishing(true);

        try {
            // Show success toast
            const { toast } = await import("sonner");
            toast.success("تم إنشاء البرنامج بنجاح!");

            // Wait a bit for the user to see the success message
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // Clear the local storage and reset the store
            clearPackage();

            // Navigate to dashboard or home
            navigate('/');

            toast.success("تم مسح البيانات المحلية");

        } catch {
            const { toast } = await import("sonner");
            toast.error("حدث خطأ أثناء إنهاء البرنامج");
        } finally {
            setIsFinishing(false);
        }
    };

    // Central PDF Fetching Logic
    const fetchPDF = useCallback(async () => {
        if (!packageId) return;

        try {
            const response = await api.get(pdfUrl, {
                responseType: "blob",
            });
            const url = URL.createObjectURL(response.data);
            setPdfBlobUrl((prev) => {
                if (prev) URL.revokeObjectURL(prev);
                return url;
            });
        } catch (err) {
            console.error("Failed to fetch PDF:", err);
        }
    }, [packageId, pdfUrl]);

    useEffect(() => {
        fetchPDF();
    }, [fetchPDF]);

    useEffect(() => {
        return () => {
            if (pdfBlobUrl) {
                URL.revokeObjectURL(pdfBlobUrl);
            }
        };
    }, [pdfBlobUrl]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto space-y-8 px-4 md:px-0 pt-8"
            dir="rtl"
        >
            {/* Header */}
            <header className="space-y-4 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="inline-flex items-center justify-center p-6 bg-linear-to-br from-primary/20 to-primary/10 rounded-3xl mb-4"
                >
                    <FaRocket className="text-primary text-5xl" />
                </motion.div>

                <h1 className="text-4xl md:text-5xl font-black text-text tracking-tight bg-linear-to-r from-primary via-text to-primary bg-clip-text text-transparent">
                    🎉 تهانينا! البرنامج جاهز
                </h1>

                <p className="text-text-muted font-medium text-lg max-w-2xl mx-auto leading-relaxed">
                    يمكنك الآن معاينة البرنامج النهائي. راجع جميع التفاصيل وتأكد من كل شيء
                    قبل الإنهاء.
                </p>
            </header>

            {/* Success Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {[
                    {
                        icon: FaCheck,
                        label: "معلومات العميل",
                        color: "from-green-500 to-emerald-500",
                    },
                    {
                        icon: FaCheck,
                        label: "الخطة اليومية",
                        color: "from-blue-500 to-cyan-500",
                    },
                    {
                        icon: FaCheck,
                        label: "الخدمات والملاحظات",
                        color: "from-purple-500 to-pink-500",
                    },
                ].map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className="bg-surface/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg"
                    >
                        <div className="flex items-center gap-4">
                            <div
                                className={`p-4 rounded-2xl bg-linear-to-br ${item.color} shadow-lg`}
                            >
                                <item.icon className="text-white text-xl" />
                            </div>
                            <div>
                                <p className="text-text font-bold text-lg">{item.label}</p>
                                <p className="text-text-muted text-sm">تم الحفظ بنجاح</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-surface/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden"
            >
                <PDFSlider
                    pdfUrl={pdfUrl}
                    initialBlobUrl={pdfBlobUrl}
                    onOpenFullView={handleOpenFullView}
                />
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-linear-to-br from-surface/80 to-surface/40 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl"
            >
                <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-2xl">
                                <FaFilePdf className="text-primary text-2xl" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-text">
                                    هل أنت راضٍ عن البرنامج؟
                                </h3>
                                <p className="text-text-muted text-sm">
                                    يمكنك إنهاء البرنامج والعودة للرئيسية
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Finish Button with Clear Storage */}
                        <Button
                            isSubmitting={isFinishing}
                            onClick={handleFinishPackage}
                            Icon={FaCheck}
                            text="إنهاء البرنامج"
                            submitText="جاري الإنهاء..."
                            className="shadow-xl shadow-green-500/20 bg-linear-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-none"
                        />

                        {/* View Full PDF Button */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleOpenFullView(1)}
                            className="bg-linear-to-r from-primary to-primary/80 text-white font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/30 transition-all hover:shadow-2xl hover:shadow-primary/40"
                        >
                            <FaFilePdf className="text-xl" />
                            عرض البرنامج كاملاً
                        </motion.button>
                    </div>
                </div>
            </motion.div>

            {/* PDF Viewer Modal */}
            <PDFViewerModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                pdfUrl={pdfUrl}
                initialBlobUrl={pdfBlobUrl}
                initialPage={selectedPage}
            />
        </motion.div>
    );
}
