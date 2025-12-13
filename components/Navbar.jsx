'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar({ onBookClick, onRiderClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    // Check dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Handle scroll
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode ? 'true' : 'false');
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navItems = ['Home', 'Services', 'Pricing', 'Testimonials', 'Become Rider', 'Contact'];

  const handleNavClick = (item) => {
    setIsOpen(false);
    const sectionId = item.toLowerCase().replace(/\s+/g, '-');
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        hasScrolled
          ? 'bg-slate-950/80 dark:bg-slate-950/80 backdrop-blur-2xl shadow-2xl shadow-black/50 border-b border-slate-800/30'
          : 'bg-gradient-to-b from-slate-950 to-slate-950/0'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center font-bold text-white shadow-lg group-hover:shadow-red-500/50 transition-all">
              G
            </div>
            <span className="text-lg md:text-2xl font-900 text-gradient hidden sm:inline">
              GatiMitra
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, idx) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => handleNavClick(item)}
                className="text-sm font-semibold text-slate-300 hover:text-orange-400 transition-colors duration-300 relative group"
              >
                {item}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-orange-500 origin-left"
                />
              </motion.button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-slate-800/50 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <Sun size={20} className="text-yellow-400" />
              ) : (
                <Moon size={20} className="text-slate-300" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBookClick}
              className="hidden md:block btn-primary text-xs md:text-sm px-4 md:px-6 py-2 md:py-3"
            >
              Book Delivery
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRiderClick}
              className="hidden md:block btn-secondary text-xs md:text-sm px-4 md:px-6 py-2 md:py-3"
            >
              Become Rider
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="px-4 py-6 space-y-3 border-t border-slate-800/30 backdrop-blur-lg bg-slate-950/50">
            {navItems.map((item) => (
              <motion.button
                key={item}
                onClick={() => handleNavClick(item)}
                className="block w-full text-left px-4 py-3 rounded-xl hover:bg-slate-800/50 transition-colors font-semibold text-slate-300 hover:text-orange-400"
              >
                {item}
              </motion.button>
            ))}
            <motion.button
              onClick={onBookClick}
              className="w-full btn-primary mt-4 text-sm py-3"
            >
              Book Delivery
            </motion.button>
            <motion.button
              onClick={onRiderClick}
              className="w-full btn-secondary mt-2 text-sm py-3"
            >
              Become a Rider
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
