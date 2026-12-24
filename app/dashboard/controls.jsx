"use client";
import {useEffect,useState} from "react";
import {supabase} from "../supabase";

export const palette={Jade:"#087b66",Ocean:"#2463cf",Violet:"#7650cb",Rose:"#b23f66",Copper:"#aa5421"};
const stamp=t=>t?new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):"Never";
function profile(u){
 return {id:u.id,name:String(u.user_metadata?.full_name||u.user_metadata?.name||""),email:u.email,login:u.last_sign_in_at,created:u.created_at,provider:u.app_metadata?.provider};
}
export function useControls(){
 const [prefs,save]=useState({dark:false,color:"Jade",collapsed:false});
 const [mobile,drawer]=useState(false),[panel,pop]=useState(""),[session,sign]=useState(null);
 const [orders,setOrders]=useState([]),[liveOrders,setLiveOrders]=useState([]),[ordersAccess,setOrdersAccess]=useState("demo"),[seen,read]=useState(0);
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
  if(!session?.access_token){setLiveOrders([]);setOrdersAccess("demo");return}
  let stop=false;
  async function loadOrders(){
   if(stop||document.hidden)return;
   try{
    const res=await fetch("/api/orders",{cache:"no-store",headers:{Authorization:"Bearer "+session.access_token}});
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
  const id=setInterval(loadOrders,10000);
  window.addEventListener("focus",loadOrders);
  return ()=>{stop=true;clearInterval(id);window.removeEventListener("focus",loadOrders)};
 },[session?.access_token]);
 const key="nt-read-"+(me?.id||"guest");
 useEffect(()=>{try{read(Number(localStorage.getItem(key))||0)}catch{read(0)}},[key]);
 const events=(ordersAccess==="live"
  ? liveOrders.map(o=>({title:`New Order #${o.id} · ${o.customer_name} · Rs. ${Number(o.total||0).toLocaleString("en-US")}`,time:Date.parse(o.created_at)||Date.now(),orderId:o.id}))
  : orders.map(o=>({title:"Checkout "+String(o.id),time:Number(o.createdAt)}))
 );
 if(me?.login)events.push({title:"Account signed in",time:Date.parse(me.login)});
 events.sort((a,b)=>b.time-a.time);
 function toggle(){if(matchMedia("(max-width:1050px)").matches)drawer(x=>!x);else update({collapsed:!prefs.collapsed});pop("")}
 return {prefs,update,session,me,panel,pop,mobile,drawer,toggle,events,seen,liveOrders,setLiveOrders,ordersAccess,mark(){const now=Date.now();read(now);try{localStorage.setItem(key,String(now))}catch{}}}
}
export function Tools({ui,Icon,go}){
 const {me,panel,pop,prefs,update,events,seen,mark}=ui;
 const unread=events.filter(x=>x.time>seen).length;
 const flip=name=>pop(panel===name?"":name);
 return <div className="nt-tools">
  <button aria-label="Toggle dark mode" aria-pressed={prefs.dark} onClick={()=>update({dark:!prefs.dark})}><Icon name={prefs.dark?"Sun":"Moon"}/></button>
  <button aria-label={"Notifications, "+unread+" unread"} aria-expanded={panel==="Alerts"} onClick={()=>flip("Alerts")}><Icon name="Bell"/>{unread>0&&<i/>}</button>
  <button className="nt-avatar" aria-label="Profile" aria-expanded={panel==="Profile"} onClick={()=>flip("Profile")}>{me?(me.name||me.email||"U").slice(0,2).toUpperCase():<Icon name="Users"/>}</button>
  {panel&&<div className="nt-pop nt-panel">{panel==="Alerts"?<>
   <div className="nt-flex"><b>Notifications</b>{unread>0&&<button onClick={mark}>Mark all read</button>}</div>
   <small>{ui.ordersAccess==="live"?"Live incoming store orders & account activity":"Account activity and checkouts on this device"}</small>
   {!events.length&&<div className="nt-note">No notifications yet</div>}
   {events.map((e,i)=><div className="nt-note" key={i} style={e.orderId?{cursor:"pointer"}:undefined} onClick={e.orderId?()=>{go("Orders");pop("")}:undefined}>{e.time>seen&&"● "}{e.title}<small>{stamp(e.time)}</small></div>)}
  </>:<>
   <b>{me?.name|| (me?"My account":"Dashboard preview")}</b>
   <small>{me?.email||"Read only · Live changes disabled"}</small>
   <button onClick={()=>go("Users")}>Users</button><button onClick={()=>go("Settings")}>Settings</button>
   {ui.exitPreview?<button onClick={ui.exitPreview}>Sign out</button>:me?<button onClick={async()=>{await supabase.auth.signOut();pop("")}}>Sign out</button>:<a href="/">Open store ↗</a>}
  </>}</div>}
 </div>
}
function AccordionCard({title,subtitle,open,onToggle,children}){
 return <div className={"nt-panel nt-acc-card"+(open?" open":"")}>
  <button type="button" className="nt-acc-head" aria-expanded={open} onClick={onToggle}>
   <div><b>{title}</b><small>{subtitle}</small></div>
   <span className="nt-acc-chev" aria-hidden="true">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
   </span>
  </button>
  {open&&<div className="nt-acc-body">{children}</div>}
 </div>
}
export function Settings({ui}){
 const {prefs,update,session}=ui;
 const [openCards,setOpenCards]=useState({store:false,announcement:false,shipping:false,payments:false,appearance:false});
 const flipCard=k=>setOpenCards(p=>({...p,[k]:!p[k]}));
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
  card_enabled:true,
 });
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
  if(!session?.access_token){setErr("Sign in with an administrator account to save live store settings.");return}
  setBusy(true);setErr("");setMsg("");
  try{
   const res=await fetch("/api/settings",{
    method:"PUT",
    headers:{"Content-Type":"application/json",Authorization:"Bearer "+session.access_token},
    body:JSON.stringify(form)
   });
   const data=await res.json();
   if(!res.ok)throw new Error(data?.error||"Could not save settings.");
   if(data?.settings)setForm(data.settings);
   setMsg("Store settings saved & synced to live website ✓");
  }catch(e){setErr(e.message||"Save failed.")}finally{setBusy(false)}
 }
 const activePays=[form.cod_enabled&&"COD",form.jazzcash_enabled&&"JazzCash",form.card_enabled&&"Card"].filter(Boolean).join(" · ")||"COD";
 return <form className="nt-settings-grid" onSubmit={saveStoreSettings}>
  <AccordionCard title="Store Info & WhatsApp" subtitle={`${form.store_name} · ${form.whatsapp}`} open={openCards.store} onToggle={()=>flipCard("store")}>
   <div className="nt-set-form">
    <label>Store Name<input type="text" value={form.store_name} onChange={e=>setField("store_name",e.target.value)}/></label>
    <label>WhatsApp / Phone<input type="text" value={form.whatsapp} onChange={e=>setField("whatsapp",e.target.value)} placeholder="+92 310 8289013"/></label>
    <label>Support Email<input type="email" value={form.support_email} onChange={e=>setField("support_email",e.target.value)} placeholder="support@novatextile.pk"/></label>
    <label>Business Hours<input type="text" value={form.business_hours} onChange={e=>setField("business_hours",e.target.value)} placeholder="Mon–Sat, 10am–5pm"/></label>
   </div>
  </AccordionCard>

  <AccordionCard title="Top Announcement Bar" subtitle={form.announcement_enabled?`Active · ${form.announcement_text}`:"Hidden on storefront"} open={openCards.announcement} onToggle={()=>flipCard("announcement")}>
   <div className="nt-set-form">
    <div className="nt-toggle-row">
     <div><b>Show Announcement Bar</b><small style={{display:"block"}}>Turn off to hide the top ribbon</small></div>
     <input type="checkbox" checked={!!form.announcement_enabled} onChange={e=>setField("announcement_enabled",e.target.checked)}/>
    </div>
    <label className="wide">Announcement Text<input type="text" value={form.announcement_text} onChange={e=>setField("announcement_text",e.target.value)} placeholder="Complimentary shipping on orders above Rs. 5,000"/></label>
   </div>
  </AccordionCard>

  <AccordionCard title="Shipping & Delivery Rules" subtitle={`Rs. ${form.delivery_fee} fee · Free above Rs. ${Number(form.free_shipping_above||0).toLocaleString("en-US")} · ${form.delivery_eta}`} open={openCards.shipping} onToggle={()=>flipCard("shipping")}>
   <div className="nt-set-form">
    <label>Standard Delivery Fee (PKR)<input type="number" min={0} value={form.delivery_fee} onChange={e=>setField("delivery_fee",Number(e.target.value))}/></label>
    <label>Free Delivery Above (PKR)<input type="number" min={0} value={form.free_shipping_above} onChange={e=>setField("free_shipping_above",Number(e.target.value))}/></label>
    <label className="wide">Delivery Timeframe Text<input type="text" value={form.delivery_eta} onChange={e=>setField("delivery_eta",e.target.value)} placeholder="3 to 7 working days"/></label>
   </div>
  </AccordionCard>

  <AccordionCard title="Payment Methods" subtitle={`Enabled: ${activePays}`} open={openCards.payments} onToggle={()=>flipCard("payments")}>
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
    <div className="nt-toggle-row">
     <div><b>Credit / Debit Card</b><small style={{display:"block"}}>Visa / Mastercard option at checkout</small></div>
     <input type="checkbox" checked={!!form.card_enabled} onChange={e=>setField("card_enabled",e.target.checked)}/>
    </div>
   </div>
  </AccordionCard>

  <div className="nt-save-bar" style={{marginTop:"2px"}}>
   <button type="submit" className="nt-dark" disabled={busy||!loaded}>{busy?"Saving…":"Save Store Settings"}</button>
   {!session&&<small>Preview mode — sign in as admin to save changes.</small>}
   {msg&&<span style={{color:"#087b66",fontWeight:600,fontSize:"12.5px"}}>{msg}</span>}
   {err&&<span role="alert" style={{color:"#dc5151",fontWeight:600,fontSize:"12.5px"}}>{err}</span>}
  </div>

  <AccordionCard title="Dashboard Appearance" subtitle={`${prefs.dark?"Dark":"Light"} mode · ${prefs.color} accent`} open={openCards.appearance} onToggle={()=>flipCard("appearance")}>
   <div className="nt-settings" style={{paddingTop:"12px"}}>
    <div className="nt-note" style={{borderTop:0,paddingTop:0}}>Theme<div>{["Light","Dark"].map((name,i)=><button type="button" key={name} aria-pressed={prefs.dark===!!i} onClick={()=>update({dark:!!i})}>{name}</button>)}</div></div>
    <div className="nt-note">Accent colour<div>{Object.entries(palette).map(([name,color])=><button type="button" aria-pressed={prefs.color===name} key={name} onClick={()=>update({color:name})}><i style={{background:color}}/>{name}</button>)}</div></div>
    <button type="button" className="nt-dark" style={{padding:"9px 16px",borderRadius:"8px"}} onClick={()=>update({dark:false,color:"Jade",collapsed:false})}>Restore defaults</button>
   </div>
  </AccordionCard>
 </form>
}
export function Users({ui}){
 const {session,me}=ui;
 const [page,set]=useState(1),[result,show]=useState(null),[query,search]=useState("");
 useEffect(()=>{
  if(!session)return;
  const controller=new AbortController();
  show(null);
  fetch("/dashboard/users?page="+page,{signal:controller.signal,cache:"no-store",headers:{Authorization:"Bearer "+session.access_token}})
   .then(async r=>r.ok?r.json():{status:r.status}).then(data=>{if(!controller.signal.aborted)show(data)})
   .catch(()=>{if(!controller.signal.aborted)show({status:502})});
  return ()=>controller.abort();
 },[session,page]);
 const rows=(result?.users||[me]).filter(u=>u&&[u.name,u.email].join(" ").toLowerCase().includes(query.toLowerCase()));
 return <div className="nt-panel"><div className="nt-flex"><b>{result?.users?"Website accounts":"Account access"}</b>{result?.users&&<label><input type="search" placeholder="Search this page" value={query} onChange={e=>search(e.target.value)}/></label>}</div>
 {!me?<div>Sign in using the account icon on the <a className="nt-link" href="/">storefront ↗</a>. Only the store administrator can see all registered users.</div>:<>
 {!result?<small>Checking access…</small>:result.status===503?<small>Showing your account only. Administrator access is not configured.</small>:result.status===403?<small>Only your own account is visible.</small>:result.status?<small>Unable to load the directory. Showing your account only.</small>:null}
 {rows.map(u=><div className="nt-user" key={u.id}><div><b>{String(u.name||"Member")}</b><small>{u.email}</small></div><div><small>Provider</small>{u.provider}</div><div><small>Joined</small>{stamp(u.created)}</div><div><small>Last sign-in</small>{stamp(u.login)}</div></div>)}
 {!rows.length&&"No accounts found"}
 {result?.users&&<div className="nt-flex"><button disabled={page===1} onClick={()=>set(page-1)}>← Previous</button>{page}<button disabled={!result.next} onClick={()=>set(page+1)}>Next →</button></div>}
 </>}</div>
}
