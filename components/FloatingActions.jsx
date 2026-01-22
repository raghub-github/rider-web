'use client';

import { motion } from 'framer-motion';
import { MessageSquare, MapPin } from 'lucide-react';

export default function FloatingActions({ onBookClick, onTrackClick }) {
  return (
    <div className="flex fixed bottom-4 right-2 sm:right-3 xl:right-6 z-40 flex-col gap-2">
      
      {/* Book Delivery Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBookClick}
        className="relative group"
        aria-label="Book delivery"
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-orange-500 rounded-full opacity-40 blur-lg"
        />

        <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-red-600 to-orange-500 shadow-md shadow-orange-500/40 flex items-center justify-center text-white transition-all group-hover:shadow-lg">
          <MessageSquare className="w-4 h-4" />
        </div>
      </motion.button>

      {/* Track Order Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={onTrackClick}
        className="relative group"
        aria-label="Track order"
      >
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 bg-blue-500 rounded-full opacity-40 blur-lg"
        />

        <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 shadow-md shadow-blue-500/40 flex items-center justify-center text-white transition-all group-hover:shadow-lg">
          <MapPin className="w-4 h-4" />
        </div>
      </motion.button>

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="text-[10px] text-slate-400 text-right pr-1 pointer-events-none font-medium leading-3"
      >
        <p>Quick</p>
        <p>Actions</p>
      </motion.div>
    </div>
  );
}
