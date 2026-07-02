/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TestimonialItem } from '../types';
import SectionHeader from './ui/SectionHeader';

interface TestimonialsProps {
  testimonials: TestimonialItem[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  if (testimonials.length === 0) return null;

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials-section" className="py-12 md:py-24 bg-luxury-ivory relative overflow-hidden">
      {/* Decorative Gold Elements */}
      <div className="absolute top-1/2 left-10 transform -translate-y-1/2 opacity-5 hidden xl:block text-gold-500">
        <Quote className="h-64 w-64" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <SectionHeader
          tag="Kisah Bahagia Mereka"
          title="Testimoni Pasangan"
          className="mb-16"
        />

        {/* Testimonial Active Display Area */}
        <div className="relative min-h-[280px] sm:min-h-[280px] flex items-center justify-center">
          
          {/* Navigation Controls Left/Right */}
          <button
            id="prev-testimonial-btn"
            onClick={handlePrev}
            className="absolute left-0 md:-left-16 z-20 p-2 text-neutral-400 hover:text-gold-500 bg-white hover:bg-gold-50 rounded-full border border-gold-100 shadow-sm transition-all duration-300 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            id="next-testimonial-btn"
            onClick={handleNext}
            className="absolute right-0 md:-right-16 z-20 p-2 text-neutral-400 hover:text-gold-500 bg-white hover:bg-gold-50 rounded-full border border-gold-100 shadow-sm transition-all duration-300 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 sm:space-y-8 px-6 sm:px-16"
            >
              {/* Couple Avatar */}
              <div className="relative mx-auto w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full p-1 border-2 border-gold-300 overflow-hidden bg-white">
                <img
                  src={current.photo}
                  alt={current.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Rating stars */}
              <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} className="h-3 w-3 sm:h-4 sm:w-4 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-xs sm:text-base md:text-lg text-neutral-700 italic font-serif leading-relaxed max-w-3xl mx-auto font-light">
                "{current.review}"
              </blockquote>

              {/* Couple Names & Date */}
              <div>
                <h4 className="font-serif text-sm sm:text-lg font-semibold text-neutral-900 uppercase tracking-wider">
                  {current.name}
                </h4>
                <p className="text-xs text-neutral-400 font-sans tracking-wide mt-1">
                  Hari Bahagia: {current.weddingDate}
                </p>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        {/* Bullet indicators */}
        {testimonials.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                id={`testimonial-dot-${idx}`}
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full border border-gold-300 transition-all ${
                  idx === currentIndex ? 'bg-gold-400 w-6' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
