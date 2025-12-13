'use client';

import { motion } from 'framer-motion';
import { Zap, CheckCircle, MapPin, DollarSign, CreditCard, Clock } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Fast, Safe, and Reliable Delivery',
    description: 'Quick pickups and drop-offs in minutes, not hours.',
  },
  {
    icon: CheckCircle,
    title: 'Verified & Trusted Riders',
    description: 'All riders verified with background checks for safety.',
  },
  {
    icon: MapPin,
    title: 'Live Tracking',
    description: 'Track your delivery in real-time with GPS updates.',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Know exact cost before you book — no hidden charges.',
  },
  {
    icon: CreditCard,
    title: 'Instant Billing',
    description: 'Get instant receipts and detailed expense tracking.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer support for your peace of mind.',
  },
];

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="key-features" className="py-16 md:py-32 bg-gradient-to-b from-black via-slate-950 to-slate-900 section-premium overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <motion.div className="badge-premium w-fit mx-auto mb-4">
            ✨ Why GatiMitra?
          </motion.div>
          <h2 className="text-gradient mb-6">Premium Features for You</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Experience the fastest, safest, and most reliable delivery platform in your city
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  boxShadow: '0 25px 50px rgba(255, 77, 77, 0.2)',
                }}
                className="card-premium group cursor-pointer overflow-hidden relative"
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 to-orange-600/0 group-hover:from-red-600/10 group-hover:to-orange-600/10 transition-all duration-300" />

                <div className="relative">
                  {/* Icon Container */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 mb-6 flex items-center justify-center text-white shadow-xl group-hover:shadow-2xl group-hover:shadow-red-500/30 transition-all"
                  >
                    <Icon size={28} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="font-bold text-xl mb-3 text-white group-hover:text-orange-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Animated underline on hover */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    className="h-1 bg-gradient-to-r from-red-600 to-orange-500 origin-left rounded-full"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-red-600/10 rounded-full blur-3xl opacity-30"
        />
      </div>
    </section>
  );
}
