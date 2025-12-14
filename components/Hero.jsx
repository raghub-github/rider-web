'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Hero({ onBookClick, onRiderClick }) {
  const adsImages = ['/food.jpg', '/parcel.jpg', '/person.jpg'];
  const [currentAd, setCurrentAd] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAd((p) => (p + 1) % adsImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="
        relative overflow-hidden
        bg-gradient-to-b from-slate-950 via-slate-900 to-black
        min-h-[calc(100vh-80px)]
        flex items-center
      "
    >
      <div className="relative z-10 w-full px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-5 max-w-xl">
            <span className="badge-premium">⚡ Fast & Reliable Delivery</span>

            <h1 className="text-gradient leading-tight">
              GatiMitra — Fast, Safe & Reliable Deliveries
            </h1>

            <p className="text-base text-slate-300">
              Food • Parcel • Person — One platform for all your local delivery needs
            </p>

            <p className="text-base text-slate-400">
              From food to parcels and personal rides — GatiMitra connects you
              with trusted riders for quick, affordable deliveries near you.
            </p>

            <div className="flex gap-3 flex-wrap pt-2">
              {['24/7 Support', 'Live Tracking', 'Comparatively less charging'].map(
                (t, i) => (
                  <span
                    key={i}
                    className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-orange-300"
                  >
                    ✓ {t}
                  </span>
                )
              )}
            </div>

            <div className="flex gap-4 pt-4 flex-col sm:flex-row">
              <button className="btn-primary flex gap-2" onClick={onBookClick}>
                Book Your Delivery <ArrowRight size={18} />
              </button>
              <button className="btn-secondary flex gap-2" onClick={onRiderClick}>
                Become a Rider <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* RIGHT POSTER */}
          <div className="relative flex justify-center items-center">
            <div className="relative">

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentAd}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <Image
                    src={adsImages[currentAd]}
                    alt="GatiMitra Poster"
                    width={360}
                    height={500}
                    priority
                    className="
                      rounded-3xl
                      object-cover
                      shadow-[0_30px_80px_-20px_rgba(255,120,60,0.35)]
                    "
                  />
                </motion.div>
              </AnimatePresence>

              {/* 🍃 AVG TIME */}
              <div className="absolute top-0 right-0 translate-x-[35%] -translate-y-[35%]">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white px-4 py-2 rounded-[999px_999px_999px_20px] shadow-xl">
                  <div className="text-sm font-bold">18 min</div>
                  <div className="text-[11px] opacity-90">Avg Delivery</div>
                </div>
              </div>

              {/* 🍃 RATING */}
              <div className="absolute bottom-0 left-0 -translate-x-[35%] translate-y-[35%]">
                <div className="bg-slate-900 border border-white/10 text-white px-4 py-2 rounded-[20px_999px_999px_999px] shadow-xl">
                  <div className="text-sm font-bold text-orange-400">4.9 ★</div>
                  <div className="text-[11px] opacity-70">10k+ Reviews</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
