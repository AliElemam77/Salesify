import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../../../../../shared/components/common/Modal/Modal";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import FormCheckboxGroup from "../../../../../shared/components/common/FormCheckboxGroup/FormCheckboxGroup";
import { FaEdit, FaRocket, FaDollarSign, FaCity } from "react-icons/fa";
import Button from "../../../../../shared/components/common/FormButton/Button";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  MdInfoOutline,
  MdLocationOn,
  MdCalendarToday,
  MdPayment,
} from "react-icons/md";
import Stepper from "../../../../../shared/components/common/Stepper/Stepper";
import { usePackageDaysStore } from "../../../store/usePackageDaysStore";
import DaysPreview from "../../../components/Package/DaysPreview/DaysPreview";
import PackageServices from "../../../components/Package/PackageServices/PackageServices";
import PackageCityNotes from "../../../components/Package/PackageCityNotes/PackageCityNotes";

/* ===================== Schema ===================== */
const schema = z.object({
  name: z.string().min(3, "اسم الباقة يجب أن يكون 3 أحرف على الأقل"),
  daysCount: z.string().min(1, "يرجى اختيار عدد الأيام"),
  numOfPersons: z.string().min(1, "عدد الأشخاص يجب أن يكون 1 على الأقل"),
  startDate: z.string().min(1, "يرجى اختيار تاريخ البدء"),
  oldPrice: z.string().min(0, "السعر لا يمكن أن يكون سالباً"),
  newPrice: z.string().min(0, "السعر لا يمكن أن يكون سالباً"),
  countryId: z.string().min(1, "يرجى اختيار دولة"),
  cityIds: z.union([
    z.string().min(1, "يرجى اختيار مدينة واحدة على الأقل"),
    z.array(z.string().min(1, "يرجى اختيار مدينة واحدة على الأقل")),
  ]),
});

const steps = [
  {
    title: "المعلومات العامة",
    description: "معلومات الباقة الأساسية",
    icon: <MdInfoOutline size={22} />,
  },
  {
    title: "البرنامج السياحي",
    description: "الجدول اليومي",
    icon: <MdCalendarToday size={22} />,
  },
  {
    title: "الخدمات",
    description: "المشمول وغير المشمول",
    icon: <MdPayment size={22} />,
  },
  {
    title: "ملاحظات المدن",
    description: "الفنادق والمعالم السياحية",
    icon: <MdLocationOn size={22} />,
  },
];

/* ===================== Types ===================== */
type FormValues = z.infer<typeof schema>;

interface Package {
  packageId: string;
  name: string;
  oldPrice: number;
  newPrice: number;
  daysCount: number;
  numOfPersons?: number;
  startDate?: string;
  country: {
    id: string;
    name: string;
  };
  cities: {
    id: string;
    name: string;
  }[];
}

/* ===================== Component ===================== */
export default function EditPackageModal({
  isOpen,
  onClose,
  pkg,
}: {
  isOpen: boolean;
  onClose: () => void;
  pkg: Package | null;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const { setPackageId, setDayCount } = usePackageDaysStore();

  const {
    handleSubmit,
    register,
    reset,
    watch,
    formState: { isSubmitting, errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema) as never,
  });

  const selectedCountryId = watch("countryId");

  const { data: countries } = useCrud({
    queryKey: "countries",
    endpoint: "/countries",
  });

  const { data: cities } = useCrud({
    queryKey: ["cities", selectedCountryId],
    endpoint: `/cities/country/${selectedCountryId}`,
    enabled: !!selectedCountryId,
  });

  const { updateItem: updatePackage } = useCrud({
    queryKey: "packages",
    endpoint: "/packages",
  });

  /* ===================== Prefill Form ===================== */
  useEffect(() => {
    if (!pkg) return;

    setPackageId(pkg.packageId);
    setDayCount(pkg.daysCount);

    reset({
      name: pkg.name,
      daysCount: String(pkg.daysCount),
      numOfPersons: String(pkg.numOfPersons || 1),
      startDate: pkg.startDate ? pkg.startDate.split("T")[0] : "",
      oldPrice: String(pkg.oldPrice),
      newPrice: String(pkg.newPrice),
      countryId: String(pkg.country.id),
      cityIds: pkg.cities.map((city) => String(city.id)),
    });
  }, [pkg, reset, setPackageId, setDayCount]);

  const goNextStep = () => {
    setCurrentStep((prev) => prev + 1);
  };

  /* ===================== Submit ===================== */
  const onSubmit = async (data: FormValues) => {
    if (!pkg) return;

    const formattedData = {
      ...data,
      daysCount: Number(data.daysCount),
      oldPrice: Number(data.oldPrice),
      numOfPersons: Number(data.numOfPersons),
      newPrice: Number(data.newPrice),
      cityIds: Array.isArray(data.cityIds) ? data.cityIds : [data.cityIds],
    };

    await updatePackage(
      { id: String(pkg.packageId), body: formattedData },
      {
        onSuccess: () => {
          setDayCount(Number(data.daysCount));
          goNextStep();
        },
      }
    );
  };

  /* ===================== UI ===================== */
  return (
    <Modal
      title="تعديل الباقة"
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-5xl"
    >
      <div className="flex flex-col gap-6">
        <Stepper
          steps={steps}
          currentStep={currentStep}
          onStepClick={(step) => setCurrentStep(step)}
        />

        <div className="mt-4">
          {currentStep === 0 && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-6 p-2"
            >
              {/* Package Name */}
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <FaRocket className="text-primary w-4 h-4" />
                  <span className="text-sm font-semibold text-text-muted">
                    تفاصيل الباقة
                  </span>
                </div>
                <FormInput
                  label="اسم الباقة"
                  name="name"
                  type="text"
                  error={errors.name}
                  placeholder="أدخل اسم الباقة"
                  required
                  register={register("name")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  label="عدد الأيام"
                  name="daysCount"
                  type="number"
                  error={errors.daysCount}
                  placeholder="أدخل عدد الأيام"
                  required
                  register={register("daysCount")}
                />
                <FormInput
                  label="عدد الأشخاص"
                  name="numOfPersons"
                  type="number"
                  error={errors.numOfPersons}
                  placeholder="أدخل عدد الأشخاص"
                  required
                  register={register("numOfPersons")}
                />
              </div>

              <div className="relative">
                <FormInput
                  label="تاريخ البدء"
                  name="startDate"
                  type="date"
                  error={errors.startDate}
                  placeholder="اختر تاريخ البدء"
                  required
                  register={register("startDate")}
                />
              </div>

              {/* Pricing Section */}
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <FaDollarSign className="text-green-500 w-4 h-4" />
                  <span className="text-sm font-semibold text-text-muted">
                    معلومات التسعير
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormInput
                    label="السعر القديم"
                    name="oldPrice"
                    error={errors.oldPrice}
                    type="number"
                    placeholder="أدخل السعر القديم"
                    required
                    register={register("oldPrice")}
                  />
                  <FormInput
                    label="السعر الجديد"
                    name="newPrice"
                    error={errors.newPrice}
                    type="number"
                    placeholder="أدخل السعر الجديد"
                    required
                    register={register("newPrice")}
                  />
                </div>
              </div>

              <div className="relative">
                <FormSelect
                  placeholder="اختر الدولة"
                  label="الدولة"
                  name="countryId"
                  error={errors.countryId}
                  required
                  register={register("countryId")}
                  options={
                    countries?.map((country: { id: number; name: string }) => ({
                      value: String(country.id),
                      label: country.name,
                    })) || []
                  }
                />
              </div>

              {/* Cities Section */}
              {selectedCountryId && cities && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="bg-primary/5 border border-primary/20 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <FaCity className="text-primary w-4 h-4" />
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
              )}

              <Button
                type="submit"
                Icon={FaEdit}
                text="تحديث وحفظ"
                submitText="جاري التحديث..."
                isSubmitting={isSubmitting}
                disabled={isSubmitting}
              />
            </form>
          )}

          {currentStep === 1 && <DaysPreview onSuccess={goNextStep} />}

          {currentStep === 2 && <PackageServices onSuccess={goNextStep} />}

          {currentStep === 3 && <PackageCityNotes onSuccess={onClose} />}
        </div>
      </div>
    </Modal>
  );
}
