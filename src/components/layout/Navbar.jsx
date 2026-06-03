import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { content } from '../../data/content';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  const navLinks = [
    { id: 'accueil', name: 'Accueil' },
    { id: 'about', name: 'À propos' },
    { id: 'services', name: 'Services' },
    { id: 'galerie', name: 'Galerie' },
    { id: 'contact', name: 'Contact' },
  ];

  // Track scroll for styling changes
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple active link spy based on bounding box
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(navLinks[i].id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 h-20 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-glass shadow-gold-subtle border-b border-gold/10' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handleLinkClick('accueil')}>
            <img 
              src="/images/logo.webp" 
              alt="Wildécor Event Logo" 
              className="h-10 w-10 object-contain rounded-full border border-gold/40 shadow-md bg-white/95 p-0.5 transition-all duration-300" 
            />
            <div className="flex items-baseline">
              <span className={`font-playfair font-bold text-xl sm:text-2xl tracking-widest transition-colors duration-300 ${
                scrolled
                  ? 'text-gold-dark dark:text-gold-light hover:text-gold'
                  : 'text-gold-light hover:text-white text-shadow-gold'
              }`}>
                WILDÉCOR
              </span>
              <span className={`font-vibes text-lg sm:inline hidden ml-1 transition-colors duration-300 ${
                scrolled
                  ? 'text-green-leaf dark:text-gold-light/80'
                  : 'text-cream-light/95'
              }`}>
                Event
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-lato text-sm font-medium uppercase tracking-wider relative transition-colors duration-300 py-2 ${
                  activeSection === link.id
                    ? scrolled 
                      ? 'text-gold-dark dark:text-gold-light' 
                      : 'text-gold-light'
                    : scrolled
                      ? 'text-text-dark/80 dark:text-cream-light/80 hover:text-gold-dark dark:hover:text-gold-light'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Buttons: Theme Toggle & CTA */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full border transition-all duration-300 focus-visible:outline-none ${
                scrolled
                  ? 'border-gold/20 hover:border-gold/50'
                  : 'border-white/20 hover:border-white/50'
              }`}
              aria-label={darkMode ? "Activer le mode clair" : "Activer le mode sombre"}
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {darkMode ? (
                    <motion.div
                      key="moon"
                      initial={{ scale: 0, rotate: -90, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      exit={{ scale: 0, rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Moon className={`w-5 h-5 transition-colors duration-300 ${scrolled ? 'text-gold-light' : 'text-gold-light'}`} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="sun"
                      initial={{ scale: 0, rotate: 90, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      exit={{ scale: 0, rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Sun className={`w-5 h-5 transition-colors duration-300 ${scrolled ? 'text-gold-dark' : 'text-white'}`} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </button>

            {/* CTA Devis */}
            <button
              onClick={() => handleLinkClick('contact')}
              className="px-5 py-2.5 bg-gradient-to-r from-gold-dark to-gold text-white text-xs uppercase tracking-widest font-semibold rounded hover:shadow-gold-hover hover:from-gold hover:to-gold-light transition-all duration-300"
            >
              Obtenir un Devis
            </button>
          </div>

          {/* Mobile Actions (Hamburger & Toggle) */}
          <div className="flex md:hidden items-center gap-3">
            {/* Theme Toggle for mobile */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full border transition-colors duration-300 ${
                scrolled
                  ? 'text-gold-dark border-gold/10 dark:text-gold-light dark:border-gold-light/10'
                  : 'text-gold-light border-gold-light/20 hover:border-gold-light/40'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={toggleMenu}
              className={`p-2 focus:outline-none transition-colors duration-300 ${
                scrolled
                  ? 'text-text-dark dark:text-cream-light'
                  : 'text-white hover:text-gold-light'
              }`}
              aria-label="Ouvrir le menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            onClick={toggleMenu}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-cream dark:bg-darkbg-deep p-6 shadow-xl flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-8 mt-16">
                {navLinks.map((link, idx) => (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-left font-playfair text-xl tracking-wider py-2 border-b border-gold/10 ${
                      activeSection === link.id ? 'text-gold-dark font-bold' : 'text-text-dark/80'
                    }`}
                  >
                    {link.name}
                  </motion.button>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                onClick={() => handleLinkClick('contact')}
                className="w-full py-4 bg-gradient-to-r from-gold-dark to-gold text-white text-center rounded font-semibold uppercase tracking-widest text-sm"
              >
                Demander un devis
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
