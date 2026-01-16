import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { City } from "../types/types";

interface UserPackageState {
    dayCount: number;
    packageId: string | null;
    selectedPackageId: string | null;
    maxStep: number;
    step: 0 | 1 | 2 | 3;
    cities: City[];
    packageName: string | null;
    clientName: string | null;
    isPreviewed: boolean;
    setDayCount: (count: number) => void;
    setPackageId: (id: string) => void;
    setSelectedPackageId: (id: string | null) => void;
    setMaxStep: (maxStep: number) => void;
    setStep: (step: 0 | 1 | 2 | 3) => void;
    setCities: (cities: City[]) => void;
    setPackageName: (name: string) => void;
    setClientName: (name: string) => void;
    resetDayCount: () => void;
    clearPackage: () => void;
    setIsPreviewed: (isPreviewed: boolean) => void;
}

export const useUserPackageStore = create<UserPackageState>()(persist((set, get) => ({
    dayCount: 0,
    packageId: null,
    selectedPackageId: null,
    maxStep: 0,
    step: 0,
    cities: [],
    packageName: null,
    clientName: null,
    isPreviewed: false,
    setDayCount: (count: number) => set({ dayCount: count }),
    setPackageId: (id: string) => set({ packageId: id }),
    setSelectedPackageId: (id: string | null) => set({ selectedPackageId: id, maxStep: 0 }),
    setMaxStep: (maxStep: number) => set({ maxStep }),
    setStep: (step: 0 | 1 | 2 | 3) => {
        const currentMax = get().maxStep;
        set({
            step,
            maxStep: Math.max(currentMax, step)
        });
    },
    resetDayCount: () => set({ dayCount: 0 }),
    setCities: (newCities: City[]) => set({ cities: newCities }),
    setPackageName: (name: string) => set({ packageName: name }),
    setClientName: (name: string) => set({ clientName: name }),
    setIsPreviewed: (isPreviewed: boolean) => set({ isPreviewed }),
    clearPackage: () => {
        set({
            packageId: null,
            selectedPackageId: null,
            maxStep: 0,
            dayCount: 0,
            cities: [],
            step: 0,
            packageName: null,
            clientName: null,
            isPreviewed: false,
        });
    },
}), {
    name: "user-package",
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
        dayCount: state.dayCount,
        packageId: state.packageId,
        selectedPackageId: state.selectedPackageId,
        maxStep: state.maxStep,
        step: state.step,
        cities: state.cities,
        packageName: state.packageName,
        clientName: state.clientName,
        isPreviewed: state.isPreviewed,
    }),
}));
