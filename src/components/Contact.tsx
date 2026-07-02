/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Instagram, MapPin, Mail, Send, Calendar, Map, Phone } from 'lucide-react';
import { PageContent, ContactSubmission } from '../types';
import SectionHeader from './ui/SectionHeader';
import FormInput from './ui/FormInput';
import Button from './ui/Button';

interface ContactProps {
  contactContent: PageContent['contact'];
  whatsappNumber: string;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function Contact({ contactContent, whatsappNumber, onShowNotification }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    weddingDate: '',
    location: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.whatsapp || !formData.message) {
      onShowNotification('Harap lengkapi nama, nomor WhatsApp, dan pesan Anda.', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const newSubmission: ContactSubmission = {
        id: 'sub_' + Date.now(),
        name: formData.name,
        email: formData.email,
        whatsapp: formData.whatsapp,
        weddingDate: formData.weddingDate,
        location: formData.location,
        message: formData.message,
        createdAt: new Date().toISOString(),
        status: 'New'
      };

      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newSubmission)
      });

      if (!response.ok) {
        throw new Error('Gagal menyimpan formulir ke Supabase.');
      }

      onShowNotification('Pesan Anda berhasil terkirim! Tim Trustoria akan segera menghubungi Anda.', 'success');
      
      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        weddingDate: '',
        location: '',
        message: ''
      });
    } catch (err) {
      console.error("Failed to post submission to Supabase:", err);
      onShowNotification('Gagal mengirim pesan. Silakan coba lagi.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <section id="contact-section" className="py-12 md:py-24 bg-luxury-ivory relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeader
          tag="Konsultasikan Pernikahan Anda"
          title="Hubungi Trustoria"
          subtitle="Tim kami siap menyambut pertanyaan Anda dan menjadwalkan temu wicara eksklusif baik secara daring maupun luring."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 md:gap-12 items-stretch mb-8 sm:mb-12 md:mb-20">
          
          {/* Left Column: Premium Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-8 bg-neutral-900 text-white p-4 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl relative overflow-hidden shadow-xl">
            {/* Background luxury gradient overlay */}
            <div className="absolute inset-0 bg-radial from-gold-500/10 to-transparent pointer-events-none"></div>

            <div className="space-y-4 sm:space-y-8 relative z-10">
              <div className="space-y-1">
                <span className="text-[9px] sm:text-[10px] font-sans tracking-[0.3em] uppercase text-gold-300 font-bold">Showroom & Office</span>
                <h3 className="text-base sm:text-3xl font-serif font-light text-white">Trustoria Studio</h3>
              </div>

              {/* Contact Information Blocks */}
              <div className="space-y-2 sm:space-y-6">
                {/* WhatsApp */}
                <a
                  id="contact-wa-block"
                  href={`https://wa.me/${cleanWhatsapp}?text=Halo%20Trustoria,%20saya%20ingin%20konsultasi%20mengenai%20pernikahan.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group"
                >
                  <div className="p-2 sm:p-3 bg-emerald-500/10 text-emerald-400 rounded-lg sm:rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-all flex-shrink-0">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] sm:text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">WhatsApp Chat</h4>
                    <p className="text-xs sm:text-sm font-sans font-medium text-white mt-0.5">{contactContent.whatsapp}</p>
                    <p className="text-[9px] sm:text-[10px] text-emerald-400 font-sans mt-0.5">Respons cepat • Online</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  id="contact-ig-block"
                  href={`https://instagram.com/trustoria_official`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group"
                >
                  <div className="p-2 sm:p-3 bg-pink-500/10 text-pink-400 rounded-lg sm:rounded-xl group-hover:bg-pink-500 group-hover:text-white transition-all flex-shrink-0">
                    <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] sm:text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Instagram Feed</h4>
                    <p className="text-xs sm:text-sm font-sans font-medium text-white mt-0.5">{contactContent.instagram}</p>
                    <p className="text-[9px] sm:text-[10px] text-pink-400 font-sans mt-0.5">Inspirasi & update harian</p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4">
                  <div className="p-2 sm:p-3 bg-gold-400/10 text-gold-300 rounded-lg sm:rounded-xl flex-shrink-0">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-[9px] sm:text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Alamat Kantor</h4>
                    <p className="text-[10px] sm:text-sm font-sans font-light text-neutral-200 mt-0.5 leading-relaxed">
                      {contactContent.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Note */}
            <div className="pt-3 sm:pt-8 border-t border-white/10 relative z-10 text-[9px] sm:text-xs text-neutral-400 font-sans font-light">
              *Buka setiap hari Selasa – Minggu, Pukul 10:00 – 19:00 WIB. (Harap melakukan janji temu terlebih dahulu)
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-7 bg-white p-4 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl border border-gold-100/50 shadow-xl flex flex-col justify-between">
            <form id="contact-form" onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                {/* Nama */}
                <FormInput
                  id="name-input"
                  label="Nama Lengkap *"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Contoh: Amanda Lestari"
                  className="bg-neutral-50/50"
                />

                {/* Email */}
                <FormInput
                  id="email-input"
                  label="Email Utama"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Contoh: amanda@gmail.com"
                  className="bg-neutral-50/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                {/* WhatsApp */}
                <FormInput
                  id="whatsapp-input"
                  label="Nomor WhatsApp *"
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  className="bg-neutral-50/50"
                />

                {/* Wedding Date */}
                <FormInput
                  id="wedding-date-input"
                  label="Rencana Tanggal Pernikahan"
                  type="date"
                  name="weddingDate"
                  value={formData.weddingDate}
                  onChange={handleChange}
                  className="bg-neutral-50/50"
                />
              </div>

              {/* Wedding Location */}
              <FormInput
                id="location-input"
                label="Rencana Lokasi Pernikahan (Kota / Gedung)"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Contoh: Jakarta Selatan / Fairmont Ballroom"
                className="bg-neutral-50/50"
              />

              {/* Message */}
              <FormInput
                id="message-input"
                label="Detail Pesan / Konsep Impian *"
                name="message"
                isTextArea={true}
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Ceritakan konsep pernikahan yang Anda dambakan, perkiraan jumlah undangan, dan apa saja yang Anda ingin kami bantu..."
                className="bg-neutral-50/50"
              />

              {/* Submit Button */}
              <Button
                id="submit-contact-btn"
                type="submit"
                disabled={isSubmitting}
                variant="gold"
                fullWidth={true}
                size="lg"
              >
                {isSubmitting ? (
                  <span>Mengirim Pesan...</span>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    <span>Kirim Formulir Konsultasi</span>
                  </>
                )}
              </Button>

            </form>
          </div>

        </div>

        {/* Google Maps Embed Section */}
        <div className="rounded-3xl overflow-hidden shadow-xl border border-gold-100 relative h-64 sm:h-80 md:h-96 w-full">
          {contactContent.mapsEmbedUrl ? (
            <iframe
              title="Trustoria Location Map"
              src={contactContent.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="h-full flex items-center justify-center bg-neutral-100 text-neutral-500">
              <div className="text-center">
                <Map className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm font-semibold">Peta lokasi belum dikonfigurasi</p>
                <p className="text-xs mt-1">Admin dapat mengisi Maps Embed URL di Page Builder</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
