"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function AlertModal({ open, onClose, onConfirm, title, message }) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-6 mx-4" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.2 }}>
          {/* Icon dan judul */}
          <div className="flex flex-col items-center text-center">
            <div className="bg-red-100 text-red-600 p-3 rounded-full mb-3">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">{title || "Konfirmasi"}</h2>
            <p className="text-sm text-gray-600 mt-1">{message || "Apakah Anda yakin ingin melanjutkan tindakan ini?"}</p>
          </div>

          {/* Tombol aksi */}
          <div className="flex justify-center gap-3 mt-6">
            <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
              Batal
            </button>
            <button
              onClick={() => {
                onConfirm?.();
                onClose?.();
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition"
            >
              Ya, Hapus
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
