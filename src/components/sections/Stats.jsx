import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { content } from '../../data/content';

function StatCounter({ target, suffix, trigger }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const end = target;
    const duration = 2000; // 2 seconds animation
    const framesPerSecond = 50;
    const totalFrames = (duration / 1000) * framesPerSecond;
    const increment = end / totalFrames;
    let currentFrame = 0;

    const counterInterval = setInterval(() => {
      currentFrame++;
      start += increment;
      
      if (currentFrame >= totalFrames || start >= end) {
        setCount(end);
        clearInterval(counterInterval);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / framesPerSecond);

    return () => clearInterval(counterInterval);
  }, [trigger, target]);

  return (
    <span className="font-playfair text-5xl sm:text-6xl font-bold text-gold-light text-shadow-gold">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  // Use our custom scroll animation hook to trigger count-up
  const [ref, isInView] = useScrollAnimation({ threshold: 0.15 }, true);

  return (
    <section 
      ref={ref} 
      className="relative py-16 bg-green-deep text-white overflow-hidden border-y border-gold/20"
    >
      {/* Background elegant leaf silhouettes */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex justify-between px-8">
        <svg className="w-48 h-48 self-center" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
        </svg>
        <svg className="w-48 h-48 self-center rotate-180" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Responsive Grid: 2x2 on Mobile, 4 columns on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
          {content.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 35 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col gap-2 p-4 border border-gold/10 hover:border-gold/30 rounded bg-white/5 backdrop-blur-sm transition-all duration-300"
            >
              {/* Animated number */}
              <StatCounter target={stat.target} suffix={stat.suffix} trigger={isInView} />
              
              {/* Stat description label */}
              <span className="font-lato font-light uppercase tracking-widest text-xs sm:text-sm text-cream-light/80 mt-1">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
