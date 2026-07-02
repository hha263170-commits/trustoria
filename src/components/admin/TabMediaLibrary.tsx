import React from 'react';
import { Plus, Check, Copy, Trash2 } from 'lucide-react';
import { MediaFile } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabMediaLibraryProps {
  mediaFiles: MediaFile[];
  newMediaName: string;
  setNewMediaName: (name: string) => void;
  newMediaUrl: string;
  setNewMediaUrl: (url: string) => void;
  handleAddMedia: (e: React.FormEvent) => void;
  handleDeleteMedia: (id: string) => void;
  copyToClipboard: (text: string, id: string) => void;
  copiedId: string | null;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabMediaLibrary({
  mediaFiles,
  newMediaName,
  setNewMediaName,
  newMediaUrl,
  setNewMediaUrl,
  handleAddMedia,
  handleDeleteMedia,
  copyToClipboard,
  copiedId,
  authToken,
  onShowNotification
}: TabMediaLibraryProps) {
  return (
    <div id="tab-medialibrary" className="space-y-6">
      
      {/* Registration/Mocking Upload panel */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6">
        <form onSubmit={handleAddMedia} className="space-y-4">
          <h3 className="font-serif text-lg text-white font-medium">Registrasi Visual / Upload Link Media</h3>
          <p className="text-xs text-neutral-400">
            Masukkan URL gambar luhur luring Anda di bawah ini untuk didaftarkan ke Library. Setelah disimpan, Anda dapat menyalin tautannya secara instan untuk melengkapi input form CRUD.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div className="space-y-1">
              <label htmlFor="media-form-name" className="text-xs text-neutral-400">Nama Visual / Foto</label>
              <input
                id="media-form-name"
                type="text"
                value={newMediaName}
                onChange={(e) => setNewMediaName(e.target.value)}
                placeholder="Contoh: ballroom-gold.jpg"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
            <div className="space-y-1">
              <ImageUploader
                id="media-form-uploader"
                label="Pilih File Gambar"
                value={newMediaUrl}
                onChange={(url) => {
                  setNewMediaUrl(url);
                  if (!newMediaName) {
                    setNewMediaName(`upload_${Date.now()}.jpg`);
                  }
                }}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>
          </div>

          <button
            id="media-form-submit-btn"
            type="submit"
            className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Registrasi Media
          </button>
        </form>
      </div>

      {/* Display visual media items */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {mediaFiles.map(file => (
          <div key={file.id} className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden group flex flex-col justify-between">
            <div className="aspect-square bg-neutral-950 relative overflow-hidden">
              <img
                src={file.url}
                alt={file.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity">
                <button
                  id={`media-copy-btn-${file.id}`}
                  onClick={() => copyToClipboard(file.url, file.id)}
                  className="p-2 bg-neutral-900 text-gold-400 hover:text-white rounded-full hover:bg-neutral-800"
                  title="Copy Link URL"
                >
                  {copiedId === file.id ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
                <button
                  id={`media-delete-btn-${file.id}`}
                  onClick={() => handleDeleteMedia(file.id)}
                  className="p-2 bg-neutral-900 text-red-400 hover:text-white rounded-full hover:bg-neutral-800"
                  title="Delete File"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="p-3">
              <p className="text-[10px] text-neutral-200 font-medium truncate font-sans" title={file.name}>{file.name}</p>
              <p className="text-[9px] text-neutral-500 font-sans uppercase mt-0.5">{file.folder} • {file.size}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
