/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, Heart, Sparkles, Clock, Compass } from 'lucide-react';
import { PageContent } from '../types';

interface WhyChooseUsProps {
  content: PageContent['whyChooseUs'];
}

export default function WhyChooseUs({ content }: WhyChooseUsProps) {
  const points = [
    {
      title: 'Transparansi Biaya Tanpa Tipu-tipu',
      description: 'Semua harga vendor dan administrasi tercatat rapi di portal klien. Tanpa mark-up tersembunyi.',
      icon: <ShieldCheck className="h-5 w-5 text-gold-500" />
    },
    {
      title: 'Kru Bersertifikat & Berpengalaman',
      description: 'Seluruh tim lapangan kami telah melalui sertifikasi hospitality dan mengawal puluhan resepsi megah.',
      icon: <Clock className="h-5 w-5 text-gold-500" />
    },
    {
      title: 'Portal Digital Terintegrasi',
      description: 'Akses rundown digital, RSVP tamu, dan checklist persiapan pernikahan secara real-time kapan pun Anda inginkan.',
      icon: <Compass className="h-5 w-5 text-gold-500" />
    }
  ];

  return (
    <section id="why-choose-us-section" className="py-12 md:py-24 bg-luxury-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
          
          {/* Left Column: Narrative & Key points */}
          <div className="lg:col-span-7 space-y-6 md:space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 text-gold-500 font-sans tracking-[0.2em] text-xs uppercase font-semibold">
                <div className="h-[1px] w-8 bg-gold-400"></div>
                Kelebihan Kami
              </div>
              <h2 className="text-xl sm:text-5xl font-serif text-neutral-950 font-light leading-tight">
                {content.title}
              </h2>
            </motion.div>

            {/* Description Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xs sm:text-base text-neutral-600 font-sans font-light leading-relaxed whitespace-pre-line"
            >
              {content.description}
            </motion.div>

            {/* Structured Points */}
            <div className="grid grid-cols-1 sm:grid-cols-1 gap-6 pt-4">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex items-start gap-3 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-gold-100/50 hover:border-gold-200 shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <div className="p-2 sm:p-3 bg-gold-50 rounded-lg sm:rounded-xl flex-shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-sm sm:text-base font-semibold text-neutral-900 mb-0.5 sm:mb-1">
                      {point.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-500 font-sans font-light leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Decorative image collage */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 hidden sm:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              {/* Back Gold Border Panel */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold-300 rounded-3xl -z-1 translate-x-2 translate-y-2"></div>

              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img
                  src={content.image}
                  alt="Wedding Outdoor Setup"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Float Experience Card */}
              <div className="absolute -top-6 -left-6 bg-white py-4 px-6 rounded-2xl shadow-xl border border-gold-100 flex items-center gap-4">
                <div className="text-4xl font-serif text-gold-500 font-bold">100%</div>
                <div className="text-left">
                  <p className="text-xs font-serif font-bold text-neutral-900 uppercase tracking-wider">Garansi Kepuasan</p>
                  <p className="text-[10px] text-neutral-500 font-sans">Tanpa Stres di Hari Bahagia</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
