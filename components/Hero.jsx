'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero({ onBookClick, onRiderClick }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const badges = ['24/7 Support', 'Live Tracking', 'Comparatively less charging'];

  return (
    <motion.section
      id="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden pt-10 pb-16 md:pt-20 md:pb-32 bg-gradient-to-b from-slate-950 via-slate-900 to-black section-premium gradient-mesh"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-red-600/20 to-orange-500/20 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-20 left-10 w-80 h-80 bg-gradient-to-tr from-orange-500/20 to-yellow-500/20 rounded-full blur-3xl opacity-20"
        />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="badge-premium w-fit"
            >
              ⚡ Fast & Reliable Delivery
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants}>
              <h1 className="text-gradient mb-4">
                GatiMitra — Fast, Safe & Reliable Deliveries
              </h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-lg"
            >
              Food • Parcel • Person — One platform for all your local delivery needs
            </motion.p>

            {/* Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              {badges.map((badge, idx) => (
                <motion.div
                  key={badge}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="card-glass text-xs md:text-sm font-semibold text-orange-300 px-4 py-2"
                >
                  ✓ {badge}
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 77, 77, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={onBookClick}
                className="btn-primary group"
              >
                Book Your Delivery
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRiderClick}
                className="btn-secondary group"
              >
                Become a Rider
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right - Hero Image Area */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-96 md:h-full min-h-96 lg:min-h-[500px]"
          >
            {/* Main card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 card-premium flex items-center justify-center text-center overflow-hidden group hover:shadow-2xl hover:shadow-red-500/30 cursor-pointer"
            >
              {/* Delivery bike SVG */}
              <svg
                width="200"
                height="200"
                viewBox="0 0 200 200"
                className="text-gradient"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="50" cy="150" r="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="150" cy="150" r="25" fill="none" stroke="currentColor" strokeWidth="3" />
                <rect x="75" y="100" width="50" height="50" fill="currentColor" opacity="0.3" rx="5" />
                <path d="M 75 100 L 50 130" stroke="currentColor" strokeWidth="3" />
                <path d="M 125 100 L 150 130" stroke="currentColor" strokeWidth="3" />
                <circle cx="100" cy="80" r="8" fill="currentColor" />
              </svg>
            </motion.div>

            {/* Floating stats cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute top-4 right-4 card-premium text-xs md:text-sm p-4 max-w-[140px] glow"
            >
              <div className="text-2xl font-bold text-orange-400">18 min</div>
              <div className="text-slate-400 text-xs">Avg. Delivery</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-4 left-4 card-premium text-xs md:text-sm p-4 max-w-[140px] glow"
            >
              <div className="text-2xl font-bold text-orange-400">4.9★</div>
              <div className="text-slate-400 text-xs">10k+ Reviews</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
