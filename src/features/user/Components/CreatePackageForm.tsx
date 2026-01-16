import { useForm, useWatch, type Resolver } from "react-hook-form";
import type { City, Country, PackageBasicInfo } from "../types/types";
import CheckboxGroup from "../../../shared/components/common/FormCheckboxGroup/FormCheckboxGroup";
import FormInput from "../../../shared/components/common/FormInput/FormInput";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createPackageSchema,
  type CreatePackageSchema,
} from "../../../shared/schemas/package.schema";
import FormSelect from "../../../shared/components/common/FormSelect/FormSelect";
import FormDateInput from "../../../shared/components/common/FormDateInput/FormDateInput";
import { useUserPackageStore } from "../store/useUserPackage";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaUsers, FaTag, FaInfoCircle, FaChevronLeft } from "react-icons/fa";
import { RiFileList3Line } from "react-icons/ri";
import Button from "../../../shared/components/common/FormButton/Button";

import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import { useImperativeHandle } from "react";
import DataLoadingSpinner from "../../../shared/components/common/Loader/DataLoadingSpinner";

export interface CreatePackageFormHandle {
  submit: () => Promise<string>;
  trigger: () => Promise<boolean>;
}

interface CreatePackageFormProps {
  isGrouped?: boolean;
  ref?: React.Ref<CreatePackageFormHandle>;
}

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0 },
};

export default function CreatePackageForm({
  isGrouped,
  ref,
}: CreatePackageFormProps) {
  const setPackageId = useUserPackageStore((state) => state.setPackageId);
  const setStep = useUserPackageStore((state) => state.setStep);
  const step = useUserPackageStore((state) => state.step);
  const setDayCount = useUserPackageStore((state) => state.setDayCount);
  const setCities = useUserPackageStore((state) => state.setCities);
  const setPackageName = useUserPackageStore((state) => state.setPackageName);
  const packageId = useUserPackageStore((state) => state.packageId);
  const selectedPackageId = useUserPackageStore(
    (state) => state.selectedPackageId
  );
  const maxStep = useUserPackageStore((state) => state.maxStep);
  const [isDiscounted, setIsDiscounted] = useState<boolean>(false);
  const [includesChildren, setIncludesChildren] = useState<boolean>(false);
  const PACKAGE_TYPES: { label: string; value: string }[] = [
    { value: "GOLD", label: "باقة ذهبية" },
    { value: "DIAMOND", label: "باقة ماسية" },
    { value: "VIP", label: "باقة VIP" },
    { value: "ECONOMIC", label: "باقة اقتصادية" },
    { value: "SILVER", label: "باقة الفضية" },
  ];
  const {
    register,
    unregister,
    handleSubmit,
    reset,
    control,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<CreatePackageSchema>({
    resolver: zodResolver(createPackageSchema) as Resolver<CreatePackageSchema>,
    mode: "onChange",
  });

  const countryId = useWatch({
    control,
    name: "countryId",
  });

  const { data: countries } = useCrud({
    queryKey: "countries",
    endpoint: "/countries",
  });

  const { data: cities } = useCrud({
    queryKey: ["cities", countryId],
    endpoint: `/cities/country/${countryId}`,
    enabled: !!countryId && (step === 0 || maxStep === 0),
  });

  const { createItem: createPackage } = useCrud({
    queryKey: "packages",
    endpoint: "/packages",
  });

  const isUsingTemplate = !!selectedPackageId && maxStep <= 0;
  const fetchId = isUsingTemplate ? selectedPackageId : packageId;

  const { data: packageInfo, isLoading: isLoadingPackage } = useCrud<PackageBasicInfo>({
    queryKey: ["packages", fetchId!, "basic"],
    endpoint: `/packages/basic/package/${fetchId}`,
    enabled: !!fetchId && step == 0,
  });

  const { updateItem: updatePackage } = useCrud({
    queryKey: ["packages"],
    endpoint: `/packages`,
  });

  const handleSubmitForm = async (
    data: CreatePackageSchema
  ): Promise<string> => {
    const body = {
      ...data,
      cityIds: Array.isArray(data.cityIds) ? data.cityIds : [data.cityIds],
    };

    if (!includesChildren) {
      delete body.children;
    }

    return new Promise((resolve, reject) => {
      if (packageId) {
        updatePackage(
          {
            id: packageId,
            body,
          },
          {
            onSuccess: (res) => {
              setDayCount(data.daysCount);
              setPackageName(data.name);
              if (!isGrouped) setStep(1);
              setCities(res.data.cities);
              resolve(packageId);
            },
            onError: (err) => reject(err),
          }
        );
      } else {
        createPackage(body, {
          onSuccess: (res) => {
            const newId = res.data.packageId;
            setPackageId(newId);
            if (!isGrouped) setStep(1);
            setDayCount(data.daysCount);
            setPackageName(data.name);
            setCities(res.data.cityNames);
            resolve(newId);
          },
          onError: (err) => reject(err),
        });
      }
    });
  };

  useImperativeHandle(ref, () => ({
    submit: async () => {
      const isValid = await trigger();

      if (!isValid) {
        throw new Error("Validation failed");
      }
      const data = getValues();
      return handleSubmitForm(data);
    },
    trigger: () => trigger(),
  }));

  useEffect(() => {
    if (packageInfo) {
      reset({
        daysCount: packageInfo.daysCount || 0,
        countryId: packageInfo.country?.id || "",
        cityIds: packageInfo.cities?.map((city: City) => city.id) || [],
        name: packageInfo.name || "",
        oldPrice: packageInfo.oldPrice || 0,
        newPrice: packageInfo.newPrice || 0,
        numOfPersons: packageInfo.numOfPersons || 0,
        startDate: packageInfo.startDate?.split("T")?.[0] || "",
        packageType: packageInfo.packageType || "GOLD",
        children: packageInfo.children || 0,
      });
      setDayCount(packageInfo.daysCount || 0);
      setPackageName(packageInfo.name || "");
    }
  }, [packageInfo, reset, setDayCount, setPackageName]);

  useEffect(() => {
    if (!packageInfo) return;

    const hasDiscount = !!packageInfo.oldPrice;
    setIsDiscounted(hasDiscount);

    if (!hasDiscount) {
      unregister("oldPrice", { keepValue: false });
    }

    const hasChildren = !!packageInfo.children && packageInfo.children > 0;
    setIncludesChildren(hasChildren);

    if (!hasChildren) {
      unregister("children", { keepValue: false });
    }
  }, [packageInfo, unregister]);

  useEffect(() => {
    if (!includesChildren) {
      unregister("children", { keepValue: false });
    }
  }, [includesChildren, unregister]);

  if (isLoadingPackage) {
    return <DataLoadingSpinner text="جاري تحميل تفاصيل الباقة..." />;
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
        <div className="w-full bg-surface/40 backdrop-blur-xl p-3 md:p-4 rounded-2xl border border-white/10 shadow-lg relative overflow-hidden glass-effect">
          <div className="absolute top-0 left-0 w-24 h-24 bg-primary/10 rounded-full -ml-12 -mt-12 blur-2xl" />
          <div className="relative z-10">
            <h1 className="text-lg md:text-xl font-bold text-text tracking-tight flex items-center gap-2">
              <RiFileList3Line className="text-primary shrink-0 text-lg" />
              البيانات الأساسية للبرنامج
            </h1>
            <p className="text-text-muted mt-1 flex items-center gap-2 text-xs md:text-sm">
              <FaInfoCircle className="text-primary/70 shrink-0 text-xs" />
              أدخل التفاصيل العامة للبرنامج السياحي لتبدأ في بناء الخطة.
            </p>
          </div>
        </div>
      </div>
      {/* Header Section */}

      <form
        onSubmit={handleSubmit(handleSubmitForm, (errors) => {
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
        {/* Main Details Card */}
        <motion.div
          variants={itemVariants}
          className="bg-surface/30 backdrop-blur-lg p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-white/5 shadow-lg glass-effect space-y-6 md:space-y-8"
        >
          <div className="flex items-center justify-between sm:justify-start gap-3 bg-background/40 px-4 py-2 rounded-2xl border border-white/5 w-fit">
            <label
              htmlFor="includesChildren"
              className="text-sm font-bold text-text-secondary cursor-pointer"
            >
              تشمل اطفال؟
            </label>
            <input
              id="includesChildren"
              type="checkbox"
              className="w-5 h-5 accent-primary rounded-lg cursor-pointer"
              checked={includesChildren}
              onChange={(e) => {
                setIncludesChildren(e.target.checked);
              }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <FormDateInput
              label="تاريخ البدء"
              name="startDate"
              register={register("startDate")}
              required
              error={errors?.startDate}
            />
            <FormInput
              label="اسم البرنامج السياحي"
              name="name"
              icon={<FaTag className="w-3" />}
              placeholder="مثال: رحلة مرتفعات أيدر"
              register={register("name")}
              required
              error={errors?.name}
            />
            <FormInput
              label="عدد الأشخاص"
              name="numOfPersons"
              icon={<FaUsers className="w-4" />}
              type="number"
              placeholder="0"
              register={register("numOfPersons", { valueAsNumber: true })}
              required
              error={errors?.numOfPersons}
            />

            {includesChildren && (
              <FormInput
                label="عدد الأطفال"
                name="children"
                icon={<FaUsers className="w-4" />}
                type="number"
                placeholder="0"
                register={register("children", { valueAsNumber: true })}
                required={false}
                error={errors?.children}
              />
            )}

            <FormSelect
              label="اختر البلد"
              required
              name="countryId"
              placeholder="اختر دولة"
              register={register("countryId")}
              options={
                countries?.map((country: Country) => ({
                  label: country.name,
                  value: country.id,
                })) || []
              }
              error={errors.countryId}
            />

            <FormSelect
              label="اختر نوع الباقة"
              required
              name="packageType"
              placeholder="اختر نوع الباقة"
              register={register("packageType")}
              options={
                PACKAGE_TYPES?.map((type) => ({
                  label: type.label,
                  value: type.value,
                })) || []
              }
              error={errors.packageType}
            />
          </div>

          {countryId && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="pt-2 md:pt-4"
            >
              {cities?.length > 0 ? (
                <CheckboxGroup
                  label="اختر المدن المشمولة"
                  required
                  options={
                    cities?.map((city: City) => ({
                      name: city.name,
                      id: city.id,
                    })) || []
                  }
                  register={register("cityIds")}
                  error={errors.cityIds}
                />
              ) : (
                <div className="p-6 border-2 border-dashed border-danger/20 rounded-3xl bg-danger/5 text-center space-y-2">
                  <FaInfoCircle className="mx-auto text-danger text-xl" />
                  <p className="text-danger font-bold">
                    لا توجد مدن متاحة لهذا البلد
                  </p>
                  <p className="text-text-muted text-xs">
                    يرجى اختيار بلد آخر أو التواصل مع الإدارة.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          variants={itemVariants}
          className="bg-surface/30 backdrop-blur-lg p-5 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-white/5 shadow-lg glass-effect space-y-5 md:space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2 px-2">
            <div className="flex items-center gap-2">
              <h3 className="text-lg md:text-xl font-bold text-text">
                التسعير والمدة
              </h3>
              <span className="text-[10px] bg-primary/20 text-primary-light px-2 py-0.5 rounded-full font-bold">
                مطلوب
              </span>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-3 bg-background/40 px-4 py-2 rounded-2xl border border-white/5 w-full sm:w-auto">
              <label
                htmlFor="isDiscounted"
                className="text-sm font-bold text-text-secondary cursor-pointer"
              >
                تفعيل خصم؟
              </label>
              <input
                id="isDiscounted"
                type="checkbox"
                className="w-5 h-5 accent-primary rounded-lg cursor-pointer"
                onChange={(e) => {
                  setIsDiscounted(e.target.checked);
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            <FormInput
              label="عدد الأيام"
              name="daysCount"
              type="number"
              placeholder="0"
              register={register("daysCount", { valueAsNumber: true })}
              required
              error={errors?.daysCount}
            />
            {isDiscounted ? (
              <>
                <FormInput
                  label="السعر قبل الخصم"
                  name="oldPrice"
                  type="number"
                  placeholder="0.00"
                  register={register("oldPrice", { valueAsNumber: true })}
                  required
                  error={errors?.oldPrice}
                />
                <FormInput
                  label="السعر بعد الخصم"
                  name="newPrice"
                  type="number"
                  placeholder="0.00"
                  register={register("newPrice", { valueAsNumber: true })}
                  required
                  error={errors?.newPrice}
                />
              </>
            ) : (
              <div className="sm:col-span-1 md:col-span-2">
                <FormInput
                  label="سعر البرنامج"
                  name="newPrice"
                  type="number"
                  placeholder="0.00"
                  register={register("newPrice", { valueAsNumber: true })}
                  required
                  error={errors?.newPrice}
                />
              </div>
            )}
          </div>
        </motion.div>
        {/* Navigation Buttons - Only show if not grouped */}
        {!isGrouped && (
          <Button
            isSubmitting={isSubmitting}
            Icon={FaChevronLeft}
            text="الخطوة التالية"
            submitText="جاري الحفظ..."
          />
        )}
      </form>
    </motion.div>
  );
}
