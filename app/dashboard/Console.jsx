"use client";
import {useState,useEffect} from "react";
import Inventory from "./Inventory";
import {Settings,Users,Tools,useControls,palette} from "./controls";
import {items} from "../catalog";
import Coin from "../Coin";

const paths={
 Overview:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
 Orders:"M4 7h16l1 14H3L4 7 M8 9V6a4 4 0 0 1 8 0v3",
 Products:"M12 2 2 7v10l10 5 10-5V7z M2 7l10 5 10-5 M12 12v10 M7 4.5l10 5",
 Customers:"M15 21v-2a6 6 0 0 0-12 0v2 M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3 0 6 M18 14q4 1 4 6",
 Users:"M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
 Settings:"M3 6h5m4 0h9M3 18h9m4 0h5M8 4h4v4H8zM12 16h4v4h-4z",
 Bell:"M4 17h16l-2-4V9a6 6 0 0 0-12 0v4z M10 20q2 3 4 0",
 Moon:"M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
 Sun:"M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
 Menu:"M3 6h18M3 12h18M3 18h18",Left:"M15 6l-6 6 6 6",Right:"M9 6l6 6-6 6",
 Sales:"M3 18l7-8 4 4 7-9 M14 5h7v7",Export:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
 Store:"M4 12v9h16v-9 M2 9l3-6h14l3 6q-2 6-7 1-3 5-6 0-5 5-7-1 M9 21v-6h6v6",
 Search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6",
 Calendar:"M3 5h18v16H3zM7 3v4m10-4v4M3 10h18"
};
function Icon({name}){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>}
const products=items.filter(p=>p.name);
const names=["Ali Hassan","Hamza Tariq","Bilal Ahmed","Zain Khan","Saad Ali","Omar Malik","Daniyal Shah","Haris Raza","Usman Noor","Ahmed Riaz","Faraz Shah","Imran Khan"];
const stages=["Pending","Shipped","Delivered","Cancelled"];
const LIVE_STAGES=[
 {key:"accepted",label:"Accepted by Shop",cls:"s0"},
 {key:"processing",label:"Processing",cls:"s1"},
 {key:"dispatched",label:"Dispatched",cls:"s1"},
 {key:"out_for_delivery",label:"Out for Delivery",cls:"s1"},
 {key:"delivered",label:"Delivered",cls:"s2"},
 {key:"cancelled",label:"Cancelled",cls:"s3"},
];
const liveStageMeta=k=>LIVE_STAGES.find(s=>s.key===k)||LIVE_STAGES[0];
const nextStageKey=k=>({accepted:"processing",processing:"dispatched",dispatched:"out_for_delivery",out_for_delivery:"delivered"}[k]||null);
const fmtLiveDate=iso=>iso?new Date(iso).toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"Asia/Karachi"}):"";
const fmtLiveDateTime=iso=>iso?new Date(iso).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Karachi"}):"";
const waPhone=p=>{const d=String(p||"").replace(/\D/g,"");return d.startsWith("0")?"92"+d.slice(1):d.startsWith("92")?d:"92"+d};
function printPackingSlip(o){
 const w=window.open("","_blank","width=760,height=900");
 if(!w)return;
 const lines=(Array.isArray(o.lines)?o.lines:[]).map(l=>`<tr><td style="padding:8px;border-bottom:1px solid #e5e5e5"><b>${l.name}</b><br/><small style="color:#666">${l.variant||""}</small></td><td style="padding:8px;border-bottom:1px solid #e5e5e5;text-align:center">${l.q}</td><td style="padding:8px;border-bottom:1px solid #e5e5e5;text-align:right">Rs. ${(Number(l.price||0)*Number(l.q||1)).toLocaleString("en-US")}</td></tr>`).join("");
 w.document.write(`<!doctype html><html><head><title>Invoice ${o.id} - Nova Textile</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#111;max-width:680px;margin:auto}h1{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:18px 0}.meta{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#f7f7f5;padding:14px;border-radius:8px;margin:16px 0;font-size:13px}.tot{text-align:right;font-size:16px;margin-top:10px}</style></head><body><h1>Nova Textile</h1><div style="color:#666;font-size:13px">Unstitched Menswear · Pakistan · WhatsApp: +92 310 8289013</div><div class="meta"><div><b>Order ID:</b> ${o.id}</div><div><b>Date:</b> ${fmtLiveDateTime(o.created_at)}</div><div><b>Customer:</b> ${o.customer_name}</div><div><b>Phone:</b> ${o.phone}</div><div style="grid-column:1/-1"><b>Address:</b> ${o.address}, ${o.city}${o.province?", "+o.province:""}</div><div><b>Payment:</b> ${o.payment_method||"Cash on Delivery (COD)"}</div><div><b>Delivery ETA:</b> 3–7 working days</div></div><table><thead><tr style="background:#f3f3f0"><th style="padding:8px;text-align:left">Item</th><th style="padding:8px">Qty</th><th style="padding:8px;text-align:right">Amount</th></tr></thead><tbody>${lines}</tbody></table><div class="tot">Delivery: ${o.shipping?"Rs. "+o.shipping:"Free"}<br/><b>Total: Rs. ${Number(o.total||0).toLocaleString("en-US")}</b></div><script>window.onload=()=>{window.print()}</script></body></html>`);
 w.document.close();
}
const orders=Array.from({length:90},(_,i)=>({
 id:"NT-"+(1094-i),person:names[(i*7+Math.floor(i/5))%12],day:Math.floor(i/3),
 p:items[[15,4,16,0,6,5,17,1,18,2,10][(i*i+3*i+Math.floor(i/4))%11]],
 qty:i%5===2?2:1,status:i<6?[0,1,2,0,2,1][i]:i%11===0?3:2
}));
const money=n=>"Rs. "+n.toLocaleString("en-US");
const total=rows=>rows.reduce((s,r)=>s+r.p.price*r.qty,0);
const date=d=>new Date(Date.now()-86400000*d).toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"Asia/Karachi"});
function Thumb({p}){return p.photos?<img src={p.photos[0]} alt=""/>:<span className="nt-symbol"><Icon name="Products"/></span>}
export default function Console({preview,exitPreview}){
 const [page,set]=useState("Overview"),[days,range]=useState(7),[query,search]=useState(""),[filter,pick]=useState("All"),[detail,open]=useState(null),[savingStatus,setSavingStatus]=useState(false),[statusErr,setStatusErr]=useState("");
 const controls=useControls(); const ui=preview?{...controls,me:null,session:null,events:[],liveOrders:[],ordersAccess:"demo",exitPreview}:controls;
 const isLive=!preview&&ui.ordersAccess==="live";
 async function updateOrderStatus(orderId,newStatus){
  if(!ui.session?.access_token||savingStatus)return;
  setSavingStatus(true);setStatusErr("");
  try{
   const res=await fetch("/api/orders",{
    method:"PATCH",
    headers:{"Content-Type":"application/json",Authorization:"Bearer "+ui.session.access_token},
    body:JSON.stringify({id:orderId,status:newStatus})
   });
   const json=await res.json();
   if(!res.ok)throw new Error(json?.error||"Could not update order status.");
   const updated=json.order;
   ui.setLiveOrders(prev=>prev.map(o=>o.id===orderId?updated:o));
   open(prev=>prev&&prev.id===orderId?{...prev,...updated,_live:true}:prev);
  }catch(e){setStatusErr(e.message||"Update failed.")}finally{setSavingStatus(false)}
 }
 useEffect(()=>{function route(){const tab=Object.keys(paths).slice(0,6).find(k=>"#"+k.toLowerCase()===location.hash);set(tab||"Overview");search("");pick("All");open(null)}route();window.addEventListener("hashchange",route);return ()=>window.removeEventListener("hashchange",route)},[]);
 const accent=palette[ui.prefs.color];
 const go=x=>{if(location.hash!=="#"+x.toLowerCase())history.pushState(null,"","#"+x.toLowerCase());ui.pop("");ui.drawer(false);set(x);search("");pick("All");window.scrollTo(0,0)};
 const cutoff=Date.now()-days*86400000;
 const liveRows=ui.liveOrders.filter(o=>(Date.parse(o.created_at)||0)>=cutoff);
 const liveValid=liveRows.filter(o=>o.status!=="cancelled");
 const rows=orders.filter(o=>o.day<days),valid=rows.filter(o=>o.status!==3);
 const people=isLive?[...new Set(liveRows.map(r=>r.customer_name))]:[...new Set(rows.map(r=>r.person))];
 const series=Array.from({length:days},(_,i)=>{
  if(!isLive)return total(valid.filter(o=>o.day===days-i-1));
  const dayStart=new Date();dayStart.setHours(0,0,0,0);dayStart.setDate(dayStart.getDate()-(days-i-1));
  const startMs=dayStart.getTime(),endMs=startMs+86400000;
  return liveValid.filter(o=>{const t=Date.parse(o.created_at)||0;return t>=startMs&&t<endMs}).reduce((s,o)=>s+Number(o.total||0),0);
 });
 const max=Math.max(10000,Math.ceil(Math.max(...series,0)/10000)*10000);
 const points=series.map((v,i)=>[i*600/(days-1),174-170*v/max]);
 const line=points.slice(1).reduce((s,[x,y],i)=>{const [a,b]=points[i];return s+" C"+(a+x)/2+" "+b+" "+(a+x)/2+" "+y+" "+x+" "+y},"M"+points[0].join(" "));
 const top=products.map(p=>({p,count:valid.reduce((s,r)=>s+(r.p===p?r.qty:0),0)})).filter(x=>x.count).sort((a,b)=>b.count-a.count).slice(0,4);
 const overview=page==="Overview",catalog=page==="Products",customers=page==="Customers";
 const matches=s=>s.toLowerCase().includes(query.trim().toLowerCase());
 const shown=rows.filter(o=>(filter==="All"||filter===stages[o.status])&&matches(o.person+" "+o.id+" "+o.p.name));
 const shownLive=ui.liveOrders.filter(o=>{
  const meta=liveStageMeta(o.status);
  const itemText=(Array.isArray(o.lines)?o.lines:[]).map(l=>l.name).join(" ");
  return (filter==="All"||filter===meta.label)&&matches([o.customer_name,o.id,o.phone,o.city,itemText].join(" "));
 });
 function download(){
 const csv=isLive
  ? [["Order","Customer","Phone","City","Date","Payment","Status","Total PKR"],...shownLive.map(o=>[o.id,o.customer_name,o.phone,o.city,fmtLiveDate(o.created_at),o.payment_method,liveStageMeta(o.status).label,o.total])].map(r=>r.map(v=>JSON.stringify(v)).join(",")).join("\n")
  : [["Order","Customer","Date","Product","Qty","Amount PKR","Status"],...shown.map(o=>[o.id,o.person,date(o.day),o.p.name,o.qty,o.p.price*o.qty,stages[o.status]])].map(r=>r.map(v=>JSON.stringify(v)).join(",")).join("\n");
 const link=document.createElement("a");link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));link.download=isLive?"nova-live-orders.csv":"nova-demo-orders.csv";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 const pendingActionCount=isLive?ui.liveOrders.filter(o=>["accepted","processing","dispatched","out_for_delivery"].includes(o.status)).length:rows.filter(o=>o.status===0).length;
 const pipelineCounts=LIVE_STAGES.slice(0,5).map(s=>({
  ...s,
  count:isLive
   ? ui.liveOrders.filter(o=>o.status===s.key).length
   : s.key==="accepted"?rows.filter(o=>o.status===0).length
   : s.key==="dispatched"?rows.filter(o=>o.status===1).length
   : s.key==="delivered"?rows.filter(o=>o.status===2).length:0
 }));
 const codCount=isLive?liveValid.filter(o=>/cod|cash/i.test(o.payment_method||"")).length:Math.round(valid.length*0.82);
 const cardCount=isLive?Math.max(0,liveValid.length-codCount):Math.max(0,valid.length-codCount);
 const aov=isLive?(liveValid.length?Math.round(liveValid.reduce((s,o)=>s+Number(o.total||0),0)/liveValid.length):0):(valid.length?Math.round(total(valid)/valid.length):0);
 const catSummary=[
  {label:"Unstitched Fabrics",cat:"Clothing",count:products.filter(p=>p.cat==="Clothing").length},
  {label:"Watches",cat:"Watches",count:products.filter(p=>p.cat==="Watches").length},
  {label:"Fragrances",cat:"Fragrances",count:products.filter(p=>p.cat==="Fragrances").length},
  {label:"Cufflinks",cat:"Cufflinks",count:products.filter(p=>p.cat==="Cufflinks").length},
 ];
 const onSaleCount=products.filter(p=>Number(p.off)>0).length;
 return <div className={["nt-shell",ui.prefs.dark?"night":"",ui.prefs.collapsed?"mini":"",ui.mobile?"opened":""].join(" ")} style={{"--accent":accent}}>
 {ui.mobile&&<button className="nt-shade" aria-label="Dismiss sidebar" onClick={ui.toggle}/>}
 <div className="nt-rail"><div className="nt-brand"><Coin/><em><span className="nt-brand-word">Nova <span className="nt-gold">Textile</span></span></em><button aria-label="Toggle sidebar" onClick={ui.toggle}><Icon name={ui.prefs.collapsed&&!ui.mobile?"Right":"Left"}/></button></div>
 <small>WORKSPACE</small><div className="nt-tabs">{Object.keys(paths).slice(0,6).map(k=><button key={k} title={k} aria-label={k} aria-pressed={page===k} onClick={()=>go(k)}><Icon name={k}/><em>{k}</em>{k==="Orders"&&pendingActionCount>0&&<span className="nt-tab-badge">{pendingActionCount}</span>}</button>)}</div>
 <a href="/" title="View store"><Icon name="Store"/><em>View store ↗</em></a></div>
 <div className="nt-desk">
 <div className="nt-bar"><button aria-label="Menu" onClick={ui.toggle}><Icon name="Menu"/></button><b>{page}</b>{preview?<span>Preview</span>:isLive?<span className="nt-live-badge">● Live orders</span>:page!=="Settings"&&page!=="Users"&&!catalog&&<span>Demo data</span>}<Tools ui={ui} Icon={Icon} go={go}/></div>
 <div className="nt-content">
 <div className="nt-flex"><div className="nt-title">{overview?"Store overview":page}</div>
 {page!=="Settings"&&page!=="Users"&&!catalog&&<div className="nt-actions"><label><Icon name="Calendar"/><select aria-label="Date range" value={days} onChange={e=>range(+e.target.value)}>{[7,14,30].map(n=><option value={n} key={n}>Last {n} days</option>)}</select></label>{!customers&&<button className="nt-dark" onClick={download}><Icon name="Export"/>Export CSV</button>}</div>}</div>
 {catalog?<Inventory ui={ui} key={ui.me?.id||"guest"}/>:page==="Settings"?<Settings ui={ui}/>:page==="Users"?<Users ui={ui} key={ui.me?.id||"guest"}/>:<>
 {overview&&<>
 <div className="nt-stats">{[["Sales","Order value",money(isLive?liveValid.reduce((s,o)=>s+Number(o.total||0),0):total(valid))],["Orders","Total orders",isLive?liveRows.length:rows.length],["Customers","Customers",people.length],["Products","Active products",products.length]].map(([key,label,value])=><button key={key} onClick={()=>go(key==="Sales"?"Orders":key)}><span><Icon name={key}/>{label}</span><b>{value}</b></button>)}</div>
 <div className="nt-pipeline">
  <div className="nt-flex" style={{marginBottom:"12px"}}><b>Order fulfillment pipeline</b><small>Click any stage to filter orders · Delivery ETA: 3–7 working days</small></div>
  <div className="nt-pipe-grid">
   {pipelineCounts.map(s=><button key={s.key} className="nt-pipe-card" onClick={()=>{go("Orders");pick(isLive?s.label:"All")}}><span>{s.label}</span><b>{s.count}</b></button>)}
  </div>
 </div>
 <div className="nt-insights">
  <div className="nt-panel">
   <div className="nt-flex" style={{marginBottom:"10px"}}><b>Store insights</b><small>Payments &amp; averages</small></div>
   <div className="nt-mini-metrics">
    <div><small>Avg Order Value</small><b>{money(aov)}</b></div>
    <div><small>Cash on Delivery</small><b>{codCount} orders</b></div>
    <div><small>Card Payments</small><b>{cardCount} orders</b></div>
    <div><small>Items on Sale</small><b>{onSaleCount} active</b></div>
   </div>
  </div>
  <div className="nt-panel">
   <div className="nt-flex" style={{marginBottom:"10px"}}><b>Catalog by category</b><button onClick={()=>go("Products")}>Manage catalog →</button></div>
   <div className="nt-mini-metrics">
    {catSummary.map(c=><div key={c.cat}><small>{c.label}</small><b>{c.count} items</b></div>)}
   </div>
  </div>
 </div>
 <div className="nt-charts"><div className="nt-panel"><div className="nt-flex"><b>Order value</b><small>PKR · Excludes cancelled</small></div>
 <div className="nt-plot">{[4,3,2,1,0].map(v=><div key={v} style={{top:(4+170*(1-v/4))/1.8+"%"}}><small>{v?max*v/4000+"k":"0"}</small></div>)}
 <svg viewBox="0 0 600 180" preserveAspectRatio="none"><defs><linearGradient id="teal" x2="0" y2="1"><stop stopColor={accent} stopOpacity=".25"/><stop offset="1" stopColor={accent} stopOpacity=".01"/></linearGradient></defs><path d={line+" L600 174 H0 Z"} fill="url(#teal)"/><path d={line} stroke={accent} strokeWidth="2.5" fill="none" vectorEffect="non-scaling-stroke"/>{points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" stroke="white" strokeWidth="2" fill={accent}><title>{date(days-i-1)} · {money(series[i])}</title></circle>)}</svg></div>
 <div className="nt-axis">{points.map((_,i)=>i%Math.ceil(days/7)===0?<small key={i}>{date(days-1-i)}</small>:null)}</div></div>
 <div className="nt-panel"><div className="nt-flex"><b>Top products</b><button onClick={()=>go("Products")}>View all ↗</button></div>{top.map(({p,count})=><a className="nt-rank" href={"/#item-"+p.i} key={p.i}><Thumb p={p}/><div>{p.family||p.name}<small>{p.shade||p.cat}</small></div><b>{count} sold</b></a>)}</div></div></>}
 <div className="nt-panel">
 {overview?<div className="nt-flex"><b>Recent orders</b><button onClick={()=>go("Orders")}>View all orders →</button></div>:<div className="nt-actions"><label><Icon name="Search"/><input placeholder={"Search "+page.toLowerCase()} value={query} onChange={e=>search(e.target.value)}/></label>{!customers&&<select aria-label="Filter" value={filter} onChange={e=>pick(e.target.value)}>{["All",...(catalog?new Set(products.map(p=>p.cat)):isLive?LIVE_STAGES.map(s=>s.label):stages)].map(s=><option key={s}>{s}</option>)}</select>}</div>}
 {catalog?products.filter(p=>matches(p.name)&&(filter==="All"||filter===p.cat)).map(p=><a key={p.i} className="nt-rank" href={"/#item-"+p.i}><Thumb p={p}/><div>{p.name}<small>{p.cat}</small></div><b>{money(p.price)}</b></a>):customers?people.filter(matches).map(n=> <button className="nt-rank" key={n} onClick={()=>{go("Orders");search(n)}}>{n}<b>{(isLive?liveRows.filter(r=>r.customer_name===n):rows.filter(r=>r.person===n)).length} orders →</b></button>):isLive?<>
 <div className="nt-row nt-labels"><span>Order</span><span>Customer</span><span>Date</span><span>Status</span><span>Amount</span></div>
 {shownLive.slice(0,overview?8:shownLive.length).map(o=>{const st=liveStageMeta(o.status);return <button className="nt-row" key={o.id} onClick={()=>{setStatusErr("");open({...o,_live:true})}}><b>#{o.id}</b><span>{o.customer_name} <small style={{display:"block"}}>{o.city} · {o.phone}</small></span><span>{fmtLiveDate(o.created_at)}</span><span className={"nt-tag "+st.cls}>{st.label}</span><span>{money(Number(o.total||0))}</span></button>})}</>:<>
 <div className="nt-row nt-labels"><span>Order</span><span>Customer</span><span>Date</span><span>Status</span><span>Amount</span></div>
 {shown.slice(0,overview?5:shown.length).map(o=><button className="nt-row" key={o.id} onClick={()=>open(o)}><b>#{o.id}</b><span>{o.person}</span><span>{date(o.day)}</span><span className={"nt-tag s"+o.status}>{stages[o.status]}</span><span>{money(o.p.price*o.qty)}</span></button>)}</>}
 <div className="nt-empty">{isLive?"No live orders yet":"No matching results"}</div></div></>}
 </div></div>
 {detail&&<dialog className={detail._live?"nt-order-modal":undefined} ref={el=>{if(el&&!el.open)el.showModal()}} onCancel={()=>open(null)}>
 {detail._live?<>
  <div className="nt-flex"><b>Order #{detail.id}</b><button onClick={()=>open(null)}>Close ×</button></div>
  <div className="nt-order-meta">
   <div><small>Customer</small><b>{detail.customer_name}</b></div>
   <div><small>Phone</small><a className="nt-link" href={"tel:"+detail.phone}>{detail.phone}</a></div>
   <div><small>City / Province</small><span>{[detail.city,detail.province].filter(Boolean).join(", ")}</span></div>
   <div><small>Payment</small><span>{detail.payment_method||"Cash on Delivery (COD)"}</span></div>
   <div style={{gridColumn:"1 / -1"}}><small>Delivery Address</small><span>{detail.address}{detail.postal_code?" · "+detail.postal_code:""}</span></div>
   {detail.email&&<div style={{gridColumn:"1 / -1"}}><small>Email</small><span>{detail.email}</span></div>}
   <div style={{gridColumn:"1 / -1"}}><small>Placed</small><span>{fmtLiveDateTime(detail.created_at)} · Delivery window: 3–7 working days</span></div>
  </div>
  <div className="nt-order-items">
   {(Array.isArray(detail.lines)?detail.lines:[]).map((l,idx)=><div className="nt-order-item" key={idx}><div><b>{l.name}</b><small>{l.variant} × {l.q}</small></div><b>{money(Number(l.price||0)*Number(l.q||1))}</b></div>)}
   <div className="nt-order-total"><span>Total ({detail.shipping?`incl. Rs. ${detail.shipping} delivery`:"Free delivery"})</span><b>{money(Number(detail.total||0))}</b></div>
  </div>
  <div className="nt-order-actions">
   <small>Update Order Status (updates live on storefront)</small>
   {nextStageKey(detail.status)&&<button className="nt-dark nt-next-stage" disabled={savingStatus} onClick={()=>updateOrderStatus(detail.id,nextStageKey(detail.status))}>
    {savingStatus?"Updating…":"Move to "+liveStageMeta(nextStageKey(detail.status)).label+" →"}
   </button>}
   <div className="nt-stage-pills">
    {LIVE_STAGES.map(s=><button key={s.key} disabled={savingStatus||detail.status===s.key} className={"nt-stage-pill "+(detail.status===s.key?"active":"")} onClick={()=>updateOrderStatus(detail.id,s.key)}>{s.label}</button>)}
   </div>
   <div className="nt-order-tools">
    <a className="nt-tool-btn nt-wa-btn" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${waPhone(detail.phone)}?text=${encodeURIComponent(`Salam ${detail.customer_name}, your Nova Textile order #${detail.id} status is now: ${liveStageMeta(detail.status).label}. Track live here: https://nova-textile.vercel.app/#track`)}`}>WhatsApp Customer ↗</a>
    <button type="button" className="nt-tool-btn" onClick={()=>printPackingSlip(detail)}>Print Packing Slip / Invoice</button>
   </div>
   {statusErr&&<div role="alert" style={{color:"#dc5151",marginTop:"8px",fontSize:"12px"}}>{statusErr}</div>}
  </div>
 </>:<>
  <div className="nt-flex"><b>#{detail.id}</b><button onClick={()=>open(null)}>Close ×</button></div>{detail.person} · {date(detail.day)} · {stages[detail.status]}<div className="nt-rank"><Thumb p={detail.p}/>{detail.p.name} × {detail.qty}</div><b>{money(detail.p.price*detail.qty)}</b>
 </>}
 </dialog>}
 </div>
}
