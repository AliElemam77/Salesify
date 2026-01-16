export type Day = {
  id: string;
  dayNumber: number;
  type: "TOUR" | "CUSTOM";
  tourId: string | null;
  customText: string | null;
  customDescription: string | null;
  tour: {
    id: string;
    name: string;
    description: string;
    photo: string;
  } | null;
};

export type CityNote = {
  id: string;
  cityId: string;
  content: string;
  city: { name: string };
  hotels: { name: string; link: string }[];
  attractions: { name: string; link: string }[];
  restaurants: { name: string; link: string }[];
};

export interface PackageDetailsData {
  id: string;
  name: string;
  oldPrice: number;
  newPrice: number;
  numOfPersons: number;
  startDate: string;
  daysCount: number;
  days: Day[];
  country: { id: string; name: string };
  cities: { id: string; name: string }[];
  cityNotes: CityNote[];
  services: {
    id: string;
    type: "INCLUDED" | "EXCLUDED";
    service: { id: string; name: string };
  }[];
  notes: string[];
  children: number | null;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  pdfUrl: string;
  ticketUrl: string | null;
  sales: {
    name: string;
    email: string;
    role: string;
  };
}
