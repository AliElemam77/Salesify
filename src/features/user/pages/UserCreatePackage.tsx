import Stepper from "../../../shared/components/common/Stepper/Stepper";
import { useUserPackageStore } from "../store/useUserPackage";
import { FaCheck } from "react-icons/fa";
import { LuNotebook, LuCalendarDays } from "react-icons/lu";
import { RiFunctionAddLine } from "react-icons/ri";
// import { useEffect } from "react";

import CreateBasicInfoStep from "../components/CreateBasicInfoStep";
import CreatePackagesDays from "../components/CreatePackagesDays";
import CreatePackageNotes from "../components/CreatePackageNotes";
import CreateFinalStep from "../components/CreateFinalStep";
import FloatingCancelButton from "../components/FloatingCancelButton";

export default function UserCreatePackage() {
  const { step, setStep, maxStep } = useUserPackageStore();

  // // Cleanup package data when leaving the page
  // useEffect(() => {
  //   return () => {
  //     // clearPackage();
  //   };
  // }, [clearPackage]);

  const steps = [
    {
      title: "البيانات الأساسية",
      description: "تفاصيل البرنامج والعميل",
      icon: <RiFunctionAddLine className="w-5 h-5" />,
    },
    {
      title: "الخطة اليومية",
      description: "تنظيم الأيام",
      icon: <LuCalendarDays className="w-5 h-5" />,
    },
    {
      title: "ملاحظات المدن",
      description: "توصيات المدن",
      icon: <LuNotebook className="w-5 h-5" />,
    },
    {
      title: "الخدمات والنهاية",
      description: "الخدمات وملاحظات عامة",
      icon: <FaCheck className="w-5 h-5" />,
    },
  ];

  return (
    <div className="p-4 space-y-6" dir="rtl">
      <Stepper
        steps={steps}
        currentStep={step}
        maxStep={maxStep}
        onStepClick={(i) => {
          // Only allow clicking on steps that have been reached
          if (i <= maxStep) {
            setStep(i as 0 | 1 | 2 | 3);
          }
        }}
      />

      {step === 0 && <CreateBasicInfoStep />}
      {step === 1 && <CreatePackagesDays />}
      {step === 2 && <CreatePackageNotes />}
      {step === 3 && <CreateFinalStep />}

      <FloatingCancelButton />
    </div>
  );
}
