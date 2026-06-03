import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { content } from '../../data/content';
import FloralParticles from '../ui/FloralParticles';

export default function Hero() {
  const [currentBgIdx, setCurrentBgIdx] = useState(0);
  const bgImages = content.hero.images;

  // Background slider loop
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBgIdx((prev) => (prev + 1) % bgImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [bgImages.length]);

  // Parallax scroll effect
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 200]);
  const textY = useTransform(scrollY, [0, 800], [0, -50]);

  // Letter by letter animation setup for title
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.8, // Trigger after curtain begins opening
      }
    }
  };

  const letter = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const handleScrollClick = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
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
    <section id="accueil" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      
      {/* Curtain opening animation (Opening gate screen) */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        style={{ transformOrigin: 'top' }}
        className="absolute inset-0 bg-cream dark:bg-darkbg-deep z-40 flex items-center justify-center pointer-events-none"
      />

      {/* Background Images with AnimatePresence & Parallax */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBgIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.7, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImages[currentBgIdx]})` }}
          />
        </AnimatePresence>
        
        {/* Shadow overlays for dark contrast and luxury readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />
      </motion.div>

      {/* Floating particles backdrop */}
      <FloralParticles count={15} />

      {/* Content Area */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-20 max-w-4xl mx-auto px-4 text-center text-white flex flex-col items-center gap-6 mt-8"
      >
        {/* Accent Label */}
        <motion.span
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-vibes text-gold-light text-3xl sm:text-4xl"
        >
          {content.brandName}
        </motion.span>

        {/* Cinematic Title (Letter by Letter Reveal) */}
        <motion.h1
          variants={sentence}
          initial="hidden"
          animate="visible"
          className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-bold tracking-wide text-shadow-gold text-white"
        >
          {content.hero.title.split("").map((char, index) => (
            <motion.span key={char + "-" + index} variants={letter}>
              {char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="font-lato font-light text-sm sm:text-lg lg:text-xl text-cream-light/80 max-w-2xl tracking-wider leading-relaxed mt-2"
        >
          {content.hero.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row gap-4 mt-6 w-full justify-center px-4 max-w-md sm:max-w-none"
        >
          <button
            onClick={() => handleScrollClick('galerie')}
            className="px-8 py-3.5 bg-gradient-to-r from-gold-dark to-gold text-text-dark font-lato font-bold uppercase tracking-wider text-xs sm:text-sm rounded hover:shadow-gold-hover hover:from-gold hover:to-gold-light transition-all duration-300"
          >
            {content.hero.ctaPrimary}
          </button>
          
          <button
            onClick={() => handleScrollClick('contact')}
            className="px-8 py-3.5 border border-white/40 hover:border-gold-light text-white font-lato uppercase tracking-wider text-xs sm:text-sm rounded bg-white/5 hover:bg-white/10 hover:text-gold-light transition-all duration-300"
          >
            {content.hero.ctaSecondary}
          </button>
        </motion.div>
      </motion.div>

      {/* Bouncing scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 2.2, duration: 0.5 }}
        onClick={() => handleScrollClick('about')}
        className="absolute bottom-8 z-20 text-white/60 hover:text-gold-light transition-colors focus-visible:outline-none"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
