import React from 'react';
import { Save } from 'lucide-react';
import { SEOSettings } from '../../types';

interface TabSEOProps {
  seo: SEOSettings;
  setSeo: (settings: SEOSettings) => void;
  handleSaveSEO: (e: React.FormEvent) => void;
}

export default function TabSEO({
  seo,
  setSeo,
  handleSaveSEO
}: TabSEOProps) {
  return (
    <div id="tab-seo" className="space-y-6">
      <form onSubmit={handleSaveSEO} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
        
        <h3 className="font-serif text-lg text-white font-medium">Konfigurasi SEO & Indexing</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label htmlFor="seo-meta-title" className="text-xs text-neutral-400 font-sans uppercase font-bold">Meta Title</label>
            <input
              id="seo-meta-title"
              type="text"
              required
              value={seo.metaTitle}
              onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="seo-og-image" className="text-xs text-neutral-400 font-sans uppercase font-bold">Open Graph (OG) Image URL</label>
            <input
              id="seo-og-image"
              type="text"
              required
              value={seo.openGraphImage}
              onChange={(e) => setSeo({ ...seo, openGraphImage: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-mono text-xs"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="seo-meta-desc" className="text-xs text-neutral-400 font-sans uppercase font-bold">Meta Description</label>
          <textarea
            id="seo-meta-desc"
            rows={2}
            required
            value={seo.metaDescription}
            onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
            className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl font-sans"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label htmlFor="seo-ga-id" className="text-xs text-neutral-400 font-sans uppercase font-bold">Google Analytics ID</label>
            <input
              id="seo-ga-id"
              type="text"
              value={seo.googleAnalyticsId}
              onChange={(e) => setSeo({ ...seo, googleAnalyticsId: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="seo-gsc-id" className="text-xs text-neutral-400 font-sans uppercase font-bold">Search Console Verify Key</label>
            <input
              id="seo-gsc-id"
              type="text"
              value={seo.googleSearchConsoleId}
              onChange={(e) => setSeo({ ...seo, googleSearchConsoleId: e.target.value })}
              className="w-full px-4 py-2 text-sm text-neutral-200 bg-neutral-950 border border-neutral-800 rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="seo-schema" className="text-xs text-neutral-400 font-sans uppercase font-bold">Schema.org JSON-LD Markup</label>
          <textarea
            id="seo-schema"
            rows={4}
            value={seo.schemaMarkup}
            onChange={(e) => setSeo({ ...seo, schemaMarkup: e.target.value })}
            className="w-full px-4 py-2 text-xs text-emerald-400 bg-neutral-950 border border-neutral-800 rounded-xl font-mono"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label htmlFor="seo-sitemap" className="text-xs text-neutral-400">sitemap.xml</label>
            <textarea
              id="seo-sitemap"
              rows={4}
              value={seo.sitemapXml}
              onChange={(e) => setSeo({ ...seo, sitemapXml: e.target.value })}
              className="w-full px-4 py-2 text-xs text-neutral-400 bg-neutral-950 border border-neutral-800 rounded-xl font-mono"
            ></textarea>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="seo-robots" className="text-xs text-neutral-400">robots.txt</label>
            <textarea
              id="seo-robots"
              rows={4}
              value={seo.robotsTxt}
              onChange={(e) => setSeo({ ...seo, robotsTxt: e.target.value })}
              className="w-full px-4 py-2 text-xs text-neutral-400 bg-neutral-950 border border-neutral-800 rounded-xl font-mono"
            ></textarea>
          </div>
        </div>

        <button
          id="seo-submit-btn"
          type="submit"
          className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-neutral-950 font-sans text-xs uppercase tracking-wider font-bold rounded-lg flex items-center gap-2 cursor-pointer"
        >
          <Save className="h-4 w-4" />
          Simpan Setting SEO
        </button>

      </form>
    </div>
  );
}
