import { useAuthStore } from "../../../hooks/useAuthStore";
import { motion, AnimatePresence } from "framer-motion";
import { MdBlock, MdClose } from "react-icons/md";
import { FaExclamationTriangle } from "react-icons/fa";

const ForbiddenModal = () => {
  const { isForbidden, forbiddenMessage, clearForbidden } = useAuthStore();

  return (
    <AnimatePresence>
      {isForbidden && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed z-50 inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={clearForbidden}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-linear-to-br from-surface via-surface-elevated to-surface-hover rounded-3xl p-8 max-w-md w-full shadow-2xl border border-border-light/30 overflow-hidden"
          >
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-secondary/10 animate-pulse" />

            {/* Close Button */}
            <button
              onClick={clearForbidden}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-surface-hover/50 hover:bg-surface-hover border border-border-light/30 transition-all duration-300 hover:scale-110 group"
            >
              <MdClose className="w-5 h-5 text-text-muted group-hover:text-text-main transition-colors" />
            </button>

            {/* Icon Container */}
            <div className="relative flex justify-center mb-6">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", damping: 15 }}
                className="relative"
              >
                {/* Pulsing Background Circle */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-primary/30 rounded-full blur-xl"
                />

                {/* Main Icon Container */}
                <div className="relative w-24 h-24 rounded-full bg-linear-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center">
                  <div className="absolute inset-2 rounded-full bg-linear-to-br from-primary/10 to-secondary/10 backdrop-blur-sm" />
                  <MdBlock className="w-12 h-12 text-primary relative z-10" />

                  {/* Warning Triangle Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-linear-to-br from-secondary to-primary border-2 border-surface flex items-center justify-center shadow-lg"
                  >
                    <FaExclamationTriangle className="w-5 h-5 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative text-center space-y-4"
            >
              <h2 className="text-2xl font-bold text-text-main bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                تم رفض الوصول
              </h2>

              <div className="px-4 py-3 rounded-xl bg-surface-hover/50 border border-border-light/30 backdrop-blur-sm">
                <p className="text-text-muted leading-relaxed">
                  {forbiddenMessage || "ليس لديك صلاحية للوصول إلى هذا المورد"}
                </p>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={clearForbidden}
                className="w-full mt-6 px-6 py-3.5 rounded-xl bg-linear-to-r from-primary to-secondary hover:from-primary-hover hover:to-secondary-hover text-white font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>فهمت</span>
                <MdClose className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              </motion.button>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-linear-to-br from-primary/10 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-linear-to-tl from-secondary/10 to-transparent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ForbiddenModal;
