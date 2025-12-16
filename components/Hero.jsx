'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero({ onBookClick }) {
  const adsImages = ['/food.jpg', '/parcel.jpg', '/person.jpg'];
  const [currentAd, setCurrentAd] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAd((p) => (p + 1) % adsImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleBecomeRider = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black min-h-[calc(100vh-80px)] flex items-center"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 max-w-xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 text-orange-400 text-sm font-medium">
              ⚡ Fast & Reliable Delivery
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-white via-white to-slate-300 bg-clip-text text-transparent">
                GatiMitra —
              </span>{' '}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Fast, Safe & Reliable Deliveries
              </span>
            </h1>

            <p className="text-lg text-slate-300">
              Food • Parcel • Person — One platform for all your local delivery needs
            </p>

            <p className="text-base text-slate-400">
              From food to parcels and personal rides — GatiMitra connects you
              with trusted riders for quick, affordable deliveries near you .
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {['24/7 Support', 'Live Tracking', 'Comparatively less charging'].map(
                (t, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-orange-300 font-medium"
                  >
                    ✓ {t}
                  </span>
                )
              )}
            </div>

            <div className="flex gap-4 pt-6 flex-col sm:flex-row">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onBookClick}
                className="px-6 py-3.5 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Book Your Delivery
                <ArrowRight size={18} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBecomeRider}
                className="px-6 py-3.5 bg-white/10 dark:bg-slate-800/50 border border-white/20 dark:border-slate-700 text-white font-bold rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                Become a Rider
                <ArrowRight size={18} />
              </motion.button>
            </div>
          </motion.div>

          {/* RIGHT POSTER */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative max-w-[360px] w-full">

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentAd}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_80px_-20px_rgba(255,120,60,0.35)]">
                    <Image
                      src={adsImages[currentAd]}
                      alt="GatiMitra Poster"
                      width={360}
                      height={500}
                      priority
                      className="rounded-3xl object-cover w-full h-auto transform hover:scale-105 transition-transform duration-700"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* AVG TIME BADGE */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute -top-4 -right-4 hidden sm:block"
              >
                <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white px-5 py-2.5 rounded-full shadow-xl">
                  <div className="text-base font-bold">18 min</div>
                  <div className="text-xs opacity-90">Avg Delivery</div>
                </div>
              </motion.div>

              {/* RATING BADGE */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-4 -left-4 hidden sm:block"
              >
                <div className="bg-slate-900/90 backdrop-blur-sm border border-white/10 text-white px-5 py-2.5 rounded-full shadow-xl">
                  <div className="text-base font-bold text-orange-400">4.9 ★</div>
                  <div className="text-xs opacity-70">10k+ Reviews</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
}