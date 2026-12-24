import crypto from "crypto";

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

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (email !== "admin@gmail.com" || password !== "1234") {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }
  const token = signAdminToken();
  return Response.json(
    { ok: true },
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
