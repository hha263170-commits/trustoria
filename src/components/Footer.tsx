/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, Instagram, MapPin, Heart } from 'lucide-react';
import { PageContent } from '../types';

interface FooterProps {
  content: PageContent;
}

export default function Footer({ content }: FooterProps) {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-section" className="bg-neutral-950 text-neutral-400 py-10 md:py-16 border-t border-gold-900/30 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-white tracking-wider font-light">
              Trustoria
              <span className="block text-xs text-gold-400 font-sans tracking-[0.2em] uppercase font-bold mt-1">Wedding Organizer</span>
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
              Mewujudkan pernikahan yang elegan, berkesan, dan sesuai impian setiap pasangan secara profesional, kreatif, dan terpercaya.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                id="footer-wa-icon"
                href={`https://wa.me/${content.hero.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-neutral-900 hover:bg-gold-400 hover:text-neutral-950 rounded-full transition-colors duration-200"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                id="footer-ig-icon"
                href="https://instagram.com/trustoria_official"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-neutral-900 hover:bg-gold-400 hover:text-neutral-950 rounded-full transition-colors duration-200"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-serif font-semibold text-white uppercase tracking-wider">Navigasi Cepat</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li>
                <button onClick={() => handleScroll('hero-section')} className="hover:text-gold-400 cursor-pointer text-left">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('about-section')} className="hover:text-gold-400 cursor-pointer text-left">
                  Tentang Kami
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('services-section')} className="hover:text-gold-400 cursor-pointer text-left">
                  Layanan
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('packages-section')} className="hover:text-gold-400 cursor-pointer text-left">
                  Paket Pernikahan
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('gallery-section')} className="hover:text-gold-400 cursor-pointer text-left">
                  Galeri Foto
                </button>
              </li>
              <li>
                <button onClick={() => handleScroll('faq-section')} className="hover:text-gold-400 cursor-pointer text-left">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Core Services Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-serif font-semibold text-white uppercase tracking-wider">Layanan Utama</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-light">
              <li><span className="hover:text-gold-400 cursor-default">Full Wedding Organizer</span></li>
              <li><span className="hover:text-gold-400 cursor-default">Wedding Planner & Design</span></li>
              <li><span className="hover:text-gold-400 cursor-default">Wedding Day Coordinator</span></li>
              <li><span className="hover:text-gold-400 cursor-default">Akad & Engagement Organizer</span></li>
              <li><span className="hover:text-gold-400 cursor-default">Luxury / Destination Wedding</span></li>
              <li><span className="hover:text-gold-400 cursor-default">Vendor Management</span></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-serif font-semibold text-white uppercase tracking-wider">Hubungi Kami</h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-gold-400 flex-shrink-0 mt-0.5" />
                <span className="text-neutral-500 leading-relaxed">
                  {content.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-400" />
                <span className="text-neutral-500">{content.contact.whatsapp}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-400" />
                <span className="text-neutral-500">info@trustoria-wedding.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-neutral-900 my-8"></div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-600 gap-4">
          <p>© {currentYear} Trustoria Wedding Organizer. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="h-3 w-3 text-gold-400 fill-gold-400" />
            <span>for Your Perfect Day</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
