import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../navigation/Sidebar";
import Header from "../navigation/Header";
import ScrollToTop from "../common/ScrollToTop/ScrollToTop";
import useUserRole from "../../hooks/useUserRole";

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isUser } = useUserRole();
  return (
    <div className="flex min-h-screen">
      <ScrollToTop />
      {!isUser && (
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}
      <div className={`flex-1 flex flex-col ${!isUser ? "md:mr-80" : ""} transition-all duration-300`}>
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
