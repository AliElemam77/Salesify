import { motion } from "framer-motion";
import { FaStickyNote } from "react-icons/fa";

interface NotesCardProps {
  notes: string[];
}

export default function NotesCard({ notes }: NotesCardProps) {
  if (!notes || notes.length === 0) return null;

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
          className="w-10 h-10 bg-linear-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center"
          whileHover={{ scale: 1.1, rotate: 360 }}
        >
          <FaStickyNote className="text-white w-5 h-5" />
        </motion.div>
        <h3 className="text-xl font-bold">ملاحظات إضافية</h3>
      </div>

      <div className="space-y-3">
        {notes.map((note, index) => (
          <div
            key={index}
            className="p-3 bg-background rounded-xl border border-border-light border-r-4 border-r-yellow-500 text-sm"
          >
            {note}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
