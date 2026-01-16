import { useState } from "react";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import Loader from "../../../../../shared/components/common/Loader/Loader";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import { HiCurrencyDollar } from "react-icons/hi";
import { Link } from "react-router-dom";
import EditPackageModal from "./EditPackageModal";
import SearchInput from "../../../../../shared/components/common/SearchInput/SearchInput";
import { motion, AnimatePresence } from "framer-motion";

interface Package {
  package: {
    packageId: string;
    name: string;
    oldPrice: number;
    newPrice: number;
    pdfUrl: string;
    country: {
      id: string;
      name: string;
    };

    cities: {
      id: string;
      name: string;
    }[];
    daysCount: number;
    numOfPersons?: number;
  };
  sales: {
    id: string;
    name: string;
    role: string;
  };
}

export default function AllPackages() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<
    Package["package"] | null
  >(null);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: packages,
    isLoading,
    deleteItem,
  } = useCrud({
    endpoint: "/packages",
    queryKey: "packages",
  });

  const handleEdit = (pkg: Package["package"]) => {
    setSelectedPackage(pkg);
    setIsEditModalOpen(true);
  };

  const filteredPackages = packages?.filter(
    (pkg: Package) =>
      pkg.package.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.package.country.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      pkg.package.cities.some((city: { name: string }) =>
        city.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  if (isLoading) return <Loader />;

  return (
    <>
      <EditPackageModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPackage(null);
        }}
        pkg={selectedPackage}
      />

      <div className="flex flex-col gap-8 max-w-7xl mx-auto">
        <SectionHeader title="الباقات" description="عرض جميع الباقات هنا" />

        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="ابحث عن باقة، دولة، أو مدينة..."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPackages?.map((pkg: Package) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={pkg.package.packageId}
                className="glass-effect p-6 border border-border-light/20 hover:border-primary/50 transition-all duration-500 rounded-3xl shadow-xl flex flex-col gap-6 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors" />

                <div className="flex items-start justify-between relative z-10">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-text group-hover:text-primary transition-colors line-clamp-1">
                      {pkg.package.name}
                    </h2>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                        {pkg.package.country.name}
                      </span>
                      <span className="px-3 py-1 bg-surface-elevated text-text-muted text-xs font-medium rounded-full border border-border-light/20">
                        {pkg.package.daysCount} أيام
                      </span>
                    </div>
                  </div>

                  <div className="text-left">
                    <div className="flex items-center gap-1 text-text-muted line-through text-sm opacity-60">
                      <span>{pkg.package.oldPrice}</span>
                      <HiCurrencyDollar />
                    </div>
                    <div className="flex items-center gap-1 text-2xl font-black text-primary">
                      <span>{pkg.package.newPrice}</span>
                      <HiCurrencyDollar />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 relative z-10">
                  <div className="flex items-start gap-2">
                    <span className="text-sm font-bold text-text-muted shrink-0 mt-0.5">
                      المدن:
                    </span>
                    <p className="text-sm text-text leading-relaxed">
                      {pkg.package.cities
                        ?.map((city: { name: string; id: string }) => city.name)
                        .join(" • ")}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto relative z-10">
                  <button
                    onClick={() => handleEdit(pkg.package)}
                    className="flex-1 bg-primary/10 text-primary hover:bg-primary hover:text-white px-4 py-3 rounded-2xl transition-all font-bold text-sm"
                  >
                    تعديل
                  </button>
                  <button
                    onClick={() => deleteItem(pkg.package.packageId)}
                    className="flex-1 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-3 rounded-2xl transition-all font-bold text-sm"
                  >
                    حذف
                  </button>
                  <Link
                    to={`/all-packages/${pkg.package.packageId}`}
                    className="flex-1"
                  >
                    <button className="w-full bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white px-4 py-3 rounded-2xl transition-all font-bold text-sm">
                      عرض التفاصيل
                    </button>
                  </Link>
                  {pkg.sales.role !== "SUPER_ADMIN" && (
                    <a
                      href={pkg.package.pdfUrl}
                      target="_blank"
                      className="flex-1 bg-secondary/10 text-secondary hover:bg-secondary hover:text-white px-4 py-3 rounded-2xl transition-all font-bold text-sm text-center flex items-center justify-center"
                    >
                      معاينة PDF
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredPackages?.length === 0 && (
            <div className="col-span-full text-center py-24 bg-surface-elevated rounded-3xl border border-dashed border-border-light/50">
              <p className="text-text-muted text-lg">
                لم يتم العثور على باقات تطابق بحثك "{searchTerm}"
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
