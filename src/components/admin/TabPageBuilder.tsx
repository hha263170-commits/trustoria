import React, { useRef, useState } from 'react';
import { Save, Upload, ImageIcon, Loader2, X } from 'lucide-react';
import { PageContent } from '../../types';

interface TabPageBuilderProps {
  pageContent: PageContent;
  setPageContent: (content: PageContent) => void;
  handleSavePageBuilder: (e: React.FormEvent) => void;
  authToken?: string | null;
  onShowNotification?: (message: string, type: 'success' | 'error') => void;
}

// ─── Reusable Image Upload Field ────────────────────────────────────────────
interface ImageUploadFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (url: string) => void;
  authToken?: string | null;
  onShowNotification?: (message: string, type: 'success' | 'error') => void;
}

function ImageUploadField({
  id,
  label,
  value,
  onChange,
  authToken,
  onShowNotification
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      onShowNotification?.('Hanya file gambar yang diizinkan.', 'error');
      return;
    }

    setUploading(true);
    try {
      // Convert to base64
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
      }

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
          base64Data: base64
        })
      });

      if (!res.ok) throw new Error('Upload gagal');
      const data = await res.json();
      onChange(data.url);
      onShowNotification?.('Gambar berhasil diupload!', 'success');
    } catch (err) {
      console.error('Upload error:', err);
      onShowNotification?.('Gagal mengupload gambar. Coba lagi.', 'error');
    } finally {
      setUploading(false);
      // Reset input so same file can be re-selected
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs text-neutral-400 font-sans">{label}</label>

      {/* Preview */}
      {value && (
        <div className="relative w-full h-36 rounded-xl overflow-hidden border border-neutral-700 bg-neutral-950 group mb-2">
          <img
            src={value}
            alt="preview"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 bg-neutral-900/80 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Hapus gambar"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* URL Input + Upload Button */}
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... atau upload gambar"
          className="flex-1 px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-mono text-xs placeholder:font-sans placeholder:text-neutral-600"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-1.5 px-3 py-2 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-neutral-200 text-xs font-sans font-semibold rounded-xl border border-neutral-700 transition-colors whitespace-nowrap cursor-pointer"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          {uploading ? 'Mengupload...' : 'Upload'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
}

// ─── Main Tab Component ──────────────────────────────────────────────────────
export default function TabPageBuilder({
  pageContent,
  setPageContent,
  handleSavePageBuilder,
  authToken,
  onShowNotification
}: TabPageBuilderProps) {
  return (
    <div id="tab-pagebuilder" className="space-y-6">
      <form onSubmit={handleSavePageBuilder} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-8">

        {/* ── SECTION 1: HERO ────────────────────────────────────────────── */}
        <div className="space-y-4 border-b border-neutral-800 pb-8">
          <h3 className="font-serif text-lg text-gold-400 font-medium">1. Bagian Hero (Main Screen)</h3>

          {/* Row 1: Headline + Tagline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="builder-hero-title" className="text-xs text-neutral-400 font-sans">Headline Utama</label>
              <input
                id="builder-hero-title"
                type="text"
                value={pageContent.hero.title}
                onChange={(e) => setPageContent({
                  ...pageContent,
                  hero: { ...pageContent.hero, title: e.target.value }
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="builder-hero-tagline" className="text-xs text-neutral-400 font-sans">Tagline / Subheadline</label>
              <input
                id="builder-hero-tagline"
                type="text"
                value={pageContent.hero.tagline}
                onChange={(e) => setPageContent({
                  ...pageContent,
                  hero: { ...pageContent.hero, tagline: e.target.value }
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          {/* Row 2: Deskripsi */}
          <div className="space-y-1.5">
            <label htmlFor="builder-hero-desc" className="text-xs text-neutral-400 font-sans">Deskripsi Ringkas</label>
            <textarea
              id="builder-hero-desc"
              rows={2}
              value={pageContent.hero.description}
              onChange={(e) => setPageContent({
                ...pageContent,
                hero: { ...pageContent.hero, description: e.target.value }
              })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            />
          </div>

          {/* Row 3: BG Image Upload + WA Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ImageUploadField
              id="builder-hero-image"
              label="Background Hero Image"
              value={pageContent.hero.bgImage}
              onChange={(url) => setPageContent({
                ...pageContent,
                hero: { ...pageContent.hero, bgImage: url }
              })}
              authToken={authToken}
              onShowNotification={onShowNotification}
            />
            <div className="space-y-1.5">
              <label htmlFor="builder-hero-wa" className="text-xs text-neutral-400 font-sans">Nomor Telepon WA (tanpa spasi/simbol)</label>
              <input
                id="builder-hero-wa"
                type="text"
                value={pageContent.hero.whatsappNumber}
                onChange={(e) => setPageContent({
                  ...pageContent,
                  hero: { ...pageContent.hero, whatsappNumber: e.target.value }
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
              />
            </div>
          </div>
        </div>

        {/* ── SECTION 2: ABOUT ───────────────────────────────────────────── */}
        <div className="space-y-4 border-b border-neutral-800 pb-8">
          <h3 className="font-serif text-lg text-gold-400 font-medium">2. Bagian Tentang Kami (About Us)</h3>

          {/* Row 1: Kategori Judul + Sub-judul */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="builder-about-title" className="text-xs text-neutral-400 font-sans">Kategori Judul</label>
              <input
                id="builder-about-title"
                type="text"
                value={pageContent.about.title}
                onChange={(e) => setPageContent({
                  ...pageContent,
                  about: { ...pageContent.about, title: e.target.value }
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="builder-about-subtitle" className="text-xs text-neutral-400 font-sans">Sub-judul Detil</label>
              <input
                id="builder-about-subtitle"
                type="text"
                value={pageContent.about.subtitle}
                onChange={(e) => setPageContent({
                  ...pageContent,
                  about: { ...pageContent.about, subtitle: e.target.value }
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          {/* Row 2: Deskripsi 1 */}
          <div className="space-y-1.5">
            <label htmlFor="builder-about-desc1" className="text-xs text-neutral-400 font-sans">Deskripsi Ringkasan Utama</label>
            <textarea
              id="builder-about-desc1"
              rows={2}
              value={pageContent.about.description1}
              onChange={(e) => setPageContent({
                ...pageContent,
                about: { ...pageContent.about, description1: e.target.value }
              })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            />
          </div>

          {/* Row 3: Deskripsi 2 */}
          <div className="space-y-1.5">
            <label htmlFor="builder-about-desc2" className="text-xs text-neutral-400 font-sans">Deskripsi Paragraf Penjelas</label>
            <textarea
              id="builder-about-desc2"
              rows={4}
              value={pageContent.about.description2}
              onChange={(e) => setPageContent({
                ...pageContent,
                about: { ...pageContent.about, description2: e.target.value }
              })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            />
          </div>

          {/* Row 4: About Image Upload */}
          <ImageUploadField
            id="builder-about-image"
            label="Foto / Gambar Bagian About"
            value={pageContent.about.image}
            onChange={(url) => setPageContent({
              ...pageContent,
              about: { ...pageContent.about, image: url }
            })}
            authToken={authToken}
            onShowNotification={onShowNotification}
          />
        </div>

        {/* ── SECTION 3: WHY CHOOSE US ───────────────────────────────────── */}
        <div className="space-y-4 pb-6">
          <h3 className="font-serif text-lg text-gold-400 font-medium">3. Bagian Mengapa Memilih Kami</h3>

          <div className="space-y-1.5">
            <label htmlFor="builder-choose-title" className="text-xs text-neutral-400 font-sans">Judul Kelebihan</label>
            <input
              id="builder-choose-title"
              type="text"
              value={pageContent.whyChooseUs.title}
              onChange={(e) => setPageContent({
                ...pageContent,
                whyChooseUs: { ...pageContent.whyChooseUs, title: e.target.value }
              })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="builder-choose-desc" className="text-xs text-neutral-400 font-sans">Keterangan / Alasan Lengkap</label>
            <textarea
              id="builder-choose-desc"
              rows={4}
              value={pageContent.whyChooseUs.description}
              onChange={(e) => setPageContent({
                ...pageContent,
                whyChooseUs: { ...pageContent.whyChooseUs, description: e.target.value }
              })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            />
          </div>

          {/* Why Choose Us Image Upload */}
          <ImageUploadField
            id="builder-choose-image"
            label="Gambar Bagian Mengapa Memilih Kami"
            value={pageContent.whyChooseUs.image}
            onChange={(url) => setPageContent({
              ...pageContent,
              whyChooseUs: { ...pageContent.whyChooseUs, image: url }
            })}
            authToken={authToken}
            onShowNotification={onShowNotification}
          />
        </div>

        {/* ── SAVE BUTTON ────────────────────────────────────────────────── */}
        <button
          id="pagebuilder-submit-btn"
          type="submit"
          className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          Simpan Seluruh Perubahan Page Builder
        </button>

      </form>
    </div>
  );
}
