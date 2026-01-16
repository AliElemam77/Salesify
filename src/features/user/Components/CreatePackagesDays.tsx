import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  packageDaysSchema,
  type PackageDaysSchema,
} from "../../../shared/schemas/package.schema";
import { useUserPackageStore } from "../store/useUserPackage";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import DayCard from "./DayCard";
import {
  FaCheck,
  FaInfoCircle,
  FaChevronRight,
  FaCalendarAlt,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../../../shared/components/common/FormButton/Button";
import type { Day } from "../types/types";
import DataLoadingSpinner from "../../../shared/components/common/Loader/DataLoadingSpinner";

export default function CreatePackagesDays() {
  const packageId = useUserPackageStore((state) => state.packageId);
  const selectedPackageId = useUserPackageStore((state) => state.selectedPackageId);
  const maxStep = useUserPackageStore((state) => state.maxStep);
  const setStep = useUserPackageStore((state) => state.setStep);
  const isPreviewed = useUserPackageStore((state) => state.isPreviewed);
  const [activeId, setActiveId] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PackageDaysSchema>({
    resolver: zodResolver(packageDaysSchema),
    defaultValues: {
      days: [],
    },
  });

  const isUsingTemplate = !!selectedPackageId && !isPreviewed && maxStep == 1;
  const fetchId = isUsingTemplate ? selectedPackageId : packageId;

  const { data: days, isLoading: isLoadingDays, refetch } = useCrud<Day[]>({
    queryKey: ["packages", fetchId!, "days"],
    endpoint: `/days/package/${fetchId}`,
    enabled: !!fetchId,
  });

  const { updateItem: saveDays } = useCrud({
    queryKey: ["packages", packageId!],
    endpoint: `/packages`,
    lastEndpoint: "days",
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = fields.findIndex((field) => field.id === active.id);
      const newIndex = fields.findIndex((field) => field.id === over.id);
      move(oldIndex, newIndex);
    }
    setActiveId(null);
  };

  const dayCount = useUserPackageStore((state) => state.dayCount);
  const { fields, move } = useFieldArray({
    control,
    name: "days",
  });

  // Synchronize days with both dayCount, fetched data, or template
  useEffect(() => {
    if (!fetchId || isLoadingDays) return;

    const targetCount = Number(dayCount) || 0;
    if (targetCount <= 0) return;

    // 1. Get base data from API if available
    let currentData =
      days && days.length > 0
        ? days.map((d: Day) => ({
          dayNumber: d.dayNumber,
          type: d.type as "TOUR" | "CUSTOM",
          ...(d.type === "TOUR"
            ? { tourId: d.tourId as string }
            : {
              customText: d.customText || "",
              customDescription: d.customDescription || "",
            }),
        }))
        : [];

    // 2. Adjust the length of currentData to match targetCount
    if (currentData.length !== targetCount) {
      if (currentData.length > targetCount) {
        // Truncate if we have more days than requested
        currentData = currentData.slice(0, targetCount);
      } else {
        // Add new empty days if we have fewer
        const diff = targetCount - currentData.length;
        const additionalDays = Array.from({ length: diff }).map((_, i) => ({
          dayNumber: currentData.length + i + 1,
          type: "CUSTOM" as const,
          customText: "",
          customDescription: "",
        }));
        currentData = [...currentData, ...additionalDays];
      }
      reset({ days: currentData as PackageDaysSchema["days"] });
    } else if (days && days.length > 0 && fields.length === 0) {
      // Initial load from API when counts already match
      reset({ days: currentData as PackageDaysSchema["days"] });
    }
  }, [fetchId, days, reset, dayCount, isLoadingDays, fields.length]);

  const onSubmit = async (data: PackageDaysSchema) => {
    // Recalculate dayNumber based on current order
    const cleanedDays = data.days.map((day, index) => ({
      ...day,
      dayNumber: index + 1,
    }));

    await saveDays(
      { body: { ...data, days: cleanedDays }, id: packageId! },
      {
        onSuccess: () => {
          setStep(2);
        },
      }
    );
  };

  useEffect(() => {
    if (!fetchId) return;
    refetch()
    return () => {
      refetch()
    }
  }, [refetch, fetchId])

  const activeField = activeId ? fields.find((f) => f.id === activeId) : null;
  const activeIndex = activeField
    ? fields.findIndex((f) => f.id === activeId)
    : -1;

  if (isLoadingDays) {
    return <DataLoadingSpinner text="جاري تحميل الخطة اليومية..." />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-6 md:space-y-8 pb-32 px-4 md:px-0"
      dir="rtl"
    >
      <div className="flex items-center justify-between gap-4">
        {/* Header Section */}
        <div className="w-full bg-surface/40 backdrop-blur-xl p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-white/10 shadow-xl relative overflow-hidden glass-effect">
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full -ml-16 -mt-16 blur-3xl" />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="text-right">
              <h1 className="text-2xl md:text-3xl font-black text-text tracking-tight flex items-center justify-start gap-3">
                <FaCalendarAlt className="text-primary shrink-0" />
                تنظيم الخطة اليومية
              </h1>
              <p className="text-text-muted mt-2 flex items-center gap-2 text-sm md:text-base font-medium">
                <FaInfoCircle className="text-primary/70 shrink-0" />
                البرنامج يتكون من {dayCount} أيام. يمكنك سحب البطاقات لترتيبها
                وتحويل نوع اليوم.
              </p>
            </div>

            <div className="bg-primary/10 px-6 py-3 rounded-2xl border border-primary/20 backdrop-blur-md self-end md:self-center">
              <span className="text-primary-light font-black text-lg">
                إجمالي الأيام: {dayCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {errors.days && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-5 bg-danger/10 border border-danger/20 text-danger rounded-3xl text-sm font-bold flex items-center gap-3 backdrop-blur-sm"
          >
            <FaInfoCircle className="text-lg shrink-0" />
            {errors.days.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Days List with DND */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <SortableContext
            items={fields.map((field) => field.id)}
            strategy={rectSortingStrategy}
          >
            {fields.map((field, index) => (
              <DayCard
                key={field.id}
                id={field.id}
                index={index}
                register={register}
                control={control}
                setValue={setValue}
              />
            ))}
          </SortableContext>
        </div>
        {/* ... DragOverlay remains same ... */}
        <DragOverlay
          adjustScale
          dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: {
                  opacity: "0.3",
                },
              },
            }),
          }}
        >
          {activeId && activeField ? (
            <div className="w-80 scale-105 transition-transform">
              <DayCard
                id={activeId}
                index={activeIndex}
                register={register}
                control={control}
                setValue={setValue}
                isOverlay
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Sticky Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none">
        <div className="max-w-6xl mx-auto flex flex-row gap-3 pointer-events-auto">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setStep(0)}
            className="w-1/3 md:w-auto bg-surface/60 backdrop-blur-md text-text-secondary font-bold px-6 md:px-8 py-4 rounded-2xl border border-white/10 flex items-center justify-center gap-2 md:gap-3 transition-all hover:text-text shrink-0"
          >
            <FaChevronRight className="text-xs md:text-sm" />
            <span className="text-sm md:text-base">السابق</span>
          </motion.button>

          <Button
            isSubmitting={isSubmitting}
            onClick={handleSubmit(onSubmit)}
            Icon={FaCheck}
            text="حفظ و استكمال"
            submitText="جاري الحفظ..."
            className="flex-1 mt-0"
            disabled={fields.length === 0}
          />
        </div>
      </div>
    </motion.div>
  );
}
