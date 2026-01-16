import { motion } from "framer-motion";
import { FaCity } from "react-icons/fa";

interface CitiesListProps {
  cities: { id: string; name: string }[];
}

export default function CitiesList({ cities }: CitiesListProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      className="bg-surface border border-border-light rounded-2xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          className="w-10 h-10 bg-linear-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 360 }}
        >
          <FaCity className="text-white w-5 h-5" />
        </motion.div>
        <h3 className="text-xl font-bold">المدن ({cities.length})</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {cities.map((city, idx) => (
          <motion.div
            key={city.id}
            whileHover={{ scale: 1.05, x: -5 }}
            className="flex items-center gap-3 p-3 bg-background rounded-xl border border-border-light hover:border-orange-400 transition-all"
          >
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-orange-600 font-bold text-sm">
                {idx + 1}
              </span>
            </div>
            <span className="font-medium">{city.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
