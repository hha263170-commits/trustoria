import React from 'react';
import { Plus, Save, Edit, Trash2 } from 'lucide-react';
import { Package } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabPackagesProps {
  packages: Package[];
  editingPackage: Package | null;
  setEditingPackage: (pkg: Package | null) => void;
  handleSavePackage: (e: React.FormEvent) => void;
  handleDeletePackage: (id: string) => void;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabPackages({
  packages,
  editingPackage,
  setEditingPackage,
  handleSavePackage,
  handleDeletePackage,
  authToken,
  onShowNotification
}: TabPackagesProps) {
  return (
    <div id="tab-packages" className="space-y-6">
      {/* If editing package */}
      {editingPackage ? (
        <form onSubmit={handleSavePackage} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium flex items-center gap-2">
            {editingPackage.id.startsWith('new_') ? 'Tambah Paket Baru' : 'Edit Detail Paket'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="pkg-form-title" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Nama Paket</label>
              <input
                id="pkg-form-title"
                type="text"
                required
                value={editingPackage.title}
                onChange={(e) => setEditingPackage({
                  ...editingPackage,
                  title: e.target.value,
                  slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pkg-form-category" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Kategori Paket</label>
              <input
                id="pkg-form-category"
                type="text"
                required
                value={editingPackage.category}
                onChange={(e) => setEditingPackage({ ...editingPackage, category: e.target.value })}
                placeholder="Contoh: Intimate / Royal / Full WO"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="pkg-form-price" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Harga Normal (Rupiah)</label>
              <input
                id="pkg-form-price"
                type="number"
                required
                value={editingPackage.price}
                onChange={(e) => setEditingPackage({ ...editingPackage, price: Number(e.target.value) })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pkg-form-discount" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Harga Promo (Rupiah, Opsional)</label>
              <input
                id="pkg-form-discount"
                type="number"
                value={editingPackage.discountPrice || ''}
                onChange={(e) => setEditingPackage({
                  ...editingPackage,
                  discountPrice: e.target.value ? Number(e.target.value) : undefined
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pkg-form-desc" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Deskripsi Singkat Paket</label>
            <textarea
              id="pkg-form-desc"
              rows={3}
              required
              value={editingPackage.description}
              onChange={(e) => setEditingPackage({ ...editingPackage, description: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <ImageUploader
                id="pkg-form-thumb"
                label="Thumbnail Cover Image"
                value={editingPackage.thumbnail}
                onChange={(url) => setEditingPackage({ ...editingPackage, thumbnail: url })}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pkg-form-gallery" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Gallery Carousel Image URLs (Pisahkan koma)</label>
              <input
                id="pkg-form-gallery"
                type="text"
                value={editingPackage.gallery.join(', ')}
                onChange={(e) => setEditingPackage({
                  ...editingPackage,
                  gallery: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-mono"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pkg-form-features" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Daftar Keuntungan / Fitur (Satu Baris per Fitur)</label>
            <textarea
              id="pkg-form-features"
              rows={4}
              required
              value={editingPackage.features.join('\n')}
              onChange={(e) => setEditingPackage({
                ...editingPackage,
                features: e.target.value.split('\n').filter(Boolean)
              })}
              placeholder="Contoh:&#10;8 Orang Professional Crews&#10;Teknis 6 bulan sebelum hari H&#10;Konsultasi tanpa batas"
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="pkg-form-order" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Urutan Sortir</label>
              <input
                id="pkg-form-order"
                type="number"
                required
                value={editingPackage.sortOrder}
                onChange={(e) => setEditingPackage({ ...editingPackage, sortOrder: Number(e.target.value) })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pkg-form-status" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Status Penerbitan</label>
              <select
                id="pkg-form-status"
                value={editingPackage.status}
                onChange={(e) => setEditingPackage({ ...editingPackage, status: e.target.value as 'Published' | 'Draft' })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          {/* SEO Mini section */}
          <div className="border-t border-neutral-800 pt-6 space-y-4">
            <h4 className="text-xs font-sans uppercase tracking-widest text-gold-400 font-bold">SEO Optimization</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label htmlFor="pkg-form-seotitle" className="text-xs font-sans text-neutral-400">SEO Custom Title</label>
                <input
                  id="pkg-form-seotitle"
                  type="text"
                  value={editingPackage.seoTitle || ''}
                  onChange={(e) => setEditingPackage({ ...editingPackage, seoTitle: e.target.value })}
                  className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="pkg-form-seodesc" className="text-xs font-sans text-neutral-400">SEO Meta Description</label>
                <input
                  id="pkg-form-seodesc"
                  type="text"
                  value={editingPackage.seoDescription || ''}
                  onChange={(e) => setEditingPackage({ ...editingPackage, seoDescription: e.target.value })}
                  className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Save/Cancel Buttons */}
          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
            <button
              id="pkg-form-save-btn"
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan Paket
            </button>
            <button
              id="pkg-form-cancel-btn"
              type="button"
              onClick={() => setEditingPackage(null)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Batal
            </button>
          </div>

        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-white">Daftar Paket Aktif</h3>
            <button
              id="admin-add-pkg-btn"
              onClick={() => setEditingPackage({
                id: 'new_' + Date.now(),
                title: '',
                slug: '',
                price: 0,
                category: '',
                description: '',
                features: [],
                thumbnail: '',
                gallery: [],
                status: 'Published',
                sortOrder: packages.length + 1
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Paket
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packages.map(pkg => (
              <div key={pkg.id} className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-sans font-bold uppercase text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded">
                      {pkg.category}
                    </span>
                    <span className={`text-[10px] font-sans font-bold uppercase px-2 py-0.5 rounded ${
                      pkg.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                    }`}>
                      {pkg.status}
                    </span>
                  </div>

                  <h4 className="text-lg font-serif text-white font-medium mt-3">{pkg.title}</h4>
                  <p className="text-xs text-neutral-400 mt-1">Urutan: {pkg.sortOrder}</p>
                  <p className="text-sm font-sans font-semibold text-gold-500 mt-2">
                    Rp {pkg.price.toLocaleString('id-ID')} {pkg.discountPrice ? `(Promo: Rp ${pkg.discountPrice.toLocaleString('id-ID')})` : ''}
                  </p>
                  <p className="text-xs text-neutral-500 font-sans leading-relaxed mt-3 line-clamp-2">
                    {pkg.description}
                  </p>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3 pt-5 mt-5 border-t border-neutral-800/80">
                  <button
                    id={`pkg-edit-btn-${pkg.id}`}
                    onClick={() => setEditingPackage(pkg)}
                    className="text-xs text-neutral-300 hover:text-gold-400 flex items-center gap-1 underline cursor-pointer"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    id={`pkg-delete-btn-${pkg.id}`}
                    onClick={() => handleDeletePackage(pkg.id)}
                    className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 underline ml-auto cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
