import { createClient } from "@supabase/supabase-js";

export async function GET(request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const admin = process.env.NOVA_ADMIN_USER_ID;
  const reply = (body,status=200) => Response.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
  const token = request.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token) return reply({},401);
  if (!url || !admin || !key) return reply({},503);
  const db = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error} = await db.auth.getUser(token);
  if (error || !data.user) return reply({},401);
  if (data.user.id !== admin) return reply({},403);
  const page = Number(new URL(request.url).searchParams.get("page") || 1);
  if (!Number.isSafeInteger(page) || page<1) return reply({},400);
  const result = await db.auth.admin.listUsers({page,perPage:50});
  if (result.error) return reply({},502);
  return reply({next:!!result.data.nextPage,users:result.data.users.map(u=>({
    id:u.id,name:u.user_metadata?.full_name||u.user_metadata?.name||"",email:u.email,
    login:u.last_sign_in_at,created:u.created_at,provider:u.app_metadata?.provider
  }))});
}
