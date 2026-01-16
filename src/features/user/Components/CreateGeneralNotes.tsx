import { useEffect, useImperativeHandle } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useUserPackageStore } from "../store/useUserPackage";
import { FaChevronRight, FaStickyNote, FaPlus, FaTrash } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../../../shared/components/common/FormButton/Button";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate } from "react-router-dom";
import DataLoadingSpinner from "../../../shared/components/common/Loader/DataLoadingSpinner";

const generalNotesSchema = z.object({
  notes: z.array(z.object({ value: z.string().min(1, "مطلوب") })),
});

type GeneralNotesForm = z.infer<typeof generalNotesSchema>;

export interface CreateGeneralNotesHandle {
  submit: () => Promise<void>;
  trigger: () => Promise<boolean>;
}

interface CreateGeneralNotesProps {
  isGrouped?: boolean;
  ref?: React.Ref<CreateGeneralNotesHandle>;
}

export default function CreateGeneralNotes({
  isGrouped,
  ref,
}: CreateGeneralNotesProps) {
  const { packageId, selectedPackageId, maxStep, setStep, isPreviewed } =
    useUserPackageStore();
  const navigate = useNavigate();
  const {
    control,
    register,
    handleSubmit,
    reset,
    getValues,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<GeneralNotesForm>({
    resolver: zodResolver(generalNotesSchema),
    defaultValues: {
      notes: [{ value: "" }],
    },
  });



  const { fields, append, remove } = useFieldArray({
    control,
    name: "notes",
  });

  const isUsingTemplate = !!selectedPackageId && !isPreviewed && maxStep == 3;
  const fetchId = isUsingTemplate ? selectedPackageId : packageId;

  // Fetch existing notes
  const { data: existingData, isLoading, refetch } = useCrud<{ notes: string[] }>({
    queryKey: ["packages", fetchId!, "general-notes"],
    endpoint: `/notes/package/${fetchId}`,
    enabled: !!fetchId,
  });

  useEffect(() => {
    if (!fetchId || isLoading) return;

    let rawNotes: string[] = [];

    if (existingData) {
      // Handle if existingData is the array itself or an object with notes property
      if (Array.isArray(existingData)) {
        rawNotes = existingData;
      } else if (
        existingData &&
        typeof existingData === "object" &&
        Array.isArray((existingData as { notes: string[] }).notes)
      ) {
        rawNotes = (existingData as { notes: string[] }).notes;
      }
    }

    if (rawNotes.length > 0) {
      const processedNotes = rawNotes?.filter((s) => s?.length > 0 && s !== "{}" && s !== "[]");

      if (processedNotes.length > 0) {
        reset({
          notes: processedNotes.map((note) => ({ value: note })),
        });
      }
    }
  }, [fetchId, existingData, isLoading, reset]);

  useEffect(() => {
    if (!fetchId) return;

    return () => {
      refetch()
    }
  }, [refetch, fetchId])

  const { updateItem } = useCrud({
    queryKey: ["packages", packageId!, "general-notes"],
    endpoint: "/packages",
    lastEndpoint: "notes",
  });

  const onSubmit = (data: GeneralNotesForm) => {
    return new Promise<void>((resolve, reject) => {
      const notesArray = data.notes.map((n) => n.value);
      updateItem(
        {
          id: packageId!,
          body: { notes: notesArray },
        },
        {
          onSuccess: () => {
            import("sonner").then(({ toast }) => {
              toast.success("تم حفظ الملاحظات العامة بنجاح");
            });
            if (!isGrouped) {
              navigate("/user-create-package/preview");
            }
            resolve();
          },
          onError: (err) => {
            console.error("Failed to save general notes:", err);
            import("sonner").then(({ toast }) => {
              toast.error("فشل حفظ الملاحظات العامة");
            });
            reject(err);
          },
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

  if (isLoading) {
    return <DataLoadingSpinner text="جاري تحميل الملاحظات العامة..." />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 px-4 md:px-0"
      dir="rtl"
    >
      <header className="space-y-2">
        <h1 className="text-3xl font-black text-text tracking-tight flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <FaStickyNote className="text-primary" />
          </div>
          ملاحظات عامة
        </h1>
        <p className="text-text-muted font-medium text-lg max-w-2xl leading-relaxed">
          أضف أي ملاحظات أو تعليمات عامة للبرنامج هنا.
        </p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {fields.map((field, index) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-start gap-3"
              >
                <div className="flex-1">
                  <input
                    {...register(`notes.${index}.value` as const)}
                    className={`w-full p-4 bg-surface rounded-xl border ${errors?.notes?.[index]
                      ? "border-red-500"
                      : "border-border-light"
                      } focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all`}
                    placeholder={`ملاحظة ${index + 1}`}
                  />
                  {errors?.notes?.[index]?.value && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.notes[index]?.value?.message}
                    </p>
                  )}
                </div>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-4 text-red-500 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                  >
                    <FaTrash />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => append({ value: "" })}
          className="flex items-center gap-2 text-primary font-bold hover:bg-primary/5 px-4 py-2 rounded-lg transition-colors"
        >
          <FaPlus />
          إضافة ملاحظة جديدة
        </button>

        {!isGrouped && (
          <div className="fixed bottom-0 left-0 right-0 p-4 md:p-6 z-50 pointer-events-none">
            <div className="max-w-5xl mx-auto flex gap-4 pointer-events-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStep(2)}
                className="bg-surface/80 backdrop-blur-md text-text font-bold px-8 py-4 rounded-2xl border border-white/10 flex items-center gap-2 shadow-lg"
                type="button"
              >
                <FaChevronRight />
                السابق
              </motion.button>

              <Button
                isSubmitting={isSubmitting}
                text="التالي"
                submitText="جاري الحفظ..."
                className="flex-1 shadow-xl shadow-primary/20"
              />
            </div>
          </div>
        )}
      </form>
    </motion.div>
  );
}
