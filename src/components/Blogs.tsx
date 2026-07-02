/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, BookOpen, X, ArrowUpRight, ArrowRight } from 'lucide-react';
import { BlogItem } from '../types';
import SectionHeader from './ui/SectionHeader';

interface BlogsProps {
  blogs: BlogItem[];
}

export default function Blogs({ blogs }: BlogsProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogItem | null>(null);

  // Filter only Published posts
  const publishedBlogs = blogs.filter(b => b.status === 'Published');

  const formatDate = (isoStr: string) => {
    const d = new Date(isoStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <section id="blogs-section" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeader
          tag="Inspirasi & Edukasi Pernikahan"
          title="Jurnal & Artikel Trustoria"
          subtitle="Temukan panduan, tips anggaran, tren dekorasi terbaru, dan kisah inspiratif di balik layar persiapan hari bahagia Anda."
        />

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {publishedBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-luxury-ivory rounded-3xl overflow-hidden border border-gold-100/30 hover:border-gold-300 hover:bg-white shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row h-full"
            >
              {/* Featured Image */}
              <div className="w-full md:w-2/5 h-48 md:h-auto relative overflow-hidden">
                <img
                  src={blog.featuredImage}
                  alt={blog.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-900 border border-gold-100">
                  {blog.category}
                </div>
              </div>

              {/* Text Specs */}
              <div className="p-6 sm:p-8 w-full md:w-3/5 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-[10px] sm:text-xs text-neutral-400 font-sans">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(blog.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {blog.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg sm:text-xl font-medium text-neutral-950 group-hover:text-gold-600 transition-colors duration-300 leading-snug line-clamp-2">
                    {blog.title}
                  </h3>

                  {/* Snippet */}
                  <p className="text-xs text-neutral-500 font-sans font-light leading-relaxed line-clamp-3">
                    {blog.content}
                  </p>
                </div>

                {/* Read Button */}
                <button
                  id={`read-blog-btn-${blog.id}`}
                  onClick={() => setSelectedBlog(blog)}
                  className="inline-flex items-center gap-1.5 text-xs font-sans uppercase font-bold tracking-wider text-gold-500 group-hover:text-gold-600 transition-colors cursor-pointer text-left w-fit"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Empty state */}
        {publishedBlogs.length === 0 && (
          <div className="text-center py-12 text-neutral-400 font-sans">
            Belum ada artikel yang diunggah.
          </div>
        )}

      </div>

      {/* Blog Article Reader Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <div id="blog-reader-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBlog(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            ></motion.div>

            {/* Content Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-gold-200 flex flex-col max-h-[90vh]"
            >
              {/* Header Close */}
              <button
                id="close-blog-modal-btn"
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-neutral-900/40 text-white hover:bg-neutral-900/70 rounded-full transition-colors duration-200"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Reader Body (Scrollable) */}
              <div className="overflow-y-auto p-6 sm:p-10 space-y-6 sm:space-y-8">
                
                {/* Meta details & Category */}
                <div className="space-y-3 pt-6">
                  <span className="inline-block bg-gold-50 text-gold-600 border border-gold-200/50 px-3.5 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
                    {selectedBlog.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-4xl font-light text-neutral-950 leading-tight">
                    {selectedBlog.title}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 font-sans">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(selectedBlog.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {selectedBlog.readTime}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-gold-500">
                      <BookOpen className="h-4 w-4" />
                      Edisi Resmi Trustoria
                    </span>
                  </div>
                </div>

                {/* Featured Header Banner */}
                <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={selectedBlog.featuredImage}
                    alt={selectedBlog.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Main Content Render */}
                <div className="text-neutral-700 font-sans text-sm sm:text-base leading-relaxed space-y-6 font-light">
                  {/* Split by paragraph double newlines to simulate paragraphs */}
                  {selectedBlog.content.split('\n\n').map((para, i) => (
                    <p key={i} className="whitespace-pre-line">{para}</p>
                  ))}
                </div>

                {/* Tags Footer list */}
                {selectedBlog.tags && selectedBlog.tags.length > 0 && (
                  <div className="pt-6 border-t border-neutral-100 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-sans font-bold uppercase text-neutral-400 mr-2">Tags:</span>
                    {selectedBlog.tags.map((tag, idx) => (
                      <span key={idx} className="bg-neutral-100 text-neutral-600 px-3 py-1 rounded-md text-xs font-sans">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
