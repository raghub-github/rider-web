'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Package, Users, TrendingDown } from 'lucide-react';

// City-based pricing ranges (min to max) - All max values below ₹60
// Evenly distributed: City 1: ₹12-55, City 2: ₹18-58, City 3: ₹20-50, City 4: ₹15-45, City 5: ₹25-59
const cityPricingRanges = {
  Delhi: {
    Food: { min: 12, max: 55, base: '₹12-18', perKm: '₹5-7', avgTime: '18-25' },
    Parcel: { min: 15, max: 52, base: '₹15-22', additional: '₹8-12', avgTime: '30-45' },
    Ride: { min: 18, max: 50, base: '₹18-25', perKm: '₹6-8', avgTime: '5-10' },
  },
  Mumbai: {
    Food: { min: 18, max: 58, base: '₹18-28', perKm: '₹6-8', avgTime: '20-30' },
    Parcel: { min: 20, max: 55, base: '₹20-30', additional: '₹9-14', avgTime: '35-50' },
    Ride: { min: 25, max: 59, base: '₹25-35', perKm: '₹7-10', avgTime: '7-12' },
  },
  Bangalore: {
    Food: { min: 20, max: 50, base: '₹20-28', perKm: '₹5-7', avgTime: '22-28' },
    Parcel: { min: 22, max: 48, base: '₹22-32', additional: '₹8-12', avgTime: '32-48' },
    Ride: { min: 25, max: 52, base: '₹25-35', perKm: '₹6-9', avgTime: '8-14' },
  },
  Hyderabad: {
    Food: { min: 15, max: 45, base: '₹15-22', perKm: '₹4-6', avgTime: '18-24' },
    Parcel: { min: 18, max: 42, base: '₹18-26', additional: '₹7-10', avgTime: '28-40' },
    Ride: { min: 20, max: 48, base: '₹20-28', perKm: '₹5-8', avgTime: '6-11' },
  },
  Pune: {
    Food: { min: 25, max: 59, base: '₹25-35', perKm: '₹4.5-6.5', avgTime: '20-26' },
    Parcel: { min: 28, max: 56, base: '₹28-38', additional: '₹9-13', avgTime: '30-44' },
    Ride: { min: 32, max: 58, base: '₹32-42', perKm: '₹6-9', avgTime: '7-13' },
  },
};

export default function Pricing() {
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const cityData = cityPricingRanges[selectedCity];

  return (
    <section id="pricing" className="py-16 md:py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-black section-premium overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-32 -top-32 w-96 h-96 bg-gradient-to-br from-orange-600 to-red-600 rounded-full blur-3xl opacity-10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-32 -bottom-32 w-96 h-96 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            className="badge-premium mb-6 mx-auto"
          >
            ✨ Smart Pricing
          </motion.div>

          <h2 className="text-gradient mb-4">Transparent & City-Smart Pricing</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            Prices vary by city. Select your location to see accurate, transparent rates with no hidden fees.
          </p>

          {/* City Selector - Enhanced */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center items-center gap-4 flex-wrap mb-8"
          >
            <span className="text-sm md:text-base font-semibold text-slate-300">
              📍 Select Your City:
            </span>
            <motion.select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              whileHover={{ scale: 1.02 }}
              className="px-5 py-3 rounded-xl border-2 border-orange-500/40 bg-slate-800/50 backdrop-blur-xl text-white font-semibold focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 transition-all cursor-pointer hover:bg-slate-800/80"
            >
              {Object.keys(cityPricingRanges).map((city) => (
                <option key={city} value={city} className="bg-slate-900">
                  {city}
                </option>
              ))}
            </motion.select>
          </motion.div>
        </motion.div>

        {/* Pricing Cards Grid - Enhanced */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.15 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16"
        >
          {/* Food Delivery Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="card-premium group"
          >
            {/* Icon & Badge */}
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-lg shadow-red-500/30 group-hover:shadow-red-500/50 transition-all">
                <UtensilsCrossed size={28} />
              </div>
              <motion.div
                initial={{ rotate: -20, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-3xl"
              >
                🍔
              </motion.div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-2 text-white">
              Food Delivery
            </h3>
            <p className="text-sm text-slate-300 mb-6">
              Fast & fresh meals delivered to your door
            </p>

            {/* Price Range - Enhanced */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 rounded-xl p-4 mb-6 border border-orange-500/20 backdrop-blur-sm">
              <p className="text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                Price Range
              </p>
              <motion.div
                key={selectedCity}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-gradient mb-3"
              >
                ₹{cityData.Food.min} - ₹{cityData.Food.max}
              </motion.div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Base Fare</span>
                  <span className="font-semibold text-orange-400">
                    {cityData.Food.base}
                  </span>
                </div>
                <div className="h-px bg-slate-600/30" />
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Per KM</span>
                  <span className="font-semibold text-orange-400">
                    {cityData.Food.perKm}
                  </span>
                </div>
                <div className="h-px bg-slate-600/30" />
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">⏱️ Avg Time</span>
                  <span className="font-semibold text-white">
                    {cityData.Food.avgTime} min
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full btn-primary text-sm"
            >
              Order Now
            </motion.button>
          </motion.div>

          {/* Parcel Delivery Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="card-premium group"
          >
            {/* Icon & Badge */}
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-yellow-500/30 group-hover:shadow-yellow-500/50 transition-all">
                <Package size={28} />
              </div>
              <motion.div
                initial={{ rotate: -20, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-3xl"
              >
                📦
              </motion.div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-2 text-white">
              Parcel Delivery
            </h3>
            <p className="text-sm text-slate-300 mb-6">
              Safe & secure parcel delivery across the city
            </p>

            {/* Price Range - Enhanced */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 rounded-xl p-4 mb-6 border border-yellow-500/20 backdrop-blur-sm">
              <p className="text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                Price Range
              </p>
              <motion.div
                key={selectedCity}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-3"
              >
                ₹{cityData.Parcel.min} - ₹{cityData.Parcel.max}
              </motion.div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Base (2kg)</span>
                  <span className="font-semibold text-yellow-400">
                    {cityData.Parcel.base}
                  </span>
                </div>
                <div className="h-px bg-slate-600/30" />
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Per KG Extra</span>
                  <span className="font-semibold text-yellow-400">
                    {cityData.Parcel.additional}
                  </span>
                </div>
                <div className="h-px bg-slate-600/30" />
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">⏱️ Avg Time</span>
                  <span className="font-semibold text-white">
                    {cityData.Parcel.avgTime} min
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full btn-primary text-sm"
            >
              Send Parcel
            </motion.button>
          </motion.div>

          {/* Ride Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="card-premium group"
          >
            {/* Icon & Badge */}
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-red-500/30 group-hover:shadow-red-500/50 transition-all">
                <Users size={28} />
              </div>
              <motion.div
                initial={{ rotate: -20, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-3xl"
              >
                🛵
              </motion.div>
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold mb-2 text-white">
              Person / Ride
            </h3>
            <p className="text-sm text-slate-300 mb-6">
              Safe & verified riders for all your travel needs
            </p>

            {/* Price Range - Enhanced */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 rounded-xl p-4 mb-6 border border-red-500/20 backdrop-blur-sm">
              <p className="text-xs text-slate-400 font-semibold mb-2 uppercase tracking-wider">
                Price Range
              </p>
              <motion.div
                key={selectedCity}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400 mb-3"
              >
                ₹{cityData.Ride.min} - ₹{cityData.Ride.max}
              </motion.div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Base Fare</span>
                  <span className="font-semibold text-red-400">
                    {cityData.Ride.base}
                  </span>
                </div>
                <div className="h-px bg-slate-600/30" />
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Per KM</span>
                  <span className="font-semibold text-red-400">
                    {cityData.Ride.perKm}
                  </span>
                </div>
                <div className="h-px bg-slate-600/30" />
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">⏱️ Avg Time</span>
                  <span className="font-semibold text-white">
                    {cityData.Ride.avgTime} min
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full btn-primary text-sm"
            >
              Book Ride
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-slate-800/50 to-slate-700/30 border border-slate-700/50 backdrop-blur-sm"
        >
          <div className="flex items-start gap-4">
            <div className="text-3xl mt-1">ℹ️</div>
            <div>
              <h4 className="font-bold text-white mb-2">
                Smart City Pricing
              </h4>
              <p className="text-slate-300 text-sm">
                Our prices vary by city based on local demand, traffic conditions, and operational costs. Select your city above to see real-time pricing for your location. Final prices may vary based on actual distance, weight, and current demand.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
