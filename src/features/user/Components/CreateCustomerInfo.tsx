import { useForm } from "react-hook-form";
import FormInput from "../../../shared/components/common/FormInput/FormInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUserPackageStore } from "../store/useUserPackage";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import {
  createCustomerInfoSchema,
  type CreateCustomerInfoSchema,
} from "../../../shared/schemas/package.schema";
import type { PackageCustomerInfo } from "../types/types";
import { motion, type Variants } from "framer-motion";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaChevronRight,
  FaChevronLeft,
  FaInfoCircle,
} from "react-icons/fa";
import { useEffect, useImperativeHandle } from "react";
import DataLoadingSpinner from "../../../shared/components/common/Loader/DataLoadingSpinner";

export interface CreateCustomerInfoHandle {
  submit: (overridePackageId?: string) => Promise<void>;
  trigger: () => Promise<boolean>;
}

interface CreateCustomerInfoProps {
  isGrouped?: boolean;
  ref?: React.Ref<CreateCustomerInfoHandle>;
}

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function CreateCustomerInfo({ isGrouped, ref }: CreateCustomerInfoProps) {
  const {
    register,
    reset,
    handleSubmit,
    trigger,
    unregister,
    formState: { errors, isSubmitting },
  } = useForm<CreateCustomerInfoSchema>({
    resolver: zodResolver(createCustomerInfoSchema),
    mode: "onChange",
  });
  const packageId = useUserPackageStore((state) => state.packageId);
  const setStep = useUserPackageStore((state) => state.setStep);
  const setClientName = useUserPackageStore((state) => state.setClientName);
  const maxStep = useUserPackageStore((state) => state.maxStep);
  const selectedPackageId = useUserPackageStore((state) => state.selectedPackageId);

  const { updateItem: createCustomerInfo } = useCrud({
    queryKey: ["packages", packageId!],
    endpoint: `/packages`,
    lastEndpoint: "customer",
  });

  const { data: customerInfo, isLoading: isLoadingCustomer } = useCrud<PackageCustomerInfo>({
    queryKey: ["packages", packageId!, "client"],
    endpoint: `/packages/client/package/${packageId}`,
    enabled: !!packageId,
  });

  const handleSubmitForm = async (data: CreateCustomerInfoSchema, overrideId?: string) => {
    const targetId = overrideId || packageId;
    if (!targetId) throw new Error("No package ID");
    const payload = { ...data };

    if (!payload.customerEmail) {
      delete payload.customerEmail;
      unregister("customerEmail");
    }

    if (!payload.customerPhone) {
      delete payload.customerPhone;
      unregister("customerPhone");
    }

    await createCustomerInfo(
      { id: targetId, body: payload },
      {
        onSuccess: () => {
          setClientName(data.customerName);
          if (!isGrouped) setStep(2);
        },
      }
    );
  };

  useImperativeHandle(ref, () => ({
    submit: async (overridePackageId?: string) => {
      const isValid = await trigger();
      if (!isValid) {
        throw new Error("Validation failed");
      }
      return handleSubmit((data) => handleSubmitForm(data, overridePackageId))();
    },
    trigger: () => trigger(),
  }));

  useEffect(() => {
    if (packageId && customerInfo) {
      reset({
        customerName: customerInfo.clientName || "",
        customerPhone: customerInfo.clientPhone || "",
        customerEmail: customerInfo.clientEmail || "",
      });
      setClientName(customerInfo.clientName || "");
      return;
    }

    // Step 1 doesn't usually have data in templates, but we'll leave this hook for consistency
  }, [packageId, customerInfo, reset, selectedPackageId, maxStep, setClientName]);

  if (isLoadingCustomer) {
    return <DataLoadingSpinner text="جاري تحميل بيانات العميل..." />;
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="max-w-5xl mx-auto space-y-6 md:space-y-8  px-4 md:px-0"
      dir="rtl"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Header Section */}
        <div className="w-full bg-surface/40 backdrop-blur-xl p-3 md:p-4 rounded-2xl border border-white/10 shadow-lg relative overflow-hidden glass-effect">
          <div className="absolute top-0 left-0 w-24 h-24 bg-secondary/10 rounded-full -ml-12 -mt-12 blur-2xl" />
          <div className="relative z-10 text-right">
            <h1 className="text-lg md:text-xl font-bold text-text tracking-tight flex items-center gap-2">
              <FaUser className="text-primary shrink-0 text-lg" />
              معلومات العميل
            </h1>
            <p className="text-text-muted mt-1 flex items-center gap-2 text-xs md:text-sm font-medium">
              <FaInfoCircle className="text-primary/70 shrink-0 text-xs" />
              يرجى تزويدنا بتفاصيل الاتصال بالعميل للتنسيق والمتابعة.
            </p>
          </div>
        </div>
      </div>
      <form
        onSubmit={handleSubmit((data) => handleSubmitForm(data), (errors) => {
          const firstError = Object.values(errors)[0];
          if (firstError) {
            import("sonner").then(({ toast }) => {
              toast.error(
                (firstError.message as string) ||
                "الرجاء التأكد من جميع الحقول المطلوبة"
              );
            });
          }
        })}
        className="space-y-6 md:space-y-8"
      >
        <div className="bg-surface/30 backdrop-blur-lg p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-white/5 shadow-lg glass-effect">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <div className="md:col-span-2">
              <FormInput
                label="اسم العميل الكامل"
                name="customerName"
                icon={<FaUser className="w-3 text-primary/60" />}
                placeholder="ادخل اسم العميل"
                register={register("customerName")}
                required
                error={errors?.customerName}
              />
            </div>
            <FormInput
              label="رقم الهاتف"
              name="customerPhone"
              icon={<FaPhone className="w-3 text-primary/60 rotate-90" />}
              placeholder="+966 50 000 0000"
              register={register("customerPhone")}
              required={false}
              error={errors?.customerPhone}
            />
            <FormInput
              label="البريد الالكتروني (اختياري)"
              name="customerEmail"
              icon={<FaEnvelope className="w-3 text-primary/60" />}
              placeholder="example@mail.com"
              register={register("customerEmail")}
              required={false}
              error={errors?.customerEmail}
            />
          </div>
        </div>

        {/* Sticky Footer Navigation - Only if not grouped */}
        {!isGrouped && (
          <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none">
            <div className="max-w-4xl mx-auto flex flex-row gap-3 pointer-events-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setStep(0)}
                className="w-1/3 md:w-auto bg-surface/60 backdrop-blur-md text-text-secondary font-bold px-6 md:px-8 py-4 rounded-2xl border border-white/10 flex items-center justify-center gap-2 md:gap-3 transition-all hover:text-text shrink-0"
              >
                <FaChevronRight className="text-xs md:text-sm" />
                <span className="text-sm md:text-base">السابق</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex-1 bg-primary text-background font-black px-8 md:px-12 py-4 rounded-2xl shadow-glow transition-all flex items-center justify-center gap-2 md:gap-3 disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin w-5 h-5 border-2 border-background/30 border-t-background rounded-full" />
                    جاري الحفظ...
                  </>
                ) : (
                  <>
                    <span className="text-sm md:text-base">الخطوة التالية</span>
                    <FaChevronLeft className="text-xs md:text-sm" />
                  </>
                )}
              </motion.button>
            </div>
          </div>
        )}
      </form>
    </motion.div>
  );
}
