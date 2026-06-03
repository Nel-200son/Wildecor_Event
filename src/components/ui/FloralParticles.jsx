import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function FloralParticles({ count = 20 }) {
  // Generate stable random particle locations using useMemo
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x
      y: Math.random() * 100, // percentage y
      size: Math.random() * 8 + 4, // size in px (4 to 12)
      delay: Math.random() * 4,
      duration: Math.random() * 8 + 6, // speed of oscillation (6s to 14s)
      type: Math.random() > 0.5 ? 'gold' : 'leaf', // leaf green or golden dot
      rotation: Math.random() * 360,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => {
        const isGold = p.type === 'gold';
        return (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-25, 25, -25],
              x: [-15, 15, -15],
              rotate: [p.rotation, p.rotation + 180, p.rotation + 360],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          >
            {isGold ? (
              // Golden dot
              <div 
                className="w-full h-full rounded-full opacity-40 filter blur-[1px]" 
                style={{
                  background: 'radial-gradient(circle, #D4AF37 0%, rgba(201,168,76,0) 80%)'
                }}
              />
            ) : (
              // Green leaf petal SVG
              <svg
                viewBox="0 0 24 24"
                className="w-full h-full text-green-leaf opacity-25"
                fill="currentColor"
              >
                <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
              </svg>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
