import React from 'react';
import { Plus, Save } from 'lucide-react';
import { TeamMember } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabTeamProps {
  team: TeamMember[];
  editingTeamMember: TeamMember | null;
  setEditingTeamMember: (tm: TeamMember | null) => void;
  handleSaveTeamMember: (e: React.FormEvent) => void;
  handleDeleteTeamMember: (id: string) => void;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabTeam({
  team,
  editingTeamMember,
  setEditingTeamMember,
  handleSaveTeamMember,
  handleDeleteTeamMember,
  authToken,
  onShowNotification
}: TabTeamProps) {
  return (
    <div id="tab-team" className="space-y-6">
      {editingTeamMember ? (
        <form onSubmit={handleSaveTeamMember} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium">
            {editingTeamMember.id.startsWith('new_') ? 'Tambah Anggota Tim Baru' : 'Edit Anggota Tim'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="team-form-name" className="text-xs font-sans text-neutral-400">Nama Lengkap</label>
              <input
                id="team-form-name"
                type="text"
                required
                value={editingTeamMember.name}
                onChange={(e) => setEditingTeamMember({ ...editingTeamMember, name: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                placeholder="Contoh: Sarah Callista"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="team-form-role" className="text-xs font-sans text-neutral-400">Jabatan / Peran</label>
              <input
                id="team-form-role"
                type="text"
                required
                value={editingTeamMember.role}
                onChange={(e) => setEditingTeamMember({ ...editingTeamMember, role: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                placeholder="Contoh: Lead Planner / Designer"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <ImageUploader
                id="team-form-photo"
                label="Foto Anggota Tim"
                value={editingTeamMember.photo}
                onChange={(url) => setEditingTeamMember({ ...editingTeamMember, photo: url })}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="team-form-insta" className="text-xs font-sans text-neutral-400">Username Instagram (Opsional)</label>
              <input
                id="team-form-insta"
                type="text"
                value={editingTeamMember.instagram || ''}
                onChange={(e) => setEditingTeamMember({ ...editingTeamMember, instagram: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                placeholder="@sarahcallista"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="team-form-linkedin" className="text-xs font-sans text-neutral-400">LinkedIn Username / Slug (Opsional)</label>
              <input
                id="team-form-linkedin"
                type="text"
                value={editingTeamMember.linkedin || ''}
                onChange={(e) => setEditingTeamMember({ ...editingTeamMember, linkedin: e.target.value })}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                placeholder="sarah-callista"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="team-form-sort" className="text-xs font-sans text-neutral-400">Urutan Tampilan</label>
              <input
                id="team-form-sort"
                type="number"
                required
                value={editingTeamMember.sortOrder}
                onChange={(e) => setEditingTeamMember({ ...editingTeamMember, sortOrder: parseInt(e.target.value) || 0 })}
                className="w-full bg-neutral-950 border border-neutral-800 focus:border-gold-400 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={() => setEditingTeamMember(null)}
              className="px-5 py-2.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 font-sans text-xs uppercase tracking-wider font-bold rounded-xl cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan Anggota
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg text-white font-medium">Manajemen Tim</h3>
              <p className="text-xs text-neutral-500 font-sans">Daftar profesional pengelola wedding</p>
            </div>
            <button
              onClick={() => setEditingTeamMember({
                id: 'new_' + Date.now(),
                name: '',
                role: '',
                photo: '',
                instagram: '',
                linkedin: '',
                sortOrder: team.length + 1
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah Anggota Tim
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {team.sort((a, b) => a.sortOrder - b.sortOrder).map(tm => (
              <div key={tm.id} className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center gap-4">
                <img src={tm.photo} alt={tm.name} className="w-16 h-16 rounded-xl object-cover border border-gold-300/40" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-sm sm:text-base font-semibold text-white truncate">{tm.name}</h4>
                  <p className="text-xs text-gold-400 font-sans">{tm.role}</p>
                  <p className="text-[10px] text-neutral-500 font-sans mt-0.5">Urutan: {tm.sortOrder}</p>
                  
                  <div className="flex items-center gap-4 pt-3 mt-3 border-t border-neutral-800/60 text-xs">
                    <button
                      id={`team-edit-btn-${tm.id}`}
                      onClick={() => setEditingTeamMember(tm)}
                      className="text-neutral-400 hover:text-gold-400 underline cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      id={`team-delete-btn-${tm.id}`}
                      onClick={() => handleDeleteTeamMember(tm.id)}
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
