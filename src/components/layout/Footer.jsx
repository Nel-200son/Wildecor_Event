import React from 'react';
import { Facebook, Instagram, Phone, MapPin, Mail, Clock } from 'lucide-react';
import { content } from '../../data/content';

export default function Footer() {
  const handleLinkClick = (id) => {
    const element = document.getElementById(id);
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
    <footer className="relative bg-green-deep text-white/90 overflow-hidden border-t-2 border-gold/30">
      {/* Subtle floral pattern overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay bg-[radial-gradient(#FAF6EF_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left border-b border-white/10 pb-12">
          
          {/* Column 1: Brand Philosophy */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <img src="/images/logo.webp" alt="Wildécor Event Logo" className="h-10 w-10 object-contain rounded-full border border-gold/30 shadow-sm bg-white/10" />
              <div className="flex items-baseline">
                <span className="font-playfair font-bold text-2xl tracking-widest text-gold-light">
                  WILDÉCOR
                </span>
                <span className="font-vibes text-xl text-cream-light ml-1">
                  Event
                </span>
              </div>
            </div>
            <p className="font-lato font-light text-sm italic text-cream-light/70 max-w-xs">
              "{content.slogan}"
            </p>
            <p className="font-lato font-light text-xs text-white/60 max-w-xs mt-2 leading-relaxed">
              Créateurs d'ambiances uniques et de décors inoubliables pour mariages et réceptions de prestige au Bénin.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="font-playfair text-lg font-semibold tracking-wider text-gold-light">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2 font-lato text-sm font-light">
              <li>
                <button onClick={() => handleLinkClick('accueil')} className="hover:text-gold-light transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('about')} className="hover:text-gold-light transition-colors">
                  À propos
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('services')} className="hover:text-gold-light transition-colors">
                  Services & Prestations
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('galerie')} className="hover:text-gold-light transition-colors">
                  Notre Galerie
                </button>
              </li>
              <li>
                <button onClick={() => handleLinkClick('contact')} className="hover:text-gold-light transition-colors">
                  Contact & Devis
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Socials */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="font-playfair text-lg font-semibold tracking-wider text-gold-light">
              Contactez-nous
            </h3>
            <div className="flex flex-col gap-3 font-lato text-sm font-light">
              <a 
                href={content.whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 hover:text-gold-light transition-colors justify-center md:justify-start"
              >
                <Phone className="w-4 h-4 text-gold-light" />
                <span>{content.contact.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-gold-light" />
                <span>{content.contact.address}</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Clock className="w-4 h-4 text-gold-light" />
                <span>{content.contact.hours}</span>
              </div>
            </div>

            {/* Social Media Rounded Buttons */}
            <div className="flex gap-4 mt-4">
              <a
                href={content.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-gold-light flex items-center justify-center hover:text-gold-light hover:scale-110 transition-all duration-300 bg-white/5"
                aria-label="Suivez-nous sur Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={content.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-gold-light flex items-center justify-center hover:text-gold-light hover:scale-110 transition-all duration-300 bg-white/5"
                aria-label="Suivez-nous sur Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom (Separator and Copyright) */}
        <div className="pt-8 flex flex-col items-center gap-4 text-center">
          
          {/* Floral design separator */}
          <div className="text-gold-light/40 flex items-center gap-4 mb-2">
            <div className="h-[1px] w-8 sm:w-16 bg-white/10" />
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
            </svg>
            <div className="h-[1px] w-8 sm:w-16 bg-white/10" />
          </div>

          <p className="font-lato font-light text-xs text-white/55">
            © {new Date().getFullYear()} Wildécor Event. Tous droits réservés.
          </p>
          <p className="font-lato font-light text-[10px] text-white/35">
            Créé pour la sublimation de vos événements d'exception. Abomey Calavi, Bénin.
          </p>
        </div>
      </div>
    </footer>
  );
}
