import { useRef, useState } from "react";
import CreatePackageForm, {
  type CreatePackageFormHandle,
} from "./CreatePackageForm";
import CreateCustomerInfo, {
  type CreateCustomerInfoHandle,
} from "./CreateCustomerInfo";
import { useUserPackageStore } from "../store/useUserPackage";
import Button from "../../../shared/components/common/FormButton/Button";
import { FaChevronLeft } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CreateBasicInfoStep() {
  const formRef = useRef<CreatePackageFormHandle>(null);
  const customerRef = useRef<CreateCustomerInfoHandle>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const setStep = useUserPackageStore((state) => state.setStep);

  const handleNext = async () => {
    setIsSubmitting(true);
    try {
      const isPackageValid = await formRef.current?.trigger();

      const isCustomerValid = await customerRef.current?.trigger();
      if (!isCustomerValid || !isPackageValid) return;

      const packageId = await formRef.current?.submit();

      if (!packageId) return;
      await customerRef.current?.submit(packageId);

      setStep(1);
      import("sonner").then(({ toast }) => {
        toast.success("تم حفظ البيانات الأساسية بنجاح");
      });
    } catch (error) {
      console.error("Error in combined step:", error);
      import("sonner").then(({ toast }) => {
        toast.error("حدث خطأ أثناء حفظ البيانات. يرجى التأكد من صحة المدخلات.");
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
        {/* Package Form Section */}
        <div>
          <CreatePackageForm ref={formRef} isGrouped={true} />
        </div>

        {/* Elegant Divider */}
        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-3 bg-surface/50 text-text-muted text-xs font-medium">
              معلومات العميل
            </span>
          </div>
        </div>

        {/* Customer Info Section */}
        <div>
          <CreateCustomerInfo ref={customerRef} isGrouped={true} />
        </div>
      </motion.div>

      {/* Main Navigation Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none"
      >
        <div className="max-w-4xl mx-auto pointer-events-auto flex justify-end">
          <Button
            onClick={handleNext}
            isSubmitting={isSubmitting}
            className="w-full md:w-auto min-w-50 shadow-2xl shadow-primary/20"
            text="التالي: الخطة اليومية"
            submitText="جاري الحفظ..."
            Icon={FaChevronLeft}
          />
        </div>
      </motion.div>

      {/* Spacer for fixed footer */}
      <div className="h-24" />
    </div>
  );
}
