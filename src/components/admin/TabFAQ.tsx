import React from 'react';
import { Plus, Save } from 'lucide-react';
import { FAQItem } from '../../types';

interface TabFAQProps {
  faqs: FAQItem[];
  editingFAQ: FAQItem | null;
  setEditingFAQ: (item: FAQItem | null) => void;
  handleSaveFAQ: (e: React.FormEvent) => void;
  handleDeleteFAQ: (id: string) => void;
}

export default function TabFAQ({
  faqs,
  editingFAQ,
  setEditingFAQ,
  handleSaveFAQ,
  handleDeleteFAQ
}: TabFAQProps) {
  return (
    <div id="tab-faq" className="space-y-6">
      {editingFAQ ? (
        <form onSubmit={handleSaveFAQ} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-lg text-white font-medium">Tulis FAQ</h3>

          <div className="space-y-1.5">
            <label htmlFor="faq-form-question" className="text-xs font-sans text-neutral-400">Pertanyaan FAQ</label>
            <input
              id="faq-form-question"
              type="text"
              required
              value={editingFAQ.question}
              onChange={(e) => setEditingFAQ({ ...editingFAQ, question: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="faq-form-answer" className="text-xs font-sans text-neutral-400">Jawaban FAQ</label>
            <textarea
              id="faq-form-answer"
              rows={4}
              required
              value={editingFAQ.answer}
              onChange={(e) => setEditingFAQ({ ...editingFAQ, answer: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
            ></textarea>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-neutral-800">
            <button
              id="faq-form-save-btn"
              type="submit"
              className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Simpan FAQ
            </button>
            <button
              id="faq-form-cancel-btn"
              type="button"
              onClick={() => setEditingFAQ(null)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Batal
            </button>
          </div>

        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg text-white">Daftar Tanya Jawab (FAQ)</h3>
            <button
              id="admin-add-faq-btn"
              onClick={() => setEditingFAQ({
                id: 'new_faq_' + Date.now(),
                question: '',
                answer: ''
              })}
              className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah FAQ
            </button>
          </div>

          <div className="space-y-4">
            {faqs.map(f => (
              <div key={f.id} className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl">
                <h4 className="font-serif text-sm sm:text-base font-semibold text-white">Q: {f.question}</h4>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">A: {f.answer}</p>
                
                <div className="flex items-center gap-4 pt-3 mt-3 border-t border-neutral-800/60 text-xs">
                  <button
                    id={`faq-edit-btn-${f.id}`}
                    onClick={() => setEditingFAQ(f)}
                    className="text-neutral-400 hover:text-gold-400 underline cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    id={`faq-delete-btn-${f.id}`}
                    onClick={() => handleDeleteFAQ(f.id)}
                    className="text-red-400 hover:text-red-300 underline ml-auto cursor-pointer"
                  >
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
