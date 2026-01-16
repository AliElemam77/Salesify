import { useState } from "react";
import Loader from "../../../../../shared/components/common/Loader/Loader";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import SearchInput from "../../../../../shared/components/common/SearchInput/SearchInput";
import { motion, AnimatePresence } from "framer-motion";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import { useNavigate } from "react-router-dom";

export default function AllCountries() {
  const {
    data: countries,
    isLoading,
    deleteItem,
  } = useCrud<{ id: number; name: string }>({
    endpoint: "/countries",
    queryKey: "countries",
    enabled: true,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredCountries = countries?.filter((country: { name: string }) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  if (isLoading) return <Loader />;

  if (countries?.length === 0)
    return (
      <div className="flex flex-col gap-4 justify-center items-center min-h-[calc(100vh-10rem)] text-lg">
        لم يتم العثور على دول
        <button
          onClick={() => navigate("/add-country-and-city")}
          className="bg-primary text-white px-2 py-1 rounded-lg hover:bg-primary-hover transition-colors cursor-pointer"
        >
          إضافة دولة
        </button>
      </div>
    );

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      {/* Header */}
      <SectionHeader title="جميع الدول" description="إدارة جميع الدول من هنا" />

      <SearchInput
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="ابحث عن دولة..."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredCountries?.map((country: { id: number; name: string }) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={country.id}
              className="flex h-28 items-center gap-4 bg-surface-elevated p-6 rounded-2xl border border-border-light/20 hover:border-primary/50 transition-all duration-300 shadow-sm group"
            >
              <div className="flex-1">
                <p className="text-xl font-bold text-text group-hover:text-primary transition-colors">
                  {country.name}
                </p>
              </div>
              <button
                onClick={() => deleteItem(country.id)}
                className="bg-red-500/10 text-red-500 px-5 py-2.5 rounded-xl hover:bg-red-500 hover:text-white transition-all font-bold text-sm cursor-pointer"
              >
                حذف
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredCountries?.length === 0 && (
        <div className="flex flex-col gap-6 justify-center items-center py-20 bg-surface-elevated rounded-3xl border border-dashed border-border-light/50">
          <p className="text-text-muted text-lg font-medium">
            {searchTerm
              ? `لم يتم العثور على نتائج للبحث عن "${searchTerm}"`
              : "لم يتم العثور على دول"}
          </p>
          <button
            onClick={() => navigate("/add-country-and-city")}
            className="bg-primary text-white px-8 py-3 rounded-xl hover:bg-primary-hover transition-all font-bold shadow-lg shadow-primary/20 cursor-pointer"
          >
            إضافة دولة جديدة
          </button>
        </div>
      )}
    </div>
  );
}
