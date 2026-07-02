/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, X, MessageSquare, ArrowRight } from 'lucide-react';
import { Package } from '../types';
import SectionHeader from './ui/SectionHeader';

interface PackagesProps {
  packages: Package[];
  whatsappNumber: string;
}

export default function Packages({ packages, whatsappNumber }: PackagesProps) {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Filter only Published packages and sort them
  const publishedPackages = packages
    .filter(p => p.status === 'Published')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const getWhatsAppLink = (pkgName: string) => {
    const text = `Halo%20Trustoria,%20saya%20sangat%20tertarik%20dengan%20*${encodeURIComponent(pkgName)}*%20yang%20ada%20di%20website.%20Boleh%20minta%20info%20lebih%20lanjut%20mengenai%20jadwal%20dan%20detailnya?`;
    return `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`;
  };

  return (
    <section id="packages-section" className="py-12 md:py-24 bg-luxury-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeader
          tag="Investasi Kebahagiaan Anda"
          title="Pilihan Paket Pernikahan"
          subtitle="Kami menawarkan rangkaian opsi paket premium yang dapat dikustomisasi secara presisi untuk mewujudkan visi agung Anda."
        />

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
          {publishedPackages.map((pkg, index) => {
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden border border-gold-100 hover:border-gold-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group relative"
              >

                {/* Thumbnail Image */}
                <div className="relative h-28 sm:h-40 md:h-48 overflow-hidden">
                  <img
                    src={pkg.thumbnail}
                    alt={pkg.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 to-transparent"></div>
                  <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-white">
                    <span className="text-[8px] sm:text-[10px] font-sans uppercase tracking-widest text-gold-300 font-semibold">
                      {pkg.category}
                    </span>
                    <h3 className="text-sm sm:text-lg font-serif font-semibold">
                      {pkg.title}
                    </h3>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-3 sm:p-5 md:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-5">
                  {/* Description */}
                  <div className="space-y-4">
                    <p className="text-[10px] sm:text-xs text-neutral-500 font-sans font-light leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {pkg.description}
                    </p>

                    <div className="w-full h-[1px] bg-neutral-100"></div>

                    {/* Features List (Show first 4) */}
                    <ul className="space-y-1.5 sm:space-y-2.5">
                      {pkg.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-[10px] sm:text-xs text-neutral-600 font-sans">
                          <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-400 flex-shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </li>
                      ))}
                      {pkg.features.length > 3 && (
                        <li className="text-[9px] sm:text-[10px] text-gold-500 font-sans font-medium uppercase tracking-wider pl-5">
                          + {pkg.features.length - 3} detail fitur lainnya
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="space-y-1.5 sm:space-y-3 pt-2 sm:pt-4">
                    <button
                      id={`pkg-detail-btn-${pkg.id}`}
                      onClick={() => {
                        setSelectedPackage(pkg);
                        setActiveImageIndex(0);
                      }}
                      className="w-full py-1.5 sm:py-2.5 bg-neutral-50 hover:bg-gold-50 text-neutral-800 hover:text-gold-700 border border-neutral-200 hover:border-gold-200 text-[10px] sm:text-xs font-sans font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer"
                    >
                      <Info className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      Detail Paket
                    </button>

                    <a
                      id={`pkg-order-btn-${pkg.id}`}
                      href={getWhatsAppLink(pkg.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-1.5 sm:py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 text-[10px] sm:text-xs font-sans uppercase tracking-wider font-bold rounded-full transition-all duration-300 flex items-center justify-center gap-1 sm:gap-1.5"
                    >
                      <MessageSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      Pesan Sekarang
                    </a>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Package Detail Modal (Lightbox Overlay) */}
      <AnimatePresence>
        {selectedPackage && (
          <div id="package-detail-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPackage(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-gold-200 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
            >
              {/* Close Button */}
              <button
                id="close-pkg-modal-btn"
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-neutral-900/40 text-white hover:bg-neutral-900/70 rounded-full transition-colors duration-200"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left Column: Image Carousel */}
              <div className="w-full md:w-1/2 bg-neutral-900 relative flex flex-col justify-between h-64 md:h-auto">
                <div className="relative flex-1">
                  <img
                    src={selectedPackage.gallery && selectedPackage.gallery[activeImageIndex] 
                      ? selectedPackage.gallery[activeImageIndex] 
                      : selectedPackage.thumbnail
                    }
                    alt={selectedPackage.title}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
                </div>

                {/* Mini Image Dots */}
                {selectedPackage.gallery && selectedPackage.gallery.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 z-10">
                    {selectedPackage.gallery.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-2.5 h-2.5 rounded-full border border-white transition-all ${
                          idx === activeImageIndex ? 'bg-gold-400 w-5' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Detailed Specifications */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[calc(90vh-16rem)] md:max-h-none">
                <div className="space-y-6">
                  {/* Title & Category */}
                  <div>
                    <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-500 font-semibold">
                      {selectedPackage.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-light text-neutral-900 mt-1">
                      {selectedPackage.title}
                    </h3>
                    <div className="w-12 h-[1px] bg-gold-300 mt-2"></div>
                  </div>

                  {/* Detailed Description */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-400">Deskripsi Paket</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 font-sans font-light leading-relaxed">
                      {selectedPackage.description}
                    </p>
                  </div>

                  {/* Bulleted Full Feature List */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-400">Rincian Keuntungan & Fasilitas</h4>
                    <ul className="space-y-2">
                      {selectedPackage.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-neutral-700 font-sans">
                          <Check className="h-4 w-4 text-gold-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Call To Actions */}
                <div className="pt-8 mt-6 border-t border-neutral-100 flex flex-col sm:flex-row items-center gap-3">
                  <a
                    id="modal-wa-booking-btn"
                    href={getWhatsAppLink(selectedPackage.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex-1 py-3 bg-gold-400 hover:bg-gold-500 text-neutral-950 text-xs sm:text-sm font-sans uppercase tracking-wider font-bold rounded-full transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Pesan Paket via WhatsApp
                  </a>
                  <button
                    id="modal-close-action-btn"
                    onClick={() => setSelectedPackage(null)}
                    className="w-full sm:w-auto px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs sm:text-sm font-sans font-medium rounded-full transition-colors duration-200 cursor-pointer"
                  >
                    Kembali
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
