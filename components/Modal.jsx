'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ onClose, children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-backdrop"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          aria-label="Close modal"
          className="absolute -top-12 right-0 p-2 text-white hover:bg-white/20 rounded-full transition-colors"
        >
          <X size={24} />
        </motion.button>
        {children}
      </motion.div>
    </motion.div>
  );
}
