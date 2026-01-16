import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useCrud } from "../../../../../shared/hooks/useCrudsQuery";
import SectionHeader from "../../../../../shared/components/common/SectionHeader/SectionHeader";
import Loader from "../../../../../shared/components/common/Loader/Loader";
import type { PackageDetailsData } from "./types";
import { MdVisibility } from "react-icons/md";

// Components
import PricingCard from "./components/PricingCard";
import InfoGrid from "./components/InfoGrid";
import SalesPersonCard from "./components/SalesPersonCard";
import CitiesList from "./components/CitiesList";
import ItineraryList from "./components/ItineraryList";
import CityDetailsList from "./components/CityDetailsList";
import ServicesSidebar from "./components/ServicesSidebar";
import ClientInfoCard from "./components/ClientInfoCard";
import NotesCard from "./components/NotesCard";

export default function PackageDetails() {
  const { id } = useParams();
  const { data: packageDetails, isLoading } = useCrud<PackageDetailsData>({
    endpoint: `/packages/${id}`,
    queryKey: `packageDetails-${id}`,
  });

  if (isLoading) return <Loader />;
  if (!packageDetails)
    return (
      <div className="text-center py-20 text-text-secondary">
        الباقة غير موجودة
      </div>
    );

  const discount = packageDetails.oldPrice
    ? Math.round(
        ((packageDetails.oldPrice - packageDetails.newPrice) /
          packageDetails.oldPrice) *
          100
      )
    : 0;

  const formattedDate = packageDetails.startDate
    ? new Date(packageDetails.startDate).toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "غير محدد";

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <SectionHeader
          title={packageDetails.name}
          description="عرض تفاصيل الباقة الشاملة"
        />
        <div className="flex items-center gap-3">
          {packageDetails.ticketUrl && (
            <a
              href={packageDetails.ticketUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all font-semibold flex items-center gap-2"
            >
              <MdVisibility size={20} />
              عرض التذكرة
            </a>
          )}
          {packageDetails.pdfUrl && (
            <a
              href={packageDetails.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-secondary-hover text-white px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-secondary/20 transition-all font-semibold flex items-center gap-2"
            >
              <MdVisibility size={20} />
              معاينة PDF
            </a>
          )}
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <PricingCard
            oldPrice={packageDetails.oldPrice}
            newPrice={packageDetails.newPrice}
            discount={discount}
          />

          <InfoGrid
            countryName={packageDetails.country.name}
            daysCount={packageDetails.daysCount}
            numOfPersons={packageDetails.numOfPersons}
            children={packageDetails.children}
            formattedDate={formattedDate}
          />

          <NotesCard notes={packageDetails.notes} />

          <ItineraryList days={packageDetails.days} />

          <CityDetailsList cityNotes={packageDetails.cityNotes} />
        </div>

        {/* Sidebar */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="lg:col-span-1 flex flex-col gap-6"
        >
          <ClientInfoCard
            name={packageDetails.clientName}
            email={packageDetails.clientEmail}
            phone={packageDetails.clientPhone}
          />
          <SalesPersonCard sales={packageDetails.sales} />
          <ServicesSidebar services={packageDetails.services} />
          {packageDetails.cities && packageDetails.cities.length > 0 && (
            <CitiesList cities={packageDetails.cities} />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
