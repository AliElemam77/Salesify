import { motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

interface Service {
  id: string;
  type: "INCLUDED" | "EXCLUDED";
  service: { id: string; name: string };
}

interface ServicesSidebarProps {
  services: Service[];
}

export default function ServicesSidebar({ services }: ServicesSidebarProps) {
  const includedServices = services?.filter((s) => s.type === "INCLUDED");
  const excludedServices = services?.filter((s) => s.type === "EXCLUDED");

  return (
    <div className="flex flex-col gap-6 sticky top-6 h-fit">
      {/* Included Services */}
      {includedServices?.length > 0 && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          className="bg-surface border border-border-light rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              className="w-10 h-10 bg-linear-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 360 }}
            >
              <FaCheckCircle className="text-white w-5 h-5" />
            </motion.div>
            <h3 className="text-xl font-bold">الخدمات المشمولة</h3>
          </div>
          <div className="flex flex-col gap-3 max-h-80 overflow-y-auto custom-scrollbar">
            {includedServices.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border-light hover:border-green-400 transition-all"
              >
                <FaCheckCircle className="text-green-500 w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">
                  {service.service.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Excluded Services */}
      {excludedServices?.length > 0 && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          className="bg-surface border border-border-light rounded-2xl p-6 shadow-lg"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              className="w-10 h-10 bg-linear-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 360 }}
            >
              <FaTimesCircle className="text-white w-5 h-5" />
            </motion.div>
            <h3 className="text-xl font-bold">الخدمات غير المشمولة</h3>
          </div>
          <div className="flex flex-col gap-3 max-h-80 overflow-y-auto custom-scrollbar">
            {excludedServices.map((service) => (
              <div
                key={service.id}
                className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border-light hover:border-red-400 transition-all"
              >
                <FaTimesCircle className="text-red-500 w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">
                  {service.service.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
