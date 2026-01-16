import { useState } from "react";
import { FaTrash, FaSpinner } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useUserPackageStore } from "../store/useUserPackage";
import { useCrud } from "../../../shared/hooks/useCrudsQuery";

export default function FloatingCancelButton() {
  const { packageId, clearPackage } = useUserPackageStore();
  const [isConfirming, setIsConfirming] = useState(false);

  const { deleteItem, deleting } = useCrud({
    queryKey: ["packages"],
    endpoint: "/packages",
  });

  const handleCancel = async () => {
    if (!packageId) return;

    await deleteItem(packageId, {
      onSuccess: () => {
        clearPackage();
        setIsConfirming(false);
      },
    });
  };

  if (!packageId) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence mode="wait">
        {!isConfirming ? (
          <motion.button
            key="cancel-btn"
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: -180 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsConfirming(true)}
            className="p-4 bg-red-500 text-white rounded-full shadow-lg shadow-red-500/30 hover:bg-red-600 transition-colors group flex items-center justify-center gap-2"
            title="إلغاء البرنامج"
          >
            <FaTrash className="text-2xl" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-bold">
              إلغاء
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="confirm-dialog"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-white/90 backdrop-blur-md border border-red-200 p-4 rounded-2xl shadow-xl flex flex-col gap-3 min-w-50"
          >
            <p className="text-sm font-bold text-red-600 text-center">
              هل أنت متأكد من الإلغاء؟
              <br />
              <span className="text-xs font-normal text-text-muted">
                سيتم حذف جميع البيانات
              </span>
            </p>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setIsConfirming(false)}
                className="px-3 py-1.5 text-xs font-bold text-text-muted hover:bg-gray-100 rounded-lg transition-colors"
                disabled={deleting}
              >
                تراجع
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-1.5 text-xs font-bold bg-red-500 text-white hover:bg-red-600 rounded-lg shadow-md shadow-red-500/20 transition-all flex items-center gap-2"
                disabled={deleting}
              >
                {deleting ? (
                  <FaSpinner className="animate-spin" />
                ) : (
                  <FaTrash />
                )}
                نعم، احذف
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
