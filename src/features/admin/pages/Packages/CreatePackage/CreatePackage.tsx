import { useState } from "react";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import {
  MdInfoOutline,
  MdLocationOn,
  MdCalendarToday,
  MdPayment,
} from "react-icons/md";
import Stepper from "../../../../../shared/components/common/Stepper/Stepper";
import GeneralInfoSection from "../../../components/Package/GeneralInfoSection/GeneralInfoSection";
import DaysPreview from "../../../components/Package/DaysPreview/DaysPreview";
import PackageServices from "../../../components/Package/PackageServices/PackageServices";
import PackageCityNotes from "../../../components/Package/PackageCityNotes/PackageCityNotes";
import PackageSuccess from "../../../components/Package/PackageSuccess";
import { Link } from "react-router-dom";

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

export default function CreatePackage() {
  const [currentStep, setCurrentStep] = useState(0);

  const goNextStep = () => {
    setCurrentStep((prev) => prev + 1);
  };

  return (
    <div className="flex flex-col gap-10 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <SectionHeader
          title="إنشاء باقة"
          description="اتبع الخطوات أدناه لإنشاء باقة جديدة"
        />
        <Link
          className="bg-linear-to-r from-secondary to-secondary-hover text-white px-6 py-2.5 rounded-lg hover:shadow-lg hover:shadow-secondary/20 transition-all font-semibold"
          to="/all-packages"
        >
          عرض جميع الباقات
        </Link>
      </div>

      <Stepper steps={steps} currentStep={currentStep} />

      <div className="bg-surface p-6 rounded-lg">
        {currentStep === 0 && <GeneralInfoSection onSuccess={goNextStep} />}

        {currentStep === 1 && <DaysPreview onSuccess={goNextStep} />}

        {currentStep === 2 && <PackageServices onSuccess={goNextStep} />}

        {currentStep === 3 && <PackageCityNotes onSuccess={goNextStep} />}

        {currentStep === 4 && <PackageSuccess />}
      </div>
    </div>
  );
}
