import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { packageNotesSchema } from "../../../shared/schemas/package.schema";
import type {
  PackageNotesSchema,
  CityNoteSchema,
} from "../../../shared/schemas/package.schema";
import { useUserPackageStore } from "../store/useUserPackage";
import { FaCheck, FaChevronRight, FaStickyNote, FaCity } from "react-icons/fa";
import { motion } from "framer-motion";
import Button from "../../../shared/components/common/FormButton/Button";
import type { CityNote } from "../types/types";
import CityNoteSection from "./CityNoteSection";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import DataLoadingSpinner from "../../../shared/components/common/Loader/DataLoadingSpinner";

export default function CreatePackageNotes() {
  const packageId = useUserPackageStore((state) => state.packageId);
  const selectedPackageId = useUserPackageStore(
    (state) => state.selectedPackageId
  );
  const maxStep = useUserPackageStore((state) => state.maxStep);
  const step = useUserPackageStore((state) => state.step);
  const cities = useUserPackageStore((state) => state.cities);
  const setStep = useUserPackageStore((state) => state.setStep);

  const {
    handleSubmit,
    setValue,
    control,
    register,
    reset,
    trigger,
    formState: { isSubmitting, errors },
  } = useForm<PackageNotesSchema>({
    resolver: zodResolver(packageNotesSchema),
    defaultValues: {
      cityNotes: [],
    },
    mode: "onChange",
  });

  const { fields } = useFieldArray({
    control,
    name: "cityNotes",
  });

  const isLastStep = maxStep === step;

  const fetchId = isLastStep
    ? (selectedPackageId ?? packageId)
    : packageId;

  const endpoint =
    isLastStep && !selectedPackageId
      ? `/city-notes/package/${fetchId}`
      : `/packages/city-note/package/${fetchId}`;

  const { data: existingData, isLoading: isLoadingExisting, refetch } =
    useCrud<CityNote[]>({
      queryKey: ["city-notes"],
      endpoint,
      enabled: !!fetchId,
    });

  useEffect(() => {
    if (!fetchId || !cities || isLoadingExisting) return;

    const sourceCityNotes = Array.isArray(existingData)
      ? (existingData as CityNote[])
      : [];

    const mergedCityNotes: CityNoteSchema[] = cities.map((city) => {
      const existing = sourceCityNotes.find(
        (n: CityNote) => n.cityId === city.id
      );
      if (existing) {
        return {
          cityId: city.id,
          content: existing.content || "",
          hotels:
            existing.hotels?.map(
              (h: {
                name: string;
                link?: string;
                nights?: number;
                roomType?: string;
                distance?: string;
              }) => ({
                name: h.name,
                link: h.link || "",
                nights: h.nights || 1,
                roomType: h.roomType || "",
                distance: h.distance || "",
              })
            ) || [],
          restaurants:
            existing.restaurants?.map((r: { name: string; link?: string }) => ({
              name: r.name,
              link: r.link || "",
            })) || [],
          attractions:
            existing.attractions?.map((a: { name: string; link?: string }) => ({
              name: a.name,
              link: a.link || "",
            })) || [],
        };
      }
      return {
        cityId: city.id,
        content: "",
        hotels: [],
        restaurants: [],
        attractions: [],
      };
    });

    reset({
      cityNotes: mergedCityNotes,
    });
  }, [fetchId, cities, existingData, isLoadingExisting, reset]);


  useEffect(() => {
    if (!fetchId) return;
    refetch()
    return () => {
      refetch()
    }
  }, [fetchId, refetch]);

  const { updateItem: saveCityNote } = useCrud({
    queryKey: ["city-notes"],
    endpoint: "/packages",
    lastEndpoint: "city-notes",
  });

  const onSubmit: SubmitHandler<PackageNotesSchema> = async (data) => {
    const results = {
      general: false,
      cities: 0,
      failedCities: 0,
    };

    const cityNotesPromises = data.cityNotes.map(async (city) => {
      const cleanedCity = {
        cityId: city.cityId,
        content: city.content || "",
        hotels: city.hotels.filter((h) => h.name && h.name.trim() !== ""),
        restaurants: city.restaurants.filter(
          (r) => r.name && r.name.trim() !== ""
        ),
        attractions: city.attractions.filter(
          (a) => a.name && a.name.trim() !== ""
        ),
      };

      try {
        const isValid = await trigger();
        if (!isValid) return;
        await saveCityNote({
          id: packageId!,
          body: cleanedCity,
        });
        results.cities++;
      } catch (error) {
        console.error(`Failed to save notes for city ${city.cityId}:`, error);
        results.failedCities++;
      }
    });

    await Promise.all(cityNotesPromises);

    import("sonner").then(({ toast }) => {
      if (results.cities > 0 || results.general) {
        toast.success(`تم حفظ ${results.cities} من ملاحظات المدن بنجاح`);

        if (results.failedCities === 0) {
          setStep(3);
          toast.success("تم حفظ الملاحظات، الانتقال للخطوة التالية...");
        } else {
          toast.error(`فشل حفظ ${results.failedCities} من ملاحظات المدن`);
        }
      } else {
        toast.error("فشل حفظ الملاحظات، يرجى التحقق من المدخلات");
      }
    });
  };

  if (isLoadingExisting) {
    return <DataLoadingSpinner text="جاري تحميل ملاحظات المدن..." />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8 pb-32 px-4 md:px-0"
      dir="rtl"
    >
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-3xl font-black text-text tracking-tight flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <FaStickyNote className="text-primary" />
          </div>
          ملاحظات البرنامج
        </h1>
        <p className="text-text-muted font-medium text-lg max-w-2xl leading-relaxed">
          قم بتخصيص تفاصيل رحلتك. أضف ملاحظات عامة، وقم بتنسيق التوصيات لكل
          مدينة من فنادق ومطاعم ومعالم سياحية.
        </p>
      </header>

      {/* City Notes Sections - Accordion Style */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-text flex items-center gap-2 px-1">
          <FaCity className="text-primary" />
          تخصيص المدن
        </h2>

        <div className="grid gap-6">
          {fields.map((field, index) => {
            const cityName =
              cities.find((c) => c.id === field.cityId)?.name || "مدينة";
            return (
              <CityNoteSection
                key={field.id}
                index={index}
                cityName={cityName}
                control={control}
                register={register}
                setValue={setValue}
                errors={errors.cityNotes?.[index]}
              />
            );
          })}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none">
        <div className="max-w-5xl mx-auto flex gap-4 pointer-events-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setStep(1)}
            className="bg-surface/80 backdrop-blur-md text-text font-bold px-8 py-4 rounded-2xl border border-white/10 flex items-center gap-2 shadow-lg"
            type="button"
          >
            <FaChevronRight />
            السابق
          </motion.button>

          <Button
            isSubmitting={isSubmitting}
            onClick={handleSubmit(onSubmit, () => {
              import("sonner").then(({ toast }) => {
                toast.error(
                  "يرجى التأكد من ملء جميع الحقول المطلوبة بشكل صحيح"
                );
              });
            })}
            Icon={FaCheck}
            text="التالي"
            submitText="جاري الحفظ..."
            className="flex-1 shadow-xl shadow-primary/20"
          />
        </div>
      </div>
    </motion.div>
  );
}
