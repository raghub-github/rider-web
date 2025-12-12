'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Modal from './Modal';

const testimonials = [
  {
    name: 'Asha',
    city: 'Lucknow',
    rating: 5,
    quote:
      'GatiMitra delivered my lunch in 18 minutes — super fast and the rider was polite!',
  },
  {
    name: 'Rajesh Kumar',
    city: 'Mumbai',
    rating: 5,
    quote:
      'Finally, a delivery app that actually cares about quality. The food arrived fresh and hot. Best experience ever!',
  },
  {
    name: 'Priya Sharma',
    city: 'Bangalore',
    rating: 5,
    quote:
      'I send parcels almost every week with GatiMitra. Live tracking is amazing and prices are transparent. Highly recommended for business use.',
  },
  {
    name: 'Arjun Patel',
    city: 'Delhi',
    rating: 4,
    quote:
      'Great service overall. The only thing I would change is more payment options, but otherwise stellar performance.',
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  React.useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToPrev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlay(false);
  };

  const handleViewMore = (testimonial) => {
    setSelectedTestimonial(testimonial);
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-16 md:py-32 bg-gradient-to-b from-black via-slate-950 to-slate-900 section-premium overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 right-10 w-80 h-80 bg-gradient-to-br from-orange-600 to-red-600 rounded-full blur-3xl opacity-10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-red-600 to-orange-600 rounded-full blur-3xl opacity-10"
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
            ⭐ Customer Love
          </motion.div>

          <h2 className="text-gradient mb-4">What Our Customers Say</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Real stories from real users who trust GatiMitra.
          </p>
        </motion.div>

        {/* Slider Container */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Testimonial Cards */}
          <div className="relative h-80 md:h-64 mb-8">
            <AnimatePresence mode="wait">
              {testimonials.map((testimonial, idx) => {
                if (idx !== current) return null;

                const isLongQuote = testimonial.quote.length > 150;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className="card-premium absolute inset-0 flex flex-col justify-between"
                  >
                    {/* Quote */}
                    <div>
                      <p className="text-lg md:text-xl text-slate-200 font-medium mb-4 italic">
                        "{testimonial.quote}"
                      </p>

                      {isLongQuote && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleViewMore(testimonial)}
                          className="text-orange-400 font-semibold hover:text-orange-300 transition-colors text-sm"
                        >
                          View More →
                        </motion.button>
                      )}
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-slate-400">
                          📍 {testimonial.city}
                        </p>
                      </div>
                      {renderStars(testimonial.rating)}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToPrev}
                onMouseEnter={() => setIsAutoPlay(false)}
                onMouseLeave={() => setIsAutoPlay(true)}
                aria-label="Previous testimonial"
                className="p-3 rounded-xl border-2 border-slate-700 hover:border-orange-400 hover:bg-slate-800/50 transition-all"
              >
                <ChevronLeft size={20} className="text-slate-300 hover:text-orange-400" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToNext}
                onMouseEnter={() => setIsAutoPlay(false)}
                onMouseLeave={() => setIsAutoPlay(true)}
                aria-label="Next testimonial"
                className="p-3 rounded-xl border-2 border-slate-700 hover:border-orange-400 hover:bg-slate-800/50 transition-all"
              >
                <ChevronRight size={20} className="text-slate-300 hover:text-orange-400" />
              </motion.button>
            </div>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => {
                    setCurrent(idx);
                    setIsAutoPlay(false);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    idx === current
                      ? 'bg-gradient-to-r from-red-600 to-orange-500 w-8'
                      : 'bg-slate-700 w-2 hover:bg-slate-600'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Testimonial Detail Modal */}
      <AnimatePresence>
        {selectedTestimonial && (
          <Modal onClose={() => setSelectedTestimonial(null)}>
            <div className="card-premium rounded-2xl p-8 max-w-2xl w-full">
              <h3 className="text-2xl font-bold text-white mb-4">
                Full Review
              </h3>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                "{selectedTestimonial.quote}"
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-700/50">
                <div>
                  <p className="font-bold text-white">
                    {selectedTestimonial.name}
                  </p>
                  <p className="text-sm text-slate-400">
                    📍 {selectedTestimonial.city}
                  </p>
                </div>
                {renderStars(selectedTestimonial.rating)}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
