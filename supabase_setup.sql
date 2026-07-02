-- =========================================================================
-- TRUSTORIA WEDDING PLANNER - SUPABASE SQL SETUP SCRIPT
-- =========================================================================
-- Jalankan skrip ini di SQL Editor di dashboard Supabase Anda (https://supabase.com)
-- Skrip ini akan membuat seluruh tabel yang diperlukan serta mengatur relasi dasar.
-- Setelah tabel dibuat, server backend Trustoria akan otomatis mendeteksi dan
-- melakukan SEEDING data bawaan (initial data) pada restart/panggilan berikutnya.

-- 1. Tabel Services (Layanan)
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL,
  image TEXT,
  status TEXT NOT NULL DEFAULT 'Active'
);

-- 2. Tabel Packages (Paket Wedding)
CREATE TABLE IF NOT EXISTS packages (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  price INTEGER NOT NULL,
  discount_price INTEGER,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  features JSONB DEFAULT '[]'::jsonb,
  thumbnail TEXT NOT NULL,
  gallery JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'Published',
  sort_order INTEGER NOT NULL DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT
);

-- 3. Tabel Gallery (Portofolio Galeri)
CREATE TABLE IF NOT EXISTS gallery (
  id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  images JSONB DEFAULT '[]'::jsonb,
  category TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  seo_keywords TEXT,
  created_at TEXT
);

-- 4. Tabel Testimonials (Ulasan / Testimoni)
CREATE TABLE IF NOT EXISTS testimonials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  wedding_date TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5,
  review TEXT NOT NULL,
  photo TEXT NOT NULL
);

-- 5. Tabel FAQs (Tanya Jawab Umum)
CREATE TABLE IF NOT EXISTS faqs (
  id TEXT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL
);

-- 6. Tabel Blogs (Artikel / Jurnal)
CREATE TABLE IF NOT EXISTS blogs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  featured_image TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  tags JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'Published',
  publish_schedule TEXT,
  seo_title TEXT,
  seo_description TEXT,
  created_at TEXT NOT NULL,
  read_time TEXT NOT NULL
);

-- 7. Tabel Team (Anggota Tim Profesional)
CREATE TABLE IF NOT EXISTS team (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  photo TEXT NOT NULL,
  instagram TEXT,
  linkedin TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 8. Tabel Submissions (Kotak Masuk Kontak / Konsultasi)
CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  wedding_date TEXT NOT NULL,
  location TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New',
  created_at TEXT NOT NULL
);

-- 9. Tabel Users (Manajemen User terintegrasi dengan Firebase Auth UID)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Tabel Page Content (Konten Halaman Utama: Hero, About, WhyChooseUs, dll)
CREATE TABLE IF NOT EXISTS page_content (
  id TEXT PRIMARY KEY,
  content JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =========================================================================
-- ROW LEVEL SECURITY POLICIES
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE team ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_content ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON packages FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON gallery FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON testimonials FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON faqs FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON blogs FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON team FOR SELECT USING (true);
CREATE POLICY "Allow public read access" ON page_content FOR SELECT USING (true);

-- Create policies for service role (backend) full access
CREATE POLICY "Allow service role full access" ON services FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON packages FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON gallery FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON testimonials FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON faqs FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON blogs FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON team FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON submissions FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON users FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Allow service role full access" ON page_content FOR ALL USING (auth.role() = 'service_role');

-- =========================================================================
-- OPTIONAL: KONFIGURASI SUPABASE STORAGE BUCKETS UNTUK MEDIA / UPLOADS
-- =========================================================================
-- Untuk mengaktifkan fitur uploader media dinamis di CMS, jalankan perintah di bawah ini
-- guna memastikan bucket "uploads" telah terdaftar sebagai bucket publik.

-- Membuat Bucket "uploads" secara otomatis jika belum ada:
-- (Catatan: Membutuhkan izin admin/super-user di PostgreSQL Supabase)
-- INSERT INTO storage.buckets (id, name, public) 
-- VALUES ('uploads', 'uploads', true) 
-- ON CONFLICT (id) DO NOTHING;

-- Kebijakan Akses Publik (RLS Storage):
-- Perintah ini membolehkan siapa saja untuk membaca foto di dalam bucket uploads
-- CREATE POLICY "Allow Public Access" ON storage.objects 
--   FOR SELECT USING (bucket_id = 'uploads');

-- CREATE POLICY "Allow Authorized Uploads" ON storage.objects 
--   FOR INSERT WITH CHECK (bucket_id = 'uploads');
