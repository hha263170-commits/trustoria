/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Linkedin, Award, Users } from 'lucide-react';
import { TeamMember } from '../types';
import SectionHeader from './ui/SectionHeader';

interface TeamProps {
  team: TeamMember[];
}

export default function Team({ team }: TeamProps) {
  // Sort team members based on their sortOrder
  const sortedTeam = [...team].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section id="team-section" className="py-12 md:py-24 bg-luxury-ivory relative overflow-hidden">
      {/* Absolute Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold-50/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-100/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <SectionHeader
          tag="Tim Profesional Kami"
          title="Sosok di Balik Hari Bahagia Anda"
          subtitle="Para perencana, koordinator, dan desainer berpengalaman yang berkomitmen penuh merajut detail pernikahan impian Anda menjadi kenyataan yang indah."
        />

        {/* Team Grid */}
        {sortedTeam.length === 0 ? (
          <div className="text-center text-neutral-500 py-12">
            Belum ada anggota tim yang diterbitkan.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8 max-w-5xl mx-auto justify-items-center">
            {sortedTeam.map((member, index) => (
              <motion.div
                id={`team-member-card-${member.id}`}
                key={member.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="group bg-white border border-gold-100/50 hover:border-gold-300 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 w-full max-w-sm flex flex-col overflow-hidden relative"
              >
                {/* Photo container with elegant parallax & zoom effects */}
                <div className="aspect-[4/4] sm:aspect-[4/5] relative overflow-hidden bg-neutral-100 group-hover:scale-[1.01] transition-transform duration-500">
                  <img
                    src={member.photo}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle golden filter overlay */}
                  <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-neutral-900/40 transition-colors duration-500"></div>

                  {/* Hover Social Medias Accent Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-neutral-950/40 backdrop-blur-xs">
                    <div className="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {member.instagram && (
                        <a
                          id={`team-insta-${member.id}`}
                          href={`https://instagram.com/${member.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 rounded-full bg-white text-neutral-900 hover:bg-gold-400 hover:text-white flex items-center justify-center transition-colors shadow-md"
                          title="Ikuti di Instagram"
                        >
                          <Instagram className="h-5 w-5" />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          id={`team-linkedin-${member.id}`}
                          href={`https://linkedin.com/in/${member.linkedin}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 rounded-full bg-white text-neutral-900 hover:bg-gold-400 hover:text-white flex items-center justify-center transition-colors shadow-md"
                          title="Hubungkan di LinkedIn"
                        >
                          <Linkedin className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </div>
                  
                  {/* Bottom Role Banner Overlay in image */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-gold-100 px-3 py-1 rounded-full text-[10px] sm:text-xs font-sans font-semibold tracking-wider uppercase text-gold-600 shadow-sm z-10">
                    {member.role}
                  </div>
                </div>

                {/* Team Info Panel */}
                <div className="p-3 sm:p-5 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-sm sm:text-xl font-medium tracking-wide text-neutral-900 group-hover:text-gold-600 transition-colors duration-300">
                      {member.name}
                    </h3>
                    <div className="w-6 sm:w-8 h-[1px] bg-gold-200 mx-auto my-2">
                    </div>
                    <div className="flex items-center justify-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-neutral-500 font-sans tracking-wide">
                      <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-500" />
                      <span>Sertifikasi Wedding Planner</span>
                    </div>
                  </div>
                </div>

                {/* Decorative border bottom */}
                <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
