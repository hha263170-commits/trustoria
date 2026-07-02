/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { ServiceItem } from '../types';
import SectionHeader from './ui/SectionHeader';

interface ServicesProps {
  services: ServiceItem[];
}

// Dynamic Icon Component
function DynamicIcon({ name, className }: { name: string; className: string }) {
  const IconComponent = (Icons as any)[name] || Icons.Sparkles;
  return <IconComponent className={className} />;
}

export default function Services({ services }: ServicesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const activeServices = services.filter(s => s.status === 'Active');
  
  const filteredServices = activeServices.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="services-section" className="py-12 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="relative mb-16">
          <SectionHeader
            tag="Layanan Terbaik Kami"
            title="Comprehensive Wedding Services"
            subtitle="Dari perencanaan strategis hingga detail pelaksanaan hari H, kami mendedikasikan keahlian terbaik kami untuk kelancaran momen suci Anda."
            centered={true}
          />

          {/* Service Search Input */}
          <div className="-mt-6 max-w-md mx-auto">
            <div className="relative">
              <input
                id="search-services-input"
                type="text"
                placeholder="Cari layanan kami... (contoh: 'Planners', 'Akad')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 text-sm text-neutral-800 bg-luxury-ivory border border-gold-100 rounded-full focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 font-sans transition-all duration-300"
              />
              <Icons.Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
              {searchQuery && (
                <button
                  id="clear-service-search-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 font-sans text-xs"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
          {filteredServices.length > 0 ? (
            filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.4) }}
                className="group bg-luxury-ivory rounded-2xl overflow-hidden border border-gold-100/40 hover:border-gold-300 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col h-full relative"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                {/* Card Top: Premium Visual Thumbnail if present */}
                {service.image && (
                  <div className="w-full h-28 sm:h-44 overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 to-transparent"></div>
                  </div>
                )}

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Icon Header */}
                    <div className="inline-flex p-2 sm:p-3 rounded-xl bg-gold-50 text-gold-500 mb-3 sm:mb-6 group-hover:bg-gold-400 group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                      <DynamicIcon name={service.iconName} className="h-4 w-4 sm:h-6 sm:w-6" />
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-base sm:text-xl font-semibold text-neutral-950 mb-1.5 sm:mb-3 group-hover:text-gold-600 transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-neutral-500 font-sans font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Micro Interaction Arrow */}
                  <div className="mt-6 pt-4 border-t border-gold-100/50 flex items-center justify-between text-xs font-sans tracking-wider uppercase font-semibold text-neutral-400 group-hover:text-gold-500 transition-colors duration-300">
                    <span>Layanan Terverifikasi</span>
                    <Icons.ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-neutral-500 font-sans">
              Tidak ada layanan yang sesuai dengan pencarian Anda.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
