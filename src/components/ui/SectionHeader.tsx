// src/components/ui/SectionHeader.tsx
import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  id?: string;
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  id,
  tag,
  title,
  subtitle,
  centered = true,
  light = false,
  className = ''
}: SectionHeaderProps) {
  return (
    <div
      id={id || `section-header-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className={`max-w-3xl mb-6 sm:mb-12 ${centered ? 'mx-auto text-center' : 'text-left'} ${className}`}
    >
      {tag && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block text-[9px] sm:text-xs font-sans tracking-[0.25em] uppercase text-gold-500 font-bold mb-2"
        >
          {tag}
        </motion.span>
      )}
      
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-serif text-xl sm:text-4xl lg:text-5xl tracking-wide font-medium ${
          light ? 'text-white' : 'text-neutral-900'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mt-2 sm:mt-4 text-xs sm:text-base leading-relaxed ${
            light ? 'text-neutral-300' : 'text-neutral-600'
          }`}
        >
          {subtitle}
        </motion.p>
      )}

      {centered && (
        <div className="mt-6 flex justify-center">
          <div className="h-0.5 w-12 bg-gold-400"></div>
        </div>
      )}
    </div>
  );
}
