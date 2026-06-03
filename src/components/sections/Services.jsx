import React from 'react';
import { motion } from 'framer-motion';
import { Cake, Baby, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import GoldDivider from '../ui/GoldDivider';

export default function Services() {
  
  // Custom overlapping rings SVG for Mariage
  const RingsIcon = () => (
    <svg
      className="w-12 h-12 text-gold transition-transform duration-500 group-hover:scale-110"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="12" r="6" />
      <circle cx="16" cy="12" r="6" strokeDasharray="30 2" />
    </svg>
  );

  const iconMap = {
    Rings: <RingsIcon />,
    Cake: <Cake className="w-12 h-12 text-gold transition-transform duration-500 group-hover:scale-110" />,
    Baby: <Baby className="w-12 h-12 text-gold transition-transform duration-500 group-hover:scale-110" />,
    Sparkles: <Sparkles className="w-12 h-12 text-gold transition-transform duration-500 group-hover:scale-110" />
  };

  const containerVariants = {
    hidden: {},
    visible: { 
      transition: { staggerChildren: 0.15 } 
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: 12 },
    visible: {
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  const handleLearnMore = (serviceTitle) => {
    // Scroll to contact form and prefill or set focus
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      // Focus on the select element for Event Type and choose the correct value
      const selectElement = document.getElementById('event-type');
      if (selectElement) {
        // Find matching value
        const option = Array.from(selectElement.options).find(
          opt => opt.text.toLowerCase().includes(serviceTitle.toLowerCase())
        );
        if (option) {
          selectElement.value = option.value;
        }
      }
      
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-cream-dark dark:bg-darkbg-card overflow-hidden transition-colors duration-500">
      
      {/* Background floral overlays */}
      <div className="absolute right-0 bottom-0 w-96 h-96 opacity-5 text-green-leaf pointer-events-none">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="font-vibes text-green-leaf text-3xl sm:text-4xl">
            {content.services.badge}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-gold-dark">
            {content.services.title}
          </h2>
          <div className="h-[2px] w-24 bg-gold-dark mx-auto mt-2" />
        </div>

        {/* Services Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {content.services.list.map((srv) => (
            <motion.div
              key={srv.id}
              variants={cardVariants}
              className="group relative p-8 bg-cream dark:bg-darkbg-deep rounded border border-gold/15 hover:border-gold-light/40 shadow-gold-subtle hover:shadow-gold-hover hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between items-center text-center transform-gpu"
              style={{ perspective: 1000 }}
            >
              {/* Card Hover Glow Backlights */}
              <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded pointer-events-none" />

              <div className="flex flex-col items-center gap-5">
                {/* Gold Circle Wrapper with Micro-rotation hover */}
                <div className="w-20 h-20 rounded-full border border-gold/20 flex items-center justify-center bg-white/40 dark:bg-white/5 relative z-10 transition-transform duration-500 group-hover:rotate-[15deg]">
                  {iconMap[srv.icon]}
                </div>
                
                <h3 className="font-playfair text-2xl font-bold text-text-dark dark:text-cream-light relative z-10">
                  {srv.title}
                </h3>
                
                <p className="font-lato font-light text-sm text-text-muted dark:text-text-muted/80 leading-relaxed min-h-[72px]">
                  {srv.description}
                </p>
              </div>

              {/* Call to action "En savoir plus" */}
              <button
                onClick={() => handleLearnMore(srv.title)}
                className="mt-6 flex items-center gap-1 font-lato text-xs uppercase tracking-widest font-semibold text-gold-dark group-hover:text-gold-light transition-colors relative z-10 focus-visible:outline-none"
              >
                <span>En savoir plus</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </motion.div>
          ))}
        </motion.div>

        <GoldDivider className="mt-20" />
      </div>
    </section>
  );
}
