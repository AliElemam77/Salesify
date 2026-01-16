import { motion } from "framer-motion";
import { FaCalendarDay } from "react-icons/fa";
import type { Day } from "../types";

interface ItineraryListProps {
  days: Day[];
}

export default function ItineraryList({ days }: ItineraryListProps) {
  if (!days || days.length === 0) return null;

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
          className="w-10 h-10 bg-linear-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 360 }}
        >
          <FaCalendarDay className="text-white w-5 h-5" />
        </motion.div>
        <h3 className="text-xl font-bold">
          برنامج الرحلة ({days.length} أيام)
        </h3>
      </div>

      <div className="space-y-4">
        {days.map((day) => (
          <motion.div
            key={day.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02, x: -5 }}
            className="border-r-4 border-indigo-500 bg-background rounded-lg p-4 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-linear-to-br from-indigo-100 to-indigo-200 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-bold text-sm w-10 h-10 flex items-center justify-center">
                  {day.dayNumber}
                </span>
              </div>
              <h4 className="font-bold text-lg text-indigo-600 break-all">
                {day.type === "TOUR"
                  ? day.tour?.name
                  : day.customText || `اليوم ${day.dayNumber}`}
              </h4>
            </div>
            <p className="text-text-muted text-sm pr-11 break-all">
              {day.type === "TOUR"
                ? day.tour?.description
                : day.customDescription}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
