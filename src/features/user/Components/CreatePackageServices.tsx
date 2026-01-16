import { useState, useEffect, useImperativeHandle } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  FaCheck,
  FaSearch,
  FaInfoCircle,
  FaChevronRight,
  FaBoxOpen,
} from "react-icons/fa";
import { useUserPackageStore } from "../store/useUserPackage";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import ServiceCard, { type ServiceStatus } from "./ServiceCard";
import { motion, AnimatePresence } from "framer-motion";
import { RiListSettingsFill } from "react-icons/ri";
import FormInput from "../../../shared/components/common/FormInput/FormInput";
import Button from "../../../shared/components/common/FormButton/Button";
import { createPackageServicesSchema, type CreatePackageServicesSchema } from "../../../shared/schemas/package.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import DataLoadingSpinner from "../../../shared/components/common/Loader/DataLoadingSpinner";

interface Service {
  id: string;
  name: string;
  description?: string;
  price?: number;
}

export interface PackageService {
  id: string;
  packageId: string;
  serviceId?: string;
  service_id?: string;
  type: string;
}

interface ServiceForm {
  include: string[];
  exclude: string[];
}

export interface CreatePackageServicesHandle {
  submit: () => Promise<void>;
  trigger: () => Promise<boolean>;
}

interface CreatePackageServicesProps {
  isGrouped?: boolean;
  ref?: React.Ref<CreatePackageServicesHandle>;
}

export default function CreatePackageServices({ isGrouped, ref }: CreatePackageServicesProps) {
  const packageId = useUserPackageStore((state) => state.packageId);
  const selectedPackageId = useUserPackageStore((state) => state.selectedPackageId);
  const maxStep = useUserPackageStore((state) => state.maxStep);
  const setStep = useUserPackageStore((state) => state.setStep);
  const isPreviewed = useUserPackageStore((state) => state.isPreviewed);


  const { control, setValue, reset, getValues, handleSubmit, trigger, formState: { errors } } =
    useForm<CreatePackageServicesSchema>({
      resolver: zodResolver(createPackageServicesSchema),
      defaultValues: {
        include: [],
        exclude: [],
      },
      mode: "onChange",
    });


  const include = useWatch({ control, name: "include" }) || [];
  const exclude = useWatch({ control, name: "exclude" }) || [];

  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all available services
  const { data: allServices, isLoading: isLoadingAll } = useCrud<Service[]>({
    queryKey: "all-services",
    endpoint: "/services",
  });

  const isUsingTemplate = !!selectedPackageId && !isPreviewed && maxStep == 3;
  const fetchId = isUsingTemplate ? selectedPackageId : packageId;
  const { data: packageServices, isLoading: isLoadingPackage, refetch } = useCrud<
    PackageService[]
  >({
    queryKey: ["packages", "services", fetchId!],
    endpoint: `/services/package/${fetchId}`,
    enabled: !!fetchId,
  });

  const { updateItem: saveServices, updating } = useCrud({
    queryKey: ["packages", "services", fetchId!],
    endpoint: "/packages",
    lastEndpoint: "services",
  });

  useEffect(() => {
    if (!fetchId || isLoadingPackage) return;

    if (Array.isArray(packageServices) && packageServices.length > 0) {
      const includedIds = packageServices
        .filter((s: PackageService) => s.type?.toLowerCase().trim() === "included")
        .map((s: PackageService) => (s.serviceId || s.service_id || s.id)?.toString())
        .filter((id): id is string => !!id);

      const excludedIds = packageServices
        .filter((s: PackageService) => s.type?.toLowerCase().trim() === "excluded")
        .map((s: PackageService) => (s.serviceId || s.service_id || s.id)?.toString())
        .filter((id): id is string => !!id);

      reset({
        include: includedIds,
        exclude: excludedIds,
      });
      return;
    }
  }, [fetchId, packageServices, reset, isLoadingPackage]);


  useEffect(() => {
    if (!fetchId) return;
    return () => {
      refetch()
    }
  }, [refetch, fetchId])

  const toggleStatus = (serviceId: string, status: ServiceStatus) => {
    const currentInclude = getValues("include");
    const currentExclude = getValues("exclude");

    if (status === "included") {
      const isCurrentlyIncluded = currentInclude.includes(serviceId);
      if (isCurrentlyIncluded) {
        setValue(
          "include",
          currentInclude.filter((id) => id !== serviceId),
          { shouldValidate: true, shouldDirty: true }
        );
      } else {
        setValue("include", [...currentInclude, serviceId], { shouldValidate: true, shouldDirty: true });
        setValue(
          "exclude",
          currentExclude.filter((id) => id !== serviceId),
          { shouldValidate: true, shouldDirty: true }
        );
      }
    } else if (status === "excluded") {
      const isCurrentlyExcluded = currentExclude.includes(serviceId);
      if (isCurrentlyExcluded) {
        setValue(
          "exclude",
          currentExclude.filter((id) => id !== serviceId),
          { shouldValidate: true, shouldDirty: true }
        );
      } else {
        setValue("exclude", [...currentExclude, serviceId], { shouldValidate: true, shouldDirty: true });
        setValue(
          "include",
          currentInclude.filter((id) => id !== serviceId),
          { shouldValidate: true, shouldDirty: true }
        );
      }
    }
  };

  const onSubmit = (data: ServiceForm) => {
    return new Promise<void>((resolve, reject) => {
      saveServices(
        {
          id: packageId!,
          body: {
            include: data.include,
            exclude: data.exclude,
          },
        },
        {
          onSuccess: () => {
            if (!isGrouped) {
              setStep(3);
              import("sonner").then(({ toast }) => {
                toast.success("تم حفظ الخدمات بنجاح");
              });
            }
            resolve();
          },
          onError: (err) => reject(err)
        }
      );
    });
  };

  useImperativeHandle(ref, () => ({
    submit: async () => {
      const isValid = await trigger();
      if (!isValid) {
        throw new Error("Validation failed");
      }
      const data = getValues();
      return onSubmit(data);
    },
    trigger: () => trigger(),
  }));

  const filteredServices =
    allServices?.filter(
      (s: Service) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.description?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const stats = {
    included: include.length,
    excluded: exclude.length,
  };

  if (isLoadingAll || isLoadingPackage) {
    return (
      <DataLoadingSpinner text="جاري تحميل الخدمات السحابية..." />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-5xl mx-auto space-y-6 md:space-y-8 px-4 md:px-0"
      dir="rtl"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="w-full bg-surface/40 backdrop-blur-xl p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-white/10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden relative glass-effect">
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mt-16 blur-3xl" />
          <div className="relative z-10 text-right">
            <h1 className="text-2xl md:text-3xl font-black text-text tracking-tight flex items-center justify-start gap-3">
              <RiListSettingsFill className="text-primary shrink-0" />
              إدارة خدمات البرنامج
            </h1>
            <p className="text-text-muted mt-2 flex items-center gap-2 text-sm md:text-base font-medium">
              <FaInfoCircle className="text-primary/70 shrink-0" />
              حدد الخدمات المشمولة وغير المشمولة في هذا الكتيب السياحي.
            </p>
          </div>

          <div className="flex items-center gap-3 md:gap-4 relative z-10 font-black self-end md:self-center">
            <div className="bg-green-500/10 px-4 md:px-6 py-2 md:py-3 rounded-2xl border border-green-500/20 flex flex-col items-center min-w-20 md:min-w-24 backdrop-blur-md">
              <span className="text-green-500 text-xl md:text-2xl leading-none">
                {stats.included}
              </span>
              <span className="text-green-500/80 text-[9px] md:text-[10px] uppercase tracking-wider mt-1">
                مشمول
              </span>
            </div>
            <div className="bg-red-500/10 px-4 md:px-6 py-2 md:py-3 rounded-2xl border border-red-500/20 flex flex-col items-center min-w-20 md:min-w-24 backdrop-blur-md">
              <span className="text-red-500 text-xl md:text-2xl leading-none">
                {stats.excluded}
              </span>
              <span className="text-red-500/80 text-[9px] md:text-[10px] uppercase tracking-wider mt-1">
                مستبعد
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <FormInput
        label=""
        name="search-services"
        placeholder="ابحث عن خدمة محددة، فندق، أو ميزة..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        required={false}
        icon={<FaSearch />}
      />

      {/* Services Grid */}
      <AnimatePresence mode="popLayout">
        {filteredServices.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            {filteredServices.map((service: Service) => {
              const status: ServiceStatus = include.includes(service.id)
                ? "included"
                : exclude.includes(service.id)
                  ? "excluded"
                  : "none";
              return (
                <ServiceCard
                  key={service.id}
                  service={service}
                  status={status}
                  onToggle={(id, status) => toggleStatus(id, status)}
                />
              );
            })}

          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface/20 backdrop-blur-sm rounded-3xl md:rounded-[3rem] p-12 md:p-24 text-center border-2 border-dashed border-white/10 glass-effect"
          >
            <FaBoxOpen className="text-5xl md:text-7xl text-text-dim/30 mx-auto mb-6" />
            <h3 className="text-xl md:text-2xl font-black text-text-secondary">
              لم يتم العثور على خدمات
            </h3>
            <p className="text-text-dim text-base md:text-lg mt-2">
              جرب البحث بكلمات مختلفة أو تحقق من اتصالك
            </p>
          </motion.div>
        )}
        <p className="text-red-500/80 text-[9px] md:text-[10px] uppercase tracking-wider mt-1">
          {errors.include?.message}
        </p>
        <p className="text-red-500/80 text-[9px] md:text-[10px] uppercase tracking-wider mt-1">
          {errors.exclude?.message}
        </p>
      </AnimatePresence>

      {/* Sticky Navigation Footer - Only if not grouped */}
      {!isGrouped && (
        <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none">
          <div className="max-w-7xl mx-auto flex flex-row gap-3 pointer-events-auto">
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
              isSubmitting={updating}
              onClick={handleSubmit(onSubmit)}
              type="button"
              Icon={FaCheck}
              text="حفظ والمتابعة"
              submitText="جاري الحفظ..."
              className="flex-1 mt-0"
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
