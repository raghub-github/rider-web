'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, Package, Users, X } from 'lucide-react';

/* -------------------- CITY LIST (Panipat First + All State Capitals) -------------------- */

const CITY_LIST = [
  'Panipat', // 🔥 always top - Special Exception with highest rates
  // All 28 State & UT Capitals
  'Delhi', 'Jaipur', 'Lucknow', 'Chandigarh', 'Shimla', 'Srinagar', 'Jammu',
  'Gandhinagar', 'Mumbai', 'Ranchi', 'Bhubaneswar', 'Patna', 'Raipur',
  'Panaji', 'Bangalore', 'Thiruvananthapuram', 'Chennai', 'Hyderabad',
  'Bhopal', 'Indore', 'Kolkata', 'Imphal', 'Shillong', 'Aizawl', 'Agartala',
  'Itanagar', 'Dispur', 'Kohima', 'Gangtok', 'Puducherry',
  // Additional major cities
  'Ahmedabad', 'Surat', 'Pune', 'Nagpur', 'Vadodara', 'Ludhiana',
  'Kochi', 'Coimbatore', 'Visakhapatnam', 'Guwahati', 'Jamshedpur'
];

/* -------------------- RATE GENERATOR -------------------- */

const generatePricing = (city) => {
  const isPanipat = city === 'Panipat';

  const rideMin = isPanipat ? 20 : 18;
  const rideMax = isPanipat ? 40 : 37;

  return {
    Food: {
      min: rideMin - 2,
      max: rideMax - 5,
      base: `₹${rideMin - 2}-${rideMin + 4}`,
      perKm: '₹5-7',
      avgTime: '18-28',
    },
    Parcel: {
      min: rideMin,
      max: rideMax - 2,
      base: `₹${rideMin}-${rideMin + 6}`,
      additional: '₹8-12',
      avgTime: '30-45',
    },
    Ride: {
      min: rideMin,
      max: rideMax,
      base: `₹${rideMin}-${rideMin + 7}`,
      perKm: '₹6-9',
      avgTime: '6-12',
    },
  };
};

const cityPricingRanges = Object.fromEntries(
  CITY_LIST.map((city) => [city, generatePricing(city)])
);

/* -------------------- COMPONENT -------------------- */

export default function Pricing() {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(null);

  const suggestions = useMemo(() => {
    if (!query) return [];
    return CITY_LIST.filter((city) =>
      city.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const cityData = selectedCity ? cityPricingRanges[selectedCity] : null;

  return (
    <section
      id="pricing"
      className="py-16 md:py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-black overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 relative z-10">

        {/* -------------------- HEADER -------------------- */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Transparent & City-Smart Pricing</span>
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-lg">
              Search your city to view accurate delivery and rider pricing across India.
            </p>
          </motion.div>
        </div>

        {/* -------------------- SEARCH INPUT -------------------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-2xl mx-auto mb-16"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-2xl blur-xl"></div>
            <div className="relative">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedCity(null);
                }}
                placeholder="🔍 Search your city..."
                className="w-full px-6 py-4 pr-14 rounded-2xl bg-slate-900/80 backdrop-blur-md border-2 border-slate-700/50 text-white placeholder-slate-400 focus:outline-none focus:border-orange-400 focus:bg-slate-900 transition-all duration-300 text-lg font-medium shadow-xl hover:border-slate-600"
              />

              {query && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  onClick={() => {
                    setQuery('');
                    setSelectedCity(null);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors p-1 hover:bg-slate-800/50 rounded-lg"
                  title="Clear search"
                >
                  <X size={24} />
                </motion.button>
              )}
            </div>
          </div>

          {/* -------------------- SUGGESTIONS -------------------- */}
          <AnimatePresence>
            {suggestions.length > 0 && !selectedCity && (
              <motion.ul
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute z-50 mt-3 w-full bg-slate-900/95 backdrop-blur-md border-2 border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl max-h-96 overflow-y-auto"
              >
                {suggestions.map((city, index) => (
                  <motion.li
                    key={city}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.02 }}
                    onClick={() => {
                      setSelectedCity(city);
                      setQuery(city);
                    }}
                    className={`px-6 py-4 cursor-pointer transition-all duration-200 ${
                      city === 'Panipat'
                        ? 'bg-gradient-to-r from-orange-500/20 to-red-500/20 border-b border-orange-500/30 hover:from-orange-500/30 hover:to-red-500/30'
                        : 'hover:bg-slate-800/60 border-b border-slate-800/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={city === 'Panipat' ? 'text-white font-semibold' : 'text-slate-200'}>
                        {city}
                      </span>
                      {city === 'Panipat' && (
                        <motion.span
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-xs px-3 py-1 bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold rounded-full"
                        >
                          🔥 TOP RATE
                        </motion.span>
                      )}
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.div>

        {/* -------------------- RATE CARDS -------------------- */}
        <AnimatePresence>
          {cityData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* City Header */}
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Pricing for <span className="text-gradient">{selectedCity}</span>
                  </h3>
                  {selectedCity === 'Panipat' && (
                    <motion.p
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-sm md:text-base text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 font-semibold"
                    >
                      ⭐ Premium Rates - Highest in India
                    </motion.p>
                  )}
                </motion.div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Food */}
                <PricingCard
                  title="Food Delivery"
                  icon={<UtensilsCrossed />}
                  emoji="🍔"
                  data={cityData.Food}
                  gradient="from-orange-400 to-red-500"
                  city={selectedCity}
                />

                {/* Parcel */}
                <PricingCard
                  title="Parcel Delivery"
                  icon={<Package />}
                  emoji="📦"
                  data={cityData.Parcel}
                  gradient="from-yellow-400 to-orange-500"
                  city={selectedCity}
                />

                {/* Ride */}
                <PricingCard
                  title="Person / Ride"
                  icon={<Users />}
                  emoji="🛵"
                  data={cityData.Ride}
                  gradient="from-red-400 to-pink-500"
                  city={selectedCity}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* -------------------- CARD (ENHANCED PREMIUM STYLING) -------------------- */

function PricingCard({ title, icon, emoji, data, gradient, city }) {
  const isPanipat = city === 'Panipat';

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 ${
        isPanipat
          ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-orange-400/40'
          : 'bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-slate-700/50 hover:border-slate-600'
      }`}
    >
      {/* Background Gradient Blur */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
      ></div>

      {/* Glow Effect for Panipat */}
      {isPanipat && (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent opacity-50 group-hover:opacity-70 transition-opacity"></div>
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-shadow`}
          >
            {icon}
          </div>
          <span className="text-4xl animate-bounce">{emoji}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>

        {/* Main Price */}
        <div className={`text-3xl md:text-4xl font-bold mb-6 ${isPanipat ? 'text-gradient' : 'text-orange-400'}`}>
          ₹{data.min} – ₹{data.max}
        </div>

        {/* Details */}
        <div className="space-y-3 border-t border-slate-700/50 pt-6">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm font-medium">Base Fare</span>
            <span className="text-orange-300 font-semibold">{data.base}</span>
          </div>

          {data.perKm && (
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm font-medium">Per KM</span>
              <span className="text-orange-300 font-semibold">{data.perKm}</span>
            </div>
          )}

          {data.additional && (
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm font-medium">Extra Charge</span>
              <span className="text-orange-300 font-semibold">{data.additional}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-3 border-t border-slate-700/30">
            <span className="text-slate-400 text-sm font-medium">⏱ Avg Time</span>
            <span className="text-blue-300 font-semibold">{data.avgTime} min</span>
          </div>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            isPanipat
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-xl'
              : 'bg-slate-800/50 border border-orange-400/30 text-orange-300 hover:bg-slate-800 hover:border-orange-400/60'
          }`}
        >
          {isPanipat ? '⭐ Book Premium Ride' : 'Select & Book'}
        </motion.button>
      </div>
    </motion.div>
  );
}
