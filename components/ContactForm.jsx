'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Heart } from 'lucide-react';

const faqs = [
  {
    question: 'How quickly will my delivery arrive?',
    answer: 'Our average delivery time is 18-25 minutes for food, 30-45 minutes for parcels, and 5-10 minutes for rides. Times vary based on location and traffic.',
  },
  {
    question: 'What if my order is lost or damaged?',
    answer: 'We offer a 100% guarantee. If your order is lost or damaged, we will provide a full refund or replacement within 24 hours.',
  },
  {
    question: 'Is there any delivery charge?',
    answer: 'Delivery charges are calculated based on distance and traffic. You can see exact charges before confirming your order.',
  },
  {
    question: 'How do I track my order?',
    answer: 'You can track your order in real-time. Get live updates on your rider location and delivery status anytime.',
  },
];

const workingHours = ['Morning (6am-12pm)', 'Afternoon (12pm-6pm)', 'Evening (6pm-12am)', 'Night (12am-6am)'];

export default function ContactForm() {
  const [riderFormData, setRiderFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    vehicleType: 'bike',
    workingHours: [],
    agreeTerms: false,
  });

  const [expandedFAQ, setExpandedFAQ] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleRiderChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRiderFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleWorkingHours = (hour) => {
    setRiderFormData((prev) => ({
      ...prev,
      workingHours: prev.workingHours.includes(hour)
        ? prev.workingHours.filter((h) => h !== hour)
        : [...prev.workingHours, hour],
    }));
  };

  const handleRiderSubmit = (e) => {
    e.preventDefault();

    if (!riderFormData.fullName || !riderFormData.email || !riderFormData.phone || !riderFormData.city) {
      alert('Please fill all required fields');
      return;
    }

    if (!/^\d{10}$/.test(riderFormData.phone)) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }

    if (!riderFormData.agreeTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    console.log('Rider Form Submitted:', riderFormData);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setRiderFormData({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        vehicleType: 'bike',
        workingHours: [],
        agreeTerms: false,
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-16 md:py-32 bg-gradient-to-b from-slate-950 via-black to-slate-950 section-premium overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-48 top-20 w-96 h-96 bg-gradient-to-br from-orange-600 to-yellow-600 rounded-full blur-3xl opacity-10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute -left-48 bottom-0 w-96 h-96 bg-gradient-to-br from-red-600 to-orange-600 rounded-full blur-3xl opacity-10"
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
            🚀 Join Our Community & Get Answers
          </motion.div>

          <h2 className="text-gradient mb-4">Become a Rider & FAQs</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Register as a rider to earn flexible income, or find answers to your questions.
          </p>
        </motion.div>

        {/* Two Column Layout: Rider Form + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column: Rider Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.form
              onSubmit={handleRiderSubmit}
              className="card-premium"
            >
              {!submitted ? (
                <>
                  <h3 className="text-2xl font-bold text-white mb-2">🚴 Become a GatiMitra Rider</h3>
                  <p className="text-slate-300 text-sm mb-6">Earn flexible income on your schedule</p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={riderFormData.fullName}
                        onChange={handleRiderChange}
                        placeholder="Your name"
                        className="input-floating"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={riderFormData.email}
                        onChange={handleRiderChange}
                        placeholder="your@email.com"
                        className="input-floating"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Phone (10 digits) *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={riderFormData.phone}
                        onChange={handleRiderChange}
                        placeholder="1234567890"
                        className="input-floating"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">City *</label>
                        <select name="city" value={riderFormData.city} onChange={handleRiderChange} className="input-floating" required>
                          <option value="" className="bg-slate-900">Select</option>
                          {['Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune'].map((city) => (
                            <option key={city} value={city} className="bg-slate-900">{city}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-slate-300 mb-2">Vehicle</label>
                        <select name="vehicleType" value={riderFormData.vehicleType} onChange={handleRiderChange} className="input-floating">
                          <option value="bike" className="bg-slate-900">Bike</option>
                          <option value="cycle" className="bg-slate-900">Cycle</option>
                          <option value="car" className="bg-slate-900">Car</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Preferred Hours</label>
                      <div className="grid grid-cols-2 gap-2">
                        {workingHours.map((hour) => (
                          <motion.label key={hour} whileHover={{ scale: 1.02 }} className="flex items-center gap-2 p-2 rounded-lg border border-slate-700 hover:border-orange-400 cursor-pointer transition-all">
                            <input type="checkbox" checked={riderFormData.workingHours.includes(hour)} onChange={() => handleWorkingHours(hour)} className="w-4 h-4 cursor-pointer accent-orange-500" />
                            <span className="text-xs text-slate-300">{hour}</span>
                          </motion.label>
                        ))}
                      </div>
                    </div>

                    <motion.label whileHover={{ scale: 1.01 }} className="flex items-start gap-2 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 cursor-pointer hover:border-orange-400/50 transition-all">
                      <input type="checkbox" name="agreeTerms" checked={riderFormData.agreeTerms} onChange={handleRiderChange} className="w-4 h-4 mt-0.5 cursor-pointer accent-orange-500" required />
                      <span className="text-xs text-slate-300">I agree to Terms & Conditions</span>
                    </motion.label>

                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full btn-primary mt-4">
                      Complete Registration
                    </motion.button>
                  </div>
                </>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                  <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1, repeat: 2 }} className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-orange-500/30">
                    <Heart size={32} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                  <p className="text-slate-300">We'll contact you soon!</p>
                </motion.div>
              )}
            </motion.form>
          </motion.div>

          {/* Right Column: FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">❓ FAQs</h3>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} viewport={{ once: true }} className="card-premium">
                  <motion.button onClick={() => setExpandedFAQ(expandedFAQ === idx ? -1 : idx)} className="w-full flex items-center justify-between text-left">
                    <h4 className="font-semibold text-white text-sm md:text-base">{faq.question}</h4>
                    <motion.div animate={{ rotate: expandedFAQ === idx ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-orange-400 flex-shrink-0">
                      {expandedFAQ === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </motion.div>
                  </motion.button>

                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: expandedFAQ === idx ? 1 : 0, height: expandedFAQ === idx ? 'auto' : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="text-slate-300 mt-3 pt-3 border-t border-slate-700/50 text-sm">{faq.answer}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
