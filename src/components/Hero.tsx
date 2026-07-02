/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { PageContent } from '../types';

interface HeroProps {
  content: PageContent['hero'];
}

export default function Hero({ content }: HeroProps) {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappNumberStr = content.whatsappNumber || '';
  const whatsappLink = `https://wa.me/${whatsappNumberStr.replace(/[^0-9]/g, '')}?text=Halo%20Trustoria,%20saya%20tertarik%20untuk%20konsultasi%20pernikahan.%20Boleh%20minta%20info%20lebih%20lanjut?`;

  return (
    <section id="hero-section" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        {content.bgImage ? (
          <img
            src={content.bgImage}
            alt="Premium Luxury Wedding"
            className="w-full h-full object-cover object-center opacity-40 scale-105"
            style={{ transformOrigin: 'center' }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900"></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-900/50 to-luxury-ivory"></div>
      </div>

      {/* Decorative lines & elements */}
      <div className="absolute inset-0 z-1 pointer-events-none flex items-center justify-between px-10 md:px-20">
        <div className="w-[1px] h-[70%] bg-white/5 hidden lg:block"></div>
        <div className="w-[1px] h-[70%] bg-white/5 hidden lg:block"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="space-y-3 sm:space-y-6"
        >
          {/* Tagline */}
          <span className="inline-block text-gold-300 font-sans tracking-[0.2em] text-[9px] sm:text-xs uppercase font-semibold">
            {content.tagline}
          </span>

          {/* Title */}
          <h1 className="text-2xl sm:text-5xl md:text-7xl lg:text-8xl font-sans text-white tracking-tight leading-none font-extrabold uppercase">
            Trustoria
            <span className="block text-sm sm:text-2xl md:text-4xl lg:text-5xl text-gold-400 font-sans tracking-[0.12em] uppercase mt-1 sm:mt-3 font-semibold">
              Wedding Organizer
            </span>
          </h1>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-[10px] sm:text-base md:text-lg text-neutral-300 font-sans font-light leading-relaxed">
            {content.description}
          </p>

          {/* Call to Actions */}
          <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <button
              id="hero-cta-primary"
              onClick={() => handleScroll('contact-section')}
              className="w-full sm:w-auto px-4 py-2 sm:px-8 sm:py-4 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-[10px] sm:text-sm tracking-wider uppercase font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {content.primaryCtaText}
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </button>

            <button
              id="hero-cta-secondary"
              onClick={() => handleScroll('packages-section')}
              className="w-full sm:w-auto px-4 py-2 sm:px-8 sm:py-4 bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white font-sans text-[10px] sm:text-sm tracking-wider uppercase font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {content.secondaryCtaText}
            </button>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 cursor-pointer hover:text-white"
          onClick={() => handleScroll('about-section')}
        >
          <span className="text-xs tracking-[0.2em] uppercase font-light">Explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        id="floating-whatsapp-btn"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 md:left-auto md:right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3 sm:p-4 rounded-full shadow-2xl flex items-center justify-center group transition-all duration-300 hover:scale-110 active:scale-95"
        title="Konsultasi WhatsApp"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out font-sans font-semibold text-xs sm:text-sm pl-0 group-hover:pl-2 whitespace-nowrap">
          Konsultasi
        </span>
      </a>
    </section>
  );
}
