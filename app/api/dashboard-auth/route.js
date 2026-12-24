import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

const COOKIE_NAME = "nt_admin_session";

function getSecret() {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    "nova-textile-admin-fallback-secret"
  );
}

export function signAdminToken() {
  const payload = "nova-admin-v1";
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function hasValidAdminCookie(request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const val = decodeURIComponent(match[1]);
  const expected = signAdminToken();
  if (val.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(val), Buffer.from(expected));
}

async function getStoredAdminCreds() {
  const fallback = { email: "admin@gmail.com", password: "1234", name: "Nova Admin" };
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return fallback;
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data } = await db.rpc("nova_get_settings");
    if (data && typeof data === "object") {
      return {
        email: String(data.admin_email || fallback.email).trim().toLowerCase(),
        password: String(data.admin_password || fallback.password),
        name: String(data.admin_name || fallback.name),
      };
    }
  } catch {}
  return fallback;
}

export async function GET(request) {
  const authenticated = hasValidAdminCookie(request);
  if (!authenticated) {
    return Response.json(
      { authenticated: false },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  const creds = await getStoredAdminCreds();
  return Response.json(
    { authenticated: true, admin: { name: creds.name, email: creds.email } },
    { status: 200, headers: { "Cache-Control": "private, no-store" } }
  );
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const creds = await getStoredAdminCreds();
  const matchesStored = email === creds.email && password === creds.password;
  if (!matchesStored) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }
  const token = signAdminToken();
  return Response.json(
    { ok: true, admin: { name: creds.name, email: creds.email } },
    {
      status: 200,
      headers: {
        "Set-Cookie": `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`,
        "Cache-Control": "private, no-store",
      },
    }
  );
}

export async function DELETE() {
  return Response.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
        "Cache-Control": "private, no-store",
      },
    }
  );
}
