import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { content } from '../../data/content';
import GoldDivider from '../ui/GoldDivider';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [selectedImageIdx, setSelectedImageIdx] = useState(null);
  
  const categories = content.gallery.categories;
  const images = content.gallery.images;

  // Filter images based on selected category
  const filteredImages = activeFilter === 'Tous'
    ? images
    : images.filter(img => img.category === activeFilter);

  // Divide images into 3 columns for desktop masonry
  const col1 = filteredImages.filter((_, idx) => idx % 3 === 0);
  const col2 = filteredImages.filter((_, idx) => idx % 3 === 1);
  const col3 = filteredImages.filter((_, idx) => idx % 3 === 2);
  const columns = [col1, col2, col3];

  // Handle lightbox keyboard controls (Escape, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImageIdx === null) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIdx, filteredImages.length]);

  const openLightbox = (imgId) => {
    // Find index of the image inside the filtered array
    const idx = filteredImages.findIndex(img => img.id === imgId);
    setSelectedImageIdx(idx);
    // Lock body scroll
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImageIdx(null);
    // Restore body scroll
    document.body.style.overflow = 'unset';
  };

  const navigateLightbox = (direction) => {
    setSelectedImageIdx((prev) => {
      if (prev === null) return null;
      let nextIdx = prev + direction;
      if (nextIdx < 0) nextIdx = filteredImages.length - 1;
      if (nextIdx >= filteredImages.length) nextIdx = 0;
      return nextIdx;
    });
  };

  return (
    <section id="galerie" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-darkbg-deep overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col gap-3">
          <span className="font-vibes text-green-leaf text-3xl sm:text-4xl">
            {content.gallery.badge}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-gold-dark">
            {content.gallery.title}
          </h2>
          <div className="h-[2px] w-24 bg-gold-dark mx-auto mt-2" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveFilter(cat);
                setSelectedImageIdx(null);
              }}
              className={`px-6 py-2 rounded-full border text-xs sm:text-sm uppercase tracking-widest font-semibold font-lato transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gold-dark border-gold-dark text-white shadow-gold-subtle'
                  : 'bg-transparent border-gold/20 text-text-dark/80 dark:text-cream-light/80 hover:border-gold-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid with Directional Entrance Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {columns.map((colImages, colIdx) => {
            // Define motion paths based on column indices
            let initialX = 0;
            let initialY = 0;
            if (colIdx === 0) initialX = -60;      // Column 1: slide from left
            else if (colIdx === 1) initialY = 60;   // Column 2: slide from bottom
            else if (colIdx === 2) initialX = 60;   // Column 3: slide from right

            return (
              <motion.div
                key={colIdx}
                initial={{ opacity: 0, x: initialX, y: initialY }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: 'easeOut', delay: colIdx * 0.15 }}
                className="flex flex-col gap-6"
              >
                {colImages.map((img) => (
                  <div
                    key={img.id}
                    className="relative group overflow-hidden rounded border border-gold/15 hover:border-gold-light/40 shadow-gold-subtle hover:shadow-gold-hover transition-all duration-500 cursor-pointer"
                    onClick={() => openLightbox(img.id)}
                  >
                    {/* Image with WebP parameters automatically embedded */}
                    <img
                      src={img.src.startsWith('http') ? `${img.src}&fm=webp&auto=format&fit=crop&w=700` : img.src}
                      alt={img.alt}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-white">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileHover={{ scale: 1 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="p-3 bg-gold-dark rounded-full mb-3"
                      >
                        <Eye className="w-6 h-6 text-white" />
                      </motion.div>
                      <h4 className="font-playfair text-lg font-bold tracking-wide">
                        {img.title}
                      </h4>
                      <p className="font-vibes text-gold-light text-xl mt-1">
                        {img.category}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            );
          })}
        </div>

        {/* Lightbox Modal (Zoomed Gallery Panel) */}
        <AnimatePresence>
          {selectedImageIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 p-3 text-white/70 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors z-50 focus-visible:outline-none"
                aria-label="Fermer la galerie"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Left */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(-1);
                }}
                className="absolute left-4 p-3 text-white/70 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors z-50 focus-visible:outline-none"
                aria-label="Image précédente"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>

              {/* Zoomed Image Container */}
              <motion.div
                key={selectedImageIdx}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl max-h-[80vh] flex flex-col items-center justify-center z-40"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredImages[selectedImageIdx].src.startsWith('http') ? `${filteredImages[selectedImageIdx].src}&fm=webp&auto=format&fit=max&w=1200` : filteredImages[selectedImageIdx].src}
                  alt={filteredImages[selectedImageIdx].alt}
                  className="max-w-full max-h-[70vh] object-contain rounded border border-gold/20 shadow-2xl"
                />
                
                {/* Description bar */}
                <div className="text-center text-white mt-4 max-w-xl">
                  <h3 className="font-playfair text-xl font-bold tracking-wide">
                    {filteredImages[selectedImageIdx].title}
                  </h3>
                  <p className="font-vibes text-gold-light text-2xl mt-1">
                    {filteredImages[selectedImageIdx].category}
                  </p>
                </div>
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(1);
                }}
                className="absolute right-4 p-3 text-white/70 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors z-50 focus-visible:outline-none"
                aria-label="Image suivante"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <GoldDivider className="mt-20" />
      </div>
    </section>
  );
}
