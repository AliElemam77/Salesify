import { AnimatePresence, motion, type Variants } from "framer-motion";
import { FaCalendarDay, FaMapMarkedAlt, FaPen } from "react-icons/fa";
import { usePackageDaysStore } from "../../../store/usePackageDaysStore";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { useForm } from "react-hook-form";
import FormInput from "../../../../../shared/components/common/FormInput/FormInput";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";
import FormTextarea from "../../../../../shared/components/common/FormTextarea/FormTextarea";
import Button from "../../../../../shared/components/common/FormButton/Button";
import { FaRocket } from "react-icons/fa";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const daySchema = z
  .object({
    dayNumber: z.number(),
    type: z.enum(["CUSTOM", "TOUR"]),
    tourId: z.string().optional(),
    customText: z.string().optional(),
    customDescription: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // CUSTOM day
    if (data.type === "CUSTOM") {
      if (!data.customText || data.customText.length < 3) {
        ctx.addIssue({
          path: ["customText"],
          message: "يجب إدخال عنوان لليوم",
          code: "custom",
        });
      }

      if (!data.customDescription || data.customDescription.length < 10) {
        ctx.addIssue({
          path: ["customDescription"],
          message: "يجب إدخال وصف مخصص لا يقل عن 10 أحرف",
          code: "custom",
        });
      }

      if (data.tourId) {
        ctx.addIssue({
          path: ["tourId"],
          message: "لا يمكن اختيار جولة مع يوم مخصص",
          code: "custom",
        });
      }
    }

    // TOUR day
    if (data.type === "TOUR") {
      if (!data.tourId) {
        ctx.addIssue({
          path: ["tourId"],
          message: "يجب اختيار جولة",
          code: "custom",
        });
      }
    }
  });

const schema = z.object({
  days: z.array(daySchema),
});

interface FormValues {
  days: {
    dayNumber: number;
    type: "CUSTOM" | "TOUR";
    tourId?: string;
    customDescription?: string;
    customText?: string;
  }[];
}

export default function DaysPerviewForm({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const { dayCount, packageId } = usePackageDaysStore();

  const { data: tours } = useCrud({
    endpoint: `/tours/package/${packageId}`,
    queryKey: "tours",
  });

  const { updateItem: updateDays } = useCrud({
    endpoint: `/packages`,
    queryKey: "days",
    lastEndpoint: "days",
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      days: Array.from({ length: dayCount }, (_, i) => ({
        dayNumber: i + 1,
        type: "CUSTOM",
      })),
    },
  });

  const days = watch("days");

  const onSubmit = async (data: FormValues) => {
    await updateDays(
      { id: packageId, body: data },
      {
        onSuccess: () => {
          onSuccess();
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
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 20,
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
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6"
      >
        {Array.from({ length: dayCount }, (_, index) => {
          const dayType = days?.[index]?.type;

          return (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="relative bg-surface/30 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-xl hover:shadow-primary/5 transition-all duration-300 overflow-hidden group glass-effect"
            >
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Day Header */}
              <div className="relative z-10 flex items-center justify-between mb-4">
                <motion.div
                  className="flex items-center gap-3"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-10 h-10 bg-linear-to-br from-primary to-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <FaCalendarDay className="text-white w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-text-main">
                    اليوم {index + 1}
                  </h3>
                </motion.div>

                <motion.span
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="px-3 py-1 text-xs font-bold rounded-full bg-linear-to-r from-primary/20 to-green-500/20 text-primary border border-primary/30"
                >
                  #{index + 1}
                </motion.span>
              </div>

              {/* Type Selection */}
              <div className="relative z-10 flex gap-4 mb-4">
                <motion.label
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                    dayType === "CUSTOM"
                      ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                      : "bg-surface/50 text-text-muted border-white/10 hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    value="CUSTOM"
                    {...register(`days.${index}.type`)}
                    className="hidden"
                  />
                  <FaPen
                    className={`w-4 h-4 ${
                      dayType === "CUSTOM" ? "animate-pulse" : ""
                    }`}
                  />
                  <span className="font-semibold text-sm">كتابة وصف</span>
                </motion.label>

                <motion.label
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                    dayType === "TOUR"
                      ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                      : "bg-surface/50 text-text-muted border-white/10 hover:border-primary/50"
                  }`}
                >
                  <input
                    type="radio"
                    value="TOUR"
                    {...register(`days.${index}.type`)}
                    className="hidden"
                  />
                  <FaMapMarkedAlt
                    className={`w-4 h-4 ${
                      dayType === "TOUR" ? "animate-pulse" : ""
                    }`}
                  />
                  <span className="font-semibold text-sm">اختيار جولة</span>
                </motion.label>
              </div>

              {/* Conditional Content */}
              <AnimatePresence mode="wait">
                {dayType === "CUSTOM" ? (
                  <motion.div
                    key="custom"
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="overflow-hidden space-y-4"
                  >
                    <FormInput
                      error={errors.days?.[index]?.customText}
                      required
                      register={register(`days.${index}.customText`)}
                      name={`days.${index}.customText`}
                      label="عنوان اليوم"
                      placeholder="أدخل عنواناً لليوم"
                    />
                    <FormTextarea
                      error={errors.days?.[index]?.customDescription}
                      label="وصف اليوم"
                      name={`days.${index}.customDescription`}
                      required
                      placeholder="صف الأنشطة والمعالم والتجارب لهذا اليوم..."
                      register={register(`days.${index}.customDescription`)}
                      rows={4}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="tour"
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="overflow-hidden"
                  >
                    <FormSelect
                      error={errors.days?.[index]?.tourId}
                      name="tourId"
                      placeholder="اختر جولة"
                      label="اختر جولة"
                      options={
                        tours?.map((tour: { id: string; name: string }) => ({
                          value: tour.id,
                          label: tour.name,
                        })) || []
                      }
                      register={register(`days.${index}.tourId`)}
                      required
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress Indicator */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: index * 0.1 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-primary via-green-500 to-primary origin-left"
              />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-8">
        <Button
          isSubmitting={isSubmitting}
          Icon={FaRocket}
          text="حفظ ومتابعة"
          submitText="جاري الحفظ..."
          className="mt-0"
        />
      </div>
    </form>
  );
}
