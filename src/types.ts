/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Package {
  id: string;
  title: string;
  slug: string;
  price: number;
  discountPrice?: number;
  category: string;
  description: string;
  features: string[]; // split by lines or items
  thumbnail: string;
  gallery: string[];
  status: 'Published' | 'Draft';
  sortOrder: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name
  image?: string;
  status: 'Active' | 'Inactive';
}

export interface GalleryItem {
  id: string;
  url: string;
  images?: string[];
  category: 'Wedding' | 'Engagement' | 'Decoration' | 'Venue' | 'Bride' | 'Groom';
  altText: string;
  seoKeywords?: string;
  createdAt?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  weddingDate: string;
  rating: number; // 1-5
  review: string;
  photo: string;
}

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  featuredImage: string;
  content: string; // rich-text or markdown simulation
  category: string;
  tags: string[];
  status: 'Published' | 'Draft' | 'Scheduled';
  publishSchedule?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  readTime: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  weddingDate: string;
  location: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Replied' | 'Archived';
}

export interface MediaFile {
  id: string;
  name: string;
  url: string;
  folder: string;
  size: string;
  type: string;
  createdAt: string;
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  openGraphImage: string;
  twitterCard: 'summary' | 'summary_large_image';
  canonicalUrl: string;
  schemaMarkup: string;
  sitemapXml: string;
  robotsTxt: string;
  googleAnalyticsId: string;
  googleSearchConsoleId: string;
}

export interface PageContent {
  hero: {
    title: string;
    tagline: string;
    description: string;
    bgImage: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    whatsappNumber: string;
    instagramUrl: string;
  };
  about: {
    title: string;
    subtitle: string;
    description1: string;
    description2: string;
    image: string;
  };
  visionMission: {
    vision: string;
    mission: string[];
  };
  whyChooseUs: {
    title: string;
    description: string;
    image: string;
  };
  contact: {
    whatsapp: string;
    instagram: string;
    address: string;
    mapsEmbedUrl: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  instagram?: string;
  linkedin?: string;
  sortOrder: number;
}

