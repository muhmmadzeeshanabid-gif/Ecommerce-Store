"use client";
import {useEffect,useState} from "react";
import { Film, Image, Moon, Palette, ShieldCheck, Store, Sun, Truck } from "lucide-react";
import MediaEditor from "./MediaEditor";
import {supabase} from "../supabase";

export const palette={Jade:"#087b66",Ocean:"#2463cf",Violet:"#7650cb",Rose:"#b23f66",Copper:"#aa5421"};
const stamp=t=>t?new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):"Never";
function profile(u){
 return {id:u.id,name:String(u.user_metadata?.full_name||u.user_metadata?.name||""),email:u.email,login:u.last_sign_in_at,created:u.created_at,provider:u.app_metadata?.provider};
}
export function useControls(){
 const [prefs,save]=useState({dark:false,color:"Jade",collapsed:false});
 const [mobile,drawer]=useState(false),[panel,pop]=useState(""),[session,sign]=useState(null),[adminUser,setAdminUser]=useState({name:"Nova Admin",email:"admin@gmail.com"});
 const [orders,setOrders]=useState([]),[liveOrders,setLiveOrders]=useState([]),[ordersAccess,setOrdersAccess]=useState("demo"),[seen,read]=useState(0),[clearedAt,setClearedAt]=useState(0);
 const update=patch=>save(prev=>{
   const next={...prev,...patch};
   try{localStorage.setItem("nt-display",JSON.stringify(next))}catch{}
   return next
 });
 useEffect(()=>{
   try{const p=JSON.parse(localStorage.getItem("nt-display"));if(p&&Object.hasOwn(palette,p.color))save(p)}catch{}
   const sub=supabase?.auth.onAuthStateChange((event,s)=>{sign(s)});
   function sync(){try{const rows=JSON.parse(localStorage.getItem("nova-orders")||"[]");setOrders(Array.isArray(rows)?rows.filter(r=>r?.createdAt):[])}catch{}}
   function escape(e){if(e.key==="Escape"){pop("");drawer(false)}}
   function close(e){if(!e.target.closest(".nt-tools"))pop("")}
   sync();window.addEventListener("storage",sync);window.addEventListener("focus",sync);
   document.addEventListener("keydown",escape);document.addEventListener("pointerdown",close);
   return ()=>{sub?.data.subscription.unsubscribe();window.removeEventListener("storage",sync);window.removeEventListener("focus",sync);document.removeEventListener("keydown",escape);document.removeEventListener("pointerdown",close)}
 },[]);
 const me=session?.user?profile(session.user):null;
 useEffect(()=>{
  let stop=false;
  function loadAdmin(){
   if(stop)return;
   fetch("/api/dashboard-auth",{method:"GET",credentials:"include",cache:"no-store"})
    .then(r=>r.ok?r.json():null)
    .then(d=>{if(!stop&&d?.admin)setAdminUser({name:d.admin.name||"Nova Admin",email:d.admin.email||"admin@gmail.com"})})
    .catch(()=>{});
  }
  loadAdmin();
  window.addEventListener("focus",loadAdmin);
  return ()=>{stop=true;window.removeEventListener("focus",loadAdmin)};
 },[]);
 useEffect(()=>{
  let stop=false;
  async function loadOrders(){
   if(stop||document.hidden)return;
   try{
    const headers=session?.access_token?{Authorization:"Bearer "+session.access_token}:{};
    const res=await fetch("/api/orders",{cache:"no-store",credentials:"include",headers});
    if(stop)return;
    if(res.ok){
     const data=await res.json();
     if(!stop){setLiveOrders(Array.isArray(data?.orders)?data.orders:[]);setOrdersAccess("live")}
    }else if(res.status===403||res.status===401){
     if(!stop)setOrdersAccess("demo");
    }
   }catch{}
  }
  loadOrders();
  const id=setInterval(loadOrders,8000);
  window.addEventListener("focus",loadOrders);
  return ()=>{stop=true;clearInterval(id);window.removeEventListener("focus",loadOrders)};
 },[session?.access_token]);
 const key="nt-read-"+(me?.id||"guest");
 const clearKey="nt-clear-"+(me?.id||"guest");
 useEffect(()=>{
  try{read(Number(localStorage.getItem(key))||0)}catch{read(0)}
  try{setClearedAt(Number(localStorage.getItem(clearKey))||0)}catch{setClearedAt(0)}
 },[key,clearKey]);
 const rawEvents=(ordersAccess==="live"
  ? liveOrders.map(o=>({
     id:o.id,
     type:"order",
     title:`New Order #${o.id}`,
     detail:`${o.customer_name}${o.city?" · "+o.city:""}${o.phone?" · "+o.phone:""}`,
     amount:`Rs. ${Number(o.total||0).toLocaleString("en-US")}`,
     meta:`${(Array.isArray(o.lines)?o.lines.reduce((n,l)=>n+Number(l.q||1),0):1)} item(s) · ${o.payment_method||"COD"}`,
     time:Date.parse(o.created_at)||Date.now(),
     orderId:o.id
   }))
  : orders.map(o=>{
     const sub=(Array.isArray(o.lines)?o.lines:[]).reduce((s,l)=>s+Number(l.price||0)*Number(l.q||1),0);
     const tot=sub+(sub>5000?0:250);
     return {
      id:o.id,
      type:"order",
      title:`New Order #${o.id}`,
      detail:`${o.customer||"Store Customer"}${o.city?" · "+o.city:""}${o.phone?" · "+o.phone:""}`,
      amount:`Rs. ${tot.toLocaleString("en-US")}`,
      meta:`${(Array.isArray(o.lines)?o.lines.reduce((n,l)=>n+Number(l.q||1),0):1)} item(s) · ${o.payment||"COD"}`,
      time:Number(o.createdAt)||Date.now(),
      orderId:o.id
     };
   })
 );
 const events=rawEvents.filter(e=>e.time>clearedAt).sort((a,b)=>b.time-a.time);
 function toggle(){if(matchMedia("(max-width:1050px)").matches)drawer(x=>!x);else update({collapsed:!prefs.collapsed});pop("")}
 return {
  prefs,update,session,me,adminUser,setAdminUser,panel,pop,mobile,drawer,toggle,events,seen,orders,setOrders,liveOrders,setLiveOrders,ordersAccess,
  mark(){const now=Date.now();read(now);try{localStorage.setItem(key,String(now))}catch{}},
  clearAll(){const now=Date.now();setClearedAt(now);read(now);try{localStorage.setItem(clearKey,String(now));localStorage.setItem(key,String(now))}catch{}}
 }
}
export function Tools({ui,Icon,go}){
 const {adminUser,panel,pop,prefs,update,events,seen,mark,clearAll}=ui;
 const unread=events.filter(x=>x.time>seen).length;
 const flip=name=>pop(panel===name?"":name);
 const adminName=adminUser?.name||"Nova Admin";
 const adminEmail=adminUser?.email||"admin@gmail.com";
 const parts=adminName.trim().split(/\s+/);
 const initials=((parts[0]?.[0]||"")+(parts[1]?.[0]||parts[0]?.[1]||"")).toUpperCase()||"NA";
 return <div className="nt-tools">
  <button aria-label="Toggle dark mode" aria-pressed={prefs.dark} onClick={()=>update({dark:!prefs.dark})}><Icon name={prefs.dark?"Sun":"Moon"}/></button>
  <button className="nt-bell-btn" aria-label={"Notifications, "+unread+" unread"} aria-expanded={panel==="Alerts"} onClick={()=>flip("Alerts")}>
   <Icon name="Bell"/>
   {unread>0&&<span className="nt-bell-count">{unread>9?"9+":unread}</span>}
  </button>
  <button className="nt-avatar" aria-label="Profile" aria-expanded={panel==="Profile"} onClick={()=>flip("Profile")}>{initials}</button>
  {panel&&<div className={"nt-pop nt-panel"+(panel==="Profile"?" nt-pop-sm":"")}>{panel==="Alerts"?<div className="nt-notif-card">
   <div className="nt-notif-head">
    <div>
     <b>Notifications {unread>0&&<span className="nt-notif-pill">{unread} new</span>}</b>
     <small>{ui.ordersAccess==="live"?"Live store orders from Supabase":"Store orders & live checkout alerts"}</small>
    </div>
    {events.length>0&&<div className="nt-notif-btns">
     {unread>0&&<button type="button" onClick={mark}>Mark read</button>}
     <button type="button" className="nt-clear-btn" onClick={clearAll}>Clear all</button>
    </div>}
   </div>
   {!events.length?<div className="nt-notif-empty">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 17h16l-2-4V9a6 6 0 0 0-12 0v4z M10 20q2 3 4 0"/></svg>
    <span>No new notifications</span>
    <small>New customer orders will appear here automatically.</small>
   </div>:<div className="nt-notif-list">
    {events.map((e,i)=><button type="button" className={"nt-notif-item"+(e.time>seen?" unread":"")} key={e.id||i} onClick={()=>{mark();go("Orders");pop("")}}>
     <span className="nt-notif-ico" aria-hidden="true"><Icon name="Orders"/></span>
     <div className="nt-notif-body">
      <div className="nt-notif-top"><b>{e.title}</b>{e.amount&&<span className="nt-notif-amt">{e.amount}</span>}</div>
      {e.detail&&<div className="nt-notif-sub">{e.detail}</div>}
      <div className="nt-notif-meta">{e.meta?e.meta+" · ":""}{stamp(e.time)}</div>
     </div>
    </button>)}
   </div>}
  </div>:<div className="nt-prof-card">
   <div className="nt-prof-head">
    <div className="nt-prof-avatar">{initials}</div>
    <div className="nt-prof-info">
     <b>{adminName}</b>
     {adminEmail&&<small>{adminEmail}</small>}
    </div>
   </div>
   <div className="nt-prof-menu">
    <button type="button" onClick={()=>go("Settings")}><Icon name="Settings"/><span>Settings</span></button>
   </div>
   <div className="nt-prof-foot">
    {ui.exitPreview?<button type="button" className="nt-logout-btn" onClick={ui.exitPreview}>
     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
     <span>Logout</span>
    </button>:me?<button type="button" className="nt-logout-btn" onClick={async()=>{await supabase.auth.signOut();pop("")}}>
     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
     <span>Logout</span>
    </button>:null}
   </div>
  </div>}</div>}
 </div>
}
function SettingBlock({title,children}){
 return <div className="nt-panel studio-block"><b>{title}</b>{children}</div>
}
export function Settings({ui}){
 const {prefs,update,session}=ui;
 const [tab,select]=useState(0);
 const [form,setForm]=useState({
  store_name:"Nova Textile",
  whatsapp:"+92 310 8289013",
  support_email:"support@novatextile.pk",
  business_hours:"Mon–Sat, 10am–5pm",
  announcement_enabled:true,
  announcement_text:"Complimentary shipping on orders above Rs. 5,000",
  delivery_fee:250,
  free_shipping_above:5000,
  delivery_eta:"3 to 7 working days",
  cod_enabled:true,
  jazzcash_enabled:false,
  jazzcash_number:"",
  jazzcash_name:"",
  card_enabled:false,
  admin_name:"Nova Admin",
  admin_email:"admin@gmail.com",
 });
 const [newPass,setNewPass]=useState(""),[confirmPass,setConfirmPass]=useState("");
 const [loaded,setLoaded]=useState(false),[busy,setBusy]=useState(false),[msg,setMsg]=useState(""),[err,setErr]=useState("");
 useEffect(()=>{
  let stop=false;
  fetch("/api/settings",{cache:"no-store"}).then(r=>r.json()).then(d=>{
   if(!stop&&d?.settings){setForm(prev=>({...prev,...d.settings}));setLoaded(true)}
  }).catch(()=>{if(!stop)setLoaded(true)});
  return ()=>{stop=true};
 },[]);
 const setField=(k,v)=>setForm(p=>({...p,[k]:v}));
 async function saveStoreSettings(e){
  e.preventDefault();
  setErr("");setMsg("");
  if(newPass){
   if(newPass.length<4)return setErr("New password must be at least 4 characters.");
   if(newPass!==confirmPass)return setErr("Passwords do not match.");
  }
  setBusy(true);
  try{
   const headers={"Content-Type":"application/json"};
   if(session?.access_token)headers.Authorization="Bearer "+session.access_token;
   const res=await fetch("/api/settings",{
    method:"PUT",
    credentials:"include",
    headers,
    body:JSON.stringify({...form,new_password:newPass||undefined})
   });
   const data=await res.json();
   if(!res.ok)throw new Error(data?.error||"Could not save settings.");
   if(data?.settings){
    setForm(data.settings);
    ui.setAdminUser?.({name:data.settings.admin_name||"Nova Admin",email:data.settings.admin_email||"admin@gmail.com"});
   }
   setNewPass("");setConfirmPass("");
   setMsg("Settings saved & synced to live website ✓");
  }catch(e){setErr(e.message||"Save failed.")}finally{setBusy(false)}
 }
 const tabList=[
  {label:"Hero Slider",icon:<Image size={15} strokeWidth={2}/>},
  {label:"Shop the Look",icon:<Film size={15} strokeWidth={2}/>},
  {label:"Store Details",icon:<Store size={15} strokeWidth={2}/>},
  {label:"Checkout",icon:<Truck size={15} strokeWidth={2}/>},
  {label:"Appearance",icon:<Palette size={15} strokeWidth={2}/>},
  {label:"Account",icon:<ShieldCheck size={15} strokeWidth={2}/>},
 ];
 return <div className="studio">
  <div className="studio-tabs">{tabList.map((t,i)=><button key={t.label} type="button" aria-pressed={tab===i} onClick={()=>select(i)}>{t.icon}<span>{t.label}</span></button>)}</div>
  <MediaEditor ui={ui} tab={tab}/>
  <form className="nt-settings-grid" hidden={tab<2} onSubmit={saveStoreSettings}>
  <div hidden={tab!==2} className="studio-pair">
  <SettingBlock title="Store Info & WhatsApp">
   <div className="nt-set-form">
    <label>Store Name<input type="text" value={form.store_name} onChange={e=>setField("store_name",e.target.value)}/></label>
    <label>WhatsApp / Phone<input type="text" value={form.whatsapp} onChange={e=>setField("whatsapp",e.target.value)} placeholder="+92 310 8289013"/></label>
    <label>Support Email<input type="email" value={form.support_email} onChange={e=>setField("support_email",e.target.value)} placeholder="support@novatextile.pk"/></label>
    <label>Business Hours<input type="text" value={form.business_hours} onChange={e=>setField("business_hours",e.target.value)} placeholder="Mon–Sat, 10am–5pm"/></label>
   </div>
  </SettingBlock>

  <SettingBlock title="Top Announcement Bar">
   <div className="nt-set-form">
    <div className="nt-toggle-row">
     <div><b>Show Announcement Bar</b><small style={{display:"block"}}>Turn off to hide the top ribbon</small></div>
     <input type="checkbox" checked={!!form.announcement_enabled} onChange={e=>setField("announcement_enabled",e.target.checked)}/>
    </div>
    <label className="wide">Announcement Text<input type="text" value={form.announcement_text} onChange={e=>setField("announcement_text",e.target.value)} placeholder="Complimentary shipping on orders above Rs. 5,000"/></label>
   </div>
  </SettingBlock>

  </div><div hidden={tab!==3} className="studio-pair">
  <SettingBlock title="Shipping & Delivery Rules">
   <div className="nt-set-form">
    <label>Standard Delivery Fee (PKR)<input type="number" min={0} value={form.delivery_fee} onChange={e=>setField("delivery_fee",Number(e.target.value))}/></label>
    <label>Free Delivery Above (PKR)<input type="number" min={0} value={form.free_shipping_above} onChange={e=>setField("free_shipping_above",Number(e.target.value))}/></label>
    <label className="wide">Delivery Timeframe Text<input type="text" value={form.delivery_eta} onChange={e=>setField("delivery_eta",e.target.value)} placeholder="3 to 7 working days"/></label>
   </div>
  </SettingBlock>

  <SettingBlock title="Payment Methods">
   <div className="nt-set-form">
    <div className="nt-toggle-row">
     <div><b>Cash on Delivery (COD)</b><small style={{display:"block"}}>Standard nationwide COD checkout</small></div>
     <input type="checkbox" checked={!!form.cod_enabled} onChange={e=>setField("cod_enabled",e.target.checked)}/>
    </div>
    <div className="nt-toggle-row">
     <div><b>JazzCash Transfer</b><small style={{display:"block"}}>Personal JazzCash transfer with 0% gateway fee &amp; TID verification</small></div>
     <input type="checkbox" checked={!!form.jazzcash_enabled} onChange={e=>setField("jazzcash_enabled",e.target.checked)}/>
    </div>
    {form.jazzcash_enabled&&<>
     <label>JazzCash Number<input type="text" value={form.jazzcash_number} onChange={e=>setField("jazzcash_number",e.target.value)} placeholder="0300 1234567"/></label>
     <label>JazzCash Account Name<input type="text" value={form.jazzcash_name} onChange={e=>setField("jazzcash_name",e.target.value)} placeholder="Account holder name"/></label>
    </>}
   </div>
  </SettingBlock>

  </div>
  <div hidden={tab!==5}><SettingBlock title="Admin Account &amp; Security">
   <small>Update your dashboard display name, login email, and password</small>
   <div className="nt-set-form">
    <label>Admin Name<input type="text" value={form.admin_name} onChange={e=>setField("admin_name",e.target.value)} placeholder="Nova Admin"/></label>
    <label>Admin Login Email<input type="email" value={form.admin_email} onChange={e=>setField("admin_email",e.target.value)} placeholder="admin@gmail.com"/></label>
    <label>New Password<input type="password" autoComplete="new-password" value={newPass} onChange={e=>setNewPass(e.target.value)} placeholder="Leave blank to keep current"/></label>
    <label>Confirm New Password<input type="password" autoComplete="new-password" value={confirmPass} onChange={e=>setConfirmPass(e.target.value)} placeholder="Re-enter new password"/></label>
   </div>
  </SettingBlock></div>
  <div hidden={tab===4}><div className="nt-save-bar" style={{marginTop:"2px"}}>
   <button type="submit" className="nt-dark" disabled={busy||!loaded}>{busy?"Saving…":"Save Settings"}</button>
   {msg&&<span style={{color:"#087b66",fontWeight:600,fontSize:"12.5px"}}>{msg}</span>}
   {err&&<span role="alert" style={{color:"#dc5151",fontWeight:600,fontSize:"12.5px"}}>{err}</span>}
  </div>

  </div>
  <div hidden={tab!==4}><SettingBlock title="Dashboard Appearance">
   <div className="nt-settings" style={{paddingTop:"12px"}}>
    <div className="nt-note" style={{borderTop:0,paddingTop:0}}>Theme<div className="nt-theme-btns">{[{name:"Light",icon:<Sun size={15} strokeWidth={2}/>},{name:"Dark",icon:<Moon size={15} strokeWidth={2}/>}].map((t,i)=><button type="button" key={t.name} aria-pressed={prefs.dark===!!i} onClick={()=>update({dark:!!i})}>{t.icon}<span>{t.name}</span></button>)}</div></div>
    <div className="nt-note">Accent colour<div>{Object.entries(palette).map(([name,color])=><button type="button" aria-pressed={prefs.color===name} key={name} onClick={()=>update({color:name})}><i style={{background:color}}/>{name}</button>)}</div></div>
    <button type="button" className="nt-dark" style={{padding:"9px 16px",borderRadius:"8px"}} onClick={()=>update({dark:false,color:"Jade",collapsed:false})}>Restore defaults</button>
   </div>
  </SettingBlock>
 </div></form></div>
}
export function Users({ui}){
 const {session,me}=ui;
 const [page,set]=useState(1),[result,show]=useState(null),[query,search]=useState(""),[provFilter,setProvFilter]=useState("All");
 useEffect(()=>{
  if(!session)return;
  const controller=new AbortController();
  show(null);
  fetch("/dashboard/users?page="+page,{signal:controller.signal,cache:"no-store",headers:{Authorization:"Bearer "+session.access_token}})
   .then(async r=>r.ok?r.json():{status:r.status}).then(data=>{if(!controller.signal.aborted)show(data)})
   .catch(()=>{if(!controller.signal.aborted)show({status:502})});
  return ()=>controller.abort();
 },[session,page]);
 const allRows=(result?.users||[me]).filter(Boolean);
 const rows=allRows.filter(u=>{
  const prov=String(u.provider||"email").toLowerCase();
  const matchProv=provFilter==="All"||prov===provFilter.toLowerCase();
  return matchProv&&[u.name,u.email,u.provider].join(" ").toLowerCase().includes(query.trim().toLowerCase());
 });
 const googleCount=rows.filter(u=>String(u.provider||"").toLowerCase()==="google").length;
 const emailCount=Math.max(0,rows.length-googleCount);
 const getInitials=u=>{
  const parts=String(u.name||u.email||"U").trim().split(/\s+/);
  return ((parts[0]?.[0]||"")+(parts[1]?.[0]||parts[0]?.[1]||"")).toUpperCase()||"U";
 };
 return <>
 <div className="nt-inv-toolbar">
  <div className="nt-actions">
   <label><input type="search" placeholder="Search users by name or email..." value={query} onChange={e=>search(e.target.value)}/></label>
   <select aria-label="Filter provider" value={provFilter} onChange={e=>setProvFilter(e.target.value)}>
    <option value="All">All providers</option>
    <option value="google">Google</option>
    <option value="email">Email</option>
   </select>
  </div>
 </div>
 <div className="nt-cust-summary">
  <div className="nt-cust-kpi"><small>Total Users</small><b>{rows.length}</b></div>
  <div className="nt-cust-kpi"><small>Google Sign-in</small><b>{googleCount}</b></div>
  <div className="nt-cust-kpi"><small>Email Accounts</small><b>{emailCount}</b></div>
 </div>
 <div className="nt-panel">
  <div className="nt-flex" style={{marginBottom:"10px"}}>
   <div>
    <b>{result?.users?"Registered Store Accounts":"Connected Account"}</b>
    {!me?null:!result?<small style={{display:"block"}}>Syncing directory…</small>:result.status===503?<small style={{display:"block"}}>Showing your signed-in account</small>:result.status===403?<small style={{display:"block"}}>Showing your signed-in account</small>:result.status?<small style={{display:"block"}}>Showing your signed-in account</small>:<small style={{display:"block"}}>Live storefront user directory</small>}
   </div>
  </div>
  {!me?<div style={{padding:"14px 0",color:"var(--muted)"}}>Sign in using the account icon on the <a className="nt-link" href="/">storefront ↗</a> to view account access.</div>:<>
   {rows.length>0&&<div className="nt-user-head"><span>User</span><span>Provider</span><span>Joined</span><span>Last Sign-in</span></div>}
   {rows.map(u=>{
    const prov=String(u.provider||"email").toLowerCase();
    return <div className="nt-user-row" key={u.id}>
     <div className="nt-cust-person">
      <span className="nt-cust-avatar" aria-hidden="true">{getInitials(u)}</span>
      <div className="nt-cust-name">
       <b>{String(u.name||"Member")}</b>
       <small>{u.email||"—"}</small>
      </div>
     </div>
     <div><span className={"nt-provider-pill "+(prov==="google"?"is-google":"")}>{prov==="google"?"Google":"Email"}</span></div>
     <div className="nt-user-date"><small>Joined</small><span>{stamp(u.created)||"—"}</span></div>
     <div className="nt-user-date"><small>Last sign-in</small><span>{stamp(u.login)||"—"}</span></div>
    </div>;
   })}
   {!rows.length&&<div className="nt-empty" style={{display:"block"}}>No matching accounts found</div>}
   {result?.users&&(page>1||result.next)&&<div className="nt-pagination">
    <small>Page {page}</small>
    <div className="nt-page-btns">
     <button type="button" disabled={page===1} onClick={()=>set(page-1)}>← Previous</button>
     <button type="button" disabled={!result.next} onClick={()=>set(page+1)}>Next →</button>
    </div>
   </div>}
  </>}
 </div>
 </>;
}
