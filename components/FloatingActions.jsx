'use client';

import { motion } from 'framer-motion';
import { MessageSquare, MapPin } from 'lucide-react';

export default function FloatingActions({ onBookClick, onTrackClick }) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Book Delivery Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBookClick}
        className="relative group"
        aria-label="Book delivery"
      >
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-orange-500 rounded-full opacity-50 blur-xl"
        />
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-red-600 to-orange-500 shadow-lg shadow-orange-500/50 flex items-center justify-center text-white hover:shadow-orange-500/70 transition-all group-hover:shadow-xl">
          <MessageSquare size={24} />
        </div>
      </motion.button>

      {/* Track Order Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onTrackClick}
        className="relative group"
        aria-label="Track order"
      >
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 bg-blue-500 rounded-full opacity-50 blur-xl"
        />
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/50 flex items-center justify-center text-white hover:shadow-blue-500/70 transition-all group-hover:shadow-xl">
          <MapPin size={24} />
        </div>
      </motion.button>

      {/* Help Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="text-xs text-slate-400 text-right pr-2 pointer-events-none font-medium"
      >
        <p>Quick Actions</p>
      </motion.div>
    </div>
  );
}
