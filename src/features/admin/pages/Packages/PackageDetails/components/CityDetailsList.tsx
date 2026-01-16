import { motion } from "framer-motion";
import {
  FaMapMarkedAlt,
  FaHotel,
  FaUtensils,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";
import type { CityNote } from "../types";

interface CityDetailsListProps {
  cityNotes: CityNote[];
}

export default function CityDetailsList({ cityNotes }: CityDetailsListProps) {
  if (!cityNotes || cityNotes.length === 0) return null;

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
          className="w-10 h-10 bg-linear-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 360 }}
        >
          <FaMapMarkedAlt className="text-white w-5 h-5" />
        </motion.div>
        <h3 className="text-xl font-bold">تفاصيل المدن</h3>
      </div>

      <div className="space-y-6">
        {cityNotes.map((cityNote) => (
          <motion.div
            key={cityNote.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="border border-border-light rounded-xl p-4 bg-background"
          >
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-bold text-lg text-primary">
                {cityNote.city.name}
              </h4>
            </div>

            {cityNote.content && (
              <div className="mb-6 p-3 bg-surface rounded-lg border-r-4 border-primary/30 text-sm text-text-muted">
                {cityNote.content}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cityNote.hotels?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FaHotel className="text-orange-500 w-4 h-4" />
                    <span className="font-semibold text-sm text-text-muted">
                      الفنادق
                    </span>
                  </div>
                  <div className="space-y-2">
                    {cityNote.hotels.map((hotel, idx) => (
                      <div
                        key={idx}
                        className="group flex items-center justify-between text-sm p-2 bg-surface rounded-lg border border-border-light hover:border-orange-300 transition-all"
                      >
                        <span className="break-all">{hotel.name}</span>
                        {hotel.link && (
                          <a
                            href={hotel.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-orange-500 hover:text-orange-600"
                          >
                            <FaExternalLinkAlt className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cityNote.restaurants?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FaUtensils className="text-green-500 w-4 h-4" />
                    <span className="font-semibold text-sm text-text-muted">
                      المطاعم
                    </span>
                  </div>
                  <div className="space-y-2">
                    {cityNote.restaurants.map((restaurant, idx) => (
                      <div
                        key={idx}
                        className="group flex items-center justify-between text-sm p-2 bg-surface rounded-lg border border-border-light hover:border-green-300 transition-all"
                      >
                        <span className="break-all">{restaurant.name}</span>
                        {restaurant.link && (
                          <a
                            href={restaurant.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-500 hover:text-green-600"
                          >
                            <FaExternalLinkAlt className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cityNote.attractions?.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FaMapMarkerAlt className="text-red-500 w-4 h-4" />
                    <span className="font-semibold text-sm text-text-muted">
                      المعالم السياحية
                    </span>
                  </div>
                  <div className="space-y-2">
                    {cityNote.attractions.map((attraction, idx) => (
                      <div
                        key={idx}
                        className="group flex items-center justify-between text-sm p-2 bg-surface rounded-lg border border-border-light hover:border-red-300 transition-all"
                      >
                        <span className="break-all">{attraction.name}</span>
                        {attraction.link && (
                          <a
                            href={attraction.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-500 hover:text-red-600"
                          >
                            <FaExternalLinkAlt className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
