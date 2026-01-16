import { useMemo } from "react";

type UserRole = "ADMIN" | "USER" | "SUPER_ADMIN" | null;

export default function useUserRole() {
    const role = useMemo<UserRole>(() => {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        return user.role || null;
    }, []);

    const name = useMemo<UserRole>(() => {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        return user.name || null;
    }, []);
    
    const isAdmin = role === "ADMIN";
    const isUser = role === "USER";
    const isSuperAdmin = role === "SUPER_ADMIN";
    const isAuthenticated = Boolean(role);

    return {
        role,
        name,
        isAdmin,
        isUser,
        isSuperAdmin,
        isAuthenticated,
    };
}
