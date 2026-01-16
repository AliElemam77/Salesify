import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../shared/components/layouts/Layout";
import DashboardPage from "../features/admin/pages/DashboardPage/DashboardPage";
import AdminCreatePackage from "../features/admin/pages/Packages/CreatePackage/CreatePackage";
import CreateCountryAndCity from "../features/admin/pages/CreateCountryAndCity/CreateCountryAndCity";
import CreateTour from "../features/admin/pages/Tours/CreateTours/CreateTour";
import AllCountries from "../features/admin/pages/Countries/AllCountries/AllCountries";
import AllCities from "../features/admin/pages/Cities/AllCities/AllCities";
import CreateServices from "../features/admin/pages/Services/CreateServices/CreateServices";
import AllTours from "../features/admin/pages/Tours/AllTours/AllTours";
import CreateCityNotes from "../features/admin/pages/CityNotes/CreateCityNotes/CreateCityNotes";
import AllCityNotes from "../features/admin/pages/CityNotes/AllCityNotes/AllCityNotes";
import UserCreatePackage from "../features/user/pages/UserCreatePackage";
import UserPackagePreview from "../features/user/pages/UserPackagePreview";
import CreateCompany from "../features/admin/pages/Companies/CreateCompany/CreateCompany";
import AllPackages from "../features/admin/pages/Packages/AllPackages/AllPackages";
import PackageDetails from "../features/admin/pages/Packages/PackageDetails/PackageDetails";
import AdminLogin from "../features/admin/pages/auth/Login/Login";
import Otp from "../shared/pages/Otp/Otp";
import Unauthorized from "../features/admin/pages/auth/Unauthorized/Unauthorized";

import ProtectedRoute from "../shared/components/common/ProtectedRoute/ProtectedRoute";
import PublicRoute from "../shared/components/common/PublicRoute/PublicRoute";
import UsersControl from "../features/admin/pages/Users/UsersControl/UsersControl";
import UsersLogin from "../shared/pages/UsersLogin/UsersLogin";
import ForgetPassword from "../features/admin/pages/auth/ForgetPassword/ForgetPassword";
import NewPassword from "../features/admin/pages/auth/NewPassword/NewPassword";
import Notifications from "../features/admin/pages/Notifications/Notifications";

const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: "users-login",
        element: <UsersLogin />,
      },
      {
        path: "new-password",
        element: <NewPassword />,
      },
      {
        path: "forget-password",
        element: <ForgetPassword />,
      },
      {
        path: "admin/Login",
        element: <AdminLogin />,
      },
      {
        path: "/Otp",
        element: <Otp />,
      },
    ],
  },
  {
    path: "unauthorized",
    element: <Unauthorized />,
  },
  {
    path: "/",
    element: <ProtectedRoute allowedRoles={["SUPER_ADMIN", "ADMIN", "USER"]} />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: "notifications",
            element: <Notifications />,
          },
          {
            element: <ProtectedRoute allowedRoles={["SUPER_ADMIN", "ADMIN"]} />,
            children: [
              {
                path: "users-control",
                element: <UsersControl />,
              },

              {
                path: "create-company",
                element: <ProtectedRoute allowedRoles={["SUPER_ADMIN"]} />,
                children: [
                  {   
                    index: true,
                    element: <CreateCompany />,
                  },
                ],
              },
              {
                path: "all-city-notes",
                element: <AllCityNotes />,
              },
              {
                path: "all-packages",
                element: <AllPackages />,
              },
              {
                path: "admin-create-package",
                element: <AdminCreatePackage />,
              },
              {
                path: "admin-create-city-notes",
                element: <CreateCityNotes />,
              },
              {
                path: "add-country-and-city",
                element: <CreateCountryAndCity />,
              },
              {
                path: "create-tour",
                element: <CreateTour />,
              },
              {
                path: "all-countries",
                element: <AllCountries />,
              },
              {
                path: "all-cities",
                element: <AllCities />,
              },
              {
                path: "all-tours",
                element: <AllTours />,
              },
              {
                path: "create-services",
                element: <CreateServices />,
              },
              {
                path: "/all-packages/:id",
                element: <PackageDetails />,
              },
            ],
          },
          // User Only Routes
          {
            path: "user-create-package",
            element: <ProtectedRoute allowedRoles={["USER"]} />,
            children: [
              {
                index: true,
                element: <UserCreatePackage />,
              },
              {
                path: "preview",
                element: <UserPackagePreview />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
