import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion, type Variants } from "framer-motion";
import { FaPlus, FaTimes, FaSpinner } from "react-icons/fa";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { usePackageDaysStore } from "../../../store/usePackageDaysStore";
import IncludesSevices from "./IncludesSevices";
import ExcludesSevices from "./ExcludesSevices";
import PackageServicesSubmitButton from "./PackageServicesSubmitButton";

interface PackageServicesProps {
  onSuccess: () => void;
}

interface FormValues {
  include: string[];
  exclude: string[];
}

export default function PackageServices({ onSuccess }: PackageServicesProps) {
  const { packageId } = usePackageDaysStore();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { updateItem: updatePackageService } = useCrud({
    endpoint: `/packages`,
    queryKey: "package-services",
    lastEndpoint: "services",
  });

  const { data: services, isLoading } = useCrud({
    endpoint: `/services`,
    queryKey: "services",
  });

  const { data: packageData } = useCrud({
    endpoint: packageId ? `/packages/${packageId}` : null,
    queryKey: ["package", packageId],
    enabled: !!packageId,
  });

  const { register, handleSubmit, watch, reset } = useForm<FormValues>({
    defaultValues: {
      include: [],
      exclude: [],
    },
  });

  useEffect(() => {
    if (packageData?.services) {
      const include = packageData.services
        .filter((s: { name: string }) => s.name === "INCLUDE")
        .map((s: { service: { id: string } }) => String(s.service.id));
      const exclude = packageData.services
        .filter((s: { name: string }) => s.name === "EXCLUDE")
        .map((s: { service: { id: string } }) => String(s.service.id));
      reset({ include, exclude });
    }
  }, [packageData, reset]);

  const includedServices = watch("include");
  const excludedServices = watch("exclude");

  const onSubmit = (data: FormValues) => {
    setIsSubmitting(true);
    updatePackageService(
      {
        id: packageId,
        body: data,
      },
      {
        onSuccess: () => {
          setIsSubmitting(false);
          onSuccess();
        },
        onError: () => {
          setIsSubmitting(false);
        },
      }
    );
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const checkboxVariants: Variants = {
    checked: {
      scale: [1, 1.2, 1],
      transition: { duration: 0.3 },
    },
    unchecked: {
      scale: 1,
    },
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-surface border border-border-light rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="p-6 flex items-center justify-center min-h-100">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              <FaSpinner className="w-12 h-12 text-primary mb-4" />
            </motion.div>
            <p className="text-text-secondary font-medium">
              جاري تحميل الخدمات...
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-surface border border-border-light rounded-2xl shadow-xl overflow-hidden"
    >
      {/* Decorative Header */}
      <div className="relative p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative z-10"
        >
          <SectionHeader
            title="الخدمات"
            description="اختر ما هو مشمول وغير مشمول في الباقة"
          />
        </motion.div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-10"
        >
          {/* INCLUDED SERVICES */}
          <motion.div variants={cardVariants} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 bg-linear-to-br from-primary to-green-500 rounded-full flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 180 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <FaPlus className="text-white w-5 h-5" />
              </motion.div>
              <h3 className="text-lg font-bold text-text">الخدمات المشمولة</h3>
            </div>
            <IncludesSevices
              register={register}
              includedServices={includedServices}
              excludedServices={excludedServices}
              services={services}
              containerVariants={containerVariants}
              cardVariants={cardVariants}
              checkboxVariants={checkboxVariants}
            />
          </motion.div>

          {/* EXCLUDED SERVICES */}
          <motion.div variants={cardVariants} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 bg-linear-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 180 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <FaTimes className="text-white w-5 h-5" />
              </motion.div>
              <h3 className="text-lg font-bold text-text">
                الخدمات غير المشمولة
              </h3>
            </div>
            <ExcludesSevices
              register={register}
              includedServices={includedServices}
              excludedServices={excludedServices}
              services={services}
              containerVariants={containerVariants}
              cardVariants={cardVariants}
              checkboxVariants={checkboxVariants}
            />
          </motion.div>
        </motion.div>

        <PackageServicesSubmitButton isSubmitting={isSubmitting} />
      </form>
    </motion.div>
  );
}
