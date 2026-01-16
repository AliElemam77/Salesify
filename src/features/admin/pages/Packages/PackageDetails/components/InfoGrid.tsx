import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaGlobe,
  FaCalendarAlt,
  FaUserFriends,
  FaCalendarDay,
} from "react-icons/fa";

interface InfoGridProps {
  countryName: string;
  daysCount: number;
  numOfPersons: number;
  children: number | null;
  formattedDate: string;
}

export default function InfoGrid({
  countryName,
  daysCount,
  numOfPersons,
  children,
  formattedDate,
}: InfoGridProps) {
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
          className="w-10 h-10 bg-linear-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 360 }}
        >
          <FaMapMarkerAlt className="text-white w-5 h-5" />
        </motion.div>
        <h3 className="text-xl font-bold">المعلومات الأساسية</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center shrink-0">
            <FaGlobe className="text-purple-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-text-muted text-sm">الدولة</p>
            <p className="font-semibold text-lg">{countryName}</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
            <FaCalendarAlt className="text-green-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-text-muted text-sm">المدة</p>
            <p className="font-semibold text-lg">{daysCount} أيام</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center shrink-0">
            <FaUserFriends className="text-orange-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-text-muted text-sm">العدد</p>
            <p className="font-semibold text-lg">
              {numOfPersons} بالغين
              {children && children > 0 ? ` + ${children} أطفال` : ""}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shrink-0">
            <FaCalendarDay className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-text-muted text-sm">تاريخ البدء</p>
            <p className="font-semibold text-lg">{formattedDate}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
