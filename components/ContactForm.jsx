'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Send, Sparkles } from 'lucide-react';

const faqs = [
  {
    question: 'How quickly will my delivery arrive?',
    answer:
      'Food arrives in 18–25 mins, parcels in 30–45 mins, and rides in 5–10 mins depending on traffic.',
  },
  {
    question: 'What if my order is lost or damaged?',
    answer:
      'Our support team resolves issues quickly with refunds or replacements.',
  },
  {
    question: 'Is there any delivery charge?',
    answer:
      'Delivery charges depend on distance and traffic and are shown upfront.',
  },
  {
    question: 'How do I track my order?',
    answer:
      'Track your rider live with real-time updates inside the app.',
  },
];

export default function ContactFAQSection() {
  const [expanded, setExpanded] = useState(0);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form), // ✅ CORRECT DATA
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccessMsg('Message sent successfully 🚀');
        setForm({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
      } else {
        setErrorMsg(result.error || 'Failed to submit form.');
      }
    } catch (error) {
      setErrorMsg('Something went wrong. Please try again.');
    }

    setLoading(false);
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-slate-950 via-black to-slate-950">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-400 text-sm mb-4"
          >
            <Sparkles size={16} /> Support & Help Center
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Contact Us & FAQs
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Get quick answers or talk to our team anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* CONTACT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="card-premium p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">
              ✉️ Send us a message
            </h3>

            <div className="space-y-4">
              <input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="input-floating"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="input-floating"
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="input-floating"
                required
              />

              <textarea
                name="message"
                rows={4}
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                className="input-floating resize-none"
                required
              />

              {successMsg && (
                <p className="text-green-400 text-sm">{successMsg}</p>
              )}
              {errorMsg && (
                <p className="text-red-400 text-sm">{errorMsg}</p>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? 'Sending...' : 'Send Message'}
                <Send size={18} />
              </motion.button>
            </div>
          </motion.form>

          {/* FAQ SECTION */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
            <h3 className="text-xl font-semibold text-white mb-6">❓ FAQs</h3>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="card-premium p-4 hover:border-orange-400/30 transition"
                >
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === i ? -1 : i)}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <span className="text-white font-medium">
                      {faq.question}
                    </span>
                    {expanded === i ? (
                      <ChevronUp className="text-orange-400" />
                    ) : (
                      <ChevronDown className="text-orange-400" />
                    )}
                  </button>

                  <motion.div
                    animate={{
                      height: expanded === i ? 'auto' : 0,
                      opacity: expanded === i ? 1 : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-400 text-sm mt-3 pt-3 border-t border-slate-700/40">
                      {faq.answer}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
