import { RiSuitcaseLine } from "react-icons/ri";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { BsChatLeftText, BsFlag, BsMap } from "react-icons/bs";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import useUserRole from "../../../../shared/hooks/useUserRole";
import { FaChevronLeft, FaBoxOpen, FaDownload } from "react-icons/fa";
import { useState } from "react";
import PackageSelectionModal from "../../../user/components/PackageSelectionModal";

const quickActions = [
  {
    title: "إنشاء باقة",
    description: "تصميم وإطلاق باقات سفر جديدة",
    icon: <RiSuitcaseLine size={32} />,
    link: "/admin-create-package",
    gradient: "from-primary to-primary-hover",
    iconBg: "bg-primary/10",
  },
  {
    title: "إضافة شركة",
    description: "تسجيل شركات شريكة جديدة",
    icon: <HiOutlineOfficeBuilding size={32} />,
    link: "/create-company",
    gradient: "from-secondary to-secondary-hover",
    iconBg: "bg-secondary/10",
    superAdminOnly: true,
  },
  {
    title: "إضافة خدمة",
    description: "توسيع عروض خدماتك",
    icon: <HiOutlineOfficeBuilding size={32} />,
    link: "/create-services",
    gradient: "from-accent to-accent-hover",
    iconBg: "bg-accent/10",
  },
  {
    title: "إضافة ملاحظات مدينة",
    description: "توثيق معالم المدينة ونصائحها",
    icon: <BsChatLeftText size={28} />,
    link: "/admin-create-city-notes",
    gradient: "from-success to-primary-light",
    iconBg: "bg-success/10",
  },
  {
    title: "إضافة موقع",
    description: "إضافة دول ومدن جديدة",
    icon: <BsFlag size={28} />,
    link: "/add-country-and-city",
    gradient: "from-secondary-light to-secondary",
    iconBg: "bg-secondary-light/10",
  },
  {
    title: "إضافة جولة",
    description: "إنشاء تجارب جولات مثيرة",
    icon: <BsMap size={28} />,
    link: "/create-tour",
    gradient: "from-primary-light to-primary",
    iconBg: "bg-primary-light/10",
  },
];

const DashboardPage = () => {
  const { isAdmin, isSuperAdmin, isUser } = useUserRole();
  const [showPackageModal, setShowPackageModal] = useState(false);
  const filteredQuickActions = quickActions.filter((action) => {
    if (action.superAdminOnly) return isSuperAdmin;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Hero Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden bg-linear-to-r from-primary/10 via-primary-light/5 to-transparent border border-primary/20 rounded-2xl p-8 md:p-10"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-light/5 rounded-full blur-3xl" />

        <div className="relative z-10  ">
          <h1 className="text-4xl md:text-5xl  p-2 font-bold bg-linear-to-r from-primary via-primary-light to-primary bg-clip-text text-transparent">
            أهلاً بك في سيلزيفاي
          </h1>
          <p className="text-lg md:text-xl text-text-muted p-2">
            الحل الشامل لإدارة المبيعات والمخزون الخاص بك
          </p>
        </div>
      </motion.div>

      {/* About System Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-surface border border-border-light/30 rounded-xl p-6 md:p-8 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className=" rounded-lg  flex items-center justify-center text-white shadow-lg ">
            <img src="/logos/fav-logo.svg" alt=" dsa" className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-text">
              عن <span className="text-primary">سيلزيفاي</span>
            </h2>
            <p className="text-base md:text-lg text-text-secondary leading-relaxed">
              نظامنا تم تصميمه خصيصًا لتبسيط وإدارة سير العمل الخاص بالباقات
              السياحية بشكل ذكي وسلس. يساعدك النظام على إنشاء وتنظيم البرامج
              السياحية، توزيع الأيام والجولات، وتخصيص تفاصيل كل باقة بدقة عالية.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions Grid */}
      {(isAdmin || isSuperAdmin) && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-bold text-text">
              إجراءات سريعة
            </h2>
            <div className="flex-1 h-px bg-linear-to-r from-border-light to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <Link
                  to={action.link}
                  className="group relative overflow-hidden bg-surface border border-border-light/30 rounded-xl p-6 hover:border-primary/50 transition-all duration-300 block h-full shadow-lg hover:shadow-xl hover:shadow-primary/10"
                >
                  {/* Gradient Overlay on Hover */}
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${action.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />

                  {/* Content */}
                  <div className="relative z-10 space-y-4">
                    {/* Icon */}
                    <div
                      className={`w-16 h-16 rounded-xl ${action.iconBg} border border-border-light/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                    >
                      {action.icon}
                    </div>

                    {/* Text */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-text group-hover:text-primary transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed">
                        {action.description}
                      </p>
                    </div>

                    {/* Arrow Indicator */}
                    <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:-translate-x-2">
                      <span className="text-sm font-semibold">ابدأ الآن</span>
                      <svg
                        className="w-4 h-4 rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 left-0 w-20 h-20 bg-linear-to-br from-primary/10 to-transparent rounded-br-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}
      {isUser && (
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-bold text-text">
              إجراءات سريعة
            </h2>
            <div className="flex-1 h-px bg-linear-to-r from-border-light to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                to="/user-create-package"
                className="group relative block p-8 bg-surface border border-primary/20 rounded-[2.5rem] overflow-hidden hover:border-primary transition-all duration-500 shadow-2xl hover:shadow-primary/20"
              >
                {/* Animated Background Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/10 rounded-full -ml-20 -mb-20 blur-3xl group-hover:bg-secondary/20 transition-colors duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 bg-linear-to-br from-primary to-primary-hover rounded-3xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    <RiSuitcaseLine size={48} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-text group-hover:text-primary transition-colors duration-300">
                      إنشاء بطاقة برنامج
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      ابدأ بتصميم برنامج سياحي مخصص لعملائك بكل سهولة واحترافية.
                    </p>
                  </div>

                  <div className="w-full py-4 bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2">
                    <span>ابدأ الآن</span>
                    <FaChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <button
                onClick={() => setShowPackageModal(true)}
                className="group cursor-pointer relative block w-full text-right p-8 bg-surface border border-secondary/20 rounded-[2.5rem] overflow-hidden hover:border-secondary transition-all duration-500 shadow-2xl hover:shadow-secondary/20 h-full"
              >
                {/* Animated Background Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-secondary/20 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/10 rounded-full -ml-20 -mb-20 blur-3xl group-hover:bg-primary/20 transition-colors duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 bg-linear-to-br from-secondary to-secondary-hover rounded-3xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">
                    <FaBoxOpen size={48} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-text group-hover:text-secondary transition-colors duration-300">
                      اختيار باقة جاهزة
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      اختر من بين مجموعة من الباقات الجاهزة والمصممة مسبقاً
                      لراحتك.
                    </p>
                  </div>

                  <div className="w-full py-4 bg-secondary/10 group-hover:bg-secondary text-secondary group-hover:text-white rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2">
                    <span>تصفح الباقات</span>
                    <FaChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            </motion.div>
            {/* download salesify desktop app  */}
            <motion.a
              target="_blank"
              href="https://drive.google.com/drive/folders/1eMNREjSl_uX9Tx5HoWVA4lA9S_dwBDOb"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="group relative block w-full text-right p-8 bg-surface border border-red-500/20 rounded-[2.5rem] overflow-hidden hover:border-red-500 transition-all duration-500 shadow-2xl hover:shadow-red-500/20 h-full">
                {/* Animated Background Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-red-500/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-red-500/20 transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-500/10 rounded-full -ml-20 -mb-20 blur-3xl group-hover:bg-red-500/20 transition-colors duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 bg-linear-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">
                    <FaDownload size={48} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-text group-hover:text-red-500 transition-colors duration-300">
                      تحميل تطبيق سيلزيفاي علي الكمبيوتر
                    </h3>
                    <p className="text-text-muted leading-relaxed">
                      لو عايز تنزل تطبيق سيلزيفاي علي الكمبيوتر اضغط هنا
                    </p>
                  </div>

                  <div className="w-full py-4 bg-red-500/10 group-hover:bg-red-500 text-red-500 group-hover:text-white rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2">
                    <span>تحميل الآن</span>
                    <FaChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      )}

      {/* Package Selection Modal */}
      <PackageSelectionModal
        isOpen={showPackageModal}
        onClose={() => setShowPackageModal(false)}
      />
    </div>
  );
};

export default DashboardPage;
