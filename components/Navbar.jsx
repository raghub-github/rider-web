'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  Star,
  Truck,
  MessageCircle,
  Phone,
  ChevronRight
} from 'lucide-react';
import React from 'react';

export default function Navbar({ onBookClick }) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const router = typeof window !== 'undefined' ? require('next/navigation').useRouter() : null;
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(isDarkMode);
    document.documentElement.classList.toggle('dark', isDarkMode);

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);

      const sections = ['home', 'features', 'services', 'reviews', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('darkMode', next ? 'true' : 'false');
    document.documentElement.classList.toggle('dark', next);
  };

  const navItems = [
    { name: 'Home', icon: <Home size={22} />, id: 'home' },
    { name: 'Why Us?', icon: <Star size={22} />, id: 'features' },
    { name: 'Services', icon: <Truck size={22} />, id: 'services' },
    { name: "User's Feedback", icon: <MessageCircle size={22} />, id: 'reviews' },
    { name: 'Contact', icon: <Phone size={22} />, id: 'contact' }
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    // If not on homepage, navigate to home and scroll after navigation
    if (window.location.pathname !== '/') {
      // Save target section in sessionStorage
      sessionStorage.setItem('scrollToSection', id);
      // Use shallow routing to avoid full page reload/spinner
      router && router.push('/', undefined, { shallow: true });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(id);
      }
    }
  };

  // On homepage, check if scrollToSection is set in sessionStorage
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      const section = sessionStorage.getItem('scrollToSection');
      if (section) {
        setTimeout(() => {
          const el = document.getElementById(section);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(section);
          }
          sessionStorage.removeItem('scrollToSection');
        }, 400); // Wait for page transition
      }
    }
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        hasScrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg shadow-lg'
          : 'bg-white dark:bg-gray-900'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* LOGO */}
          <div
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img src="/logo.png" alt="GatiMitra Logo" className="h-52 w-44 object-contain" style={{minWidth:'48px',minHeight:'48px'}} />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
            </span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>

          {/* DESKTOP ACTION BUTTONS */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isDark ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} />}
            </button>

            <button
              onClick={onBookClick}
              className="px-5 py-2.5 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-lg shadow-lg"
            >
              Book Delivery
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2.5 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-white font-bold rounded-lg"
            >
              Become Rider
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE MENU (NO BOOK / RIDER BUTTONS) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden absolute left-0 right-0 top-full mt-2 mx-4 bg-white dark:bg-gray-900 shadow-2xl rounded-2xl overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                        {React.cloneElement(item.icon, {
                          className:
                            activeSection === item.id
                              ? 'text-red-600 dark:text-orange-400'
                              : 'text-gray-600 dark:text-gray-400'
                        })}
                      </div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                    <ChevronRight className="text-gray-400" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
