import React from 'react';
import { Plus, Save, Edit, Trash2 } from 'lucide-react';
import { ServiceItem } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabServicesProps {
  services: ServiceItem[];
  editingService: ServiceItem | null;
  setEditingService: (item: ServiceItem | null) => void;
  handleSaveService: (e: React.FormEvent) => void;
  handleDeleteService: (id: string) => void;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabServices({
  services,
  editingService,
  setEditingService,
  handleSaveService,
  handleDeleteService,
  authToken,
  onShowNotification
}: TabServicesProps) {
  return (
    <div id="tab-services" className="space-y-6">
      {editingService ? (
        <form onSubmit={handleSaveService} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium">
            {editingService.id.startsWith('new_') ? 'Tambah Layanan Baru' : 'Edit Layanan'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="service-form-title" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Judul Layanan</label>
              <input
                id="service-form-title"
                type="text"
                required
                value={editingService.title}
                onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="service-form-icon" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Nama Lucide Icon</label>
              <input
                id="service-form-icon"
                type="text"
                required
                value={editingService.iconName}
                onChange={(e) => setEditingService({ ...editingService, iconName: e.target.value })}
                placeholder="Contoh: Sparkles, Heart, Crown, Clock"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-mono"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="service-form-desc" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Deskripsi Layanan</label>
            <textarea
              id="service-form-desc"
              rows={3}
              required
              value={editingService.description}
              onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <ImageUploader
                id="service-form-image"
                label="Image URL Cover"
                value={editingService.image || ''}
                onChange={(url) => setEditingService({ ...editingService, image: url })}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="service-form-status" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Status Layanan</label>
              <select
                id="service-form-status"
                value={editingService.status}
                onChange={(e) => setEditingService({ ...editingService, status: e.target.value as 'Active' | 'Inactive' })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
            <button
              id="service-form-save-btn"
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan Layanan
            </button>
            <button
              id="service-form-cancel-btn"
              type="button"
              onClick={() => setEditingService(null)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Batal
            </button>
          </div>

        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-white">Daftar Layanan</h3>
            <button
              id="admin-add-service-btn"
              onClick={() => setEditingService({
                id: 'new_' + Date.now(),
                title: '',
                description: '',
                iconName: 'Sparkles',
                image: '',
                status: 'Active'
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Layanan
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map(ser => (
              <div key={ser.id} className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-500 font-mono">Icon: {ser.iconName}</span>
                    <span className={`text-[10px] font-sans font-bold uppercase px-2 py-0.5 rounded ${
                      ser.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                    }`}>
                      {ser.status}
                    </span>
                  </div>

                  <h4 className="text-base font-serif text-white font-semibold mt-3">{ser.title}</h4>
                  <p className="text-xs text-neutral-400 mt-2 line-clamp-3 leading-relaxed">
                    {ser.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 mt-4 border-t border-neutral-800/80">
                  <button
                    id={`service-edit-btn-${ser.id}`}
                    onClick={() => setEditingService(ser)}
                    className="text-xs text-neutral-300 hover:text-gold-400 flex items-center gap-1 underline cursor-pointer"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    id={`service-delete-btn-${ser.id}`}
                    onClick={() => handleDeleteService(ser.id)}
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
