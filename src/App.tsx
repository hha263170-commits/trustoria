/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Menu, X, Heart, ShieldAlert } from 'lucide-react';

// Content Sub-Components
import Hero from './components/Hero';
import About from './components/About';
import Values from './components/Values';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Blogs from './components/Blogs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminCMS from './components/AdminCMS';
import Notification from './components/Notification';
import Team from './components/Team';

import { PageContent, Package, ServiceItem, GalleryItem, TestimonialItem, FAQItem, BlogItem, SEOSettings, TeamMember } from './types';

export default function App() {
  // Navigation & View States
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Admin panel open jika di route /dashboard ATAU ada token tersimpan
  const [adminPanelOpen, setAdminPanelOpen] = useState(
    () => location.pathname === '/dashboard' || !!localStorage.getItem('trustoria_auth_token')
  );

  // Core Reactive Data Sources
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [pageData, setPageData] = useState<PageContent | null>(null);
  const [packagesList, setPackagesList] = useState<Package[]>([]);
  const [servicesList, setServicesList] = useState<ServiceItem[]>([]);
  const [galleryList, setGalleryList] = useState<GalleryItem[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<TestimonialItem[]>([]);
  const [faqsList, setFaqsList] = useState<FAQItem[]>([]);
  const [blogsList, setBlogsList] = useState<BlogItem[]>([]);
  const [seoData, setSeoData] = useState<SEOSettings | null>(null);
  const [teamList, setTeamList] = useState<TeamMember[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Toast Notification State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Sync state variables on refreshTrigger update
  useEffect(() => {
    async function syncFromDatabase() {
      setIsLoadingData(true);
      try {
        const [servicesRes, packagesRes, galleryRes, testimonialsRes, faqsRes, blogsRes, teamRes, pageContentRes, seoRes] = await Promise.all([
          fetch('/api/services').then(r => r.ok ? r.json() : null),
          fetch('/api/packages').then(r => r.ok ? r.json() : null),
          fetch('/api/gallery').then(r => r.ok ? r.json() : null),
          fetch('/api/testimonials').then(r => r.ok ? r.json() : null),
          fetch('/api/faqs').then(r => r.ok ? r.json() : null),
          fetch('/api/blogs').then(r => r.ok ? r.json() : null),
          fetch('/api/team').then(r => r.ok ? r.json() : null),
          fetch('/api/page-content').then(r => r.ok ? r.json() : null),
          fetch('/api/seo').then(r => r.ok ? r.json() : null)
        ]);

        setServicesList(Array.isArray(servicesRes) ? servicesRes : []);
        setPackagesList(Array.isArray(packagesRes) ? packagesRes : []);
        setGalleryList(Array.isArray(galleryRes) ? galleryRes : []);
        setTestimonialsList(Array.isArray(testimonialsRes) ? testimonialsRes : []);
        setFaqsList(Array.isArray(faqsRes) ? faqsRes : []);
        setBlogsList(Array.isArray(blogsRes) ? blogsRes : []);
        setTeamList(Array.isArray(teamRes) ? teamRes : []);
        setPageData(pageContentRes && typeof pageContentRes === 'object' && pageContentRes.hero ? pageContentRes : null);
        setSeoData(seoRes && typeof seoRes === 'object' && seoRes.metaTitle ? seoRes : null);
      } catch (err) {
        console.error("Gagal sinkronisasi data dari Supabase:", err);
      } finally {
        setIsLoadingData(false);
      }
    }
    syncFromDatabase();
  }, [refreshTrigger]);

  // Set up window scrolling observers for premium styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update dynamic page head metadata for SEO
  useEffect(() => {
    if (!seoData) return;
    document.title = seoData.metaTitle;
    
    // Manage dynamic meta tags
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', seoData.metaDescription);
  }, [seoData]);

  // Sync admin panel state with /dashboard route
  useEffect(() => {
    if (location.pathname === '/dashboard') {
      setAdminPanelOpen(true);
    }
  }, [location.pathname]);

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const showNotification = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
  };

  const handleOpenAdmin = () => {
    navigate('/dashboard');
    setAdminPanelOpen(true);
  };

  const handleCloseAdmin = () => {
    setAdminPanelOpen(false);
    if (location.pathname === '/dashboard') {
      navigate('/');
    }
  };

  const handleLogout = () => {
    setAdminPanelOpen(false);
    if (location.pathname === '/dashboard') {
      navigate('/');
    }
  };

  const handleScrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoadingData && !pageData) {
    return (
      <div className="min-h-screen bg-luxury-ivory text-neutral-700 flex items-center justify-center font-sans">
        <div className="text-center space-y-2">
          <div className="mx-auto h-8 w-8 rounded-full border-2 border-gold-400 border-t-transparent animate-spin" />
          <p className="text-xs uppercase tracking-[0.2em] font-semibold">Memuat data dari Supabase</p>
        </div>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="min-h-screen bg-luxury-ivory text-neutral-700 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md text-center space-y-3">
          <ShieldAlert className="mx-auto h-8 w-8 text-gold-500" />
          <h1 className="font-serif text-2xl text-neutral-900">Data halaman belum tersedia</h1>
          <p className="text-sm text-neutral-500">
            Isi data `page_content` di Supabase melalui dashboard admin sebelum website publik ditampilkan.
          </p>
        </div>
        <AnimatePresence>
          {adminPanelOpen && (
            <AdminCMS
              onClose={handleCloseAdmin}
              onRefreshData={handleRefresh}
              onShowNotification={showNotification}
              onLogout={handleLogout}
              onUpdatePageData={setPageData}
            />
          )}
        </AnimatePresence>
        {toast && (
          <Notification
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    );
  }

  return (
    <div id="trustoria-wedding-website-root" className="min-h-screen bg-luxury-ivory text-neutral-800 font-sans selection:bg-gold-200 selection:text-gold-900 relative">
      
      {/* 1. TOP PREMIUM HEADER BAR */}
      <header
        id="main-site-header"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-gold-100 py-3'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Signature */}
          <button
            id="header-logo-btn"
            onClick={() => handleScrollToSection('hero-section')}
            className="flex flex-col items-start group text-left cursor-pointer"
          >
            <span className={`font-serif text-xl sm:text-2xl tracking-widest transition-colors ${
              isScrolled ? 'text-neutral-900' : 'text-white'
            }`}>
              Trustoria
            </span>
            <span className="text-[8px] sm:text-[9px] font-sans tracking-[0.25em] uppercase text-gold-500 font-bold">
              Wedding Organizer
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs sm:text-sm tracking-wider font-semibold uppercase">
            {[
              { id: 'about-section', label: 'Tentang' },
              { id: 'packages-section', label: 'Paket' },
              { id: 'team-section', label: 'Tim' },
              { id: 'gallery-section', label: 'Galeri' },
              { id: 'testimonials-section', label: 'Testimoni' },
              { id: 'faq-section', label: 'FAQ' },
              { id: 'contact-section', label: 'Hubungi Kami' }
            ].map(link => (
              <button
                id={`nav-link-${link.id}`}
                key={link.id}
                onClick={() => handleScrollToSection(link.id)}
                className={`transition-colors duration-300 relative py-1 group cursor-pointer ${
                  isScrolled ? 'text-neutral-600 hover:text-gold-600' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </button>
            ))}
          </nav>

          {/* Header Right Actions (Admin Entry Panel) */}
          <div className="flex items-center gap-4">
            
            <button
              id="header-admin-trigger"
              onClick={handleOpenAdmin}
              className={`p-2.5 rounded-full border transition-all flex items-center justify-center cursor-pointer ${
                isScrolled
                  ? 'border-gold-200 text-gold-500 hover:bg-gold-50 hover:border-gold-400'
                  : 'border-white/20 text-white/80 hover:bg-white/10 hover:border-white'
              }`}
              title="Akses Portal Admin"
            >
              <Lock className="h-4 w-4" />
              <span className="hidden sm:inline text-xs font-sans uppercase tracking-wider font-semibold ml-1.5 pr-1">Admin</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                isScrolled ? 'text-neutral-800 hover:bg-neutral-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

          </div>

        </div>
      </header>

      {/* 2. MOBILE NAVIGATION FULLSCREEN DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-neutral-950/95 backdrop-blur-lg lg:hidden pt-28 pb-10 px-6 flex flex-col justify-between"
          >
            <nav className="flex flex-col items-center gap-6 text-base tracking-widest font-semibold uppercase text-white/80">
              {[
                { id: 'about-section', label: 'Tentang Kami' },
                { id: 'packages-section', label: 'Paket Wedding' },
                { id: 'team-section', label: 'Tim Profesional' },
                { id: 'gallery-section', label: 'Galeri Portofolio' },
                { id: 'testimonials-section', label: 'Testimoni Pasangan' },
                { id: 'faq-section', label: 'Tanya Jawab (FAQ)' },
                { id: 'contact-section', label: 'Hubungi Kami' }
              ].map(link => (
                <button
                  id={`mobile-nav-link-${link.id}`}
                  key={link.id}
                  onClick={() => handleScrollToSection(link.id)}
                  className="hover:text-gold-300 py-2 border-b border-white/5 w-full text-center cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Mobile Drawer Bottom Info */}
            <div className="text-center space-y-4 pt-8">
              <p className="text-xs text-neutral-500 tracking-wider">© 2026 Trustoria Wedding Organizer</p>
              <button
                id="mobile-drawer-admin-trigger"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenAdmin();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-gold-400 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-full"
              >
                <Lock className="h-3 w-3" />
                <span>Masuk Admin CMS</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* 3. CORE PUBLIC HOMEPAGE PAGES */}
      <main id="main-landing-content">
        {/* HERO */}
        <Hero content={pageData.hero} />

        {/* ABOUT & VISION */}
        <About aboutContent={pageData.about} visionContent={pageData.visionMission} />

        {/* BRAND VALUES */}
        <Values />

        {/* WHY CHOOSE US */}
        <WhyChooseUs content={pageData.whyChooseUs} />

        {/* TEAM MEMBERS */}
        <Team team={teamList} />

        {/* CURATED WEDDING PACKAGES */}
        <Packages packages={packagesList} whatsappNumber={pageData.hero.whatsappNumber} />

        {/* LUXURY PORTFOLIO GALLERY */}
        <Gallery galleryItems={galleryList} />

        {/* TESTIMONIALS SLIDER */}
        <Testimonials testimonials={testimonialsList} />

        {/* FAQ ACCORDION */}
        <FAQ faqs={faqsList} />

        {/* CONTACT FORM & DETAILS */}
        <Contact
          contactContent={pageData.contact}
          whatsappNumber={pageData.hero.whatsappNumber}
          onShowNotification={showNotification}
        />
      </main>


      {/* 4. FOOTER */}
      <Footer content={pageData} />


      {/* 5. ADMIN CONTROL PANEL MODAL MOUNT */}
      <AnimatePresence>
        {adminPanelOpen && (
          <AdminCMS
            onClose={handleCloseAdmin}
            onRefreshData={handleRefresh}
            onShowNotification={showNotification}
            onLogout={handleLogout}
            onUpdatePageData={setPageData}
          />
        )}
      </AnimatePresence>


      {/* 6. TOAST NOTIFICATIONS */}
      <AnimatePresence>
        {toast && (
          <Notification
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
