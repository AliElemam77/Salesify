import { z } from "zod";

export const createPackageSchema = z.object({
    name: z.string().min(3, "يجب أن يكون الاسم أكثر من 3 أحرف"),
    countryId: z.string().min(1, "يجب اختيار دولة"),
    cityIds: z.union([z.string().min(1, "يجب اختيار مدينة"), z.array(z.string().min(1, "يجب اختيار مدينة"))]).refine(val => (Array.isArray(val) ? val.length > 0 : !!val), "يجب اختيار مدينة واحدة على الأقل"),
    daysCount: z.coerce.number({ error: "يرجى إدخال عدد أيام" }).min(1, "يجب اختيار عدد أيام").max(20, "يجب اختيار عدد أيام لا يتجاوز 20"),
    isDiscounted: z.boolean().optional().default(false),
    oldPrice: z.coerce.number({ error: "يرجى إدخال سعر" }).optional().default(0),
    newPrice: z.coerce.number({ error: "يرجى إدخال سعر" }).min(1, "يجب إدخال سعر"),
    startDate: z.string({ error: "يرجى إدخال تاريخ البدء" }).min(1, "يجب اختيار تاريخ البدء"),
    numOfPersons: z.number({ error: "يرجى إدخال عدد الأشخاص" }).min(1, "يجب اختيار عدد الأشخاص").max(20, "يجب اختيار عدد الأشخاص لا يتجاوز 20"),
    children: z.coerce.number({ error: "يرجى إدخال عدد الأطفال" }).optional(),
    packageType: z.enum(["GOLD", "DIAMOND", "VIP", "ECONOMIC", "SILVER", "EXCELLENT"],{error: "يرجى اختيار نوع الباقة"}),
})

export type CreatePackageSchema = z.infer<typeof createPackageSchema>;


export const createCustomerInfoSchema = z.object({
    customerName: z.string().min(2, "يجب أن يكون الاسم أكثر من 3 أحرف"),
    customerPhone: z.string().optional(),
    customerEmail: z.string().optional(),
})


export type CreateCustomerInfoSchema = z.infer<typeof createCustomerInfoSchema>;

// services

export const createPackageServicesSchema = z.object({
    include: z
        .array(z.string())
        .min(1, "يجب اختيار خدمة واحدة على الأقل في ما يشمله الباقة"),

    exclude: z
        .array(z.string())
        .min(1, "يجب اختيار خدمة واحدة على الأقل في ما لا يشمله الباقة"),
});


export type CreatePackageServicesSchema = z.infer<typeof createPackageServicesSchema>;

// Day type schemas
export const tourDaySchema = z.object({
    dayNumber: z.number(),
    type: z.literal("TOUR"),
    tourId: z.string().min(1, "يجب اختيار جولة"),
});

export const customDaySchema = z.object({
    dayNumber: z.number(),
    type: z.literal("CUSTOM"),
    customText: z.string().optional(),
    customDescription: z.string().optional(),
});

export const daySchema = z.discriminatedUnion("type", [
    tourDaySchema,
    customDaySchema,
]);

export const packageDaysSchema = z.object({
    days: z.array(daySchema).min(1, "يجب إضافة يوم واحد على الأقل"),
});

export type PackageDaysSchema = z.infer<typeof packageDaysSchema>;

export type TourDay = z.infer<typeof tourDaySchema>;
export type CustomDay = z.infer<typeof customDaySchema>;

export const noteItemSchema = z.object({
    name: z.string().min(1, "يجب إدخال الاسم"),
    link: z.string().url("يجب إدخال رابط صحيح").or(z.literal("")).optional(),
    distance: z.string().optional(),
    roomType: z.string().optional(),
    nights: z.number({ error: "يرجى إدخال عدد الليالي" }).max(20, "يجب إدخال عدد الليالي لا يتجاوز 20").optional(),
});

export const cityNoteSchema = z.object({
    cityId: z.string(),
    content: z.string().optional().or(z.literal("")),
    hotels: z.array(noteItemSchema),
    restaurants: z.array(noteItemSchema),
    attractions: z.array(noteItemSchema),
});

export const packageNotesSchema = z.object({
    cityNotes: z.array(cityNoteSchema),
});

export type NoteItemSchema = z.infer<typeof noteItemSchema>;
export type CityNoteSchema = z.infer<typeof cityNoteSchema>;
export type PackageNotesSchema = z.infer<typeof packageNotesSchema>;
