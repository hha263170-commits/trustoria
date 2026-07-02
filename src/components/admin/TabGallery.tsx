import React from 'react';
import { Plus, Save, Image as ImageIcon, X } from 'lucide-react';
import { GalleryItem } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabGalleryProps {
  gallery: GalleryItem[];
  editingGallery: GalleryItem | null;
  setEditingGallery: (item: GalleryItem | null) => void;
  handleSaveGalleryItem: (e: React.FormEvent) => void;
  handleDeleteGalleryItem: (id: string) => void;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabGallery({
  gallery,
  editingGallery,
  setEditingGallery,
  handleSaveGalleryItem,
  handleDeleteGalleryItem,
  authToken,
  onShowNotification
}: TabGalleryProps) {
  return (
    <div id="tab-gallery" className="space-y-6">
      {editingGallery ? (
        <form onSubmit={handleSaveGalleryItem} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium">Tambah / Edit Foto Galeri</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <ImageUploader
                id="gallery-form-url"
                label="Image Cover"
                value={editingGallery.url}
                onChange={(url) => setEditingGallery({ ...editingGallery, url: url })}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gallery-form-category" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Kategori Foto</label>
              <select
                id="gallery-form-category"
                value={editingGallery.category}
                onChange={(e) => setEditingGallery({ ...editingGallery, category: e.target.value as any })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              >
                <option value="Wedding">Wedding</option>
                <option value="Engagement">Engagement</option>
                <option value="Decoration">Decoration</option>
                <option value="Venue">Venue</option>
                <option value="Bride">Bride</option>
                <option value="Groom">Groom</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="gallery-form-alt" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Alt Text (Deskripsi Foto)</label>
            <input
              id="gallery-form-alt"
              type="text"
              required
              value={editingGallery.altText}
              onChange={(e) => setEditingGallery({ ...editingGallery, altText: e.target.value })}
              placeholder="Contoh: Detail bunga pelaminan Jawa adat Solo Putri"
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>

          {/* Gambar Tambahan (Galeri Proyek Multi-Foto) */}
          <div className="space-y-3 bg-neutral-950 p-5 rounded-2xl border border-neutral-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-sans text-neutral-300 uppercase tracking-widest font-semibold block">Gambar Tambahan Galeri (Multi-Foto)</span>
                <span className="text-[10px] text-neutral-500 font-sans block mt-0.5">Tambahkan beberapa URL gambar tambahan untuk membuat satu project galeri foto lengkap.</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const currentImages = editingGallery.images || [];
                  setEditingGallery({
                    ...editingGallery,
                    images: [...currentImages, '']
                  });
                }}
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-gold-400 text-[10px] font-sans font-bold rounded-lg uppercase tracking-wider flex items-center gap-1 w-fit cursor-pointer self-start sm:self-auto"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Gambar URL
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-2">
              {(editingGallery.images || []).map((imgUrl, idx) => (
                <div key={idx} className="relative border border-neutral-800 rounded-2xl p-4 bg-neutral-950/60 space-y-2">
                  <div className="flex justify-between items-center text-xs text-neutral-400 font-sans">
                    <span className="font-semibold">Gambar Tambahan #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (editingGallery.images || []).filter((_, i) => i !== idx);
                        setEditingGallery({ ...editingGallery, images: updated });
                      }}
                      className="text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <X className="h-3.5 w-3.5" /> Hapus
                    </button>
                  </div>
                  <ImageUploader
                    id={`gallery-sub-${idx}`}
                    value={imgUrl}
                    onChange={(url) => {
                      const updated = [...(editingGallery.images || [])];
                      updated[idx] = url;
                      setEditingGallery({ ...editingGallery, images: updated });
                    }}
                    authToken={authToken}
                    onShowNotification={onShowNotification}
                  />
                </div>
              ))}
              {(editingGallery.images || []).length === 0 && (
                <p className="col-span-full text-[11px] text-neutral-500 text-center py-4 italic font-sans">Belum ada gambar tambahan. Proyek ini hanya menampilkan 1 foto utama.</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="gallery-form-seo" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Kata Kunci SEO (Opsional)</label>
            <input
              id="gallery-form-seo"
              type="text"
              value={editingGallery.seoKeywords || ''}
              onChange={(e) => setEditingGallery({ ...editingGallery, seoKeywords: e.target.value })}
              placeholder="Contoh: pernikahan adat Solo, WO jakarta"
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
            <button
              id="gallery-form-save-btn"
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan Foto
            </button>
            <button
              id="gallery-form-cancel-btn"
              type="button"
              onClick={() => setEditingGallery(null)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Batal
            </button>
          </div>

        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-white">Daftar Foto Galeri</h3>
            <button
              id="admin-add-gallery-btn"
              onClick={() => setEditingGallery({
                id: 'new_g_' + Date.now(),
                url: '',
                images: [],
                category: 'Wedding',
                altText: '',
                createdAt: new Date().toISOString()
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Foto
            </button>
          </div>

          {/* Upload helper */}
          <div className="border border-dashed border-neutral-800 p-8 rounded-2xl text-center bg-neutral-900/40">
            <p className="text-sm text-neutral-400 font-sans">Upload gambar melalui tombol Tambah Foto</p>
            <p className="text-xs text-neutral-500 mt-1">File akan dikirim ke Supabase Storage dan URL publiknya disimpan di data galeri.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map(item => (
              <div key={item.id} className="relative group rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 aspect-square">
                <img
                  src={item.url}
                  alt={item.altText}
                  className="w-full h-full object-cover"
                />
                
                {/* Multi-Foto Badge */}
                {item.images && item.images.length > 0 && (
                  <div className="absolute top-2 right-2 bg-neutral-950/90 backdrop-blur-sm text-gold-400 border border-gold-400/20 text-[9px] font-sans px-2 py-0.5 rounded-md font-bold uppercase tracking-wider flex items-center gap-1 z-10">
                    <ImageIcon className="h-3 w-3 text-gold-400" />
                    {1 + item.images.length} Foto
                  </div>
                )}

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-between">
                  <span className="text-[10px] bg-gold-400 text-neutral-950 font-sans px-2 py-0.5 rounded-full w-fit font-bold">
                    {item.category}
                  </span>
                  
                  <div>
                    <p className="text-xs text-white line-clamp-2">{item.altText}</p>
                    
                    <div className="flex items-center gap-2 pt-3 mt-3 border-t border-neutral-800">
                      <button
                        id={`gallery-edit-btn-${item.id}`}
                        onClick={() => setEditingGallery(item)}
                        className="text-[10px] text-neutral-300 hover:text-gold-400 underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        id={`gallery-delete-btn-${item.id}`}
                        onClick={() => handleDeleteGalleryItem(item.id)}
                        className="text-[10px] text-red-400 hover:text-red-300 underline ml-auto cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
