"use client";
import {useEffect,useState} from "react";
import { ChevronLeft, ChevronRight, Link2, Plus, X } from "lucide-react";
import {items,lengths} from "../catalog";
import {apply,seed} from "../products";
import {supabase} from "../supabase";

const money=n=>"Rs. "+n.toLocaleString("en-PK");
const cats=["Clothing","Watches","Fragrances","Cufflinks"];
const price=(n,off)=>Math.max(1,Math.round(n*(100-off)/100));
const empty={name:"",cat:"Clothing",photos:[],description:"",shade:"",stock:true,best:false,off:0,original:"",prices:[]};

export default function Inventory({ui}){
 const [rows,set]=useState([]),[status,access]=useState("Checking permissions…"),[filter,choose]=useState("All"),[q,search]=useState(""),[curPage,setCurPage]=useState(1);
 const [form,edit]=useState(null),[busy,wait]=useState(false),[message,say]=useState(""),[error,fail]=useState(""),[photoUrl,setPhotoUrl]=useState("");
 const PAGE_SIZE=12;
 const admin=status==="Admin",list=apply(rows,true).list.filter(p=>p?.name);
 const shown=list.filter(p=>(filter==="All"||filter===p.cat||filter===(p.state||"published")||(filter==="unavailable"&&p.stock===false))&&p.name.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.i-a.i);
 const totalPages=Math.max(1,Math.ceil(shown.length/PAGE_SIZE));
 const safePage=Math.min(curPage,totalPages);
 const pageStart=(safePage-1)*PAGE_SIZE;
 const pageItems=shown.slice(pageStart,pageStart+PAGE_SIZE);
 const inStockCount=shown.filter(p=>p.stock!==false).length;
 const onSaleCount=shown.filter(p=>Number(p.off)>0).length;
 const countLabel=filter==="All"?"Total Products":filter==="unavailable"?"Out of Stock":filter==="published"?"Published":filter==="draft"?"Drafts":filter;
 useEffect(()=>{setCurPage(1)},[filter,q]);
 useEffect(()=>{
  let stop=false;
  async function load(){
   if(!supabase)return access("Supabase is unavailable.");
   let canEdit=false;
   if(ui.me){
    const {data,error}=await supabase.from("nova_admins").select("user_id").eq("user_id",ui.me.id).maybeSingle();
    if(stop)return;
    if(error)return access("Catalog setup required in Supabase.");
    canEdit=!!data;
   }
   let records=[];
   if(canEdit){
    for(let start=0;;start+=500){
     const result=await supabase.from("nova_products").select("*").order("id").range(start,start+499);
     if(stop)return;
     if(result.error)return access("Could not load products. Refresh to retry.");
     records.push(...result.data.filter(r=>r.id!==99999));
     if(result.data.length<500)break;
    }
   }else{
    const result=await supabase.rpc("nova_storefront");
    if(stop)return;
    if(result.error)return access("Supabase catalog setup pending · Read-only preview");
    records=result.data;
   }
   set(records);access(canEdit?"Admin":ui.me?"Read only · Administrator access required":"Sign in on the storefront with an admin account to publish.");
  }
  load().catch(()=>{if(!stop)access("Catalog unavailable. Refresh to retry.")});
  return ()=>{stop=true};
 },[ui.me?.id]);
 function start(p){
  const data=p?{...seed(p),...p}:empty;
  const base=data.prices?.map(n=>Math.round(n/(1-(data.off||0)/100)))||[];
  edit({...data,base:data.base||base,off:data.off||0,state:p?.state|| (p?"published":"draft"),files:[]});
  setPhotoUrl("");fail("");say("");
 }
 function addPhotoUrl(){
  const clean=photoUrl.trim();
  if(!clean)return;
  if(!/^(https?:\/\/|\/)/i.test(clean))return fail("Enter a valid image URL starting with https:// or /");
  fail("");
  edit(old=>({...old,photos:[...(old.photos||[]),clean]}));
  setPhotoUrl("");
 }
 function patch(k,v){edit(old=>({...old,[k]:v}))}
 async function save(deleting=false){
  if(!admin||busy)return;
  if(deleting&&!window.confirm("Delete "+form.name+" from the store? This cannot be undone."))return;
  wait(true);fail("");
  try{
   const f=form,cloth=f.cat==="Clothing";
   const payload={state:deleting?"deleted":f.state,data:{},version:crypto.randomUUID(),updated_at:new Date().toISOString()};
   if(!deleting){
    const name=f.name.trim(),off=Number(f.off),base=cloth?lengths.map((_,i)=>Number(f.base[i])):[Number(f.original)];
    if(!name||list.some(p=>p.i!==f.i&&p.name.toLowerCase()===name.toLowerCase()))throw Error("Choose a unique product name.");
    if(base.some(n=>!Number.isSafeInteger(n)||n<1)||!Number.isInteger(off)||off<0||off>99)throw Error("Check all prices and the discount.");
    const photos=f.photos.slice();
    if(!photos.length&&!f.files.length&&(f.i==null||items[f.i]?.photos?.length||f.i>=1000))throw Error("Add at least one product photo.");
    for(const item of f.files){
     const file=item?.file||item;
     if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5242880)throw Error("Choose JPG, PNG or WebP files up to 5 MB each.");
     const bucket=supabase.storage.from("nova-products"),path=crypto.randomUUID()+"."+file.type.split("/")[1];
     const {error}=await bucket.upload(path,file);
     if(error)throw error;
     photos.push(bucket.getPublicUrl(path).data.publicUrl);
    }
    payload.data={name,cat:f.cat,description:f.description.trim(),shade:f.shade.trim(),photos,stock:f.stock,best:f.best,off,base:cloth?base:[],original:base[0],price:price(base[0],off),prices:cloth?base.map(n=>price(n,off)):[]};
   }
   const db=supabase.from("nova_products");
   const request=f.version?db.update(payload).eq("id",f.i).eq("version",f.version):db.insert(f.i==null?payload:{...payload,id:f.i});
   const {data,error}=await request.select().single();
   if(error)throw Error("Save failed. Refresh and check your permissions or product name.");
   set(old=>[data,...old.filter(r=>r.id!==data.id)]);
   try{localStorage.setItem("nova-catalog-update",payload.version)}catch{}
   edit(null);say(deleting?"Product deleted":data.state==="draft"?"Draft saved":"Product published");
  }catch(e){fail(e.message)}finally{wait(false)}
 }
 return <>
 <div className="nt-inv-toolbar">
  <div className="nt-actions">
   <label><input type="search" value={q} placeholder="Search products" onChange={e=>search(e.target.value)}/></label>
   <select aria-label="Filter products" value={filter} onChange={e=>choose(e.target.value)}>{["All",...cats,"published","draft","unavailable"].map(s=><option key={s} value={s}>{s}</option>)}</select>
  </div>
  <button className="nt-dark" onClick={()=>start(null)}>＋ Add product</button>
 </div>
 <div className="nt-cust-summary">
  <div className="nt-cust-kpi"><small>{countLabel}</small><b>{shown.length}</b></div>
  <div className="nt-cust-kpi"><small>In Stock</small><b>{inStockCount}</b></div>
  <div className="nt-cust-kpi"><small>On Sale</small><b>{onSaleCount}</b></div>
 </div>
 <div className="nt-panel inv">
 <div className="nt-flex"><div><b>Product catalog · {shown.length}</b><small>{admin?"Connected to Supabase":status}</small></div></div>
 <div role="status">{message}</div>
 {pageItems.map(p=><div className="nt-rank" key={p.i}>
 {p.photos?.length?<img alt="" src={p.photos[0]}/>:<span className="nt-symbol">N</span>}
 <div>{p.name}<small>{p.cat} · {p.state||"published"}{p.stock===false?" · Out of stock":""}{p.best??seed(p).best?" · Best seller":""}</small></div>
 <b>{money(p.price)}</b><button type="button" onClick={()=>start(p)}>Edit</button></div>)}
 {!shown.length&&<div className="nt-empty" style={{display:"block"}}>No matching products</div>}
 {shown.length>PAGE_SIZE&&<div className="nt-pagination">
  <small>Showing {pageStart+1}–{Math.min(pageStart+PAGE_SIZE,shown.length)} of {shown.length} products</small>
  <div className="nt-page-btns">
   <button type="button" disabled={safePage<=1} onClick={()=>{setCurPage(p=>Math.max(1,p-1));window.scrollTo({top:0,behavior:"smooth"})}}><ChevronLeft size={15} strokeWidth={2.2} aria-hidden="true"/>Prev</button>
   {Array.from({length:totalPages},(_,idx)=>idx+1).map(n=><button type="button" key={n} className={n===safePage?"active":""} aria-current={n===safePage?"page":undefined} onClick={()=>{setCurPage(n);window.scrollTo({top:0,behavior:"smooth"})}}>{n}</button>)}
   <button type="button" disabled={safePage>=totalPages} onClick={()=>{setCurPage(p=>Math.min(totalPages,p+1));window.scrollTo({top:0,behavior:"smooth"})}}>Next<ChevronRight size={15} strokeWidth={2.2} aria-hidden="true"/></button>
  </div>
 </div>}
 {form&&<dialog className="nt-edit" ref={d=>{if(d&&!d.open)d.showModal()}} onCancel={e=>{e.preventDefault();if(!busy)edit(null)}}>
 <form onSubmit={e=>{e.preventDefault();save()}}>
 <div className="nt-flex"><b>{form.i==null?"Add product":"Edit product"}</b><button type="button" className="nt-modal-close" aria-label="Close" disabled={busy} onClick={()=>edit(null)}><X size={17} strokeWidth={2.2} aria-hidden="true"/></button></div>
 {!admin&&<p>{status} · Preview only</p>}
 <fieldset disabled={busy}>
 <label>Product name<input required maxLength={160} value={form.name} onChange={e=>patch("name",e.target.value)}/></label>
 <div className="nt-pair"><label>Category<select value={form.cat} onChange={e=>patch("cat",e.target.value)}>{cats.map(c=><option key={c}>{c}</option>)}</select></label>
 <label>Colour<input required={form.cat==="Clothing"} value={form.shade} onChange={e=>patch("shade",e.target.value)}/></label></div>
 <label>Description<textarea rows="3" maxLength={3000} value={form.description} onChange={e=>patch("description",e.target.value)}/></label>
 <div className="nt-gallery">
  {form.photos.map((url,i)=><button type="button" key={"saved-"+url+"-"+i} aria-label={"Remove photo "+(i+1)} onClick={()=>patch("photos",form.photos.filter((_,j)=>i!==j))}><img alt="" src={url}/>×</button>)}
  {form.files.map((item,i)=><button type="button" key={"new-"+item.id} aria-label={"Remove new photo "+(i+1)} onClick={()=>{try{URL.revokeObjectURL(item.preview)}catch{}patch("files",form.files.filter((_,j)=>i!==j))}}><img alt="" src={item.preview}/>×</button>)}
 </div>
 <div className="nt-photo-upload-box">
  <div className="nt-photo-url-row">
   <div className="nt-photo-url-input">
    <Link2 size={15} strokeWidth={2} aria-hidden="true"/>
    <input
     type="url"
     value={photoUrl}
     onChange={e=>setPhotoUrl(e.target.value)}
     onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();addPhotoUrl()}}}
     placeholder="Paste image URL (https://...)"
    />
   </div>
   <button type="button" className="nt-photo-url-btn" onClick={addPhotoUrl}>Add URL</button>
   <label className="nt-photo-add-btn">
    <Plus size={15} strokeWidth={2.2} aria-hidden="true"/>
    <span>Upload ({form.photos.length + form.files.length})</span>
    <input type="file" hidden accept="image/png,image/webp,image/jpeg" multiple onChange={e=>{
     const picked=Array.from(e.target.files||[]).map(file=>({id:crypto.randomUUID(),file,preview:URL.createObjectURL(file)}));
     e.target.value="";
     if(picked.length)edit(old=>({...old,files:[...(old.files||[]),...picked]}));
    }}/>
   </label>
  </div>
  <small>Paste an image link or upload multiple files · JPG, PNG, WebP · 5 MB each (No limit)</small>
 </div>
 <div className="nt-pair">{(form.cat==="Clothing"?lengths:["Regular price"]).map((label,i)=>{
 const cloth=form.cat==="Clothing",value=cloth?form.base[i]:form.original;
 return <label key={label}>{label} · PKR<input type="number" min="1" required value={value??""} onChange={e=>{if(!cloth)return patch("original",e.target.value);const next=form.base.slice();next[i]=e.target.value;patch("base",next)}}/>{value&&+form.off>0?<small>Sale {money(price(+value,form.off))}</small>:null}</label>
 })}</div>
 <div className="nt-pair"><label>Discount %<input type="number" min="0" max="99" value={form.off} onChange={e=>patch("off",e.target.value)}/></label>
 <label>Visibility<select value={form.state} onChange={e=>patch("state",e.target.value)}><option value="draft">Draft</option><option value="published">Published</option></select></label></div>
 <div className="nt-pair">{["stock","best"].map(k=><label key={k}><input type="checkbox" checked={form[k]!==false} onChange={e=>patch(k,e.target.checked)}/>{k==="stock"?"In stock":"Best seller"}</label>)}</div>
 </fieldset>
 {error&&<p role="alert">{error}</p>}
 <div className="nt-flex"><button className="nt-dark" disabled={!admin||busy}>{busy?"Saving…":form.state==="draft"?"Save draft":"Publish product"}</button>
 {form.i!=null&&<button type="button" disabled={!admin||busy} onClick={()=>save(true)}>Delete product</button>}</div>
 </form></dialog>}
 </div>
 </>
}
