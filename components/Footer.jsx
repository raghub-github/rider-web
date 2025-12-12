'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube, Zap, Users, Award } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { text: 'About GatiMitra', href: '#', icon: '📖' },
    { text: 'Careers', href: '#', icon: '💼' },
    { text: 'Blog', href: '#', icon: '📝' },
    { text: 'Press', href: '#', icon: '📰' },
  ];

  const serviceLinks = [
    { text: 'Food Delivery', href: '#services', icon: '🍔' },
    { text: 'Parcel Delivery', href: '#services', icon: '📦' },
    { text: 'Person/Ride', href: '#services', icon: '🚗' },
    { text: 'Corporate Bulk', href: '#', icon: '🏢' },
  ];

  const quickLinks = [
    { text: 'Privacy Policy', href: '#', icon: '🔐' },
    { text: 'Terms & Conditions', href: '#', icon: '⚖️' },
    { text: 'Contact Us', href: '#contact', icon: '💬' },
    { text: 'Support', href: '#contact', icon: '🆘' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'from-blue-600 to-blue-400' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'from-pink-600 to-orange-400' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'from-blue-700 to-blue-500' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'from-red-600 to-red-400' },
  ];

  const contactInfo = [
    { icon: MapPin, text: '123 Business Hub, Delhi-110001, India', label: 'Office' },
    { icon: Phone, text: '+91 9876 543 210', label: 'Phone' },
    { icon: Mail, text: 'support@gatimitra.com', label: 'Email' },
  ];

  const stats = [
    { label: 'Active Users', value: '10K+', icon: Users },
    { label: 'Successful Deliveries', value: '50K+', icon: Zap },
    { label: 'Partner Riders', value: '1K+', icon: Award },
  ];

  return (
    <footer className="bg-gradient-to-b from-black via-slate-950 to-slate-900 text-white overflow-hidden relative border-t border-slate-800/30">
      {/* Premium Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-96 -right-96 w-96 h-96 bg-gradient-to-br from-orange-600 to-red-600 rounded-full blur-3xl opacity-5"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-96 -left-96 w-96 h-96 bg-gradient-to-br from-red-600 to-orange-500 rounded-full blur-3xl opacity-5"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20 pb-16 md:pt-28 md:pb-20">
        {/* Brand & Description Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 pb-16 border-b border-slate-700/30"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white font-bold text-xl shadow-2xl shadow-orange-600/40"
            >
              G
            </motion.div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">GatiMitra</h2>
              <p className="text-slate-400 text-sm">Fast & Reliable Delivery Platform</p>
            </div>
          </div>
          <p className="text-slate-300 max-w-2xl text-base leading-relaxed">
            Connecting riders, customers, and businesses. We deliver happiness at lightning speed across Delhi, Mumbai, Bangalore, Hyderabad, and Pune.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {stats.map((stat, idx) => {
            const StatIcon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ translateY: -4 }}
                className="p-6 rounded-xl bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:border-orange-500/30 transition-all duration-300 shadow-lg hover:shadow-orange-600/20"
              >
                <div className="flex items-center gap-4">
                  <motion.div className="p-3 rounded-lg bg-gradient-to-br from-orange-600/20 to-red-600/20 border border-orange-500/20">
                    <StatIcon size={24} className="text-orange-400" />
                  </motion.div>
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-slate-400 text-xs md:text-sm">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {contactInfo.map((info, idx) => {
            const Icon = info.icon;
            return (
              <motion.a
                key={idx}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, translateY: -4 }}
                className="p-6 rounded-xl bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 backdrop-blur-sm hover:border-orange-500/30 transition-all duration-300 shadow-lg hover:shadow-orange-600/20"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 8 }}
                    className="p-3 rounded-lg bg-gradient-to-br from-orange-600 to-red-600 flex-shrink-0 shadow-lg shadow-orange-600/30"
                  >
                    <Icon size={24} className="text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">{info.label}</p>
                    <p className="text-white font-medium text-sm hover:text-orange-400 transition-colors">{info.text}</p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* Links Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-16"
        >
          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-lg mb-6 text-white flex items-center gap-2">
              <span className="text-xl">📋</span>
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="text-lg group-hover:scale-125 transition-transform">{link.icon}</span>
                    {link.text}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-lg mb-6 text-white flex items-center gap-2">
              <span className="text-xl">🚀</span>
              Services
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link, idx) => (
                <li key={idx}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="text-lg group-hover:scale-125 transition-transform">{link.icon}</span>
                    {link.text}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-lg mb-6 text-white flex items-center gap-2">
              <span className="text-xl">⚡</span>
              Resources
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 6 }}
                    className="text-slate-300 hover:text-orange-400 transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="text-lg group-hover:scale-125 transition-transform">{link.icon}</span>
                    {link.text}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="h-px bg-gradient-to-r from-transparent via-orange-500/30 via-slate-600 to-transparent mb-12 origin-left"
        />

        {/* Bottom Section with Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8 md:gap-12"
        >
          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center items-center gap-4"
          >
            {socialLinks.map((social, idx) => {
              const SocialIcon = social.icon;
              return (
                <motion.a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.25, y: -4 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${social.color} border border-white/20 flex items-center justify-center text-white hover:border-white/40 transition-all shadow-lg hover:shadow-2xl`}
                  title={social.label}
                >
                  <SocialIcon size={22} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Copyright & Bottom Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-slate-300 text-sm font-medium mb-2">
              © {currentYear} <span className="font-bold text-white">GatiMitra</span>. All rights reserved.
            </p>
            <p className="text-slate-400 text-xs">
              Made with <span className="text-orange-500 text-sm">❤️</span> for fast, reliable deliveries
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
