import { Navigate, Outlet } from "react-router-dom";

type Role = "SUPER_ADMIN" | "ADMIN" | "USER";

interface ProtectedRouteProps {
  allowedRoles?: Role[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const token = localStorage.getItem("token");
  const userString = localStorage.getItem("user");

  let user = null;
  try {
    user = userString ? JSON.parse(userString) : null;
  } catch (error) {
    console.error("Error parsing user from localStorage", error);
  }

  if (!token) {
    return <Navigate to="/admin/Login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
