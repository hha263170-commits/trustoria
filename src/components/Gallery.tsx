/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../types';
import SectionHeader from './ui/SectionHeader';

interface GalleryProps {
  galleryItems: GalleryItem[];
}

export default function Gallery({ galleryItems }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [subImageIndex, setSubImageIndex] = useState<number>(0);

  const categories = ['All', 'Wedding', 'Engagement', 'Decoration', 'Venue', 'Bride', 'Groom'];

  // Filter gallery items by active tab
  const filteredItems = activeTab === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeTab);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;
  const projectImages = currentItem 
    ? [currentItem.url, ...(currentItem.images || [])].filter(Boolean)
    : [];

  // Handle lightbox navigation
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
    setSubImageIndex(0);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
    setSubImageIndex(0);
  };

  return (
    <section id="gallery-section" className="py-12 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          tag="Portofolio Indah Kami"
          title="Galeri Pernikahan"
          subtitle="Menangkap keindahan, rasa bahagia, dan kemegahan ornamen di setiap detail penyelenggaraan."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 mb-6 sm:mb-12">
          {categories.map(cat => (
            <button
              id={`gallery-filter-tab-${cat}`}
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-3 py-1 sm:px-5 sm:py-2 rounded-full font-sans text-[9px] sm:text-sm tracking-wider font-semibold uppercase transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? 'bg-gold-400 text-neutral-950 shadow-md'
                  : 'bg-luxury-ivory text-neutral-600 hover:bg-gold-100/50 hover:text-neutral-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid Display */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onClick={() => {
                  setLightboxIndex(index);
                  setSubImageIndex(0);
                }}
                className="group relative rounded-xl sm:rounded-2xl overflow-hidden aspect-square h-auto sm:h-64 md:h-72 lg:h-80 shadow-sm hover:shadow-xl border border-gold-100/30 bg-neutral-100 cursor-pointer"
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.altText}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Hover overlay with eyes icon */}
                <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="p-2 bg-gold-400 text-neutral-950 rounded-full w-fit mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-sans text-gold-300 font-semibold">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-sm text-white font-medium line-clamp-2 mt-0.5">
                    {item.altText}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Zero Results Handle */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-neutral-400 font-sans">
            Belum ada dokumentasi dalam kategori ini.
          </div>
        )}

      </div>

      {/* Lightbox Modal Component */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <div id="gallery-lightbox" className="fixed inset-0 z-50 flex flex-col justify-between p-4 bg-neutral-950/95 backdrop-blur-md">
            {/* Lightbox Header */}
            <div className="flex items-center justify-between text-white p-4 z-10">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold-300 font-semibold">
                Portofolio • {filteredItems[lightboxIndex].category} {projectImages.length > 1 && `(${subImageIndex + 1}/${projectImages.length})`}
              </span>
              <button
                id="close-lightbox-btn"
                onClick={() => setLightboxIndex(null)}
                className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-colors duration-200 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Lightbox Center Content */}
            <div className="flex-1 flex flex-col items-center justify-center relative px-2 sm:px-12">
              <div className="flex items-center justify-center w-full relative">
                {/* Back Nav Button */}
                <button
                  id="prev-lightbox-btn"
                  onClick={handlePrev}
                  title="Proyek Sebelumnya"
                  className="absolute left-2 sm:left-6 z-10 p-3 bg-white/5 hover:bg-white/15 hover:text-gold-400 rounded-full text-white transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                {/* Main Image Container */}
                <motion.div
                  key={`${lightboxIndex}-${subImageIndex}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="max-h-[55vh] max-w-[80vw] flex items-center justify-center relative"
                >
                  <img
                    src={projectImages[subImageIndex]}
                    alt={`${filteredItems[lightboxIndex].altText} - Gambar ${subImageIndex + 1}`}
                    className="max-h-[55vh] max-w-[80vw] object-contain rounded-xl shadow-2xl"
                  />
                  
                  {/* Internal Left/Right indicators overlaid on image */}
                  {projectImages.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSubImageIndex(prev => prev === 0 ? projectImages.length - 1 : prev - 1);
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full hover:scale-105 transition-all"
                        title="Gambar Sebelumnya"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSubImageIndex(prev => prev === projectImages.length - 1 ? 0 : prev + 1);
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full hover:scale-105 transition-all"
                        title="Gambar Selanjutnya"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </motion.div>

                {/* Next Nav Button */}
                <button
                  id="next-lightbox-btn"
                  onClick={handleNext}
                  title="Proyek Selanjutnya"
                  className="absolute right-2 sm:right-6 z-10 p-3 bg-white/5 hover:bg-white/15 hover:text-gold-400 rounded-full text-white transition-all cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>

              {/* Sub-gallery project thumbnails */}
              {projectImages.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-6 max-w-full overflow-x-auto py-2 px-4 bg-neutral-900/60 rounded-xl border border-neutral-800">
                  {projectImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSubImageIndex(idx)}
                      className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer flex-shrink-0 ${
                        subImageIndex === idx 
                          ? 'border-gold-400 scale-105 shadow-md' 
                          : 'border-white/20 opacity-50 hover:opacity-100 hover:border-white/40'
                      }`}
                    >
                      <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Lightbox Footer text */}
            <div className="text-center text-white/90 p-6 max-w-2xl mx-auto z-10 space-y-1">
              <p className="font-serif text-lg tracking-wide font-light">
                {filteredItems[lightboxIndex].altText}
              </p>
              {filteredItems[lightboxIndex].seoKeywords && (
                <p className="text-[10px] text-neutral-400 font-sans uppercase tracking-widest">
                  Tags: {filteredItems[lightboxIndex].seoKeywords}
                </p>
              )}
            </div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
