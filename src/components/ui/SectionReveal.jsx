import React from 'react';
import { motion } from 'framer-motion';

/**
 * SectionReveal - A reusable scroll-reveal container using Framer Motion.
 * It animates its children on entering viewport.
 */
export default function SectionReveal({ children, delay = 0, direction = 'up', className = '' }) {
  const variants = {
    up: { 
      hidden: { opacity: 0, y: 60 }, 
      visible: { opacity: 1, y: 0 } 
    },
    down: { 
      hidden: { opacity: 0, y: -60 }, 
      visible: { opacity: 1, y: 0 } 
    },
    left: { 
      hidden: { opacity: 0, x: -60 }, 
      visible: { opacity: 1, x: 0 } 
    },
    right: { 
      hidden: { opacity: 0, x: 60 }, 
      visible: { opacity: 1, x: 0 } 
    },
    scale: { 
      hidden: { opacity: 0, scale: 0.85 }, 
      visible: { opacity: 1, scale: 1 } 
    },
    fade: { 
      hidden: { opacity: 0 }, 
      visible: { opacity: 1 } 
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants[direction]}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
