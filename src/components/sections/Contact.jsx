import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Facebook, Instagram, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { content } from '../../data/content';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let formErrors = {};
    if (!formData.name.trim()) {
      formErrors.name = "Le nom et prénom sont obligatoires.";
    }
    
    if (!formData.email.trim()) {
      formErrors.email = "L'adresse email est obligatoire.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = "L'adresse email n'est pas valide.";
    }

    if (!formData.phone.trim()) {
      formErrors.phone = "Le numéro de téléphone est obligatoire.";
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      formErrors.phone = "Le numéro de téléphone n'est pas valide.";
    }

    if (!formData.eventType) {
      formErrors.eventType = "Veuillez sélectionner un type d'événement.";
    }

    if (!formData.eventDate) {
      formErrors.eventDate = "Veuillez choisir une date souhaitée.";
    }

    if (!formData.message.trim()) {
      formErrors.message = "Veuillez préciser vos besoins ou description.";
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for that field when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate sending message (1.5 seconds delay)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Trigger full-screen confetti celebration
      confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#D4AF37', '#C9A84C', '#4A6741', '#FAF6EF', '#FFFFFF']
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        message: ''
      });
    }, 1500);
  };

  // Form container staggering animation variants
  const formContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const formItemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-darkbg-deep overflow-hidden transition-colors duration-500">
      
      {/* Background floral overlays */}
      <div className="absolute left-[-100px] top-[-100px] w-96 h-96 opacity-[0.03] dark:opacity-[0.02] text-green-leaf pointer-events-none">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 17 8 17 12C17 16.5 14.5 19 12 22C9.5 19 7 16.5 7 12C7 8 12 2 12 2Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
          <span className="font-vibes text-green-leaf text-3xl sm:text-4xl">
            {content.contact.badge}
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold text-gold-dark">
            {content.contact.title}
          </h2>
          <div className="h-[2px] w-24 bg-gold-dark mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div className="bg-cream-dark dark:bg-darkbg-card p-8 rounded border border-gold/15 shadow-gold-subtle flex flex-col gap-6 transition-colors duration-300">
              <h3 className="font-playfair text-2xl font-bold text-gold-dark border-b border-gold/10 pb-4">
                Nos Coordonnées
              </h3>

              <div className="flex flex-col gap-5">
                {/* Localisation */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gold/10 rounded-full text-gold-dark mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-playfair text-base font-bold text-text-dark dark:text-cream-light">
                      Adresse
                    </h4>
                    <p className="font-lato font-light text-sm text-text-muted dark:text-text-muted/80 mt-0.5">
                      {content.contact.address}
                    </p>
                  </div>
                </div>

                {/* Horaires */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gold/10 rounded-full text-gold-dark mt-1">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-playfair text-base font-bold text-text-dark dark:text-cream-light">
                      Heures d'ouverture
                    </h4>
                    <p className="font-lato font-light text-sm text-text-muted dark:text-text-muted/80 mt-0.5">
                      {content.contact.hours}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gold/10 rounded-full text-gold-dark mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-playfair text-base font-bold text-text-dark dark:text-cream-light">
                      WhatsApp Direct
                    </h4>
                    <p className="font-lato font-light text-sm text-text-muted dark:text-text-muted/80 mt-0.5">
                      {content.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pulsing Green WhatsApp CTA Button */}
              <a
                href={content.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-3 w-full py-4 bg-green-500 hover:bg-green-600 text-white font-lato font-bold uppercase tracking-wider text-xs sm:text-sm rounded-full shadow-lg hover:shadow-green-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 animate-pulse-green focus-visible:outline-none"
              >
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.457h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
                </svg>
                <span>Nous contacter sur WhatsApp</span>
              </a>

              {/* Social Media Links */}
              <div className="flex gap-4 items-center justify-center mt-2 border-t border-gold/10 pt-4">
                <a
                  href={content.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-gold/10 hover:border-gold-light rounded-full text-gold-dark hover:text-gold-light transition-colors"
                  aria-label="Facebook Link"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href={content.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-gold/10 hover:border-gold-light rounded-full text-gold-dark hover:text-gold-light transition-colors"
                  aria-label="Instagram Link"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-cream-dark dark:bg-darkbg-card p-8 rounded border border-gold/15 shadow-gold-subtle transition-colors duration-300"
          >
            {isSuccess ? (
              // Success Panel
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 gap-4"
              >
                <div className="p-4 bg-gold/10 rounded-full text-gold animate-bounce">
                  <CheckCircle2 className="w-16 h-16" />
                </div>
                <h3 className="font-playfair text-3xl font-bold text-gold-dark">
                  Demande Envoyée !
                </h3>
                <p className="font-lato font-light text-base text-text-dark/80 dark:text-cream-light/80 max-w-md leading-relaxed">
                  Merci pour votre confiance. Nous avons bien reçu votre demande de devis et nos scénographes vous contacteront par email ou téléphone sous 24 à 48 heures.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 px-6 py-2.5 border border-gold-dark text-gold-dark hover:bg-gold hover:text-white rounded uppercase font-semibold text-xs tracking-widest transition-all duration-300 focus-visible:outline-none"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              // Form Layout
              <form onSubmit={handleSubmit} noValidate>
                <motion.div
                  variants={formContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex flex-col gap-6"
                >
                  
                  {/* Name and Surname */}
                  <motion.div variants={formItemVariants} className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="font-playfair text-sm font-bold text-text-dark dark:text-cream-light">
                      Prénom & Nom *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded bg-cream dark:bg-darkbg-deep border text-text-dark dark:text-cream-light font-lato text-sm focus:outline-none transition-all duration-300 ${
                        errors.name 
                          ? 'border-red-500 focus:border-red-500' 
                          : 'border-gold/25 focus:border-gold-light focus:ring-1 focus:ring-gold-light'
                      }`}
                      placeholder="Ex: Jean Houndegla"
                    />
                    {errors.name && (
                      <span className="text-red-500 font-lato text-xs mt-0.5">{errors.name}</span>
                    )}
                  </motion.div>

                  {/* Email & Phone Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <motion.div variants={formItemVariants} className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="font-playfair text-sm font-bold text-text-dark dark:text-cream-light">
                        Adresse Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-cream dark:bg-darkbg-deep border text-text-dark dark:text-cream-light font-lato text-sm focus:outline-none transition-all duration-300 ${
                          errors.email 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gold/25 focus:border-gold-light focus:ring-1 focus:ring-gold-light'
                        }`}
                        placeholder="Ex: jean@mail.com"
                      />
                      {errors.email && (
                        <span className="text-red-500 font-lato text-xs mt-0.5">{errors.email}</span>
                      )}
                    </motion.div>

                    {/* Phone */}
                    <motion.div variants={formItemVariants} className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="font-playfair text-sm font-bold text-text-dark dark:text-cream-light">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-cream dark:bg-darkbg-deep border text-text-dark dark:text-cream-light font-lato text-sm focus:outline-none transition-all duration-300 ${
                          errors.phone 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gold/25 focus:border-gold-light focus:ring-1 focus:ring-gold-light'
                        }`}
                        placeholder="Ex: +229 97 00 00 00"
                      />
                      {errors.phone && (
                        <span className="text-red-500 font-lato text-xs mt-0.5">{errors.phone}</span>
                      )}
                    </motion.div>
                  </div>

                  {/* Event Type & Event Date Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Event Type */}
                    <motion.div variants={formItemVariants} className="flex flex-col gap-1.5">
                      <label htmlFor="event-type" className="font-playfair text-sm font-bold text-text-dark dark:text-cream-light">
                        Type d'événement *
                      </label>
                      <select
                        id="event-type"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-cream dark:bg-darkbg-deep border text-text-dark dark:text-cream-light font-lato text-sm focus:outline-none transition-all duration-300 ${
                          errors.eventType 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gold/25 focus:border-gold-light focus:ring-1 focus:ring-gold-light'
                        }`}
                      >
                        <option value="">Sélectionnez...</option>
                        <option value="mariage">Mariage</option>
                        <option value="anniversaire">Anniversaire</option>
                        <option value="bapteme">Baptême</option>
                        <option value="autre">Autre Événement Privé</option>
                      </select>
                      {errors.eventType && (
                        <span className="text-red-500 font-lato text-xs mt-0.5">{errors.eventType}</span>
                      )}
                    </motion.div>

                    {/* Date Picker */}
                    <motion.div variants={formItemVariants} className="flex flex-col gap-1.5">
                      <label htmlFor="event-date" className="font-playfair text-sm font-bold text-text-dark dark:text-cream-light">
                        Date souhaitée *
                      </label>
                      <input
                        type="date"
                        id="event-date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-cream dark:bg-darkbg-deep border text-text-dark dark:text-cream-light font-lato text-sm focus:outline-none transition-all duration-300 ${
                          errors.eventDate 
                            ? 'border-red-500 focus:border-red-500' 
                            : 'border-gold/25 focus:border-gold-light focus:ring-1 focus:ring-gold-light'
                        }`}
                      />
                      {errors.eventDate && (
                        <span className="text-red-500 font-lato text-xs mt-0.5">{errors.eventDate}</span>
                      )}
                    </motion.div>
                  </div>

                  {/* Message requirements */}
                  <motion.div variants={formItemVariants} className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="font-playfair text-sm font-bold text-text-dark dark:text-cream-light">
                      Besoins spécifiques & Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded bg-cream dark:bg-darkbg-deep border text-text-dark dark:text-cream-light font-lato text-sm focus:outline-none transition-all duration-300 ${
                        errors.message 
                          ? 'border-red-500 focus:border-red-500' 
                          : 'border-gold/25 focus:border-gold-light focus:ring-1 focus:ring-gold-light'
                      }`}
                      placeholder="Décrivez votre projet (thématique, nombre d'invités, attentes...)"
                    />
                    {errors.message && (
                      <span className="text-red-500 font-lato text-xs mt-0.5">{errors.message}</span>
                    )}
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div variants={formItemVariants} className="mt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-gold-dark to-gold text-white font-lato font-bold uppercase tracking-widest text-sm rounded shadow-lg hover:shadow-gold-hover hover:from-gold hover:to-gold-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none"
                    >
                      {isSubmitting ? (
                        <span>Envoi en cours...</span>
                      ) : (
                        <>
                          <span>Envoyer ma demande</span>
                          <Send className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </button>
                  </motion.div>

                </motion.div>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
