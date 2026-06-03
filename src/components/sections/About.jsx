import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Compass, Heart } from 'lucide-react';
import { content } from '../../data/content';
import GoldDivider from '../ui/GoldDivider';

export default function About() {
  const sectionRef = useRef(null);
  
  // Set up scroll hooks for the parallax image
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Parallax translating value inside the image frame
  const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  // Map icon names to Lucide icons
  const iconMap = {
    Sparkles: <Sparkles className="w-6 h-6 text-gold" />,
    Compass: <Compass className="w-6 h-6 text-gold" />,
    Heart: <Heart className="w-6 h-6 text-gold" />
  };

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-darkbg-deep overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* badge */}
            <span className="font-vibes text-green-leaf text-3xl sm:text-4xl text-left">
              {content.about.badge}
            </span>
            
            {/* title */}
            <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-gold-dark leading-tight">
              {content.about.title}
            </h2>

            <div className="h-[2px] w-20 bg-gold-dark my-1" />

            {/* text */}
            <p className="font-lato font-light text-base sm:text-lg text-text-dark/80 leading-relaxed dark:text-cream-light/80">
              {content.about.story}
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
              {content.about.values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className="p-5 bg-white dark:bg-darkbg-card rounded border border-gold/15 hover:border-gold/30 shadow-gold-subtle flex flex-col gap-3 transition-colors duration-300"
                >
                  <div className="p-2 w-fit bg-gold/10 rounded-full">
                    {iconMap[val.icon]}
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-text-dark dark:text-cream-light">
                    {val.title}
                  </h3>
                  <p className="font-lato font-light text-xs text-text-muted dark:text-text-muted/80 leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Decorative Parallax Image Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            {/* Gold frame border outline backdrop */}
            <div className="absolute inset-0 border-[2px] border-gold-dark/40 translate-x-4 translate-y-4 rounded-sm pointer-events-none z-0" />

            {/* Main Image Frame */}
            <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] overflow-hidden rounded shadow-gold-subtle border border-gold/20 z-10 bg-cream-dark">
              {/* Inner Parallax translating image */}
              <motion.img
                style={{ 
                  y: imageY, 
                  scale: 1.15 // Scale up slightly to prevent whitespace showing during parallax translations
                }}
                src={content.about.image}
                alt="Wildécor Event Philosophie - Décoration Événementielle"
                className="w-full h-[120%] object-cover absolute top-[-10%]"
                loading="lazy"
              />
              
              {/* Inner vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Decorative leaf SVG absolute ornament floating top-left */}
            <div className="absolute -top-6 -left-6 z-20 text-green-leaf/30 animate-float hidden sm:block">
              <svg className="w-16 h-16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
              </svg>
            </div>
          </motion.div>

        </div>

        <GoldDivider className="mt-20" />
      </div>
    </section>
  );
}
