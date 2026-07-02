import { pgTable, text, integer, timestamp, serial, jsonb } from 'drizzle-orm/pg-core';

// 1. Users table (linked to Firebase Auth UID)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// 2. Contact / Consultation Submissions
export const submissions = pgTable('submissions', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  whatsapp: text('whatsapp').notNull(),
  weddingDate: text('wedding_date').notNull(),
  location: text('location').notNull(),
  message: text('message').notNull(),
  status: text('status').notNull().default('New'), // 'New' | 'Replied' | 'Archived'
  createdAt: text('created_at').notNull(),
});

// 3. Gallery Items (with support for multi-foto)
export const gallery = pgTable('gallery', {
  id: text('id').primaryKey(),
  url: text('url').notNull(),
  images: jsonb('images'), // JSON array of string URLs
  category: text('category').notNull(), // 'Wedding' | 'Engagement' | 'Decoration' | 'Venue' | 'Bride' | 'Groom'
  altText: text('alt_text').notNull(),
  seoKeywords: text('seo_keywords'),
  createdAt: text('created_at'),
});

// 4. Packages
export const packages = pgTable('packages', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  price: integer('price').notNull(),
  discountPrice: integer('discount_price'),
  category: text('category').notNull(),
  description: text('description').notNull(),
  features: jsonb('features'), // JSON array of strings
  thumbnail: text('thumbnail').notNull(),
  gallery: jsonb('gallery'), // JSON array of strings
  status: text('status').notNull().default('Published'), // 'Published' | 'Draft'
  sortOrder: integer('sort_order').notNull().default(0),
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
});

// 5. Services
export const services = pgTable('services', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  iconName: text('icon_name').notNull(), // Lucide icon name
  image: text('image'),
  status: text('status').notNull().default('Active'), // 'Active' | 'Inactive'
});

// 6. Testimonials
export const testimonials = pgTable('testimonials', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  weddingDate: text('wedding_date').notNull(),
  rating: integer('rating').notNull().default(5),
  review: text('review').notNull(),
  photo: text('photo').notNull(),
});

// 7. Blog/Journal Articles
export const blogs = pgTable('blogs', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  featuredImage: text('featured_image').notNull(),
  content: text('content').notNull(),
  category: text('category').notNull(),
  tags: jsonb('tags'), // JSON array of strings
  status: text('status').notNull().default('Published'), // 'Published' | 'Draft' | 'Scheduled'
  publishSchedule: text('publish_schedule'),
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
  createdAt: text('created_at').notNull(),
  readTime: text('read_time').notNull(),
});

// 8. FAQ Items
export const faqs = pgTable('faqs', {
  id: text('id').primaryKey(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
});

// 9. Team Members
export const team = pgTable('team', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  role: text('role').notNull(),
  photo: text('photo').notNull(),
  instagram: text('instagram'),
  linkedin: text('linkedin'),
  sortOrder: integer('sort_order').notNull().default(0),
});
