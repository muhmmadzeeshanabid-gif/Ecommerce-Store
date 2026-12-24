import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";
import { hasValidAdminCookie } from "../dashboard-auth/route";

const VALID_STATUSES = [
  "accepted",
  "processing",
  "dispatched",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const ID_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(len = 2) {
  const bytes = crypto.randomBytes(len);
  let out = "";
  for (let i = 0; i < len; i++) out += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  return out;
}

function makeTrackingId(name, city, phone, suffixLen = 2) {
  const n = String(name || "").replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 2).padEnd(2, "X");
  const c = String(city || "").replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 2).padEnd(2, "X");
  const p = String(phone || "").replace(/\D/g, "").slice(-2).padStart(2, "0");
  return `NT-${n}${c}-${p}${randomCode(suffixLen)}`;
}

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });

function getClients() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const opts = { auth: { persistSession: false, autoRefreshToken: false } };
  return {
    url,
    service: url && serviceKey ? createClient(url, serviceKey, opts) : null,
    anon: url && anonKey ? createClient(url, anonKey, opts) : null,
  };
}

const ADMIN_RPC_SECRET = "nt-srv-2026-x9k4m2";

async function verifyAdmin(request, service) {
  if (hasValidAdminCookie(request)) return { ok: true, user: { id: "dashboard-admin" } };
  const token = request.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return { ok: false, status: 401 };
  if (!service) return { ok: false, status: 401 };
  const { data, error } = await service.auth.getUser(token);
  if (error || !data?.user) return { ok: false, status: 401 };
  const adminEnv = process.env.NOVA_ADMIN_USER_ID;
  if (adminEnv && data.user.id === adminEnv) return { ok: true, user: data.user };
  const { data: row } = await service
    .from("nova_admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (row) return { ok: true, user: data.user };
  return { ok: false, status: 403 };
}

export async function GET(request) {
  const { service, anon } = getClients();
  const { searchParams } = new URL(request.url);
  const idsParam = searchParams.get("ids");

  // Public customer tracking by Order ID(s)
  if (idsParam !== null) {
    const ids = idsParam
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter((s) => /^NT-[A-Z0-9-]{4,20}$/.test(s))
      .slice(0, 30);
    if (!ids.length) return reply({ orders: [] });
    const db = service || anon;
    if (!db) return reply({ orders: [] }, 503);
    const { data, error } = await db.rpc("nova_track_orders", { order_ids: ids });
    if (error) return reply({ error: error.message }, 502);
    return reply({ orders: data || [] });
  }

  // Admin: fetch all real orders
  const auth = await verifyAdmin(request, service);
  if (!auth.ok) return reply({ error: "Unauthorized" }, auth.status);
  const db = service || anon;
  if (!db) return reply({ error: "Database not configured" }, 503);
  if (service) {
    const { data, error } = await service
      .from("nova_orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) return reply({ error: error.message }, 502);
    return reply({ orders: data || [] });
  }
  const { data, error } = await anon.rpc("nova_admin_orders", { admin_secret: ADMIN_RPC_SECRET });
  if (error) return reply({ error: error.message }, 502);
  return reply({ orders: data || [] });
}

export async function POST(request) {
  const { service, anon } = getClients();
  const db = service || anon;
  if (!db) return reply({ error: "Database not configured" }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return reply({ error: "Invalid JSON" }, 400);
  }

  const customer_name = String(body.customer_name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  const address = String(body.address || "").trim();
  const city = String(body.city || "").trim();
  const province = String(body.province || "").trim();
  const postal_code = String(body.postal_code || "").trim();
  const payment_method = String(body.payment_method || "Cash on Delivery (COD)").trim();
  const lines = Array.isArray(body.lines) ? body.lines : [];

  if (customer_name.length < 2 || !phone || !address || !city || !lines.length) {
    return reply({ error: "Missing required order details" }, 400);
  }

  const cleanLines = lines.map((l) => ({
    name: String(l.name || "").slice(0, 120),
    variant: String(l.variant || "").slice(0, 120),
    price: Math.max(0, Math.round(Number(l.price) || 0)),
    q: Math.max(1, Math.min(99, Math.round(Number(l.q) || 1))),
  }));
  const subtotal = cleanLines.reduce((sum, l) => sum + l.price * l.q, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;
  const nowIso = new Date().toISOString();

  // Generate a short, guaranteed-unique tracking ID mixing Name + City + Phone + random code
  let savedRow = null;
  let lastError = null;
  for (let attempt = 0; attempt < 10; attempt++) {
    const id = makeTrackingId(customer_name, city, phone, attempt < 5 ? 2 : 3);
    const row = {
      id,
      customer_name,
      phone,
      email,
      address,
      city,
      province,
      postal_code,
      payment_method,
      lines: cleanLines,
      subtotal,
      shipping,
      total,
      status: "accepted",
      status_history: [{ status: "accepted", at: nowIso }],
      user_id: body.user_id || null,
      created_at: nowIso,
      updated_at: nowIso,
    };
    const { error } = await db.from("nova_orders").insert(row);
    if (!error) {
      savedRow = row;
      break;
    }
    lastError = error;
    // Retry only on unique primary-key collision (Postgres code 23505)
    if (error.code !== "23505") break;
  }

  if (!savedRow) return reply({ error: lastError?.message || "Could not create order" }, 502);
  return reply({ order: savedRow }, 201);
}

export async function PATCH(request) {
  const { service, anon } = getClients();
  const auth = await verifyAdmin(request, service);
  if (!auth.ok) return reply({ error: "Unauthorized" }, auth.status);

  let body;
  try {
    body = await request.json();
  } catch {
    return reply({ error: "Invalid JSON" }, 400);
  }

  const id = String(body.id || "").trim().toUpperCase();
  const status = String(body.status || "").trim().toLowerCase();
  if (!id || !VALID_STATUSES.includes(status)) {
    return reply({ error: "Invalid order ID or status" }, 400);
  }

  if (service) {
    const { data: existing, error: fetchErr } = await service
      .from("nova_orders")
      .select("status_history")
      .eq("id", id)
      .maybeSingle();
    if (fetchErr || !existing) return reply({ error: "Order not found" }, 404);

    const nowIso = new Date().toISOString();
    const prevHistory = Array.isArray(existing.status_history) ? existing.status_history : [];
    const nextHistory = [
      ...prevHistory.filter((h) => h?.status !== status),
      { status, at: nowIso },
    ];

    const { data, error } = await service
      .from("nova_orders")
      .update({ status, status_history: nextHistory, updated_at: nowIso })
      .eq("id", id)
      .select("*")
      .single();
    if (error) return reply({ error: error.message }, 502);
    return reply({ order: data });
  }

  if (!anon) return reply({ error: "Database not configured" }, 503);
  const { data, error } = await anon.rpc("nova_admin_set_order_status", {
    admin_secret: ADMIN_RPC_SECRET,
    target_id: id,
    new_status: status,
  });
  if (error) return reply({ error: error.message }, 502);
  const updated = Array.isArray(data) ? data[0] : data;
  if (!updated) return reply({ error: "Order not found" }, 404);
  return reply({ order: updated });
}
