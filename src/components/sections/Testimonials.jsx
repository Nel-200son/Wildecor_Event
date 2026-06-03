import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { content } from '../../data/content';
import GoldDivider from '../ui/GoldDivider';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const timerRef = useRef(null);

  const testimonials = content.testimonials;

  // Auto-play timer
  useEffect(() => {
    if (autoplay) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => clearInterval(timerRef.current);
  }, [autoplay, activeIdx]);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleDotClick = (idx) => {
    setActiveIdx(idx);
    setAutoplay(false); // Stop autoplay when user manually interacts
  };

  const handleDragEnd = (e, info) => {
    // Left drag: next slide, Right drag: prev slide
    if (info.offset.x < -50) {
      handleNext();
      setAutoplay(false);
    } else if (info.offset.x > 50) {
      handlePrev();
      setAutoplay(false);
    }
  };

  return (
    <section 
      id="testimonials" 
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-cream-dark dark:bg-darkbg-card overflow-hidden transition-colors duration-500"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 flex flex-col gap-3">
          <span className="font-vibes text-green-leaf text-3xl sm:text-4xl">
            Témoignages
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-gold-dark">
            Ce que disent nos mariés et clients
          </h2>
          <div className="h-[2px] w-24 bg-gold-dark mx-auto mt-2" />
        </div>

        {/* Carousel slide container */}
        <div className="relative min-h-[380px] sm:min-h-[320px] flex items-center justify-center">
          
          {/* Nav Button Left */}
          <button
            onClick={handlePrev}
            className="absolute left-0 lg:-left-16 p-2 rounded-full border border-gold/20 text-gold-dark hover:text-gold-light hover:border-gold-light/40 transition-colors z-20 focus-visible:outline-none hidden sm:flex"
            aria-label="Témoignage précédent"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Nav Button Right */}
          <button
            onClick={handleNext}
            className="absolute right-0 lg:-right-16 p-2 rounded-full border border-gold/20 text-gold-dark hover:text-gold-light hover:border-gold-light/40 transition-colors z-20 focus-visible:outline-none hidden sm:flex"
            aria-label="Témoignage suivant"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial Card with AnimatePresence */}
          <div className="w-full px-4 sm:px-12 overflow-hidden cursor-grab active:cursor-grabbing">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                className="bg-cream dark:bg-darkbg-deep p-8 sm:p-10 rounded border border-gold/15 shadow-gold-subtle text-center flex flex-col items-center gap-5 relative select-none"
              >
                {/* Large gold quotes icon */}
                <Quote className="absolute top-6 left-6 w-12 h-12 text-gold/10 pointer-events-none" />

                {/* Client Photo Avatar */}
                <img
                  src={testimonials[activeIdx].avatar}
                  alt={testimonials[activeIdx].name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-gold-dark shadow-md pointer-events-none"
                />

                {/* Gold Rating Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonials[activeIdx].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-lato font-light text-base sm:text-lg italic text-text-dark/95 dark:text-cream-light/95 leading-relaxed max-w-2xl">
                  "{testimonials[activeIdx].text}"
                </p>

                {/* Review Author Name & Event */}
                <div>
                  <h4 className="font-playfair text-lg font-bold text-gold-dark">
                    {testimonials[activeIdx].name}
                  </h4>
                  <span className="font-lato font-light text-xs uppercase tracking-widest text-text-muted dark:text-text-muted/80">
                    {testimonials[activeIdx].event}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIdx === idx 
                  ? 'bg-gold-dark w-6 shadow-gold-subtle' 
                  : 'bg-gold/30 hover:bg-gold/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <GoldDivider className="mt-20" />
      </div>
    </section>
  );
}
