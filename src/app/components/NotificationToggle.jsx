"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X } from "lucide-react";

export default function NotificationToggle({ open, onClose, talentName }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed top-5 right-5 z-[9999] bg-white shadow-lg rounded-xl border border-gray-200 p-4 w-80 flex items-start gap-3" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
          <div className="flex-shrink-0 bg-green-100 text-green-600 p-1.5 rounded-full">
            <CheckCircle className="w-5 h-5" />
          </div>

          <div className="flex-1">
            <h4 className="text-sm font-semibold text-gray-900">Berhasil!</h4>
            <p className="text-sm text-gray-700">Berhasil menonaktifkan talent</p>
            {talentName && <p className="text-sm text-indigo-600 font-medium mt-0.5">{talentName}</p>}
          </div>

          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
