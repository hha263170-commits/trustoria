// src/components/ui/ImageUploader.tsx
import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Link2, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  id: string;
  label?: string;
  value: string;
  onChange: (url: string) => void;
  authToken?: string | null;
  onShowNotification?: (message: string, type: 'success' | 'error') => void;
  className?: string;
}

const SUPABASE_UPLOADS_PUBLIC_URL = 'https://lebpghjkkpusqrusgrnp.supabase.co/storage/v1/object/public/uploads/';

const isAllowedImageUrl = (url: string) => {
  const trimmed = url.trim();
  return !trimmed || trimmed.startsWith(SUPABASE_UPLOADS_PUBLIC_URL);
};

export default function ImageUploader({
  id,
  label,
  value,
  onChange,
  authToken,
  onShowNotification,
  className = ''
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (e.g., limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      if (onShowNotification) {
        onShowNotification('Ukuran file maksimal adalah 5MB.', 'error');
      } else {
        alert('Ukuran file maksimal adalah 5MB.');
      }
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    
    reader.onload = async () => {
      try {
        const base64Data = reader.result as string;
        
        const uploadHeaders: Record<string, string> = {
          'Content-Type': 'application/json',
        };
        if (authToken) {
          uploadHeaders['Authorization'] = `Bearer ${authToken}`;
        }

        // Send to backend API
        const response = await fetch('/api/upload', {
          method: 'POST',
          headers: uploadHeaders,
          body: JSON.stringify({
            fileName: file.name,
            fileType: file.type,
            base64Data
          })
        });

        if (!response.ok) {
          throw new Error('Gagal mengunggah gambar');
        }

        const data = await response.json();
        if (data.url) {
          onChange(data.url);
          if (onShowNotification) {
            onShowNotification('Gambar berhasil diunggah!', 'success');
          }
        } else {
          throw new Error('URL gambar tidak ditemukan');
        }
      } catch (err: any) {
        console.error('File upload error:', err);
        if (onShowNotification) {
          onShowNotification(err.message || 'Gagal mengunggah gambar.', 'error');
        }
      } finally {
        setIsUploading(false);
      }
    };

    reader.onerror = () => {
      setIsUploading(false);
      if (onShowNotification) {
        onShowNotification('Gagal membaca file gambar.', 'error');
      }
    };

    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearImage = () => {
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleManualUrlChange = (url: string) => {
    if (!isAllowedImageUrl(url)) {
      onShowNotification?.('Gunakan URL gambar dari Supabase Storage bucket uploads.', 'error');
      return;
    }
    onChange(url);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-xs uppercase tracking-wider text-neutral-500 font-semibold font-sans">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Hidden File Input */}
        <input
          id={id}
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {value ? (
          /* Thumbnail Preview & Control Mode */
          <div className="relative group border border-gold-200 rounded-xl overflow-hidden bg-neutral-900 aspect-video flex items-center justify-center">
            <img
              src={value}
              alt="Uploaded Preview"
              className="max-h-full max-w-full object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={triggerFileInput}
                disabled={isUploading}
                className="bg-white/90 hover:bg-white text-neutral-900 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                Ganti
              </button>
              <button
                type="button"
                onClick={clearImage}
                className="bg-red-500/90 hover:bg-red-500 text-white p-1.5 rounded-lg text-xs font-semibold flex items-center cursor-pointer transition-colors"
                title="Hapus"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Upload State Selector Zone */
          <div 
            onClick={isUploading ? undefined : triggerFileInput}
            className={`border-2 border-dashed border-neutral-200 hover:border-gold-400 rounded-xl p-6 text-center cursor-pointer transition-colors bg-white/50 flex flex-col items-center justify-center min-h-[140px] relative ${
              isUploading ? 'pointer-events-none' : ''
            }`}
          >
            {isUploading ? (
              <div className="space-y-2 flex flex-col items-center justify-center text-gold-500">
                <Loader2 className="h-8 w-8 animate-spin" />
                <span className="text-xs font-semibold">Mengunggah file...</span>
              </div>
            ) : (
              <div className="space-y-2 flex flex-col items-center justify-center">
                <div className="p-3 bg-gold-50 text-gold-500 rounded-full">
                  <Upload className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-700">Pilih / Seret Gambar di Sini</p>
                  <p className="text-[10px] text-neutral-400 mt-1">Format PNG, JPG, JPEG atau WebP (Maks 5MB)</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Manual URL entry expander */}
      <div className="flex items-center justify-between text-[11px] font-sans">
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-gold-500 hover:text-gold-600 font-semibold flex items-center gap-1 cursor-pointer"
        >
          <Link2 className="h-3.5 w-3.5" />
          {showUrlInput ? 'Sembunyikan Input URL' : 'Atau input URL gambar secara manual'}
        </button>
      </div>

      {showUrlInput && (
        <div className="flex gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => handleManualUrlChange(e.target.value)}
            placeholder={`${SUPABASE_UPLOADS_PUBLIC_URL}nama-file.png`}
            className="flex-1 px-3 py-2 text-xs border border-gold-200 bg-white rounded-xl focus:ring-1 focus:ring-gold-400 focus:border-gold-400 outline-none"
          />
          {value && (
            <button
              type="button"
              onClick={clearImage}
              className="p-2 border border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
