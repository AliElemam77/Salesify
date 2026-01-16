import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MdDashboard } from "react-icons/md";
import { FaSignOutAlt, FaTimes, FaUserCircle, FaHistory } from "react-icons/fa";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { RiSuitcaseLine } from "react-icons/ri";
import { BsMap, BsFlag, BsChatLeftText } from "react-icons/bs";
import { TbEaseInOutControlPoints } from "react-icons/tb";
import { Logout } from "../../../apiServices/adminLogin";

type Role = "superAdmin" | "admin" | "user";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const { name, email, role } = user as {
    name: string;
    email: string;
    role: Role;
  };

  const navGroups = [
    {
      title: "الرئيسي",
      items: [
        {
          path: "/",
          label: "لوحة التحكم",
          icon: <MdDashboard size={22} />,
          roles: ["SUPER_ADMIN", "ADMIN", "USER"],
        },
      ],
    },
    {
      title: "الإدارة",
      items: [
        {
          path: "/users-control",
          label: "المستخدمين",
          icon: <TbEaseInOutControlPoints size={20} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          path: "/admin-create-city-notes",
          label: "ملاحظات المدن",
          icon: <BsChatLeftText size={20} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          path: "/add-country-and-city",
          label: "المواقع",
          icon: <BsFlag size={20} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          path: "/create-tour",
          label: "الجولات",
          icon: <BsMap size={20} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          path: "/admin-create-package",
          label: "الباقات",
          icon: <RiSuitcaseLine size={22} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          path: "/create-services",
          label: "الخدمات",
          icon: <HiOutlineOfficeBuilding size={22} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
        {
          path: "/create-company",
          label: "الشركة",
          icon: <HiOutlineOfficeBuilding size={22} />,
          roles: ["SUPER_ADMIN"],
        },
        {
          path: "/user-create-package",
          label: "انشاء باقة",
          icon: <HiOutlineOfficeBuilding size={22} />,
          roles: ["USER"],
        },
      ],
    },
    {
      title: "النظام",
      items: [
        {
          path: "/notifications",
          label: "السجلات",
          icon: <FaHistory size={20} />,
          roles: ["SUPER_ADMIN", "ADMIN"],
        },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-40 md:hidden backdrop-blur-md"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 start-0 h-screen w-72 sm:w-80 z-50
          bg-linear-to-b from-surface via-surface-hover to-surface-elevated
          backdrop-blur-xl border-e border-border-light/30 shadow-2xl
          transform transition-all duration-500
          ${isOpen ? "translate-x-0" : "translate-x-full"}
          md:translate-x-0
          rounded-bl-[90px]
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 flex items-center justify-between border-b border-border-light/30">
            <img
              src="/logos/main-logo.svg"
              alt="Saleify"
              className="w-40 brightness-110 drop-shadow-lg"
            />
            <button
              onClick={onClose}
              className="md:hidden p-2 rounded-full hover:bg-surface-hover"
            >
              <FaTimes size={20} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar">
            {navGroups.map((group, idx) => {
              const filteredItems = group.items.filter((item) =>
                item.roles.includes(role)
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={idx} className="mb-8">
                  <h3 className="px-4 mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-text-dim/60">
                    {group.title}
                  </h3>

                  <div className="space-y-1.5">
                    {filteredItems.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `group flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all relative
                          ${
                            isActive
                              ? "bg-linear-to-r from-primary to-primary-hover text-white shadow-lg"
                              : "text-text-secondary hover:bg-surface-hover"
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            {isActive && (
                              <motion.div
                                layoutId="activeNav"
                                className="absolute right-0 top-0 bottom-0 w-1.5 bg-white rounded-l-full"
                              />
                            )}
                            <span
                              className={`${
                                isActive
                                  ? "text-white"
                                  : "text-text-muted group-hover:text-primary"
                              }`}
                            >
                              {item.icon}
                            </span>
                            <span className="text-sm">{item.label}</span>
                          </>
                        )}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* User & Logout */}
          <div className="p-4 border-t border-border-light/30">
            <div className="flex items-center gap-3 p-3 mb-3 rounded-2xl bg-surface-elevated/50">
              <FaUserCircle size={38} className="text-primary" />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{name}</p>
                <p className="text-[11px] text-text-muted truncate">{email}</p>
              </div>
            </div>

            <button
              onClick={Logout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-bl-full  text-text-muted hover:text-danger hover:bg-danger/10 transition"
            >
              <FaSignOutAlt />
              <span className="text-sm">تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
