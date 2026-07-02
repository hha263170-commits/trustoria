import React from 'react';
import { Plus, Save } from 'lucide-react';
import { TestimonialItem } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabTestimonialsProps {
  testimonials: TestimonialItem[];
  editingTestimonial: TestimonialItem | null;
  setEditingTestimonial: (t: TestimonialItem | null) => void;
  handleSaveTestimonial: (e: React.FormEvent) => void;
  handleDeleteTestimonial: (id: string) => void;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabTestimonials({
  testimonials,
  editingTestimonial,
  setEditingTestimonial,
  handleSaveTestimonial,
  handleDeleteTestimonial,
  authToken,
  onShowNotification
}: TabTestimonialsProps) {
  return (
    <div id="tab-testimonials" className="space-y-6">
      {editingTestimonial ? (
        <form onSubmit={handleSaveTestimonial} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium">Tulis Testimoni</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="testi-form-name" className="text-xs font-sans text-neutral-400">Nama Pasangan</label>
              <input
                id="testi-form-name"
                type="text"
                required
                value={editingTestimonial.name}
                onChange={(e) => setEditingTestimonial({ ...editingTestimonial, name: e.target.value })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="testi-form-date" className="text-xs font-sans text-neutral-400">Tanggal Pernikahan</label>
              <input
                id="testi-form-date"
                type="text"
                required
                value={editingTestimonial.weddingDate}
                onChange={(e) => setEditingTestimonial({ ...editingTestimonial, weddingDate: e.target.value })}
                placeholder="Contoh: 12 Oktober 2025"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <ImageUploader
                id="testi-form-photo"
                label="Photo Avatar"
                value={editingTestimonial.photo}
                onChange={(url) => setEditingTestimonial({ ...editingTestimonial, photo: url })}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="testi-form-rating" className="text-xs font-sans text-neutral-400">Rating Bintang (1 - 5)</label>
              <input
                id="testi-form-rating"
                type="number"
                min="1"
                max="5"
                required
                value={editingTestimonial.rating}
                onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: Number(e.target.value) })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="testi-form-review" className="text-xs font-sans text-neutral-400">Isi Review Lengkap</label>
            <textarea
              id="testi-form-review"
              rows={4}
              required
              value={editingTestimonial.review}
              onChange={(e) => setEditingTestimonial({ ...editingTestimonial, review: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            ></textarea>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
            <button
              id="testi-form-save-btn"
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan Testimoni
            </button>
            <button
              id="testi-form-cancel-btn"
              type="button"
              onClick={() => setEditingTestimonial(null)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Batal
            </button>
          </div>

        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-white">Daftar Testimoni Pasangan</h3>
            <button
              id="admin-add-testi-btn"
              onClick={() => setEditingTestimonial({
                id: 'new_testi_' + Date.now(),
                name: '',
                weddingDate: '',
                rating: 5,
                review: '',
                photo: ''
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Testimoni
            </button>
          </div>

          <div className="space-y-4">
            {testimonials.map(t => (
              <div key={t.id} className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-start gap-4">
                <img src={t.photo} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-gold-300" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-sm sm:text-base font-semibold text-white">{t.name}</h4>
                    <span className="text-xs text-neutral-500">{t.weddingDate}</span>
                  </div>
                  <p className="text-xs text-gold-400 font-sans">Rating: {'★'.repeat(t.rating)}</p>
                  <p className="text-xs text-neutral-400 leading-relaxed italic">"{t.review}"</p>
                  
                  <div className="flex items-center gap-4 pt-3 mt-3 border-t border-neutral-800/60 text-xs">
                    <button
                      id={`testi-edit-btn-${t.id}`}
                      onClick={() => setEditingTestimonial(t)}
                      className="text-neutral-400 hover:text-gold-400 underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      id={`testi-delete-btn-${t.id}`}
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="text-red-400 hover:text-red-300 underline ml-auto cursor-pointer"
                    >
                      Hapus
                    </button>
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
