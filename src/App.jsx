import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { content } from './data/content';

// Layout components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// UI components
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';

// Sections
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Gallery from './components/sections/Gallery';
import Stats from './components/sections/Stats';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

export default function App() {
  // Initialize dark mode from localStorage or system preference
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme === 'dark';
      }
      const systemPreference = window.matchMedia('(prefers-color-scheme: dark)');
      return systemPreference.matches;
    }
    return false;
  });

  // Inject/remove .dark class on <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <>
      {/* SEO configuration with React Helmet Async */}
      <Helmet>
        <title>{content.seo.title}</title>
        <meta name="description" content={content.seo.description} />
        <meta name="keywords" content={content.seo.keywords} />
        <meta name="author" content={content.seo.author} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={content.seo.canonical} />

        {/* Open Graph (Facebook / WhatsApp preview) */}
        <meta property="og:title" content="Wildécor Event — L'art de sublimer vos moments" />
        <meta property="og:description" content="Spécialiste en décoration & événementiel au Bénin. Mariage, Anniversaire, Baptême, Événements privés." />
        <meta property="og:image" content="https://www.wildecor-event.com/og-image.jpg" />
        <meta property="og:url" content={content.seo.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={content.seo.locale} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Wildécor Event" />
        <meta name="twitter:description" content="L'art de sublimer vos moments — Décoration & événementiel au Bénin" />
        <meta name="twitter:image" content="https://www.wildecor-event.com/og-image.jpg" />

        {/* Géolocalisation */}
        <meta name="geo.region" content={content.seo.region} />
        <meta name="geo.placename" content={content.seo.placename} />
      </Helmet>

      {/* Global Scroll Progress bar */}
      <ScrollProgress />

      {/* Custom Cursor for desktop pointer */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Content Sections */}
      <main id="main-content" className="w-full relative min-h-screen bg-cream dark:bg-darkbg-deep text-text-dark dark:text-cream-light overflow-x-hidden transition-colors duration-500">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Stats />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
