import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import {
  type UseFormRegister,
  type UseFormHandleSubmit,
  type Control,
  type FieldErrors,
  type UseFormReset,
  type UseFormWatch,
} from "react-hook-form";
import type { FormValues } from "./PackageCityNotes";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { usePackageDaysStore } from "../../../store/usePackageDaysStore";
import ReusableDynamicInputs from "../../../../../shared/components/common/FormReusableDynamicInputs/FormReusableDynamicInputs";
import {
  FaCheckCircle,
  FaCity,
  FaFileAlt,
  FaHotel,
  FaMapMarkerAlt,
  FaRocket,
  FaSpinner,
  FaUtensils,
} from "react-icons/fa";
import FormSelect from "../../../../../shared/components/common/FormSelect/FormSelect";

interface props {
  onSuccess: () => void;
  register: UseFormRegister<FormValues>;
  handleSubmit: UseFormHandleSubmit<FormValues>;
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
  reset: UseFormReset<FormValues>;
  watch: UseFormWatch<FormValues>;
  isSubmitting: boolean;
}
export default function ManualNotes({
  onSuccess,
  register,
  handleSubmit,
  control,
  errors,
  reset,
  watch,
  isSubmitting,
}: props) {
  const { packageId } = usePackageDaysStore();
  const selectedCityId = watch("cityId");

  const { data: cities } = useCrud<{ id: string; name: string }[]>({
    endpoint: `/cities/package/${packageId}`,
    queryKey: "cities",
  });

  const { data: packageData } = useCrud({
    endpoint: packageId ? `/packages/${packageId}` : null,
    queryKey: ["package", packageId],
    enabled: !!packageId,
  });

  const lastCityIdRef = useRef(selectedCityId);

  useEffect(() => {
    if (
      selectedCityId &&
      packageData?.cityNotes &&
      selectedCityId !== lastCityIdRef.current
    ) {
      const existingNote = packageData.cityNotes.find(
        (note: { cityId: string }) =>
          String(note.cityId) === String(selectedCityId)
      );

      if (existingNote) {
        reset({
          cityId: String(existingNote.cityId),
          content: existingNote.content || "",
          hotels: existingNote.hotels?.length
            ? existingNote.hotels.map(
                (h: {
                  name: string;
                  link: string;
                  roomType?: string;
                  distance?: string;
                }) => ({
                  name: h.name,
                  link: h.link || "",
                  roomType: h.roomType || "",
                  distance: h.distance || "",
                })
              )
            : [{ name: "", link: "", roomType: "", distance: "" }],
          restaurants: existingNote.restaurants?.length
            ? existingNote.restaurants.map(
                (r: { name: string; link: string }) => ({
                  name: r.name,
                  link: r.link || "",
                })
              )
            : [{ name: "", link: "" }],
          attractions: existingNote.attractions?.length
            ? existingNote.attractions.map(
                (a: { name: string; link: string }) => ({
                  name: a.name,
                  link: a.link || "",
                })
              )
            : [{ name: "", link: "" }],
        });
      } else {
        reset({
          cityId: selectedCityId,
          content: "",
          hotels: [{ name: "", link: "", roomType: "", distance: "" }],
          restaurants: [{ name: "", link: "" }],
          attractions: [{ name: "", link: "" }],
        });
      }
      lastCityIdRef.current = selectedCityId;
    }
  }, [selectedCityId, packageData, reset]);

  const { updateItem: updateCityNotes } = useCrud({
    endpoint: "/packages",
    queryKey: "city-notes",
    lastEndpoint: "city-notes",
  });

  const onSubmit = async (data: FormValues) => {
    await updateCityNotes(
      {
        id: packageId,
        body: data,
      },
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
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.form
      key="manual-form"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      variants={containerVariants}
      className="space-y-8"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* City Selection */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <FaCity className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-text-main">اختيار المدينة</h3>
        </div>
        <FormSelect
          label="اختر المدينة"
          name="cityId"
          required
          register={register("cityId")}
          error={errors.cityId}
          options={
            cities?.map((city: { id: string; name: string }) => ({
              label: city.name,
              value: city.id,
            })) || []
          }
          placeholder="اختر مدينة"
        />
      </motion.div>

      {/* Content Section */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500">
            <FaFileAlt className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-text-main">المحتوى</h3>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-muted">
            المحتوى <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register("content", {
              required: "المحتوى مطلوب",
              minLength: {
                value: 10,
                message: "المحتوى يجب أن يحتوي على 10 حرف على الأقل",
              },
            })}
            rows={6}
            placeholder="<h2>عنوان المدينة</h2><p>الوصف...</p>"
            className={`w-full p-4 border-2 rounded-2xl transition-all outline-none focus:ring-4 focus:ring-primary/20 bg-background
                      ${
                        errors.content
                          ? "border-red-500 focus:border-red-500"
                          : "border-border-light focus:border-primary"
                      }`}
          />
          {errors.content && (
            <span className="text-sm text-red-500">
              {errors.content.message}
            </span>
          )}
        </div>
      </motion.div>

      {/* Dynamic Sections Grid */}
      <div className="grid grid-cols-1 gap-6">
        {/* Hotels */}
        <motion.div
          variants={itemVariants}
          className="p-6 bg-background border border-border-light rounded-2xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <FaHotel className="text-orange-500" />
            <h4 className="font-bold text-text-main">الفنادق</h4>
          </div>
          <ReusableDynamicInputs
            name="hotels"
            control={control}
            register={register}
            showLink
            showNights
            showRoomType
            showDistance
            placeholder="اسم الفندق"
          />
        </motion.div>

        {/* Restaurants */}
        <motion.div
          variants={itemVariants}
          className="p-6 bg-background border border-border-light rounded-2xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <FaUtensils className="text-green-500" />
            <h4 className="font-bold text-text-main">المطاعم</h4>
          </div>
          <ReusableDynamicInputs
            name="restaurants"
            control={control}
            register={register}
            showLink
            placeholder="اسم المطعم"
          />
        </motion.div>

        {/* Attractions */}
        <motion.div
          variants={itemVariants}
          className="p-6 bg-background border border-border-light rounded-2xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-red-500" />
            <h4 className="font-bold text-text-main">المعالم السياحية</h4>
          </div>
          <ReusableDynamicInputs
            name="attractions"
            control={control}
            register={register}
            showLink
            placeholder="اسم المعلم السياحي"
          />
        </motion.div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-8">
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-linear-to-r from-primary to-green-500 text-white font-bold px-10 py-4 rounded-2xl shadow-xl hover:shadow-primary/20 transition-all flex items-center gap-3 disabled:opacity-50"
        >
          {isSubmitting ? (
            <FaSpinner className="animate-spin" />
          ) : (
            <FaCheckCircle />
          )}
          {isSubmitting ? "جاري الحفظ..." : "حفظ ملاحظات المدينة"}
          {!isSubmitting && (
            <FaRocket className="group-hover:-translate-x-1 transition-transform" />
          )}
        </motion.button>
      </div>
    </motion.form>
  );
}
