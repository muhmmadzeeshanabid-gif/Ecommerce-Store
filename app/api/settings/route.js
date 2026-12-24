import { createClient } from "@supabase/supabase-js";
import { hasValidAdminCookie } from "../dashboard-auth/route";

export const DEFAULT_SETTINGS = {
  store_name: "Nova Textile",
  whatsapp: "+92 310 8289013",
  support_email: "support@novatextile.pk",
  business_hours: "Mon–Sat, 10am–5pm",
  announcement_enabled: true,
  announcement_text: "Complimentary shipping on orders above Rs. 5,000",
  delivery_fee: 250,
  free_shipping_above: 5000,
  delivery_eta: "3 to 7 working days",
  cod_enabled: true,
  jazzcash_enabled: false,
  jazzcash_number: "",
  jazzcash_name: "",
  card_enabled: true,
};

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });

function getClients() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const opts = { auth: { persistSession: false, autoRefreshToken: false } };
  return {
    service: url && serviceKey ? createClient(url, serviceKey, opts) : null,
    anon: url && anonKey ? createClient(url, anonKey, opts) : null,
  };
}

async function verifyAdmin(request, service) {
  if (!service) return { ok: false, status: 503 };
  if (hasValidAdminCookie(request)) return { ok: true, user: { id: "dashboard-admin" } };
  const token = request.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return { ok: false, status: 401 };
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

const SETTINGS_ROW_ID = 99999;

export async function GET() {
  const { service } = getClients();
  if (!service) return reply({ settings: DEFAULT_SETTINGS });
  const { data, error } = await service
    .from("nova_products")
    .select("data, updated_at")
    .eq("id", SETTINGS_ROW_ID)
    .maybeSingle();
  if (error || !data?.data) return reply({ settings: DEFAULT_SETTINGS });
  const { _type, ...saved } = data.data;
  return reply({
    settings: { ...DEFAULT_SETTINGS, ...saved },
    updated_at: data.updated_at || null,
  });
}

export async function PUT(request) {
  const { service } = getClients();
  const auth = await verifyAdmin(request, service);
  if (!auth.ok) return reply({ error: "Unauthorized" }, auth.status);

  let body;
  try {
    body = await request.json();
  } catch {
    return reply({ error: "Invalid JSON" }, 400);
  }

  const next = {
    store_name: String(body.store_name || DEFAULT_SETTINGS.store_name).trim().slice(0, 80),
    whatsapp: String(body.whatsapp || DEFAULT_SETTINGS.whatsapp).trim().slice(0, 30),
    support_email: String(body.support_email || DEFAULT_SETTINGS.support_email).trim().slice(0, 120),
    business_hours: String(body.business_hours || DEFAULT_SETTINGS.business_hours).trim().slice(0, 80),
    announcement_enabled: Boolean(body.announcement_enabled),
    announcement_text: String(body.announcement_text || "").trim().slice(0, 200),
    delivery_fee: Math.max(0, Math.min(10000, Math.round(Number(body.delivery_fee) || 0))),
    free_shipping_above: Math.max(0, Math.min(500000, Math.round(Number(body.free_shipping_above) || 0))),
    delivery_eta: String(body.delivery_eta || DEFAULT_SETTINGS.delivery_eta).trim().slice(0, 80),
    cod_enabled: Boolean(body.cod_enabled),
    jazzcash_enabled: Boolean(body.jazzcash_enabled),
    jazzcash_number: String(body.jazzcash_number || "").trim().slice(0, 30),
    jazzcash_name: String(body.jazzcash_name || "").trim().slice(0, 80),
    card_enabled: Boolean(body.card_enabled),
  };
  if (!next.cod_enabled && !next.jazzcash_enabled && !next.card_enabled) {
    next.cod_enabled = true;
  }

  const nowIso = new Date().toISOString();
  const { error } = await service
    .from("nova_products")
    .upsert({
      id: SETTINGS_ROW_ID,
      state: "draft",
      data: { _type: "nova_settings", ...next },
      updated_at: nowIso,
    });
  if (error) return reply({ error: error.message }, 502);
  return reply({ settings: next, updated_at: nowIso });
}
