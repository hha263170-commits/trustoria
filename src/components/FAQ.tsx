/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';
import SectionHeader from './ui/SectionHeader';

interface FAQProps {
  faqs: FAQItem[];
}

export default function FAQ({ faqs }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="py-12 md:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          tag="Pertanyaan Umum"
          title="Tanya Jawab (FAQ)"
          subtitle="Temukan jawaban cepat atas beberapa pertanyaan mendasar mengenai jasa, sistem kerja, dan komitmen kami."
        />

        {/* Accordion Layout */}
        <div className="space-y-2 sm:space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="border border-gold-100/60 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Accordion Header */}
                <button
                  id={`faq-toggle-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  className={`w-full flex items-center justify-between p-3 sm:p-6 text-left cursor-pointer transition-colors ${
                    isOpen ? 'bg-luxury-ivory text-gold-700' : 'bg-white text-neutral-800'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <HelpCircle className={`h-4 w-4 sm:h-5 sm:w-5 mt-0.5 flex-shrink-0 ${isOpen ? 'text-gold-500' : 'text-neutral-400'}`} />
                    <span className="font-serif text-xs sm:text-base font-medium pr-2 sm:pr-4">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`h-4 w-4 sm:h-5 sm:w-5 text-neutral-400 flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-gold-500' : ''
                  }`} />
                </button>

                {/* Accordion Content with framer-motion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-3 sm:p-6 bg-luxury-ivory/50 border-t border-gold-50 text-neutral-600 font-sans text-[10px] sm:text-sm leading-relaxed font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
