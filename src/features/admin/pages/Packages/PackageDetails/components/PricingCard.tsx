import { motion } from "framer-motion";
import { FaTag, FaDollarSign } from "react-icons/fa";

interface PricingCardProps {
  oldPrice: number;
  newPrice: number;
  discount: number;
}

export default function PricingCard({
  oldPrice,
  newPrice,
  discount,
}: PricingCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -5 }}
      className="relative bg-linear-to-br from-primary to-green-500 rounded-2xl p-6 shadow-xl overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-20 -mt-20" />
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div>
          {discount > 0 && (
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full mb-3">
              <FaTag className="text-white w-4 h-4" />
              <span className="text-white text-sm font-semibold">
                خصم {discount}%
              </span>
            </div>
          )}
          <div className="flex items-baseline gap-3">
            {oldPrice > newPrice && (
              <span className="text-white/70 text-xl line-through">
                ${oldPrice}
              </span>
            )}
            <span className="text-white text-5xl font-bold">${newPrice}</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4">
          <FaDollarSign className="text-primary w-8 h-8" />
        </div>
      </div>
    </motion.div>
  );
}
