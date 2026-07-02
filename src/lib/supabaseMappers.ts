// src/lib/supabaseMappers.ts
/**
 * Supabase Data Mapper Utilities
 * Used to translate between JS/frontend camelCase models and Database snake_case schemas.
 */

export const mapServiceToDb = (item: any) => ({
  id: item.id,
  title: item.title,
  description: item.description,
  icon_name: item.iconName,
  image: item.image || "",
  status: item.status || "Active"
});

export const mapServiceToJs = (item: any) => ({
  id: item.id,
  title: item.title,
  description: item.description,
  iconName: item.icon_name || item.iconName || "",
  image: item.image || "",
  status: item.status || "Active"
});

export const mapPackageToDb = (item: any) => ({
  id: item.id,
  title: item.title,
  slug: item.slug,
  price: Number(item.price),
  discount_price: item.discountPrice ? Number(item.discountPrice) : null,
  category: item.category,
  description: item.description,
  features: item.features || [],
  thumbnail: item.thumbnail,
  gallery: item.gallery || [],
  status: item.status || "Published",
  sort_order: Number(item.sortOrder || 0),
  seo_title: item.seoTitle || null,
  seo_description: item.seoDescription || null
});

export const mapPackageToJs = (item: any) => ({
  id: item.id,
  title: item.title,
  slug: item.slug,
  price: item.price,
  discountPrice: item.discount_price !== undefined ? item.discount_price : item.discountPrice,
  category: item.category,
  description: item.description,
  features: item.features || [],
  thumbnail: item.thumbnail,
  gallery: item.gallery || [],
  status: item.status || "Published",
  sortOrder: item.sort_order !== undefined ? item.sort_order : (item.sortOrder || 0),
  seoTitle: item.seo_title || item.seoTitle,
  seoDescription: item.seo_description || item.seoDescription
});

export const mapGalleryToDb = (item: any) => ({
  id: item.id,
  url: item.url,
  images: item.images || [],
  category: item.category,
  alt_text: item.altText,
  seo_keywords: item.seoKeywords || null,
  created_at: item.createdAt || new Date().toISOString()
});

export const mapGalleryToJs = (item: any) => ({
  id: item.id,
  url: item.url,
  images: item.images || [],
  category: item.category,
  altText: item.alt_text || item.altText || "",
  seoKeywords: item.seo_keywords || item.seoKeywords || "",
  createdAt: item.created_at || item.createdAt
});

export const mapTestimonialToDb = (item: any) => ({
  id: item.id,
  name: item.name,
  wedding_date: item.weddingDate,
  rating: Number(item.rating || 5),
  review: item.review,
  photo: item.photo
});

export const mapTestimonialToJs = (item: any) => ({
  id: item.id,
  name: item.name,
  weddingDate: item.wedding_date || item.weddingDate || "",
  rating: item.rating || 5,
  review: item.review,
  photo: item.photo
});

export const mapBlogToDb = (item: any) => ({
  id: item.id,
  title: item.title,
  slug: item.slug,
  featured_image: item.featuredImage,
  content: item.content,
  category: item.category,
  tags: item.tags || [],
  status: item.status || "Published",
  publish_schedule: item.publishSchedule || null,
  seo_title: item.seoTitle || null,
  seo_description: item.seoDescription || null,
  created_at: item.createdAt || new Date().toISOString(),
  read_time: item.readTime || "5 min read"
});

export const mapBlogToJs = (item: any) => ({
  id: item.id,
  title: item.title,
  slug: item.slug,
  featuredImage: item.featured_image || item.featuredImage || "",
  content: item.content,
  category: item.category,
  tags: item.tags || [],
  status: item.status || "Published",
  publishSchedule: item.publish_schedule || item.publishSchedule,
  seoTitle: item.seo_title || item.seoTitle,
  seoDescription: item.seo_description || item.seoDescription,
  createdAt: item.created_at || item.createdAt,
  readTime: item.read_time || item.readTime || "5 min read"
});

export const mapTeamToDb = (item: any) => ({
  id: item.id,
  name: item.name,
  role: item.role,
  photo: item.photo,
  instagram: item.instagram || null,
  linkedin: item.linkedin || null,
  sort_order: Number(item.sortOrder || 0)
});

export const mapTeamToJs = (item: any) => ({
  id: item.id,
  name: item.name,
  role: item.role,
  photo: item.photo,
  instagram: item.instagram,
  linkedin: item.linkedin,
  sortOrder: item.sort_order !== undefined ? item.sort_order : (item.sortOrder || 0)
});

export const mapSubmissionToDb = (item: any) => ({
  id: item.id,
  name: item.name,
  email: item.email,
  whatsapp: item.whatsapp,
  wedding_date: item.weddingDate || "",
  location: item.location || "",
  message: item.message || "",
  status: item.status || "New",
  created_at: item.createdAt || new Date().toISOString()
});

export const mapSubmissionToJs = (item: any) => ({
  id: item.id,
  name: item.name,
  email: item.email,
  whatsapp: item.whatsapp,
  weddingDate: item.wedding_date || item.weddingDate || "",
  location: item.location || "",
  message: item.message || "",
  status: item.status || "New",
  createdAt: item.created_at || item.createdAt
});
