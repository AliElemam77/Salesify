import { motion, type Variants } from "framer-motion";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { useForm } from "react-hook-form";
import { FaCity, FaDollarSign, FaRocket } from "react-icons/fa";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import FormCheckboxGroup from "../../../../../shared/components/common/FormCheckboxGroup/FormCheckboxGroup";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { usePackageDaysStore } from "../../../store/usePackageDaysStore";
import z from "zod";
import GeneralSubmitButton from "./GeneralSubmitButton";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

const citiesVariants: Variants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.2,
    },
  },
};
const packageTypes = [
  { label: "باقة ذهبية", value: "GOLD" },
  { label: "باقة ماسية", value: "DIAMOND" },
  { label: "باقة VIP", value: "VIP" },
  { label: "باقة اقتصادية", value: "ECONOMIC" },
  { label: "باقة متميزة", value: "PREMIUM" },
  { label: "باقة الفضية", value: "SILVER" },
];

const generalInfoSchema = z
  .object({
    numOfPersons: z
      .number({ message: "يرجى إدخال عدد الأشخاص" })
      .min(1, "عدد الأشخاص يجب أن يكون 1 على الأقل"),
    cityIds: z
      .array(z.string(), { message: "يرجى اختيار مدينة واحدة على الأقل" })
      .min(1, "يرجى اختيار مدينة واحدة على الأقل"),
    name: z.string().min(3, "اسم الباقة يجب أن يكون 3 أحرف على الأقل"),
    packageType: z.string().min(1, "يرجى اختيار نوع الباقة"),
    daysCount: z
      .number({ message: "يرجى إدخال عدد الأيام" })
      .min(1, "يرجى اختيار عدد الأيام")
      .max(20, "عدد الأيام يجب أن يكون 20 على الأكثر"),
    startDate: z.string().min(1, "يرجى اختيار تاريخ البدء"),
    oldPrice: z
      .number({ message: "يرجى إدخال السعر" })
      .min(0, "السعر لا يمكن أن يكون سالباً"),
    newPrice: z
      .number({ message: "يرجى إدخال السعر" })
      .min(0, "السعر لا يمكن أن يكون سالباً"),
    countryId: z.string().min(1, "يرجى اختيار دولة"),
    hasChildren: z.boolean().optional(),
    children: z
      .number({ message: "يرجى إدخال عدد الأطفال" })
      .min(1, "عدد الأطفال يجب أن يكون 1 على الأقل")
      .optional(),
  })
  .refine(
    (data) => {
      if (data.hasChildren) {
        return data.children !== undefined && data.children >= 1;
      }
      return true;
    },
    {
      message: "يرجى اختيار عدد الأطفال",
      path: ["children"],
    }
  );

type GeneralInfoFormValues = z.infer<typeof generalInfoSchema>;

export default function GeneralInfoForm({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GeneralInfoFormValues>({
    resolver: zodResolver(generalInfoSchema),
  });

  const hasChildren = watch("hasChildren");
  const selectedCountryId = watch("countryId");
  const selectedDaysNumber = watch("daysCount");

  const { setDayCount, setPackageId } = usePackageDaysStore();
  const { data: cities, isLoading } = useCrud({
    queryKey: ["cities", selectedCountryId],
    endpoint: `/cities/country/${selectedCountryId}`,
    enabled: !!selectedCountryId,
  });

  const { createItem: createStepOne } = useCrud({
    queryKey: "packages",
    endpoint: "/packages",
  });

  const onSubmit = async (data: GeneralInfoFormValues) => {
    const { hasChildren, children, ...rest } = data;
    const formattedData = {
      ...rest,
      ...(hasChildren ? { children } : {}),
    };
    await createStepOne(formattedData, {
      onSuccess: (res) => {
        onSuccess();
        setPackageId(res.data.packageId);
      },
    });
  };

  useEffect(() => {
    if (selectedDaysNumber) {
      setDayCount(Number(selectedDaysNumber));
    }
  }, [selectedDaysNumber, setDayCount]);

  const { data: countries } = useCrud({
    queryKey: "countries",
    endpoint: "/countries",
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 flex flex-col gap-6">
      {/* Package Name & Type */}
      <motion.div variants={itemVariants} className="relative">
        <div className="flex items-center gap-2 mb-2">
          <FaRocket className="text-primary w-5 h-5" />
          <span className="text-sm font-semibold text-text-muted">
            تفاصيل الباقة
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="اسم الباقة"
            name="name"
            type="text"
            error={errors.name}
            placeholder="أدخل اسم الباقة"
            required
            register={register("name")}
          />
          <FormSelect
            label="نوع الباقة"
            name="packageType"
            error={errors.packageType}
            required
            register={register("packageType")}
            options={packageTypes.map((item) => ({
              label: item.label,
              value: item.value,
            }))}
            placeholder="اختر نوع الباقة"
          />
        </div>
      </motion.div>

      {/* Days Count */}
      <motion.div variants={itemVariants}>
        <FormInput
          label="عدد الأيام"
          name="daysCount"
          type="number"
          error={errors.daysCount}
          placeholder="أدخل عدد الأيام"
          required
          register={register("daysCount", { valueAsNumber: true })}
        />
      </motion.div>

      <div className="flex gap-4 items-center justify-end">
        <input type="checkbox" id="hasChildren" {...register("hasChildren")} />
        <label htmlFor="hasChildren">هل يشمل الأطفال؟</label>
      </div>

      {/* Number of Persons */}
      <motion.div variants={itemVariants} className="flex gap-6">
        <FormInput
          label="عدد الأشخاص"
          name="numOfPersons"
          type="number"
          error={errors.numOfPersons}
          placeholder="أدخل عدد الأشخاص"
          required
          register={register("numOfPersons", { valueAsNumber: true })}
        />
        {hasChildren && (
          <FormInput
            label="عدد الأطفال"
            name="children"
            type="number"
            error={errors.children}
            placeholder="أدخل عدد الأطفال"
            required
            register={register("children", { valueAsNumber: true })}
          />
        )}
      </motion.div>

      {/* Start Date */}
      <motion.div variants={itemVariants}>
        <FormInput
          label="تاريخ البدء"
          name="startDate"
          type="date"
          error={errors.startDate}
          placeholder="اختر تاريخ البدء"
          required
          register={register("startDate")}
        />
      </motion.div>

      {/* Pricing Section */}
      <motion.div variants={itemVariants} className="relative">
        <div className="flex items-center gap-2 mb-4">
          <FaDollarSign className="text-green-500 w-5 h-5" />
          <span className="text-sm font-semibold text-text-muted">
            معلومات التسعير
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FormInput
              label="السعر القديم"
              name="oldPrice"
              error={errors.oldPrice}
              type="number"
              placeholder="أدخل السعر القديم"
              required
              register={register("oldPrice", { valueAsNumber: true })}
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FormInput
              label="السعر الجديد"
              name="newPrice"
              error={errors.newPrice}
              type="number"
              placeholder="أدخل السعر الجديد"
              required
              register={register("newPrice", { valueAsNumber: true })}
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <FormSelect
              placeholder="اختر الدولة"
              label="الدولة"
              name="country"
              error={errors.countryId}
              required
              register={register("countryId")}
              options={
                countries?.map((country: { id: number; name: string }) => ({
                  value: country.id,
                  label: country.name,
                })) || []
              }
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Cities Section with Animation */}
      {selectedCountryId &&
        (isLoading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-primary/5 border border-primary/20 rounded-xl p-8 flex flex-col items-center justify-center gap-3"
          >
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
            <span className="text-sm font-medium text-primary animate-pulse">
              جاري تحميل المدن...
            </span>
          </motion.div>
        ) : (
      
         cities.length > 0 ? 
          <>
          
          <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={citiesVariants}
          className="overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-primary/5 border border-primary/20 rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <FaCity className="text-primary w-5 h-5" />
                <span className="text-sm font-semibold text-text-muted">
                  اختر المدن
                </span>
              </div>
              <FormCheckboxGroup
                error={errors.cityIds}
                label="المدن"
                required
                options={cities}
                register={register("cityIds")}
                />
                </motion.div>
                </motion.div>
                </>
                : <div className="text-center">لا يوجد مدن متاحة في هذه الدولة</div>
              
        ))}

      <GeneralSubmitButton isSubmitting={isSubmitting} />
    </form>
  );
}
