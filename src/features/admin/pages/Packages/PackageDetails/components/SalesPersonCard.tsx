import { motion } from "framer-motion";
import { FaUserTie } from "react-icons/fa";

interface SalesPersonCardProps {
  sales: {
    name: string;
    email: string;
    role: string;
  } | null;
}

export default function SalesPersonCard({ sales }: SalesPersonCardProps) {
  if (!sales) return null;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      className="bg-surface border border-border-light rounded-2xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-linear-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center">
          <FaUserTie className="text-white w-5 h-5" />
        </div>
        <h3 className="text-xl font-bold">مسؤول المبيعات</h3>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
        <div>
          <p className="text-text-muted text-sm">الاسم</p>
          <p className="font-semibold">{sales.name}</p>
        </div>
        <div>
          <p className="text-text-muted text-sm">البريد الإلكتروني</p>
          <p className="font-semibold">{sales.email}</p>
        </div>
      </div>
    </motion.div>
  );
}
