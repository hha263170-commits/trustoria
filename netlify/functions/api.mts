import jwt from "jsonwebtoken";
import { supabase, supabaseAdmin } from "../../src/lib/supabase.ts";
import {
  mapBlogToDb,
  mapBlogToJs,
  mapGalleryToDb,
  mapGalleryToJs,
  mapPackageToDb,
  mapPackageToJs,
  mapServiceToDb,
  mapServiceToJs,
  mapSubmissionToDb,
  mapSubmissionToJs,
  mapTeamToDb,
  mapTeamToJs,
  mapTestimonialToDb,
  mapTestimonialToJs,
} from "../../src/lib/supabaseMappers.ts";

const JWT_SECRET = process.env.JWT_SECRET || "trustoria-secret-key-123";

const json = (body: unknown, init?: ResponseInit) => Response.json(body, init);

const notFound = () => json({ error: "Not found" }, { status: 404 });

const requireAuth = (req: Request) => {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return { error: json({ error: "Unauthorized: Missing token" }, { status: 401 }) };
  }

  try {
    return { user: jwt.verify(authHeader.slice("Bearer ".length), JWT_SECRET) };
  } catch {
    return { error: json({ error: "Unauthorized: Invalid or expired token" }, { status: 401 }) };
  }
};

const readArray = async (table: string, mapper = (item: any) => item, order?: { column: string; ascending: boolean }) => {
  let query = supabaseAdmin.from(table).select("*");
  if (order) query = query.order(order.column, { ascending: order.ascending });

  const { data, error } = await query;
  if (error) {
    console.error(`[api] Failed to read ${table}:`, error.message);
    return [];
  }

  return (data || []).map(mapper);
};

const syncArray = async (table: string, items: unknown, mapper = (item: any) => item) => {
  if (!Array.isArray(items)) {
    return json({ error: `Body must be an array for ${table}` }, { status: 400 });
  }

  const { error: deleteError } = await supabaseAdmin.from(table).delete().neq("id", "_none_");
  if (deleteError) throw deleteError;

  if (items.length > 0) {
    const { error: insertError } = await supabaseAdmin.from(table).insert(items.map(mapper));
    if (insertError) throw insertError;
  }

  return json({ success: true, count: items.length });
};

const routeConfig = {
  services: { table: "services", mapperToJs: mapServiceToJs, mapperToDb: mapServiceToDb },
  packages: { table: "packages", mapperToJs: mapPackageToJs, mapperToDb: mapPackageToDb },
  gallery: { table: "gallery", mapperToJs: mapGalleryToJs, mapperToDb: mapGalleryToDb },
  testimonials: { table: "testimonials", mapperToJs: mapTestimonialToJs, mapperToDb: mapTestimonialToDb },
  faqs: { table: "faqs", mapperToJs: (item: any) => item, mapperToDb: (item: any) => item },
  blogs: { table: "blogs", mapperToJs: mapBlogToJs, mapperToDb: mapBlogToDb },
  team: { table: "team", mapperToJs: mapTeamToJs, mapperToDb: mapTeamToDb },
} as const;

const handleCollection = async (req: Request, resource: keyof typeof routeConfig) => {
  const config = routeConfig[resource];

  if (req.method === "GET") {
    return json(await readArray(config.table, config.mapperToJs));
  }

  if (req.method === "POST") {
    const auth = requireAuth(req);
    if (auth.error) return auth.error;

    try {
      return await syncArray(config.table, await req.json(), config.mapperToDb);
    } catch (error: any) {
      console.error(`[api] Failed to sync ${resource}:`, error?.message || error);
      return json({ error: `Failed to sync ${resource}` }, { status: 500 });
    }
  }

  return json({ error: "Method not allowed" }, { status: 405 });
};

const handleLogin = async (req: Request) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, { status: 405 });

  const { email, password } = await req.json();
  if (!email || !password) return json({ error: "Email and password required" }, { status: 400 });

  const { data, error } = await supabaseAdmin.from("users").select("*").eq("email", email).single();
  if (error || !data || data.password !== password) {
    return json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = jwt.sign({ uid: data.uid, email: data.email }, JWT_SECRET, { expiresIn: "1d" });
  return json({ token, user: { email: data.email, uid: data.uid } });
};

const handleSeo = async (req: Request) => {
  if (req.method === "GET") {
    const { data, error } = await supabaseAdmin.from("seo_settings").select("settings").eq("id", "main").maybeSingle();
    if (error) return json(null);
    return json(data?.settings || null);
  }

  if (req.method === "POST") {
    const auth = requireAuth(req);
    if (auth.error) return auth.error;

    const settings = await req.json();
    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
      return json({ error: "Invalid SEO settings" }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from("seo_settings")
      .upsert({ id: "main", settings, updated_at: new Date().toISOString() }, { onConflict: "id" });
    if (error) return json({ error: "Failed to save SEO settings to Supabase" }, { status: 500 });
    return json({ success: true, storage: "supabase" });
  }

  return json({ error: "Method not allowed" }, { status: 405 });
};

const handlePageContent = async (req: Request) => {
  if (req.method === "GET") {
    const { data, error } = await supabaseAdmin.from("page_content").select("content").eq("id", "main").maybeSingle();
    if (error) return json({ error: "Failed to load page content from Supabase" }, { status: 500 });
    return json(data?.content || null);
  }

  if (req.method === "POST") {
    const auth = requireAuth(req);
    if (auth.error) return auth.error;

    const content = await req.json();
    if (!content || typeof content !== "object" || Array.isArray(content)) {
      return json({ error: "Invalid page content" }, { status: 400 });
    }

    const { error } = await supabaseAdmin
      .from("page_content")
      .upsert({ id: "main", content, updated_at: new Date().toISOString() }, { onConflict: "id" });
    if (error) return json({ error: "Failed to save page content to Supabase" }, { status: 500 });
    return json({ success: true, storage: "supabase" });
  }

  return json({ error: "Method not allowed" }, { status: 405 });
};

const handleMedia = async (req: Request, id?: string) => {
  const auth = requireAuth(req);
  if (auth.error) return auth.error;

  if (req.method === "GET") {
    return json(await readArray("media_files", (item) => item, { column: "created_at", ascending: false }));
  }

  if (req.method === "POST" && !id) {
    const item = await req.json();
    if (!item.name || !item.url) return json({ error: "name dan url diperlukan" }, { status: 400 });

    const newItem = {
      id: item.id || `m_${Date.now()}`,
      name: item.name,
      url: item.url,
      folder: item.folder || "Uploads",
      size: item.size || "0 KB",
      type: item.type || "image/jpeg",
      created_at: new Date().toISOString(),
    };
    const { error } = await supabaseAdmin.from("media_files").insert([newItem]);
    if (error) return json({ error: "Failed to save media file" }, { status: 500 });
    return json({ success: true, id: newItem.id });
  }

  if (req.method === "DELETE" && id) {
    const { error } = await supabaseAdmin.from("media_files").delete().eq("id", id);
    if (error) return json({ error: "Failed to delete media file" }, { status: 500 });
    return json({ success: true, storage: "supabase" });
  }

  return json({ error: "Method not allowed" }, { status: 405 });
};

const handleSubmissions = async (req: Request, parts: string[]) => {
  if (req.method === "POST" && parts.length === 1) {
    const item = await req.json();
    if (!item.name || !item.email || !item.whatsapp) {
      return json({ error: "Missing required fields" }, { status: 400 });
    }
    const id = item.id || `sub_${Date.now()}`;
    const { error } = await supabaseAdmin.from("submissions").insert([mapSubmissionToDb({ ...item, id })]);
    if (error) return json({ error: "Failed to save submission" }, { status: 500 });
    return json({ success: true, id });
  }

  const auth = requireAuth(req);
  if (auth.error) return auth.error;

  if (req.method === "GET" && parts.length === 1) {
    return json(await readArray("submissions", mapSubmissionToJs, { column: "created_at", ascending: false }));
  }

  const id = parts[1];
  if (req.method === "PUT" && id && parts[2] === "status") {
    const { status } = await req.json();
    if (!status) return json({ error: "Status is required" }, { status: 400 });
    const { error } = await supabaseAdmin.from("submissions").update({ status }).eq("id", id);
    if (error) return json({ error: "Failed to update status" }, { status: 500 });
    return json({ success: true });
  }

  if (req.method === "DELETE" && id) {
    const { error } = await supabaseAdmin.from("submissions").delete().eq("id", id);
    if (error) return json({ error: "Failed to delete submission" }, { status: 500 });
    return json({ success: true });
  }

  return json({ error: "Method not allowed" }, { status: 405 });
};

const handleUpload = async (req: Request) => {
  const auth = requireAuth(req);
  if (auth.error) return auth.error;
  if (req.method !== "POST") return json({ error: "Method not allowed" }, { status: 405 });

  const { fileName, fileType, base64Data } = await req.json();
  if (!base64Data) return json({ error: "Base64 data is required" }, { status: 400 });

  const matches = base64Data.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.*)$/);
  const mimeType = matches?.[1] || fileType || "image/jpeg";
  const base64String = matches?.[2] || base64Data;
  const cleanFileName = (fileName || `upload_${Date.now()}`).replace(/[^a-zA-Z0-9._-]/g, "_");
  const pathName = `${Date.now()}_${cleanFileName}`;
  const bucketName = "uploads";

  await supabase.storage.createBucket(bucketName, { public: true }).catch(() => undefined);
  const { error } = await supabase.storage.from(bucketName).upload(pathName, Buffer.from(base64String, "base64"), {
    contentType: mimeType,
    upsert: true,
  });
  if (error) return json({ error: `Gagal upload ke Supabase Storage: ${error.message}` }, { status: 500 });

  return json({ url: `/api/storage/uploads/${encodeURIComponent(pathName)}` });
};

export default async (req: Request) => {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  const resource = parts[0];

  try {
    if (!resource) return notFound();
    if (resource === "health") return json({ status: "ok", provider: "supabase" });
    if (resource === "db-status") return json({ status: "connected", tablesMissing: false });
    if (resource === "login") return handleLogin(req);
    if (resource === "seo") return handleSeo(req);
    if (resource === "page-content") return handlePageContent(req);
    if (resource === "media") return handleMedia(req, parts[1]);
    if (resource === "submissions") return handleSubmissions(req, parts);
    if (resource === "upload") return handleUpload(req);

    if (resource === "storage" && parts[1] === "uploads" && parts[2]) {
      const fileName = parts[2].replace(/[^a-zA-Z0-9._-]/g, "");
      if (!fileName) return json({ error: "Invalid file name" }, { status: 400 });
      return Response.redirect(`${process.env.SUPABASE_URL}/storage/v1/object/public/uploads/${encodeURIComponent(fileName)}`, 302);
    }

    if (resource in routeConfig) {
      return handleCollection(req, resource as keyof typeof routeConfig);
    }

    return notFound();
  } catch (error: any) {
    console.error("[api] Unhandled error:", error?.message || error);
    return json({ error: "Internal server error" }, { status: 500 });
  }
};

export const config = {
  path: "/api/*",
};

