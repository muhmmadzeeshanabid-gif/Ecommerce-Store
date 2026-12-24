import { createClient } from "@supabase/supabase-js";
import { hasValidAdminCookie } from "../dashboard-auth/route";

const ADMIN_RPC_SECRET = process.env.NOVA_ADMIN_RPC_SECRET || "nt-srv-2026-x9k4m2";

function getAnonClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function PUT(request) {
  if (!hasValidAdminCookie(request)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = getAnonClient();
  if (!db) {
    return Response.json({ error: "Supabase not configured" }, { status: 503 });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const section = String(body.section || "");
  if (!["hero", "looks"].includes(section) || !Array.isArray(body.entries)) {
    return Response.json({ error: "Invalid media payload" }, { status: 400 });
  }
  const revision = body.revision || crypto.randomUUID();
  const { data, error } = await db.rpc("nova_admin_save_media", {
    p_secret: ADMIN_RPC_SECRET,
    p_section: section,
    p_entries: body.entries,
    p_revision: revision,
  });
  if (error) {
    return Response.json({ error: error.message || "Could not publish media" }, { status: 500 });
  }
  return Response.json({ ok: true, media: data }, { status: 200 });
}
