/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  type Control,
  useFieldArray,
  type UseFormRegister,
} from "react-hook-form";

export interface DynamicInput {
  name: string;
  link?: string;
  roomType?: string;
  distance?: string;
  nights?: number;
}

interface ReusableDynamicInputsProps {
  label?: string;
  name: string;
  control: Control<any>;
  register: UseFormRegister<any>;
  required?: boolean;
  placeholder?: string;
  showLink?: boolean;
  showRoomType?: boolean;
  showDistance?: boolean;
  showNights?: boolean;
}

export default function ReusableDynamicInputs({
  label = "العناصر",
  name,
  control,
  required = false,
  register,
  placeholder = "أدخل القيمة",
  showLink = false,
  showRoomType = false,
  showDistance = false,
  showNights = false,
}: ReusableDynamicInputsProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <div className="flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-muted">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <button
          type="button"
          onClick={() =>
            append({
              name: "",
              link: "",
              roomType: "",
              distance: "",
              nights: "",
            })
          }
          className="bg-primary text-white px-3 py-1 rounded-lg text-sm hover:bg-primary-hover transition-colors"
        >
          + إضافة
        </button>
      </div>

      {/* Inputs */}
      <div className="space-y-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-start">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2  gap-2">
              <input
                type="text"
                {...register(`${name}.${index}.name` as const)}
                placeholder={`${placeholder} ${index + 1}`}
                className="w-full p-2 border border-border-light rounded-lg outline-none
                  focus:border-primary placeholder:text-text"
              />

              {showLink && (
                <input
                  type="url"
                  {...register(`${name}.${index}.link` as const)}
                  placeholder="الرابط"
                  className="w-full p-2 placeholder:text-text border border-border-light rounded-lg outline-none
                    focus:border-primary"
                />
              )}
              <div className="flex items-center gap-2 w-full bg col-span-2">
                {showRoomType && (
                  <input
                    type="text"
                    {...register(`${name}.${index}.roomType` as const)}
                    placeholder="نوع الغرفة"
                    className="w-full p-2 placeholder:text-text border border-border-light rounded-lg outline-none
                focus:border-primary"
                  />
                )}

                {showNights && (
                  <input
                    min={1}

                    type="number"
                    {...register(`${name}.${index}.nights` as const, {
                      valueAsNumber: true,
                    })}
                    placeholder="عدد الليالي"
                    className="w-full p-2 placeholder:text-text border border-border-light rounded-lg outline-none
                focus:border-primary"
                  />
                )}

                {showDistance && (
                  <input
                    type="text"
                    {...register(`${name}.${index}.distance` as const)}
                    placeholder="بعد الفندق عن ... "
                    className="w-full p-2 placeholder:text-text border border-border-light rounded-lg outline-none
                focus:border-primary"
                  />
                )}
              </div>
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors shrink-0"
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
