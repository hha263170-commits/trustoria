/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Award, Palette, Briefcase } from 'lucide-react';

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

function ValueCard({ icon, title, description, delay }: ValueCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white border border-gold-100 hover:border-gold-300 p-4 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden"
    >
      {/* Golden hover accent */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>

      {/* Circle Icon Wrapper */}
      <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-gold-50 group-hover:bg-gold-400 flex items-center justify-center mb-3 sm:mb-6 transition-colors duration-300">
        <div className="text-gold-500 group-hover:text-white transition-colors duration-300 scale-75 sm:scale-100">
          {icon}
        </div>
      </div>

      <h3 className="font-serif text-xs sm:text-lg tracking-wider uppercase font-semibold text-neutral-900 mb-1 sm:mb-3 group-hover:text-gold-600 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-[10px] sm:text-sm text-neutral-500 font-sans font-light leading-relaxed hidden sm:block">
        {description}
      </p>
    </motion.div>
  );
}

export default function Values() {
  return (
    <section id="values-section" className="py-12 md:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-16 space-y-2 sm:space-y-4">
          <span className="text-gold-500 font-sans tracking-[0.2em] text-[9px] sm:text-xs uppercase font-semibold">
            Komitmen Kami
          </span>
          <h2 className="text-xl sm:text-4xl font-serif text-neutral-950 font-light tracking-wide">
            Nilai Utama Trustoria
          </h2>
          <div className="w-12 h-[1px] bg-gold-300 mx-auto"></div>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 md:gap-6">
          <ValueCard
            icon={<Shield className="h-7 w-7" />}
            title="Trust"
            description="Membangun kepercayaan dalam setiap kerja sama."
            delay={0}
          />
          <ValueCard
            icon={<Award className="h-7 w-7" />}
            title="Commitment"
            description="Berkomitmen memberikan hasil terbaik."
            delay={0.1}
          />
          <ValueCard
            icon={<Sparkles className="h-7 w-7" />}
            title="Excellence"
            description="Mengutamakan kualitas dalam setiap detail."
            delay={0.2}
          />
          <ValueCard
            icon={<Palette className="h-7 w-7" />}
            title="Creativity"
            description="Menghadirkan konsep yang unik dan berkesan."
            delay={0.3}
          />
          <ValueCard
            icon={<Briefcase className="h-7 w-7" />}
            title="Professionalism"
            description="Bekerja secara terstruktur dan bertanggung jawab."
            delay={0.4}
          />
        </div>

      </div>
    </section>
  );
}
