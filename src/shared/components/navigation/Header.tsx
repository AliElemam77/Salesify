import { FaUserCircle, FaBars, FaSignOutAlt } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import useUserRole from "../../hooks/useUserRole";
import { useState } from "react";
import { useCrud } from "../../hooks/useCrudsQuery";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header = ({ toggleSidebar }: HeaderProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { role, isUser, name } = useUserRole();
  const navigate = useNavigate();
  const { data, isLoading } = useCrud({
    endpoint: "auth/me",
    queryKey: "profile",
  });
  // console.log(data);
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/users-login", { replace: true });
  };

  return (
    <header className="z-20 h-16 px-4 md:px-8 flex items-center justify-between glass-effect border-b border-border-light/30 sticky top-0 transition-all duration-300 shadow-lg">
      <button
        onClick={toggleSidebar}
        className="md:hidden text-text-muted hover:text-primary transition-colors p-2 rounded-lg hover:bg-surface-hover/50"
      >
        <FaBars size={24} />
      </button>

      <div className="flex items-center gap-4 ml-auto">
        {isUser && (
          <button
            onClick={handleLogout}
            className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 transition-all flex items-center gap-2"
            title="تسجيل الخروج"
          >
            <FaSignOutAlt className="text-lg" />
            <span className="text-sm font-bold hidden md:inline">خروج</span>
          </button>
        )}
        {isUser && (
          <div className="h-8 w-px bg-border-light/50 hidden md:block" />
        )}
        {isUser && (
          <button
            onClick={() => navigate("/")}
            className="p-2 rounded-xl text-primary bg-primary/10 hover:bg-primary/20 cursor-pointer transition-all hidden md:flex items-center gap-2"
            title="الرئيسية"
          >
            <IoHome />
          </button>
        )}
        {isUser && (
          <div className="h-8 w-px bg-border-light/50 hidden md:block" />
        )}

        <div
          onMouseEnter={() => {
            setIsDropdownOpen(true);
          }}
          onMouseLeave={() => {
            setIsDropdownOpen(false);
          }}
          className="flex items-center gap-3 cursor-pointer group relative"
        >
          <div className="w-10 h-10 rounded-full bg-linear-to-r from-primary to-primary-hover p-0.5 ">
            <div className="w-full h-full rounded-full bg-surface-elevated flex items-center justify-center overflow-hidden">
              <FaUserCircle className="text-2xl text-text-muted group-hover:text-primary transition-colors" />
            </div>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-text group-hover:text-primary transition-colors">
              {name}
            </p>
            <p className="text-xs text-text-muted">{role}</p>
          </div>
          {isDropdownOpen &&
            (isLoading ? (
              <div className="absolute top-[calc(100%+0.5rem)] right-0 w-64 z-50 origin-top-right p-2 rounded-2xl bg-surface-elevated shadow-2xl border border-border-light/30 backdrop-blur-xl animate-in fade-in zoom-in duration-200">
                <div className="p-3 border-b border-border-light/20 mb-1">
                  <p className="text-sm font-bold text-text truncate">
                    Loading...
                  </p>
                </div>
              </div>
            ) : (
              <div className="absolute top-[calc(100%+0.5rem)] right-0 w-64 z-50 origin-top-right p-2 rounded-2xl bg-surface-elevated shadow-2xl border border-border-light/30 backdrop-blur-xl animate-in fade-in zoom-in duration-200">
                {/* User Info Section */}
                <div className="p-3 border-b border-border-light/20 mb-1">
                  <p className="text-sm font-bold text-text truncate">
                    {data?.user?.name || name}
                  </p>
                  <p className="text-xs text-text-muted truncate mt-0.5">
                    {data?.user?.email}
                  </p>
                </div>

                {/* Role Badge */}
                <div className="px-3 py-2">
                  <div className="flex items-center gap-2 px-2.5 py-1.5 text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 rounded-lg w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    {data?.user?.role || role}
                  </div>
                </div>
                {data?.user?.company && (
                  <div className="px-3 py-2">
                    <div className="flex items-center gap-2 px-2.5 py-1.5 text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 rounded-lg w-fit">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      {typeof data.user.company === "object"
                        ? data.user.company.name
                        : data.user.company}
                    </div>
                  </div>
                )}

                {/* Actions */}

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-500 hover:bg-red-500/5 rounded-xl transition-all duration-200 group"
                >
                  <div className="p-1.5 rounded-lg bg-red-500/5 group-hover:bg-red-500/10 transition-colors">
                    <FaSignOutAlt size={14} />
                  </div>
                  <span className="font-medium">تسجيل الخروج</span>
                </button>
              </div>
            ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
