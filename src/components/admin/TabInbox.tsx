import React from 'react';
import { Check, Trash2 } from 'lucide-react';
import { ContactSubmission } from '../../types';

interface TabInboxProps {
  submissions: ContactSubmission[];
  handleUpdateSubmissionStatus: (id: string, status: any) => void;
  handleDeleteSubmission: (id: string) => void;
}

export default function TabInbox({
  submissions,
  handleUpdateSubmissionStatus,
  handleDeleteSubmission
}: TabInboxProps) {
  return (
    <div id="tab-inbox" className="space-y-6">
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden p-6 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h3 className="font-serif text-lg text-white">Log Formulir Konsultasi Pasangan</h3>
          <span className="bg-neutral-950 border border-neutral-800 px-3 py-1 rounded text-xs text-neutral-400 font-sans">
            Total: {submissions.length} Pesan
          </span>
        </div>

        {submissions.length > 0 ? (
          <div className="space-y-4">
            {submissions.map((sub, index) => (
              <div key={sub.id} className="p-6 bg-neutral-950 border border-neutral-800/80 rounded-2xl space-y-4 relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                  <div>
                    <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-500">Form Pengirim #{submissions.length - index}</span>
                    <h4 className="text-lg font-serif text-white font-medium mt-1">{sub.name}</h4>
                    <p className="text-xs text-neutral-400 font-sans">{sub.email || 'Tidak ada email'} • {sub.whatsapp}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sub.status === 'New' ? 'bg-rose-500/10 text-rose-400' :
                      sub.status === 'Replied' ? 'bg-emerald-500/10 text-emerald-400' :
                      'bg-neutral-800 text-neutral-400'
                    }`}>
                      {sub.status}
                    </span>
                  </div>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <p className="text-neutral-500 uppercase tracking-widest font-semibold text-[10px]">Tanggal Pernikahan</p>
                    <p className="text-neutral-200 mt-0.5 font-medium">{sub.weddingDate || 'Belum diisi'}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 uppercase tracking-widest font-semibold text-[10px]">Rencana Lokasi</p>
                    <p className="text-neutral-200 mt-0.5 font-medium">{sub.location || 'Belum diisi'}</p>
                  </div>
                </div>

                {/* Message box */}
                <div className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-800/40">
                  <p className="text-neutral-500 uppercase tracking-widest font-semibold text-[9px] mb-2">Isi Pesan Klien</p>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed whitespace-pre-line font-light italic">
                    "{sub.message}"
                  </p>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                  {sub.status === 'New' && (
                    <button
                      id={`inbox-reply-btn-${sub.id}`}
                      onClick={() => handleUpdateSubmissionStatus(sub.id, 'Replied')}
                      className="px-3 py-1.5 bg-emerald-950 text-emerald-400 border border-emerald-900/40 hover:bg-emerald-900/30 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="h-3 w-3" />
                      Tandai Sudah Dihubungi
                    </button>
                  )}
                  <button
                    id={`inbox-delete-btn-${sub.id}`}
                    onClick={() => handleDeleteSubmission(sub.id)}
                    className="px-3 py-1.5 bg-red-950 text-red-400 border border-red-900/40 hover:bg-red-900/30 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    Hapus
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-neutral-500 font-sans">
            Belum ada formulir konsultasi masuk yang terdeteksi.
          </div>
        )}
      </div>
    </div>
  );
}
