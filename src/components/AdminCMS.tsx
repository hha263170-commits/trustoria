/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  Percent,
  Image as ImageIcon,
  MessageSquareQuote,
  HelpCircle,
  LogOut,
  FolderOpen,
  Settings,
  X,
  Mail,
  Eye,
  Settings2,
  Users
} from 'lucide-react';
import { useAdminCMS, AdminTab } from '../hooks/useAdminCMS';
import { PageContent } from '../types';
import TabDashboard from './admin/TabDashboard';
import TabInbox from './admin/TabInbox';
import TabPackages from './admin/TabPackages';
import TabServices from './admin/TabServices';
import TabGallery from './admin/TabGallery';
import TabTestimonials from './admin/TabTestimonials';
import TabTeam from './admin/TabTeam';
import TabFAQ from './admin/TabFAQ';
import TabPageBuilder from './admin/TabPageBuilder';
import TabMediaLibrary from './admin/TabMediaLibrary';
import TabSEO from './admin/TabSEO';

interface AdminCMSProps {
  onClose: () => void;
  onRefreshData: () => void;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
  onLogout?: () => void;
  onUpdatePageData?: (content: PageContent) => void;
}

export default function AdminCMS({ onClose, onRefreshData, onShowNotification, onLogout, onUpdatePageData }: AdminCMSProps) {
  const {
    isLoggedIn,
    setIsLoggedIn,
    username,
    setUsername,
    password,
    setPassword,
    authToken,
    activeTab,
    setActiveTab,
    packages,
    services,
    gallery,
    testimonials,
    faqs,
    seo,
    setSeo,
    pageContent,
    setPageContent,
    mediaFiles,
    submissions,
    team,
    dbStatus,
    copiedId,
    editingPackage,
    setEditingPackage,
    editingService,
    setEditingService,
    editingGallery,
    setEditingGallery,
    editingTestimonial,
    setEditingTestimonial,
    editingFAQ,
    setEditingFAQ,
    editingBlog,
    setEditingBlog,
    editingTeamMember,
    setEditingTeamMember,
    newMediaUrl,
    setNewMediaUrl,
    newMediaName,
    setNewMediaName,
    unreadCount,
    handleLogin,
    handleLogout,
    handleAutoFill,
    copyToClipboard,
    handleSavePackage,
    handleDeletePackage,
    handleSaveService,
    handleDeleteService,
    handleSaveGalleryItem,
    handleDeleteGalleryItem,
    handleSaveTestimonial,
    handleDeleteTestimonial,
    handleSaveTeamMember,
    handleDeleteTeamMember,
    handleSaveFAQ,
    handleDeleteFAQ,
    handleSavePageBuilder,
    handleSaveSEO,
    handleAddMedia,
    handleDeleteMedia,
    handleUpdateSubmissionStatus,
    handleDeleteSubmission
  } = useAdminCMS({ onRefreshData, onShowNotification });

  // =========================================================================
  // RENDER LOGIN SCREEN IF NOT AUTHENTICATED
  // =========================================================================
  if (!isLoggedIn) {
    return (
      <div id="admin-login-screen" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/95 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-neutral-900 border border-gold-900/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative"
        >
          {/* Back button to close panel */}
          <button
            id="close-login-screen-btn"
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white p-2 rounded-full hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Logo Brand Header */}
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] font-sans tracking-[0.3em] text-gold-400 font-bold uppercase">Administrative Panel</span>
            <h2 className="text-3xl font-serif text-white tracking-wider">
              Trustoria CMS
            </h2>
            <p className="text-xs text-neutral-400 font-sans font-light">
              Gunakan kredensial pengelola untuk mengakses dasbor.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="login-username" className="text-xs font-sans uppercase tracking-widest text-neutral-400 font-bold">Email</label>
              <input
                id="login-username"
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan email admin"
                className="w-full px-4 py-3 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl focus:outline-none focus:border-gold-400 font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-xs font-sans uppercase tracking-widest text-neutral-400 font-bold">Password</label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full px-4 py-3 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl focus:outline-none focus:border-gold-400 font-sans"
              />
            </div>

            {/* Quick autofill helper */}
            <div className="flex items-center justify-between text-xs font-sans pt-1">
              <button
                id="autofill-credentials-btn"
                type="button"
                onClick={handleAutoFill}
                className="text-gold-400 hover:text-gold-300 font-semibold"
              >
                Isi Email Admin Otomatis
              </button>
              <span className="text-neutral-500">Login via email & password</span>
            </div>

            <button
              id="submit-login-btn"
              type="submit"
              className="w-full py-3 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-xl transition-colors cursor-pointer"
            >
              Masuk Dasbor
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // =========================================================================
  // RENDER COMPREHENSIVE ADMIN CRM PANEL
  // =========================================================================
  return (
    <div id="admin-crm-panel" className="fixed inset-0 z-50 bg-neutral-950 text-neutral-300 flex flex-col lg:flex-row overflow-hidden font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-neutral-900 border-b lg:border-b-0 lg:border-r border-neutral-800 flex flex-row lg:flex-col justify-between flex-shrink-0">
        
        {/* Top Section */}
        <div className="flex flex-row lg:flex-col items-center lg:items-stretch justify-between w-full lg:w-auto p-4 lg:p-6 border-r lg:border-r-0 lg:border-b border-neutral-800">
          <div>
            <h3 className="font-serif text-xl text-white tracking-widest">
              Trustoria
            </h3>
            <span className="text-[9px] text-gold-400 uppercase font-sans tracking-[0.2em] font-bold">CMS Admin</span>
          </div>
          
          <button
            id="admin-logout-btn"
            onClick={() => { handleLogout(); onLogout?.(); }}
            className="lg:mt-6 p-2 lg:px-4 lg:py-2 text-xs text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden lg:inline">Keluar</span>
          </button>
        </div>

        {/* Middle Navigation Tabs (Scrollable on Mobile) */}
        <nav className="flex-1 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto flex flex-row lg:flex-col p-2 lg:p-4 gap-1 sm:gap-2">
          {[
            { id: 'Dashboard', label: 'Dasbor', icon: <LayoutDashboard className="h-4 w-4" /> },
            { id: 'Inbox', label: 'Inbox / Formulir', icon: <Mail className="h-4 w-4" />, badge: unreadCount },
            { id: 'Packages', label: 'Paket Wedding', icon: <Percent className="h-4 w-4" /> },
            { id: 'Gallery', label: 'Galeri Foto', icon: <ImageIcon className="h-4 w-4" /> },
            { id: 'Testimonials', label: 'Testimoni', icon: <MessageSquareQuote className="h-4 w-4" /> },
            { id: 'Team', label: 'Daftar Tim', icon: <Users className="h-4 w-4" /> },
            { id: 'FAQ', label: 'Tanya Jawab', icon: <HelpCircle className="h-4 w-4" /> },
            { id: 'PageBuilder', label: 'Page Builder', icon: <Settings2 className="h-4 w-4" /> },
            { id: 'MediaLibrary', label: 'Media Library', icon: <FolderOpen className="h-4 w-4" /> },
            { id: 'SEO', label: 'SEO Settings', icon: <Settings className="h-4 w-4" /> }
          ].map(tab => (
            <button
              id={`sidebar-tab-btn-${tab.id}`}
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as AdminTab);
                // Clear any lingering editing panels
                setEditingPackage(null);
                setEditingService(null);
                setEditingGallery(null);
                setEditingBlog(null);
                setEditingFAQ(null);
                setEditingTestimonial(null);
                setEditingTeamMember(null);
              }}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gold-400 text-neutral-950 font-semibold'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-sans font-bold px-1.5 py-0.5 rounded-full">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer Sidebar */}
        <div className="hidden lg:block p-4 border-t border-neutral-800 space-y-2">
          <button
            id="sidebar-back-site-btn"
            onClick={onClose}
            className="w-full py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold rounded-lg text-center block cursor-pointer"
          >
            Lihat Website Live
          </button>
        </div>

      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-6 sm:p-8 md:p-10 overflow-y-auto bg-neutral-950 flex flex-col justify-between max-h-[calc(100vh-64px)] lg:max-h-screen">
        
        {/* Workspace Top Header Bar */}
        <header className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-8">
          <div>
            <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-neutral-500 font-bold">Workspace</span>
            <h1 className="text-xl sm:text-2xl font-serif text-white tracking-wide">{activeTab} Management</h1>
          </div>
          <button
            id="close-crm-panel-btn"
            onClick={onClose}
            className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 hover:text-white border border-neutral-800 text-neutral-400 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="h-4 w-4" />
            Lihat Website Live
          </button>
        </header>

        {/* Dashboard workspace workspace contents */}
        <div className="flex-1">

          {activeTab === 'Dashboard' && (
            <TabDashboard
              dbStatus={dbStatus}
              unreadCount={unreadCount}
              packagesCount={packages.length}
              servicesCount={services.length}
              galleryCount={gallery.length}
              submissions={submissions}
              onRefreshData={onRefreshData}
              onShowNotification={onShowNotification}
              setActiveTab={(tab) => {
                setActiveTab(tab as any);
                setEditingPackage(null);
                setEditingService(null);
                setEditingGallery(null);
                setEditingBlog(null);
                setEditingFAQ(null);
                setEditingTestimonial(null);
                setEditingTeamMember(null);
              }}
            />
          )}

          {activeTab === 'Inbox' && (
            <TabInbox
              submissions={submissions}
              handleUpdateSubmissionStatus={handleUpdateSubmissionStatus}
              handleDeleteSubmission={handleDeleteSubmission}
            />
          )}

          {activeTab === 'Packages' && (
            <TabPackages
              packages={packages}
              editingPackage={editingPackage}
              setEditingPackage={setEditingPackage}
              handleSavePackage={handleSavePackage}
              handleDeletePackage={handleDeletePackage}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'Services' && (
            <TabServices
              services={services}
              editingService={editingService}
              setEditingService={setEditingService}
              handleSaveService={handleSaveService}
              handleDeleteService={handleDeleteService}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'Gallery' && (
            <TabGallery
              gallery={gallery}
              editingGallery={editingGallery}
              setEditingGallery={setEditingGallery}
              handleSaveGalleryItem={handleSaveGalleryItem}
              handleDeleteGalleryItem={handleDeleteGalleryItem}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'Testimonials' && (
            <TabTestimonials
              testimonials={testimonials}
              editingTestimonial={editingTestimonial}
              setEditingTestimonial={setEditingTestimonial}
              handleSaveTestimonial={handleSaveTestimonial}
              handleDeleteTestimonial={handleDeleteTestimonial}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'Team' && (
            <TabTeam
              team={team}
              editingTeamMember={editingTeamMember}
              setEditingTeamMember={setEditingTeamMember}
              handleSaveTeamMember={handleSaveTeamMember}
              handleDeleteTeamMember={handleDeleteTeamMember}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'FAQ' && (
            <TabFAQ
              faqs={faqs}
              editingFAQ={editingFAQ}
              setEditingFAQ={setEditingFAQ}
              handleSaveFAQ={handleSaveFAQ}
              handleDeleteFAQ={handleDeleteFAQ}
            />
          )}

          {activeTab === 'PageBuilder' && (
            <TabPageBuilder
              pageContent={pageContent}
              setPageContent={setPageContent}
              handleSavePageBuilder={(e) => handleSavePageBuilder(e, onUpdatePageData)}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'MediaLibrary' && (
            <TabMediaLibrary
              mediaFiles={mediaFiles}
              newMediaName={newMediaName}
              setNewMediaName={setNewMediaName}
              newMediaUrl={newMediaUrl}
              setNewMediaUrl={setNewMediaUrl}
              handleAddMedia={handleAddMedia}
              handleDeleteMedia={handleDeleteMedia}
              copyToClipboard={copyToClipboard}
              copiedId={copiedId}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
          )}

          {activeTab === 'SEO' && (
            <TabSEO
              seo={seo}
              setSeo={setSeo}
              handleSaveSEO={handleSaveSEO}
            />
          )}

        </div>

        {/* Workspace Bottom Credits */}
        <footer className="border-t border-neutral-800/80 pt-4 mt-8 flex items-center justify-between text-[10px] text-neutral-500 font-sans">
          <span>Trustoria CMS • Version 1.0.0</span>
          <span>© 2026 Trustoria Wedding Organizer</span>
        </footer>

      </main>

    </div>
  );
}
