import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import jwt from "jsonwebtoken";
import { requireAuth } from "./src/middleware/auth.ts";
import { supabase, supabaseAdmin } from "./src/lib/supabase.ts";
import {
  mapServiceToDb,
  mapServiceToJs,
  mapPackageToDb,
  mapPackageToJs,
  mapGalleryToDb,
  mapGalleryToJs,
  mapTestimonialToDb,
  mapTestimonialToJs,
  mapBlogToDb,
  mapBlogToJs,
  mapTeamToDb,
  mapTeamToJs,
  mapSubmissionToDb,
  mapSubmissionToJs
} from "./src/lib/supabaseMappers.ts";

// =========================================================================
// SUPABASE TABLE CHECK
// =========================================================================

async function ensureSupabaseTables() {
  try {
    console.log("Checking Supabase tables...");
    await ensurePageContentTable();
    console.log("Supabase table check completed.");
  } catch (err) {
    console.warn("Supabase table check failed:", err);
  }
}

// Coba buat tabel page_content jika belum ada, via Supabase RPC
async function ensurePageContentTable() {
  try {
    // Cek apakah tabel sudah ada
    const { error: checkErr } = await supabaseAdmin.from("page_content")
      .select("id")
      .limit(1);

    if (!checkErr) {
      console.log("Tabel page_content sudah ada.");
      return true;
    }

    // Tabel belum ada — coba buat via rpc exec_sql
    console.log("Tabel page_content belum ada, mencoba auto-create via RPC...");
    const { error: rpcErr } = await (supabase as any).rpc("exec_sql", {
      sql: `CREATE TABLE IF NOT EXISTS page_content (
        id TEXT PRIMARY KEY,
        content JSONB NOT NULL,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );`
    });

    if (rpcErr) {
      console.warn("RPC exec_sql tidak tersedia. Jalankan SQL berikut di Supabase SQL Editor:\n" +
        "CREATE TABLE IF NOT EXISTS page_content (\n" +
        "  id TEXT PRIMARY KEY,\n" +
        "  content JSONB NOT NULL,\n" +
        "  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()\n" +
        ");\n"
      );
      return false;
    }

    console.log("Tabel page_content berhasil dibuat.");
    return true;
  } catch (err) {
    console.warn("Tidak dapat memastikan tabel page_content:", err);
    return false;
  }
}

// =========================================================================
// EXPRESS SERVER SETUP
// =========================================================================

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Verify Supabase-only tables without seeding local data.
  await ensureSupabaseTables();

  const JWT_SECRET = process.env.JWT_SECRET || 'trustoria-secret-key-123';

  // API ROUTES

  app.post("/api/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: "Email and password required" });

      const { data, error } = await supabaseAdmin.from("users").select("*").eq("email", email).single();
      if (error || !data || data.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = jwt.sign({ uid: data.uid, email: data.email }, JWT_SECRET, { expiresIn: '1d' });
      res.json({ token, user: { email: data.email, uid: data.uid } });
    } catch (err) {
      console.error("Login error:", err);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", provider: "supabase" });
  });

  app.get("/api/storage/uploads/:fileName", (req, res) => {
    const fileName = String(req.params.fileName || "").replace(/[^a-zA-Z0-9._-]/g, "");
    if (!fileName) {
      return res.status(400).json({ error: "Invalid file name" });
    }

    const publicUrl = `${process.env.SUPABASE_URL}/storage/v1/object/public/uploads/${encodeURIComponent(fileName)}`;
    return res.redirect(302, publicUrl);
  });

  // DB Status Check
  app.get("/api/db-status", async (req, res) => {
    try {
      const { error } = await supabaseAdmin.from("services").select("id").limit(1);
      if (error && (error.code === "42P01" || error.message?.includes("relation"))) {
        return res.json({ status: "setup_pending", tablesMissing: true });
      }
      res.json({ status: "connected", tablesMissing: false });
    } catch (err) {
      res.json({ status: "setup_pending", tablesMissing: true });
    }
  });

  // Services
  app.get("/api/services", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("services").select("*");
      if (error) throw error;
      res.json(data.map(mapServiceToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/services", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of service items" });
      }
      
      // Sync operation: clear and insert
      await supabaseAdmin.from("services").delete().neq("id", "_none_");
      
      const mapped = items.map(mapServiceToDb);
      const { error } = await supabaseAdmin.from("services").insert(mapped);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync services in Supabase:", error);
      res.status(500).json({ error: "Failed to sync services" });
    }
  });

  // Packages
  app.get("/api/packages", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("packages").select("*");
      if (error) throw error;
      res.json(data.map(mapPackageToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/packages", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of packages" });
      }

      await supabaseAdmin.from("packages").delete().neq("id", "_none_");

      const mapped = items.map(mapPackageToDb);
      const { error } = await supabaseAdmin.from("packages").insert(mapped);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync packages in Supabase:", error);
      res.status(500).json({ error: "Failed to sync packages" });
    }
  });

  // Gallery
  app.get("/api/gallery", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("gallery").select("*");
      if (error) throw error;
      res.json(data.map(mapGalleryToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/gallery", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of gallery items" });
      }

      await supabaseAdmin.from("gallery").delete().neq("id", "_none_");
      const mapped = items.map(mapGalleryToDb);
      const { error } = await supabaseAdmin.from("gallery").insert(mapped);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync gallery in Supabase:", error);
      res.status(500).json({ error: "Failed to sync gallery" });
    }
  });

  // Testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("testimonials").select("*");
      if (error) throw error;
      res.json(data.map(mapTestimonialToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/testimonials", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of testimonials" });
      }

      await supabaseAdmin.from("testimonials").delete().neq("id", "_none_");

      const mapped = items.map(mapTestimonialToDb);
      const { error } = await supabaseAdmin.from("testimonials").insert(mapped);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync testimonials in Supabase:", error);
      res.status(500).json({ error: "Failed to sync testimonials" });
    }
  });

  // FAQs
  app.get("/api/faqs", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("faqs").select("*");
      if (error) throw error;
      res.json(data);
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/faqs", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of FAQs" });
      }

      await supabaseAdmin.from("faqs").delete().neq("id", "_none_");

      const { error } = await supabaseAdmin.from("faqs").insert(items);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync FAQs in Supabase:", error);
      res.status(500).json({ error: "Failed to sync FAQs" });
    }
  });

  // Blogs / Articles
  app.get("/api/blogs", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("blogs").select("*");
      if (error) throw error;
      res.json(data.map(mapBlogToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/blogs", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of blog posts" });
      }

      await supabaseAdmin.from("blogs").delete().neq("id", "_none_");

      const mapped = items.map(mapBlogToDb);
      const { error } = await supabaseAdmin.from("blogs").insert(mapped);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync blogs in Supabase:", error);
      res.status(500).json({ error: "Failed to sync blogs" });
    }
  });

  // Team
  app.get("/api/team", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("team").select("*");
      if (error) throw error;
      res.json(data.map(mapTeamToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/team", requireAuth, async (req, res) => {
    try {
      const items = req.body;
      if (!Array.isArray(items)) {
        return res.status(400).json({ error: "Body must be an array of team members" });
      }

      await supabaseAdmin.from("team").delete().neq("id", "_none_");

      const mapped = items.map(mapTeamToDb);
      const { error } = await supabaseAdmin.from("team").insert(mapped);
      if (error) throw error;

      res.json({ success: true, count: items.length });
    } catch (error) {
      console.error("Failed to sync team in Supabase:", error);
      res.status(500).json({ error: "Failed to sync team" });
    }
  });

  // Page Content (Hero, About, WhyChooseUs, etc.)
  app.get("/api/page-content", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("page_content")
        .select("content")
        .eq("id", "main")
        .maybeSingle();

      if (error) {
        throw error;
      }

      return res.json(data?.content || null);
    } catch (err: any) {
      console.error("[page-content] Supabase read error:", err?.message || err);
      return res.status(500).json({ error: "Failed to load page content from Supabase" });
    }
  });

  app.post("/api/page-content", requireAuth, async (req, res) => {
    try {
      console.log("[page-content] Saving page content...");
      const content = req.body;
      
      if (!content || typeof content !== "object" || Array.isArray(content)) {
        console.log("[page-content] Invalid content format:", typeof content);
        return res.status(400).json({ error: "Invalid page content" });
      }

      console.log("[page-content] Content preview:", JSON.stringify(content).substring(0, 100) + "...");

      const { data, error } = await supabaseAdmin
        .from("page_content")
        .upsert(
          { id: "main", content, updated_at: new Date().toISOString() },
          { onConflict: "id" }
        );

      if (error) {
        console.error("[page-content] Supabase error details:", error);
        throw error;
      }

      console.log("[page-content] Save successful:", data);
      return res.json({ success: true, storage: "supabase" });
    } catch (err: any) {
      console.error("[page-content] Full error object:", err);
      console.error("[page-content] Error message:", err?.message);
      console.error("[page-content] Error code:", err?.code);
      console.error("[page-content] Error details:", err?.details);
      return res.status(500).json({ 
        error: "Failed to save page content to Supabase",
        details: err?.message || "Unknown error"
      });
    }
  });
  // SEO Settings
  app.get("/api/seo", async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("seo_settings")
        .select("settings")
        .eq("id", "main")
        .maybeSingle();
      if (!error && data?.settings) return res.json(data.settings);
      return res.json(null);
    } catch (_) {
      return res.json(null);
    }
  });

  app.post("/api/seo", requireAuth, async (req, res) => {
    try {
      const settings = req.body;
      if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
        return res.status(400).json({ error: "Invalid SEO settings" });
      }
      const { error } = await supabaseAdmin.from("seo_settings")
        .upsert({ id: "main", settings, updated_at: new Date().toISOString() }, { onConflict: "id" });
      if (error) {
        throw error;
      }
      return res.json({ success: true, storage: "supabase" });
    } catch (err: any) {
      console.error("[seo] Supabase write error:", err?.message || err);
      return res.status(500).json({ error: "Failed to save SEO settings to Supabase" });
    }
  });

  // Media Library
  app.get("/api/media", requireAuth, async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("media_files")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return res.json(data || []);
    } catch (_) {
      return res.json([]);
    }
  });

  app.post("/api/media", requireAuth, async (req, res) => {
    try {
      const item = req.body;
      if (!item.name || !item.url) {
        return res.status(400).json({ error: "name dan url diperlukan" });
      }
      const newItem = {
        id: item.id || "m_" + Date.now(),
        name: item.name,
        url: item.url,
        folder: item.folder || "Uploads",
        size: item.size || "0 KB",
        type: item.type || "image/jpeg",
        created_at: new Date().toISOString()
      };
      const { error } = await supabaseAdmin.from("media_files").insert([newItem]);
      if (error) throw error;
      return res.json({ success: true, id: newItem.id });
    } catch (err: any) {
      console.error("[seo] Supabase write error:", err?.message || err);
      return res.status(500).json({ error: "Failed to save SEO settings to Supabase" });
    }
  });

  app.delete("/api/media/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { error } = await supabaseAdmin.from("media_files").delete().eq("id", id);
      if (error) throw error;
      return res.json({ success: true, storage: "supabase" });
    } catch (err: any) {
      console.error("[seo] Supabase write error:", err?.message || err);
      return res.status(500).json({ error: "Failed to save SEO settings to Supabase" });
    }
  });

  // Contact Submissions
  app.get("/api/submissions", requireAuth, async (req, res) => {
    try {
      const { data, error } = await supabaseAdmin.from("submissions").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      res.json(data.map(mapSubmissionToJs));
    } catch (error) {
      console.error(error);
      res.json([]);
    }
  });

  app.post("/api/submissions", async (req, res) => {
    try {
      const item = req.body;
      if (!item.name || !item.email || !item.whatsapp) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      const newId = item.id || "sub_" + Date.now();
      const mapped = mapSubmissionToDb({ ...item, id: newId });
      
      const { error } = await supabaseAdmin.from("submissions").insert([mapped]);
      if (error) throw error;

      res.json({ success: true, id: newId });
    } catch (error) {
      console.error("Failed to save submission in Supabase:", error);
      res.status(500).json({ error: "Failed to save submission" });
    }
  });

  app.put("/api/submissions/:id/status", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      
      const { error } = await supabaseAdmin.from("submissions").update({ status }).eq("id", id);
      if (error) throw error;

      res.json({ success: true });
    } catch (error) {
      console.error("Failed to update status in Supabase:", error);
      res.status(500).json({ error: "Failed to update status" });
    }
  });

  app.delete("/api/submissions/:id", requireAuth, async (req, res) => {
    try {
      const { id } = req.params;
      
      const { error } = await supabaseAdmin.from("submissions").delete().eq("id", id);
      if (error) throw error;

      res.json({ success: true });
    } catch (error) {
      console.error("Failed to delete submission in Supabase:", error);
      res.status(500).json({ error: "Failed to delete submission" });
    }
  });

  // Image Upload Route — upload ke Supabase Storage
  app.post("/api/upload", requireAuth, async (req, res) => {
    try {
      const { fileName, fileType, base64Data } = req.body;
      if (!base64Data) {
        return res.status(400).json({ error: "Base64 data is required" });
      }

      // Parse mime type dan base64 string
      const matches = base64Data.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.*)$/);
      let mimeType = fileType || "image/jpeg";
      let base64String = base64Data;

      if (matches && matches.length === 3) {
        mimeType = matches[1];
        base64String = matches[2];
      }

      const buffer = Buffer.from(base64String, 'base64');
      const cleanFileName = (fileName || `upload_${Date.now()}`).replace(/[^a-zA-Z0-9._-]/g, "_");
      const pathName = `${Date.now()}_${cleanFileName}`;
      const bucketName = "uploads";

      // Pastikan bucket ada
      try {
        await supabase.storage.createBucket(bucketName, { public: true });
      } catch (_) {
        // Bucket sudah ada, abaikan error
      }

      // Upload ke Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(pathName, buffer, {
          contentType: mimeType,
          upsert: true
        });

      if (uploadError) {
        console.error("Supabase Storage upload error:", uploadError.message);
        return res.status(500).json({
          error: `Gagal upload ke Supabase Storage: ${uploadError.message}. Pastikan bucket 'uploads' sudah dibuat dan bersifat public di Supabase.`
        });
      }

      const publicPath = `/api/storage/uploads/${encodeURIComponent(pathName)}`;
      console.log("Upload berhasil:", publicPath);
      return res.json({ url: publicPath });

    } catch (err: any) {
      console.error("Upload error:", err);
      return res.status(500).json({ error: err.message || "Failed to upload image" });
    }
  });

  // Serve Frontend Assets in Dev / Prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
