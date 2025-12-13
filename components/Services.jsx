'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, Package, Users, X } from 'lucide-react';

/* -------------------- CITY LIST (Panipat First + All State Capitals) -------------------- */

const CITY_LIST = [
  'Panipat',
  'Delhi', 'Jaipur', 'Lucknow', 'Chandigarh', 'Shimla', 'Srinagar', 'Jammu',
  'Gandhinagar', 'Mumbai', 'Ranchi', 'Bhubaneswar', 'Patna', 'Raipur',
  'Panaji', 'Bangalore', 'Thiruvananthapuram', 'Chennai', 'Hyderabad',
  'Bhopal', 'Indore', 'Kolkata', 'Imphal', 'Shillong', 'Aizawl', 'Agartala',
  'Itanagar', 'Dispur', 'Kohima', 'Gangtok', 'Puducherry',
  'Ahmedabad', 'Surat', 'Pune', 'Nagpur', 'Vadodara', 'Ludhiana',
  'Kochi', 'Coimbatore', 'Visakhapatnam', 'Guwahati', 'Jamshedpur'
];

/* -------------------- GENERATE PRICING -------------------- */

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

const services = [
  {
    icon: UtensilsCrossed,
    title: 'Food Delivery',
    description: 'Get your favorite meals delivered hot and fresh to your doorstep.',
    eta: '18-25 min',
    example: 'Base: ₹30 + ₹5 per km',
    steps: ['Order Food', 'Restaurant Packs', 'Delivered Fresh'],
    cta: 'Order Now',
  },
  {
    icon: Package,
    title: 'Parcel Delivery',
    description: 'Send packages safely and securely across the city with real-time tracking.',
    eta: '30-45 min',
    example: 'Base: ₹50 (upto 2kg) + ₹20 per kg',
    steps: ['Request Pickup', 'Package Weighs', 'Doorstep Delivery'],
    cta: 'Send Parcel',
  },
  {
    icon: Users,
    title: 'Person / Ride',
    description: 'Safe, verified riders for your personal transportation needs.',
    eta: '5-10 min',
    example: 'Base: ₹30 + ₹10 per km',
    steps: ['Book Ride', 'Driver Arrives', 'Safe Arrival'],
    cta: 'Book Ride',
  },
];

export default function Services() {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(null);

  const suggestions = useMemo(() => {
    if (!query) return [];
    return CITY_LIST.filter((city) =>
      city.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const cityData = selectedCity ? cityPricingRanges[selectedCity] : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-gradient mb-4">Services & Live Pricing</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Choose your service and search your city for real-time pricing.
          </p>
        </motion.div>

        {/* Search Bar (Top-Left) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-8 max-w-md"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 dark:from-orange-500/30 dark:to-red-500/30 rounded-2xl blur-xl"></div>
            <div className="relative">
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedCity(null);
                }}
                placeholder="🔍 Search your city..."
                className="w-full px-6 py-4 pr-14 rounded-2xl bg-white dark:bg-slate-900 backdrop-blur-md border-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:border-orange-400 dark:focus:border-orange-400 focus:bg-white dark:focus:bg-slate-900 transition-all duration-300 text-lg font-medium shadow-lg"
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
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                  title="Clear search"
                >
                  <X size={24} />
                </motion.button>
              )}
            </div>
          </div>

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {suggestions.length > 0 && !selectedCity && (
              <motion.ul
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute z-50 mt-3 w-full bg-white dark:bg-slate-900 backdrop-blur-md border-2 border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-xl max-h-96 overflow-y-auto"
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
                        ? 'bg-orange-50 dark:bg-orange-500/10 border-b border-orange-200 dark:border-orange-500/30 hover:bg-orange-100 dark:hover:bg-orange-500/20'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 border-b border-slate-100 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={city === 'Panipat' ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-700 dark:text-slate-200'}>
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

        {/* Two Column Layout: Services (Left) and Live Pricing (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-slate-200 dark:border-slate-700">
          
          {/* LEFT SIDE: Service Cards */}
          <div className="pr-0 lg:pr-8 py-8 border-r-0 lg:border-r border-slate-200 dark:border-slate-700">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-4"
            >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative overflow-hidden rounded-2xl"
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-brand-reverse opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                {/* Card Content */}
                <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 h-full backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-transparent transition-all duration-300">
                  {/* Icon */}
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-brand flex items-center justify-center text-white shadow-lg mb-4"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon size={28} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    {service.description}
                  </p>

                  {/* ETA and Price */}
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-xl p-3 mb-4">
                    <div className="text-sm font-semibold text-red-600 dark:text-orange-400 mb-1">
                      {service.eta} avg.
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {service.example}
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="flex justify-between gap-2 mb-6">
                    {service.steps.map((step, stepIdx) => (
                      <div key={step} className="flex items-center">
                        <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 text-center flex-1">
                          {step}
                        </div>
                        {stepIdx < service.steps.length - 1 && (
                          <div className="text-slate-400 mx-1">→</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      console.log(`${service.title} CTA clicked`)
                    }
                    className="w-full btn-primary text-sm"
                  >
                    {service.cta}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
            </motion.div>
          </div>

          {/* RIGHT SIDE: Live Rate Cards */}
          <div className="pl-0 lg:pl-8 py-8">
            <AnimatePresence>
              {cityData && selectedCity && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* City Header */}
                  <div className="text-center mb-6">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <h4 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-1">
                        Pricing for <span className="text-gradient">{selectedCity}</span>
                      </h4>
                      {selectedCity === 'Panipat' && (
                        <motion.p
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-xs md:text-sm text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 font-semibold"
                        >
                          ⭐ Premium Rates - Highest in India
                        </motion.p>
                      )}
                    </motion.div>
                  </div>

                  {/* Live Pricing Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-4">
                    <PricingCard
                      title="Food Delivery"
                      icon={<UtensilsCrossed />}
                      emoji="🍔"
                      data={cityData.Food}
                      gradient="from-orange-400 to-red-500"
                      city={selectedCity}
                    />
                    <PricingCard
                      title="Parcel Delivery"
                      icon={<Package />}
                      emoji="📦"
                      data={cityData.Parcel}
                      gradient="from-yellow-400 to-orange-500"
                      city={selectedCity}
                    />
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
              {!selectedCity && (
                <div className="flex items-center justify-center h-full text-center">
                  <p className="text-slate-500 dark:text-slate-400 font-medium">
                    Select a city to see live pricing
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- PRICING CARD COMPONENT -------------------- */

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
          ? 'bg-gradient-to-br from-orange-50 dark:from-slate-900 to-orange-50/50 dark:to-slate-950 border-2 border-orange-300 dark:border-orange-400/40'
          : 'bg-gradient-to-br from-slate-50 dark:from-slate-900/80 to-white dark:to-slate-950/80 border border-slate-200 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600'
      }`}
    >
      {/* Background Gradient Blur */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
      ></div>

      {/* Glow Effect for Panipat */}
      {isPanipat && (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 dark:from-orange-500/20 to-transparent opacity-40 group-hover:opacity-60 transition-opacity"></div>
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
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>

        {/* Main Price */}
        <div className={`text-3xl md:text-4xl font-bold mb-6 ${isPanipat ? 'text-gradient' : 'text-orange-500 dark:text-orange-400'}`}>
          ₹{data.min} – ₹{data.max}
        </div>

        {/* Details */}
        <div className="space-y-3 border-t border-slate-200 dark:border-slate-700/50 pt-6">
          <div className="flex justify-between items-center">
            <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Base Fare</span>
            <span className="text-orange-600 dark:text-orange-400 font-semibold">{data.base}</span>
          </div>

          {data.perKm && (
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Per KM</span>
              <span className="text-orange-600 dark:text-orange-400 font-semibold">{data.perKm}</span>
            </div>
          )}

          {data.additional && (
            <div className="flex justify-between items-center">
              <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Extra Charge</span>
              <span className="text-orange-600 dark:text-orange-400 font-semibold">{data.additional}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-700/30">
            <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">⏱ Avg Time</span>
            <span className="text-blue-600 dark:text-blue-400 font-semibold">{data.avgTime} min</span>
          </div>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
            isPanipat
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-xl'
              : 'bg-slate-200 dark:bg-slate-800/50 border border-orange-300 dark:border-orange-400/30 text-orange-600 dark:text-orange-400 hover:bg-slate-300 dark:hover:bg-slate-800 hover:border-orange-400 dark:hover:border-orange-400/60'
          }`}
        >
          {isPanipat ? '⭐ Book Premium Ride' : 'Select & Book'}
        </motion.button>
      </div>
    </motion.div>
  );
}
