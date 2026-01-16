import { useRef, useState } from "react";
import CreatePackageServices, { type CreatePackageServicesHandle } from "./CreatePackageServices";
import CreateGeneralNotes, { type CreateGeneralNotesHandle } from "./CreateGeneralNotes";
import { useUserPackageStore } from "../store/useUserPackage";
import Button from "../../../shared/components/common/FormButton/Button";
import { FaCheck, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CreateFinalStep() {
    const servicesRef = useRef<CreatePackageServicesHandle>(null);
    const notesRef = useRef<CreateGeneralNotesHandle>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const setStep = useUserPackageStore((state) => state.setStep);
    const navigate = useNavigate();
    const setIsPreviewed = useUserPackageStore((state) => state.setIsPreviewed);

    const handleFinish = async () => {
        setIsSubmitting(true);
        try {

            const isServicesValid = await servicesRef.current?.trigger();
            if (!isServicesValid) return;
            const isNotesValid = await notesRef.current?.trigger();
            if (!isNotesValid) return;

            const servicesPromise = servicesRef.current?.submit();
            const notesPromise = notesRef.current?.submit();

            await Promise.all([servicesPromise, notesPromise]);
            import("sonner").then(({ toast }) => {
                toast.success("تم حفظ جميع البيانات بنجاح");
            });
            setIsPreviewed(true);
            navigate('/user-create-package/preview');

        } catch (error) {
            console.error("Error in final step:", error);
            import("sonner").then(({ toast }) => {
                toast.error("حدث خطأ أثناء حفظ البيانات.");
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 md:px-0">
            {/* Unified Card Container */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-surface/30 backdrop-blur-lg p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5 shadow-xl glass-effect space-y-4"
            >
                {/* Services Section */}
                <div>
                    <CreatePackageServices ref={servicesRef} isGrouped={true} />
                </div>

                {/* Elegant Divider */}
                <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="px-3 bg-surface/50 text-text-muted text-xs font-medium">ملاحظات عامة</span>
                    </div>
                </div>

                {/* General Notes Section */}
                <div>
                    <CreateGeneralNotes ref={notesRef} isGrouped={true} />
                </div>
            </motion.div>

            {/* Main Navigation Button */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none"
            >
                <div className="max-w-7xl mx-auto pointer-events-auto flex justify-between gap-4">
                    <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-1/3 md:w-auto bg-surface/60 backdrop-blur-md text-text-secondary font-bold px-6 md:px-8 py-4 rounded-2xl border border-white/10 flex items-center justify-center gap-2 md:gap-3 transition-all hover:text-text shrink-0 group"
                    >
                        <FaChevronRight className="group-hover:translate-x-1 transition-transform text-xs md:text-sm" />
                        <span className="text-sm md:text-base">السابق</span>
                    </motion.button>

                    <Button
                        onClick={handleFinish}
                        isSubmitting={isSubmitting}
                        className="flex-1 shadow-2xl shadow-primary/20"
                        text="إنهاء ومعاينة"
                        submitText="جاري المعالجة..."
                        Icon={FaCheck}
                    />
                </div>
            </motion.div>

            {/* Spacer for fixed footer */}
            <div className="h-24" />
        </div>
    );
}
