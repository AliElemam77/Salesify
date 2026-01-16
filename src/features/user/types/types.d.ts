interface PackageForm {
    name: string
    countryId: string
    daysCount: string
    cityIds?: string[]
    oldPrice: string
    newPrice: string
}

interface PackageFormStepTwo {
    customerName: string
    customerPhone: string
    customerEmail: string
}

export interface PackageFormStepThree {
    days: Day[]
}

export type Day = {
    id?: string;
    packageId?: string;
    dayNumber: number;
} & (
        | {
            type: "TOUR";
            tourId: string;
            customText?: null | string;
            customDescription?: null | string;
        }
        | {
            type: "CUSTOM";
            tourId?: null | string;
            customText: string | null;
            customDescription: string | null;
        }
    );


export interface PackageFormStepFour {
    cityId: string
    content: string
    hotels: Hotel[]
    restaurants: Restaurant[]
    attractions: Attraction[]
}

export interface Hotel {
    name: string
    link: string
}

export interface Restaurant {
    name: string
    link: string
}

export interface Attraction {
    name: string
    link: string
}

export interface PackageFormStepFive {
    include: string[]
    exclude: string[]
}

export interface City {
    id: string
    name: string
    isActive: boolean
    country: Country
}

export interface Country {
    id: string
    name: string
    isActive: boolean
}

export interface Tour {
    id: string
    name: string
    description: string
    photo: string
    photo: string
    cityId: string
}

export interface NoteItem {
    name: string;
    link?: string;
}

export interface CityNote {
    cityId: string;
    content?: string;
    hotels: NoteItem[];
    restaurants: NoteItem[];
    attractions: NoteItem[];
}

export interface PackageNotesForm {
    notes: string;
    cityNotes: CityNote[];
}


export interface PackageBasicInfo {
    name: string
    numOfPersons: number
    startDate: string
    country: Country
    cities: City[]
    oldPrice: number
    newPrice: number
    daysCount: number
}

export interface PackageCustomerInfo {
    clientName: string
    clientPhone: string
    clientEmail: string
}


export interface PackageInfo {
    packageId: string;
    name: string;
    numOfPersons: number;
    startDate: string;
    country: { id: string; name: string };
    cities: { id: string; name: string }[];
    oldPrice: number;
    newPrice: number;
    daysCount: number;
}

export interface Service {
    id: string;
    packageId: string;
    serviceId: string;
    type: "INCLUDED" | "EXCLUDED";
}

export interface Sales {
    id: string;
    name: string;
    email: string;
    role: string;
}

export interface PackageData {
    package: PackageInfo;
    days: Day[];
    cityNotes: CityNote[];
    services: Service[];
    sales: Sales;
}
