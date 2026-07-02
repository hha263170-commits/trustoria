import React from 'react';
import { RotateCcw, RefreshCw, Eye } from 'lucide-react';
import { ContactSubmission } from '../../types';

interface TabDashboardProps {
  dbStatus: { status: string; tablesMissing: boolean } | null;
  unreadCount: number;
  packagesCount: number;
  servicesCount: number;
  galleryCount: number;
  submissions: ContactSubmission[];
  onRefreshData: () => void;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
  setActiveTab: (tab: any) => void;
}

export default function TabDashboard({
  dbStatus,
  unreadCount,
  packagesCount,
  servicesCount,
  galleryCount,
  submissions,
  onRefreshData,
  onShowNotification,
  setActiveTab
}: TabDashboardProps) {
  return (
    <div id="tab-dashboard" className="space-y-8">
      {/* Database Connection Alert Banner */}
      {dbStatus && dbStatus.status === 'setup_pending' && (
        <div className="p-6 bg-amber-500/10 border border-amber-500/30 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] uppercase tracking-wider font-bold rounded-full">
              Setup Database Supabase Tertunda
            </span>
            <h4 className="font-serif text-base text-white font-medium">Tabel Supabase Belum Terbuat di Dashboard Supabase</h4>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-2xl">
              Kami mendeteksi tabel database Anda belum dibuat di Supabase. Website saat ini berjalan menggunakan <strong>Sistem Backup Memori Lokal otomatis</strong>, sehingga seluruh fungsionalitas CRUD tetap berjalan sempurna. Agar tersimpan permanen di cloud Supabase Anda, jalankan skrip SQL di file <code>supabase_setup.sql</code> pada menu SQL Editor Supabase Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                const response = await fetch('/supabase_setup.sql');
                const sqlText = await response.text();
                await navigator.clipboard.writeText(sqlText);
                onShowNotification('Skrip SQL berhasil disalin! Silakan paste di SQL Editor Supabase Anda.', 'success');
              } catch (err) {
                onShowNotification('Gagal menyalin otomatis. Silakan buka file supabase_setup.sql secara manual.', 'error');
              }
            }}
            className="shrink-0 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-xl transition-all cursor-pointer"
          >
            Salin Skrip SQL Setup
          </button>
        </div>
      )}

      {/* Quick stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Unread Inquiries', val: unreadCount, color: 'text-rose-400 border-rose-950/40' },
          { label: 'Total Packages', val: packagesCount, color: 'text-gold-400 border-neutral-800' },
          { label: 'Total Services', val: servicesCount, color: 'text-emerald-400 border-neutral-800' },
          { label: 'Total Gallery Items', val: galleryCount, color: 'text-indigo-400 border-neutral-800' }
        ].map((stat, i) => (
          <div key={i} className={`p-6 bg-neutral-900 border ${stat.color} rounded-2xl shadow-sm`}>
            <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">{stat.label}</p>
            <p className={`text-3xl font-serif font-bold mt-2 ${stat.color.split(' ')[0]}`}>{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Developer / Admin controls box */}
      <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-3xl space-y-4">
        <h3 className="font-serif text-lg text-white font-medium">Pengontrol Admin & Testing</h3>
        <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
          Selamat datang di CMS Panel Trustoria. Di sini Anda dapat melakukan modifikasi data sesuka hati (CRUD). Semua perubahan tersimpan secara lokal dan langsung memperbarui tampilan situs di latar belakang.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            id="dashboard-force-reload-btn"
            onClick={() => {
              onRefreshData();
              onShowNotification('Seluruh data di dasbor disinkronkan kembali!', 'success');
            }}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            Paksa Sinkronisasi Tampilan
          </button>
        </div>
      </div>

      {/* Recent submissions brief table */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg text-white font-medium">Pesan Masuk Terbaru (Inbox)</h3>
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-800 text-[10px] uppercase font-sans tracking-wider text-neutral-500 bg-neutral-950">
                  <th className="p-4 pl-6">Pengirim</th>
                  <th className="p-4">Tanggal Nikah</th>
                  <th className="p-4">Kota Rencana</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right pr-6">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-xs font-light">
                {submissions.length > 0 ? (
                  submissions.slice(0, 5).map(sub => (
                    <tr key={sub.id} className="border-b border-neutral-800/50 hover:bg-neutral-800/30">
                      <td className="p-4 pl-6">
                        <p className="font-semibold text-white">{sub.name}</p>
                        <p className="text-neutral-500 mt-0.5">{sub.whatsapp}</p>
                      </td>
                      <td className="p-4 text-neutral-300">{sub.weddingDate || 'Belum diisi'}</td>
                      <td className="p-4 text-neutral-300">{sub.location || 'Belum diisi'}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          sub.status === 'New' ? 'bg-rose-500/10 text-rose-400' :
                          sub.status === 'Replied' ? 'bg-emerald-500/10 text-emerald-400' :
                          'bg-neutral-800 text-neutral-400'
                        }`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="p-4 text-right pr-6 space-x-2">
                        <button
                          id={`dashboard-inbox-view-btn-${sub.id}`}
                          onClick={() => setActiveTab('Inbox')}
                          className="text-gold-400 hover:text-gold-300 underline"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-neutral-500">
                      Belum ada pesan formulir konsultasi yang masuk.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
