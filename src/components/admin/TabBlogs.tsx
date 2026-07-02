import React from 'react';
import { Plus, Save, Edit, Trash2 } from 'lucide-react';
import { BlogItem } from '../../types';
import ImageUploader from '../ui/ImageUploader';

interface TabBlogsProps {
  blogs: BlogItem[];
  editingBlog: BlogItem | null;
  setEditingBlog: (item: BlogItem | null) => void;
  handleSaveBlog: (e: React.FormEvent) => void;
  handleDeleteBlog: (id: string) => void;
  authToken: string | null;
  onShowNotification: (message: string, type: 'success' | 'error') => void;
}

export default function TabBlogs({
  blogs,
  editingBlog,
  setEditingBlog,
  handleSaveBlog,
  handleDeleteBlog,
  authToken,
  onShowNotification
}: TabBlogsProps) {
  return (
    <div id="tab-blogs" className="space-y-6">
      {editingBlog ? (
        <form onSubmit={handleSaveBlog} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium">Tulis / Edit Artikel Jurnal</h3>

          <div className="space-y-1.5">
            <label htmlFor="blog-form-title" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Judul Artikel</label>
            <input
              id="blog-form-title"
              type="text"
              required
              value={editingBlog.title}
              onChange={(e) => setEditingBlog({
                ...editingBlog,
                title: e.target.value,
                slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
              })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <ImageUploader
                id="blog-form-image"
                label="Featured Image"
                value={editingBlog.featuredImage}
                onChange={(url) => setEditingBlog({ ...editingBlog, featuredImage: url })}
                authToken={authToken}
                onShowNotification={onShowNotification}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-form-category" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Kategori Artikel</label>
              <input
                id="blog-form-category"
                type="text"
                required
                value={editingBlog.category}
                onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                placeholder="Contoh: Tips & Tren / Inspirasi Gaya"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>
          </div>

          {/* Content (Rich text simulation via textarea) */}
          <div className="space-y-1.5">
            <label htmlFor="blog-form-content" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Konten Artikel (Mendukung paragraf, gunakan double enter untuk baris baru)</label>
            <textarea
              id="blog-form-content"
              rows={10}
              required
              value={editingBlog.content}
              onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
              placeholder="Tulis artikel lengkap di sini..."
              className="w-full px-4 py-3 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans leading-relaxed"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="blog-form-readtime" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Estimasi Waktu Baca</label>
              <input
                id="blog-form-readtime"
                type="text"
                required
                value={editingBlog.readTime}
                onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                placeholder="Contoh: 5 Menit Baca"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-form-tags" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Tags (Pisahkan dengan koma)</label>
              <input
                id="blog-form-tags"
                type="text"
                value={editingBlog.tags.join(', ')}
                onChange={(e) => setEditingBlog({
                  ...editingBlog,
                  tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                })}
                placeholder="Contoh: Intimate, Budgeting, Tips"
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-form-status" className="text-xs font-sans text-neutral-400 uppercase tracking-widest font-semibold">Status</label>
              <select
                id="blog-form-status"
                value={editingBlog.status}
                onChange={(e) => setEditingBlog({ ...editingBlog, status: e.target.value as any })}
                className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
            <button
              id="blog-form-save-btn"
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan Artikel
            </button>
            <button
              id="blog-form-cancel-btn"
              type="button"
              onClick={() => setEditingBlog(null)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Batal
            </button>
          </div>

        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-white">Daftar Jurnal & Tips</h3>
            <button
              id="admin-add-blog-btn"
              onClick={() => setEditingBlog({
                id: 'new_blog_' + Date.now(),
                title: '',
                slug: '',
                featuredImage: '',
                content: '',
                category: 'Tips Pernikahan',
                tags: [],
                status: 'Published',
                createdAt: new Date().toISOString(),
                readTime: '3 Menit Baca'
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tulis Artikel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogs.map(blog => (
              <div key={blog.id} className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans font-bold uppercase text-gold-400 bg-gold-400/10 px-2 py-0.5 rounded">
                      {blog.category}
                    </span>
                    <span className={`text-[10px] font-sans font-bold uppercase px-2 py-0.5 rounded ${
                      blog.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                    }`}>
                      {blog.status}
                    </span>
                  </div>

                  <h4 className="text-base font-serif text-white font-semibold mt-3">{blog.title}</h4>
                  <p className="text-xs text-neutral-400 mt-2 font-sans">{blog.readTime} • Tags: {blog.tags.join(', ')}</p>
                  <p className="text-xs text-neutral-500 font-sans leading-relaxed mt-3 line-clamp-2">
                    {blog.content}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 mt-4 border-t border-neutral-800/80">
                  <button
                    id={`blog-edit-btn-${blog.id}`}
                    onClick={() => setEditingBlog(blog)}
                    className="text-xs text-neutral-300 hover:text-gold-400 flex items-center gap-1 underline cursor-pointer"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    id={`blog-delete-btn-${blog.id}`}
                    onClick={() => handleDeleteBlog(blog.id)}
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
