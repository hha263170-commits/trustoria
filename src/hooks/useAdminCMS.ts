import React, { useState, useEffect } from 'react';
import {
  Package,
  ServiceItem,
  GalleryItem,
  TestimonialItem,
  FAQItem,
  BlogItem,
  SEOSettings,
  PageContent,
  MediaFile,
  ContactSubmission,
  TeamMember
} from '../types';
interface UseAdminCMSProps {
  onRefreshData: () => void;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

const EMPTY_SEO: SEOSettings = {
  metaTitle: '',
  metaDescription: '',
  openGraphImage: '',
  twitterCard: 'summary_large_image',
  canonicalUrl: '',
  schemaMarkup: '',
  sitemapXml: '',
  robotsTxt: '',
  googleAnalyticsId: '',
  googleSearchConsoleId: ''
};

const EMPTY_PAGE_CONTENT: PageContent = {
  hero: {
    title: '',
    tagline: '',
    description: '',
    bgImage: '',
    primaryCtaText: '',
    secondaryCtaText: '',
    whatsappNumber: '',
    instagramUrl: ''
  },
  about: {
    title: '',
    subtitle: '',
    description1: '',
    description2: '',
    image: ''
  },
  visionMission: {
    vision: '',
    mission: []
  },
  whyChooseUs: {
    title: '',
    description: '',
    image: ''
  },
  contact: {
    whatsapp: '',
    instagram: '',
    address: '',
    mapsEmbedUrl: ''
  }
};

export type AdminTab =
  | 'Dashboard'
  | 'Services'
  | 'Packages'
  | 'Gallery'
  | 'Testimonials'
  | 'FAQ'
  | 'PageBuilder'
  | 'MediaLibrary'
  | 'SEO'
  | 'Inbox'
  | 'Team';

export function useAdminCMS({ onRefreshData, onShowNotification }: UseAdminCMSProps) {
  // Authentication State
  const [authToken, setAuthToken] = useState<string | null>(() => localStorage.getItem('trustoria_auth_token'));
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('trustoria_auth_token'));
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('Dashboard');

  // Database Local States — start empty; data is loaded from Supabase via useEffect
  const [packages, setPackages] = useState<Package[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [seo, setSeo] = useState<SEOSettings>(EMPTY_SEO);
  const [pageContent, setPageContent] = useState<PageContent>(EMPTY_PAGE_CONTENT);
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [dbStatus, setDbStatus] = useState<{ status: string; tablesMissing: boolean } | null>(null);

  // Search/Filter states inside Admin
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Active Editing Entities (If null, we are not editing/creating)
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [editingFAQ, setEditingFAQ] = useState<FAQItem | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogItem | null>(null);
  const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);

  // Media upload input mock
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaName, setNewMediaName] = useState('');

  // API headers helper
  const apiHeaders = () => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }
    return headers;
  };

  // Generic database synchronization helper
  const syncData = async (endpoint: string, list: any[]) => {
    try {
      await fetch(`/api/${endpoint}`, {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify(list)
      });
    } catch (err) {
      console.error(`Gagal sinkronisasi ${endpoint}:`, err);
    }
  };

  const syncServices = (list: ServiceItem[]) => syncData('services', list);
  const syncPackages = (list: Package[]) => syncData('packages', list);
  const syncGallery = (list: GalleryItem[]) => syncData('gallery', list);
  const syncTestimonials = (list: TestimonialItem[]) => syncData('testimonials', list);
  const syncFAQs = (list: FAQItem[]) => syncData('faqs', list);
  const syncBlogs = (list: BlogItem[]) => syncData('blogs', list);
  const syncTeam = (list: TeamMember[]) => syncData('team', list);

  // Load from SQL database on mount
  useEffect(() => {
    async function loadAllFromDb() {
      try {
        const [servicesRes, packagesRes, galleryRes, testimonialsRes, faqsRes, blogsRes, teamRes, pageContentRes] = await Promise.all([
          fetch('/api/services').then(r => r.ok ? r.json() : null),
          fetch('/api/packages').then(r => r.ok ? r.json() : null),
          fetch('/api/gallery').then(r => r.ok ? r.json() : null),
          fetch('/api/testimonials').then(r => r.ok ? r.json() : null),
          fetch('/api/faqs').then(r => r.ok ? r.json() : null),
          fetch('/api/blogs').then(r => r.ok ? r.json() : null),
          fetch('/api/team').then(r => r.ok ? r.json() : null),
          fetch('/api/page-content').then(r => r.ok ? r.json() : null)
        ]);

        if (servicesRes) setServices(servicesRes);
        if (packagesRes) setPackages(packagesRes);
        if (galleryRes) setGallery(galleryRes);
        if (testimonialsRes) setTestimonials(testimonialsRes);
        if (faqsRes) setFaqs(faqsRes);
        if (blogsRes) setBlogs(blogsRes);
        if (teamRes) setTeam(teamRes);
        if (pageContentRes) setPageContent(pageContentRes);
      } catch (err) {
        console.error("Failed to load from Supabase:", err);
      }
    }

    async function loadSeoAndMedia() {
      try {
        // Load SEO dari Supabase
        const seoRes = await fetch('/api/seo').then(r => r.ok ? r.json() : null);
        if (seoRes && typeof seoRes === 'object' && seoRes.metaTitle) setSeo(seoRes);

        // Load Media Library dari Supabase (butuh token)
        const token = localStorage.getItem('trustoria_auth_token');
        if (token) {
          const mediaRes = await fetch('/api/media', {
            headers: { 'Authorization': `Bearer ${token}` }
          }).then(r => r.ok ? r.json() : null);
          if (Array.isArray(mediaRes)) setMediaFiles(mediaRes.map((m: any) => ({
            id: m.id, name: m.name, url: m.url, folder: m.folder,
            size: m.size, type: m.type, createdAt: m.created_at
          })));
        }
      } catch (err) {
        console.error("Failed to load SEO/Media:", err);
      }
    }

    async function checkDbStatus() {
      try {
        const res = await fetch('/api/db-status');
        if (res.ok) {
          const data = await res.json();
          setDbStatus(data);
        }
      } catch (err) {
        console.log("Could not load DB status:", err);
      }
    }

    loadAllFromDb();
    loadSeoAndMedia();
    checkDbStatus();
  }, []);

  // Fetch submissions specifically when logged in
  useEffect(() => {
    if (isLoggedIn) {
      async function loadSubmissions() {
        try {
          const res = await fetch('/api/submissions', {
            headers: apiHeaders()
          });
          if (res.ok) {
            const data = await res.json();
            setSubmissions(data);
          }
        } catch (err) {
          console.error("Gagal memuat inbox dari PostgreSQL:", err);
        }
      }
      loadSubmissions();
    }
  }, [isLoggedIn, authToken]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: username, password })
      });
      if (res.ok) {
        const data = await res.json();
        setAuthToken(data.token);
        setIsLoggedIn(true);
        localStorage.setItem('trustoria_auth_token', data.token);
        onShowNotification('Selamat datang, Admin Trustoria!', 'success');
      } else {
        const errorData = await res.json();
        onShowNotification(errorData.error || 'Login gagal.', 'error');
      }
    } catch (err) {
      console.error("Login API error:", err);
      onShowNotification('Terjadi kesalahan saat login.', 'error');
    }
  };

  const handleGoogleLogin = async () => {
    onShowNotification('Login Google tidak tersedia. Gunakan email & password.', 'error');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthToken(null);
    localStorage.removeItem('trustoria_auth_token');
  };

  const handleAutoFill = () => {
    setUsername('admin@trustoria.id');
    setPassword('');
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    onShowNotification('Link media berhasil disalin ke clipboard!', 'success');
  };

  // =========================================================================
  // CRUD - PACKAGES
  // =========================================================================
  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage) return;

    let updatedList: Package[];
    const isNew = !packages.some(p => p.id === editingPackage.id);

    if (isNew) {
      updatedList = [...packages, editingPackage];
    } else {
      updatedList = packages.map(p => p.id === editingPackage.id ? editingPackage : p);
    }

    setPackages(updatedList);
    syncPackages(updatedList);
    setEditingPackage(null);
    onRefreshData();
    onShowNotification(`Paket "${editingPackage.title}" berhasil disimpan!`, 'success');
  };

  const handleDeletePackage = (id: string) => {
    if (!window.confirm('Hapus paket ini?')) return;
    const updated = packages.filter(p => p.id !== id);
    setPackages(updated);
    syncPackages(updated);
    onRefreshData();
    onShowNotification('Paket berhasil dihapus.', 'success');
  };

  // =========================================================================
  // CRUD - SERVICES
  // =========================================================================
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    let updatedList: ServiceItem[];
    const isNew = !services.some(s => s.id === editingService.id);

    if (isNew) {
      updatedList = [...services, editingService];
    } else {
      updatedList = services.map(s => s.id === editingService.id ? editingService : s);
    }

    setServices(updatedList);
    syncServices(updatedList);
    setEditingService(null);
    onRefreshData();
    onShowNotification(`Layanan "${editingService.title}" berhasil disimpan!`, 'success');
  };

  const handleDeleteService = (id: string) => {
    if (!window.confirm('Hapus layanan ini?')) return;
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    syncServices(updated);
    onRefreshData();
    onShowNotification('Layanan berhasil dihapus.', 'success');
  };

  // =========================================================================
  // CRUD - GALLERY
  // =========================================================================
  const handleSaveGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGallery) return;

    let updatedList: GalleryItem[];
    const isNew = !gallery.some(g => g.id === editingGallery.id);

    if (isNew) {
      updatedList = [...gallery, editingGallery];
    } else {
      updatedList = gallery.map(g => g.id === editingGallery.id ? editingGallery : g);
    }

    setGallery(updatedList);
    syncGallery(updatedList);
    setEditingGallery(null);
    onRefreshData();
    onShowNotification('Item galeri berhasil disimpan!', 'success');
  };

  const handleDeleteGalleryItem = (id: string) => {
    if (!window.confirm('Hapus foto ini dari galeri?')) return;
    const updated = gallery.filter(g => g.id !== id);
    setGallery(updated);
    syncGallery(updated);
    onRefreshData();
    onShowNotification('Item galeri berhasil dihapus.', 'success');
  };

  // =========================================================================
  // CRUD - BLOGS
  // =========================================================================
  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;

    let updatedList: BlogItem[];
    const isNew = !blogs.some(b => b.id === editingBlog.id);

    if (isNew) {
      updatedList = [...blogs, editingBlog];
    } else {
      updatedList = blogs.map(b => b.id === editingBlog.id ? editingBlog : b);
    }

    setBlogs(updatedList);
    syncBlogs(updatedList);
    setEditingBlog(null);
    onRefreshData();
    onShowNotification(`Artikel "${editingBlog.title}" berhasil disimpan!`, 'success');
  };

  const handleDeleteBlog = (id: string) => {
    if (!window.confirm('Hapus artikel blog ini?')) return;
    const updated = blogs.filter(b => b.id !== id);
    setBlogs(updated);
    syncBlogs(updated);
    onRefreshData();
    onShowNotification('Artikel blog berhasil dihapus.', 'success');
  };

  // =========================================================================
  // CRUD - TESTIMONIALS
  // =========================================================================
  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;

    let updatedList: TestimonialItem[];
    const isNew = !testimonials.some(t => t.id === editingTestimonial.id);

    if (isNew) {
      updatedList = [...testimonials, editingTestimonial];
    } else {
      updatedList = testimonials.map(t => t.id === editingTestimonial.id ? editingTestimonial : t);
    }

    setTestimonials(updatedList);
    syncTestimonials(updatedList);
    setEditingTestimonial(null);
    onRefreshData();
    onShowNotification(`Testimoni ${editingTestimonial.name} berhasil disimpan!`, 'success');
  };

  const handleDeleteTestimonial = (id: string) => {
    if (!window.confirm('Hapus testimoni ini?')) return;
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonials(updated);
    syncTestimonials(updated);
    onRefreshData();
    onShowNotification('Testimoni berhasil dihapus.', 'success');
  };

  // =========================================================================
  // CRUD - TEAM MEMBERS
  // =========================================================================
  const handleSaveTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTeamMember) return;

    let updatedList: TeamMember[];
    const isNew = !team.some(tm => tm.id === editingTeamMember.id);

    if (isNew) {
      updatedList = [...team, editingTeamMember];
    } else {
      updatedList = team.map(tm => tm.id === editingTeamMember.id ? editingTeamMember : tm);
    }

    setTeam(updatedList);
    syncTeam(updatedList);
    setEditingTeamMember(null);
    onRefreshData();
    onShowNotification(`Anggota tim "${editingTeamMember.name}" berhasil disimpan!`, 'success');
  };

  const handleDeleteTeamMember = (id: string) => {
    if (!window.confirm('Hapus anggota tim ini?')) return;
    const updated = team.filter(tm => tm.id !== id);
    setTeam(updated);
    syncTeam(updated);
    onRefreshData();
    onShowNotification('Anggota tim berhasil dihapus.', 'success');
  };

  // =========================================================================
  // CRUD - FAQ
  // =========================================================================
  const handleSaveFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFAQ) return;

    let updatedList: FAQItem[];
    const isNew = !faqs.some(f => f.id === editingFAQ.id);

    if (isNew) {
      updatedList = [...faqs, editingFAQ];
    } else {
      updatedList = faqs.map(f => f.id === editingFAQ.id ? editingFAQ : f);
    }

    setFaqs(updatedList);
    syncFAQs(updatedList);
    setEditingFAQ(null);
    onRefreshData();
    onShowNotification('Pertanyaan FAQ berhasil disimpan!', 'success');
  };

  const handleDeleteFAQ = (id: string) => {
    if (!window.confirm('Hapus pertanyaan FAQ ini?')) return;
    const updated = faqs.filter(f => f.id !== id);
    setFaqs(updated);
    syncFAQs(updated);
    onRefreshData();
    onShowNotification('Pertanyaan FAQ berhasil dihapus.', 'success');
  };

  // =========================================================================
  // SAVE - PAGE BUILDER
  // =========================================================================
  const handleSavePageBuilder = async (e: React.FormEvent, onUpdatePageData?: (c: PageContent) => void) => {
    e.preventDefault();

    // 1. Update homepage langsung real-time via callback ke App
    onUpdatePageData?.(pageContent);

    // 2. Simpan ke server (Supabase atau in-memory fallback)
    try {
      const res = await fetch('/api/page-content', {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify(pageContent)
      });
      if (res.ok) {
        const result = await res.json();
        if (result.storage === 'memory') {
          onShowNotification('Disimpan sementara. Buat tabel page_content di Supabase untuk persistensi.', 'success');
        } else {
          onShowNotification('Seluruh pengaturan Page Builder berhasil disimpan!', 'success');
        }
      } else {
        onShowNotification('Gagal menyimpan ke server.', 'error');
      }
    } catch (err) {
      console.error("Gagal menyimpan page content:", err);
      onShowNotification('Gagal menyimpan ke server.', 'error');
    }
    // TIDAK memanggil onRefreshData() agar state tidak ditimpa oleh syncFromDatabase
  };

  // =========================================================================
  // SAVE - SEO SETTINGS
  // =========================================================================
  const handleSaveSEO = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/seo', {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify(seo)
      });
      if (res.ok) {
        onShowNotification('Pengaturan SEO berhasil disimpan ke Supabase!', 'success');
      } else {
        onShowNotification('Gagal menyimpan SEO.', 'error');
      }
    } catch (err) {
      console.error("Gagal simpan SEO:", err);
      onShowNotification('Gagal menyimpan SEO.', 'error');
    }
  };

  // =========================================================================
  // MEDIA LIBRARY — terhubung ke Supabase
  // =========================================================================
  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaUrl || !newMediaName) {
      onShowNotification('Harap isi nama file dan URL media.', 'error');
      return;
    }
    const newMedia = {
      id: 'm_' + Date.now(),
      name: newMediaName,
      url: newMediaUrl,
      folder: 'Uploads',
      size: '—',
      type: newMediaUrl.match(/\.(png|webp|gif)$/i) ? 'image/png' : 'image/jpeg',
      createdAt: new Date().toISOString().split('T')[0]
    };
    try {
      const res = await fetch('/api/media', {
        method: 'POST',
        headers: apiHeaders(),
        body: JSON.stringify(newMedia)
      });
      if (res.ok) {
        setMediaFiles(prev => [newMedia, ...prev]);
        setNewMediaName('');
        setNewMediaUrl('');
        onShowNotification('Media berhasil disimpan ke Supabase!', 'success');
      } else {
        onShowNotification('Gagal menyimpan media.', 'error');
      }
    } catch (err) {
      console.error("Gagal tambah media:", err);
      onShowNotification('Gagal menyimpan media.', 'error');
    }
  };

  const handleDeleteMedia = async (id: string) => {
    if (!window.confirm('Hapus file media ini?')) return;
    try {
      const res = await fetch(`/api/media/${id}`, {
        method: 'DELETE',
        headers: apiHeaders()
      });
      if (res.ok) {
        setMediaFiles(prev => prev.filter(m => m.id !== id));
        onShowNotification('File media dihapus.', 'success');
      } else {
        onShowNotification('Gagal menghapus media.', 'error');
      }
    } catch (err) {
      console.error("Gagal hapus media:", err);
      onShowNotification('Gagal menghapus media.', 'error');
    }
  };

  // =========================================================================
  // INBOX ACTIONS
  // =========================================================================
  const handleUpdateSubmissionStatus = async (id: string, newStatus: 'Replied' | 'Archived') => {
    const updated = submissions.map(sub => {
      if (sub.id === id) {
        return { ...sub, status: newStatus };
      }
      return sub;
    });
    setSubmissions(updated);

    try {
      await fetch(`/api/submissions/${id}/status`, {
        method: 'PUT',
        headers: apiHeaders(),
        body: JSON.stringify({ status: newStatus })
      });
      onShowNotification(`Status formulir diperbarui ke "${newStatus}"!`, 'success');
    } catch (err) {
      console.error("Gagal memperbarui status formulir:", err);
      onShowNotification('Gagal menyimpan perubahan ke database.', 'error');
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    if (!window.confirm('Hapus log formulir ini?')) return;
    const updated = submissions.filter(s => s.id !== id);
    setSubmissions(updated);

    try {
      await fetch(`/api/submissions/${id}`, {
        method: 'DELETE',
        headers: apiHeaders()
      });
      onShowNotification('Formulir dihapus dari Inbox.', 'success');
    } catch (err) {
      console.error("Gagal menghapus formulir:", err);
      onShowNotification('Gagal menghapus dari database.', 'error');
    }
  };

  // UNREAD COUNT FOR INBOX
  const unreadCount = submissions.filter(s => s.status === 'New').length;

  return {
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
    blogs,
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
    handleSaveBlog,
    handleDeleteBlog,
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
  };
}
