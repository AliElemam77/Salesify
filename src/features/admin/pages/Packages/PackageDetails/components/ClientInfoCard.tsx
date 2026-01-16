import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

interface ClientInfoCardProps {
  name: string;
  email: string;
  phone: string;
}

export default function ClientInfoCard({
  name,
  email,
  phone,
}: ClientInfoCardProps) {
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
          <FaUser className="text-white w-5 h-5" />
        </motion.div>
        <h3 className="text-xl font-bold">معلومات العميل</h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4 p-3 rounded-xl bg-background/50 border border-border-light/30">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
            <FaUser className="text-indigo-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-text-muted">الاسم</p>
            <p className="font-bold truncate">{name}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 rounded-xl bg-background/50 border border-border-light/30">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
            <FaEnvelope className="text-blue-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-text-muted">البريد الإلكتروني</p>
            <p className="font-bold truncate">{email}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 rounded-xl bg-background/50 border border-border-light/30">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
            <FaPhone className="text-green-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-text-muted">رقم الهاتف</p>
            <p className="font-bold truncate">{phone}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
