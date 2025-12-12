'use client';

import { motion } from 'framer-motion';
import { UtensilsCrossed, Package, Users } from 'lucide-react';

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
    <section id="services" className="py-16 md:py-32 bg-gradient-to-b from-slate-900 via-slate-950 to-black section-premium overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <motion.div className="badge-premium w-fit mx-auto mb-4">
            🚀 Our Services
          </motion.div>
          <h2 className="text-gradient mb-6">Premium Delivery Services</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Choose the service you need and get started in seconds
          </p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative overflow-hidden rounded-3xl group"
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/30 to-red-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur-xl" />

                {/* Card Content */}
                <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-950/80 rounded-3xl p-6 md:p-8 h-full backdrop-blur-xl border border-slate-700/50 hover:border-orange-500/50 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-orange-500/20">
                  {/* Icon */}
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white shadow-lg mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon size={32} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 text-white">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* ETA and Price */}
                  <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-2xl p-4 mb-6 border border-slate-700/30 backdrop-blur-sm">
                    <div className="text-sm font-bold text-orange-300 mb-2">
                      ⚡ {service.eta} avg.
                    </div>
                    <div className="text-xs text-slate-300">
                      {service.example}
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="flex justify-between gap-2 mb-8 text-xs">
                    {service.steps.map((step, stepIdx) => (
                      <div key={step} className="flex items-center flex-1">
                        <div className="text-center flex-1">
                          <div className="font-semibold text-slate-300 text-xs">{step}</div>
                        </div>
                        {stepIdx < service.steps.length - 1 && (
                          <div className="text-slate-500 mx-1">→</div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 77, 77, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      console.log(`${service.title} CTA clicked`)
                    }
                    className="w-full btn-primary text-sm font-bold"
                  >
                    {service.cta}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl opacity-30"
        />
      </div>
    </section>
  );
}
