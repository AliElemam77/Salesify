export type Role = "SUPER_ADMIN" | "ADMIN" | "USER";

export interface User {
  id: string;
  name: string;
  role: Role;
}


import { create } from "zustand";

interface AuthState {
  
  isForbidden: boolean;
  forbiddenMessage: string;

  setForbidden: (message: string) => void;
  clearForbidden: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isForbidden: false,
  forbiddenMessage: "",

  setForbidden: (message) =>
    set({
      isForbidden: true,
      forbiddenMessage: message,
    }),

  clearForbidden: () =>
    set({
      isForbidden: false,
      forbiddenMessage: "",
    }),

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  },
}));

