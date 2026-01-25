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
  Briefcase,
  ChevronRight
} from 'lucide-react';
import React from 'react';

export default function Navbar({ onBookClick }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Set active section based on current pathname
    if (pathname === '/careers') {
      setActiveSection('careers');
    } else if (pathname === '/about') {
      setActiveSection('about');
    } else if (pathname === '/reviews') {
      setActiveSection('reviews');
    } else if (pathname === '/') {
      setActiveSection('home');
    }

    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    setIsDark(isDarkMode);
    document.documentElement.classList.toggle('dark', isDarkMode);

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);

      // Only update active section on home page based on scroll
      if (pathname === '/') {
        const sections = ['home', 'features', 'services', 'reviews', 'contact'];
        const current = sections.find((section) => {
          const el = document.getElementById(section);
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        });

        if (current) setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('darkMode', next ? 'true' : 'false');
    document.documentElement.classList.toggle('dark', next);
  };

  const navItems = [
    { name: 'Home', icon: <Home size={22} />, id: 'home', href: '/' },
    { name: 'Why Us?', icon: <Star size={22} />, id: 'features', href: null },
    { name: 'Services', icon: <Truck size={22} />, id: 'services', href: null },
    { name: "User's Feedback", icon: <MessageCircle size={22} />, id: 'reviews', href: null },
    { name: 'About', icon: <Briefcase size={22} />, id: 'about', href: '/about', description: 'Learn about GatiMitra and its CEO & Founder Bhim Pratap' },
    { name: 'Contact', icon: <Phone size={22} />, id: 'contact', href: null },
    { name: 'Careers', icon: <Briefcase size={22} />, id: 'careers', href: '/careers' }
  ];

  const scrollToSection = (id, href) => {
    setIsOpen(false);
    
    // If there's a href (like for Home or Careers), navigate to it
    if (href) {
      router && router.push(href);
      return;
    }
    
    // If not on homepage, navigate to home and scroll after navigation
    if (pathname !== '/') {
      // Save target section in sessionStorage
      sessionStorage.setItem('scrollToSection', id);
      // Navigate to home page
      router && router.push('/');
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
    if (pathname === '/') {
      const section = sessionStorage.getItem('scrollToSection');
      if (section) {
        setTimeout(() => {
          const el = document.getElementById(section);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(section);
          }
          sessionStorage.removeItem('scrollToSection');
        }, 300); // Wait for page transition
      }
    }
  }, [pathname]);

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
            onClick={() => scrollToSection('home', '/')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img src="/logo.png" alt="GatiMitra Logo" className="h-52 w-44 object-contain" style={{minWidth:'48px',minHeight:'48px'}} />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
            </span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              // Only hide Careers button on home page if mounted
              if (isMounted && item.id === 'careers' && pathname !== '/careers') {
                return null;
              }
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id, item.href)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </button>
              );
            })}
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
                {navItems.map((item) => {
                  // Only hide Careers button on home page if mounted
                  if (isMounted && item.id === 'careers' && pathname !== '/careers') {
                    return null;
                  }
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id, item.href)}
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
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
