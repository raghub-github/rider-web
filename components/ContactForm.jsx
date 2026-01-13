'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Send,
  Sparkles,
  Mail,
  MessageSquare,
  HelpCircle,
  Zap,
  User,
  Phone,
  MailIcon
} from 'lucide-react';

const faqs = [
  {
    question: 'How quickly will my delivery arrive?',
    answer: 'Food arrives in 18–25 mins, parcels in 30–45 mins, and rides in 5–10 mins depending on traffic.',
    icon: <Zap className="w-4 h-4" />
  },
  {
    question: 'What if my order is lost or damaged?',
    answer: 'Our support team resolves issues quickly with refunds or replacements.',
    icon: <HelpCircle className="w-4 h-4" />
  },
  {
    question: 'Is there any delivery charge?',
    answer: 'Delivery charges depend on distance and traffic and are shown upfront.',
    icon: <MessageSquare className="w-4 h-4" />
  },
  {
    question: 'How do I track my order?',
    answer: 'Track your rider live with real-time updates inside the app.',
    icon: <Sparkles className="w-4 h-4" />
  },
];

export default function ContactFAQSection() {
  const [expanded, setExpanded] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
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
        body: JSON.stringify(form),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSuccessMsg('Message sent successfully 🚀');
        setForm({ name: '', email: '', phone: '', city: '', message: '' });

        // ✅ Auto-hide success message after 3 seconds
        setTimeout(() => setSuccessMsg(''), 3000);
      } else {
        setErrorMsg(result.error || 'Failed to submit form.');
      }
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center bg-gradient-to-b from-slate-950 via-black to-slate-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 w-full">
        {/* HEADER */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            Support & Help Center
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Contact Us & </span>
            <span className="text-orange-400">FAQs</span>
          </h2>

          <p className="text-slate-400 max-w-xl mx-auto">
            Get instant answers or send us a message anytime.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* CONTACT FORM */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-orange-400" />
              Send us a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="input"
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="input"
                />
              </div>

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
                className="input"
              />

              <div className="form-group">
                <label htmlFor="city" className="text-white">
                  
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="Enter your city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="input"
                />
              </div>

              <textarea
                name="message"
                rows={3}
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
                className="input resize-none"
              />

              <AnimatePresence>
                {successMsg && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-green-400 text-sm"
                  >
                    {successMsg}
                  </motion.p>
                )}
                {errorMsg && (
                  <p className="text-red-400 text-sm">{errorMsg}</p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition"
              >
                {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* FAQ SECTION */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">FAQs</h3>

            {faqs.map((faq, i) => (
              <div
                key={i}
                onClick={() => setExpanded(expanded === i ? -1 : i)}
                className="cursor-pointer bg-slate-900/70 border border-slate-800 rounded-xl p-4"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h4 className="text-white font-semibold">{faq.question}</h4>
                    {expanded === i && (
                      <p className="text-slate-400 mt-2 text-sm">{faq.answer}</p>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-orange-400 transition ${
                      expanded === i ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* shared input styles */}
      <style jsx>{`
        .input {
          width: 100%;
          padding: 12px 14px;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(100, 116, 139, 0.3);
          border-radius: 12px;
          color: white;
        }
        .input:focus {
          outline: none;
          border-color: #fb923c;
        }
      `}</style>
    </section>
  );
}
