import { create } from "zustand";

interface PackageDaysState {
  dayCount: number;
  packageId: string ;


  setDayCount: (count: number) => void;
  setPackageId: (id: string) => void;
  resetDayCount: () => void;
}

export const usePackageDaysStore = create<PackageDaysState>((set) => ({
  dayCount: 0,
  packageId: "",

  setDayCount: (count) => set({ dayCount: count }),
  setPackageId: (id) => set({ packageId: id }),
  resetDayCount: () => set({ dayCount: 0 }),
}));
