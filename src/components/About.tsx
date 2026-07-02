/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Compass, ShieldCheck } from 'lucide-react';
import { PageContent } from '../types';

interface AboutProps {
  aboutContent: PageContent['about'];
  visionContent: PageContent['visionMission'];
}

export default function About({ aboutContent, visionContent }: AboutProps) {
  return (
    <section id="about-section" className="py-12 md:py-24 bg-luxury-ivory relative overflow-hidden">
      {/* Decorative floral or line accent */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-gold-100/30 to-transparent pointer-events-none rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-radial from-gold-50/20 to-transparent pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
          
          {/* Left Column: Premium Photo with decorative border */}
          <div className="lg:col-span-5 relative hidden sm:block">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              {/* Gold decorative back shadow frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-gold-300 rounded-3xl -z-1 translate-x-2 translate-y-2"></div>
              
              {/* Primary Image */}
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[3/4]">
                <img
                  src={aboutContent.image}
                  alt="Wedding Planning Detail"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gold-100 hidden sm:block max-w-[200px]">
                <Heart className="h-8 w-8 text-gold-400 mb-2" />
                <h4 className="font-serif text-sm text-neutral-900 font-semibold uppercase tracking-wider">Momen Sakral</h4>
                <p className="text-xs text-neutral-500 font-sans mt-1">Kami persiapkan dengan cinta & kesempurnaan detail.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative Copy */}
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
                {aboutContent.title}
              </div>
              <h2 className="text-xl sm:text-4xl lg:text-5xl font-sans text-neutral-950 font-bold tracking-tight leading-tight">
                {aboutContent.subtitle}
              </h2>
            </motion.div>

            {/* Description Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4 md:space-y-6 text-xs sm:text-base text-neutral-600 font-sans font-light leading-relaxed"
            >
              <p className="font-medium text-neutral-800 text-xs sm:text-sm">
                {aboutContent.description1}
              </p>
              <p>
                {aboutContent.description2}
              </p>
            </motion.div>

            {/* Vision & Mission Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-4 border-t border-gold-200/50 grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-8"
            >
              {/* Vision Card */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-neutral-900 font-serif font-semibold text-sm sm:text-lg">
                  <Compass className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
                  <span>Visi Kami</span>
                </div>
                <p className="text-sm text-neutral-600 font-sans font-light leading-relaxed italic">
                  "{visionContent.vision}"
                </p>
              </div>

              {/* Mission Card */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-neutral-900 font-serif font-semibold text-sm sm:text-lg">
                  <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-gold-400" />
                  <span>Misi Kami</span>
                </div>
                <ul className="text-xs sm:text-sm text-neutral-600 font-sans font-light space-y-2">
                  {visionContent.mission.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-gold-400 mt-1 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
