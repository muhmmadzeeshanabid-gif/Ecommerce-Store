"use client";
import {useEffect,useRef,useState} from "react";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Link2, Plus, Trash2, Upload } from "lucide-react";
import {supabase} from "../supabase";
import {items} from "../catalog";
import {useMedia} from "../media";
import {useCatalog} from "../useCatalog";

export default function MediaEditor({ui,tab}){
 const data=useMedia();
 useCatalog();
 return ["hero","looks"].map((kind,i)=><div key={kind} hidden={tab!==i}>
  <Playlist active={tab===i} ready={data.ready} section={kind} server={data[kind]} hasSupabaseSession={!!ui.session}/>
 </div>)
}
function Playlist({active,ready,section,server,hasSupabaseSession}){
 const hero=section==="hero",noun=hero?"slide":"video";
 const [local,set]=useState(null),[selected,pick]=useState(0),[busy,wait]=useState(false),[msg,say]=useState(""),[error,fail]=useState("");
 const player=useRef(null);
 useEffect(()=>{if(!active)player.current?.pause()},[active]);
 const urls=useRef(new Set()),upload=useRef(null);
 useEffect(()=>()=>urls.current.forEach(url=>URL.revokeObjectURL(url)),[]);
 const group=local||server, entries=group.entries;
 const index=entries.length?Math.min(Math.max(0,selected),entries.length-1):0,entry=entries[index];
 const options=items.filter(p=>p.name);
 function change(list,i){
  set({...group,entries:list,dirty:true});pick(Math.max(0,i));say("");fail("")
 }
 function patch(obj){change(entries.map((x,i)=>i===index?{...x,...obj}:x),index)}
 function move(delta){
  const copy=entries.slice();copy.splice(index+delta,0,...copy.splice(index,1));change(copy,index+delta)
 }
 function add(){
  change([...entries,{key:crypto.randomUUID(),src:"",title:"",...(hero?{label:"",body:""}:{product:options[0]?.i})}],entries.length)
 }
 function remove(){
  if(window.confirm("Remove this "+noun+" from the homepage? Publish to apply the change."))change(entries.filter((_,i)=>i!==index),Math.max(0,index-1))
 }
 function attach(e){
  const file=e.target.files[0];e.target.value="";
  if(!file)return;
  if(!(hero?["image/png","image/jpeg","image/webp"]:["video/mp4","video/webm"]).includes(file.type)||file.size>(hero?8:50)*1048576)return fail(hero?"Choose a JPG, PNG or WebP under 8 MB.":"Choose an MP4 or WebM under 50 MB.");
  const src=URL.createObjectURL(file);urls.current.add(src);patch({src,file,backup:null});
 }
 async function fileToDataUrl(file){
  return new Promise((resolve,reject)=>{
   const r=new FileReader();
   r.onload=()=>resolve(String(r.result||""));
   r.onerror=()=>reject(new Error("Could not read file."));
   r.readAsDataURL(file);
  });
 }
 async function publish(){
  if(busy)return;
  const invalid=entries.findIndex(x=>!String(x.src||"").trim()||(hero?!String(x.title||"").trim():!items[x.product]?.name));
  if(invalid>=0){pick(invalid);return fail(hero?"Add an image (upload or URL) and enter a headline.":"Add a video (upload or URL) and choose a product.")}
  wait(true);fail("");say("");
  try{
   const bucket=supabase?.storage?.from("nova-media");
   const list=[];
   for(const {file,...row} of entries){
    const cleanRow={...row,src:String(row.src||"").trim()};
    if(file){
     let uploadedUrl="";
     if(bucket&&hasSupabaseSession){
      const path=section+"/"+crypto.randomUUID()+"."+file.type.split("/")[1];
      const result=await bucket.upload(path,file,{contentType:file.type});
      if(!result.error)uploadedUrl=bucket.getPublicUrl(path).data.publicUrl;
     }
     if(!uploadedUrl&&hero){
      uploadedUrl=await fileToDataUrl(file);
     }
     if(!uploadedUrl)throw Error("Video file upload requires Supabase storage access, or paste a direct MP4/WebM URL.");
     cleanRow.src=uploadedUrl;
    }
    list.push(cleanRow);
   }
   const revision=crypto.randomUUID();
   const res=await fetch("/api/media",{
    method:"PUT",
    credentials:"include",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({section,entries:list,revision})
   });
   const json=await res.json();
   if(!res.ok)throw Error(json?.error||"Could not publish changes.");
   set({section,entries:list,revision,dirty:false});
   say("Published to the live homepage ✓");
  }catch(e){fail(e.message||"Could not publish media. Try again.")}finally{wait(false)}
 }
 useEffect(()=>{if(local&&!local.dirty&&local.revision===server.revision)set(null)},[server,local]);
 return <fieldset className="studio-grid studio-single" disabled={busy}>
 <div className="studio-row">
  <div><b>{hero?"Hero slider":"Shop the Look"}</b><small>{entries.length} {noun}{entries.length===1?"":"s"} · {group.dirty?"Unpublished changes":"Live on homepage"}</small></div>
  <button type="button" className="studio-primary" disabled={entries.length>=30} onClick={add}><Plus size={16} strokeWidth={2.2} aria-hidden="true"/>Add {noun}</button>
 </div>
 {entry?<div className="nt-panel studio-editor">
  <div className="studio-row">
   <div className="studio-nav">
    <button type="button" aria-label={"Previous "+noun} disabled={index<=0} onClick={()=>pick(i=>Math.max(0,i-1))}><ChevronLeft size={16} strokeWidth={2.2} aria-hidden="true"/>Prev</button>
    <b>{hero?"Slide":"Video"} {index+1} <small style={{display:"inline",fontWeight:500}}>/ {entries.length}</small></b>
    <button type="button" aria-label={"Next "+noun} disabled={index>=entries.length-1} onClick={()=>pick(i=>Math.min(entries.length-1,i+1))}>Next<ChevronRight size={16} strokeWidth={2.2} aria-hidden="true"/></button>
   </div>
   <div>
    <button type="button" aria-label="Move earlier" title="Move earlier" disabled={!index} onClick={()=>move(-1)}><ArrowUp size={15} strokeWidth={2} aria-hidden="true"/></button>
    <button type="button" aria-label="Move later" title="Move later" disabled={index===entries.length-1} onClick={()=>move(1)}><ArrowDown size={15} strokeWidth={2} aria-hidden="true"/></button>
    <button type="button" aria-label={"Delete "+noun} className="studio-delete" onClick={remove}><Trash2 size={15} strokeWidth={2} aria-hidden="true"/>Delete</button>
   </div>
  </div>
  <div className={"studio-frame "+(hero?"wide":"portrait")}>
   {entry.src?hero?<><img src={entry.src} alt={entry.title}/><div><small>{entry.label}</small><b>{entry.title}</b><span>{entry.body}</span></div></>:<video ref={player} key={entry.src} src={entry.src} muted controls playsInline preload="metadata" onError={e=>{if(entry.backup&&!e.target.dataset.retry){e.target.dataset.retry="1";e.target.src="/"+entry.backup+".mp4"}}}/>:<button type="button" onClick={()=>upload.current.click()}><Upload size={16} strokeWidth={2} aria-hidden="true"/>Choose {hero?"image":"video"}</button>}
  </div>
  <div className="studio-source-row">
   <div className="studio-url-box">
    <Link2 size={15} strokeWidth={2} aria-hidden="true"/>
    <input
     type="url"
     placeholder={hero?"Paste image URL (https://... or /asset2.webp)":"Paste video URL (https://... .mp4)"}
     value={entry.file?"":(entry.src||"")}
     onChange={e=>patch({src:e.target.value,file:null,backup:null})}
    />
   </div>
   <button type="button" className="studio-upload-btn" onClick={()=>upload.current.click()}>
    <Upload size={15} strokeWidth={2} aria-hidden="true"/>
    <span>{entry.src?"Replace":"Choose"} {hero?"image":"video"}</span>
   </button>
  </div>
  <input hidden ref={upload} type="file" accept={hero?"image/png,image/webp,image/jpeg":"video/mp4,video/webm"} onChange={attach}/>
  {hero?<label>Collection label<input maxLength={60} value={entry.label||""} onChange={e=>patch({label:e.target.value})}/></label>:
  <label>Linked product<select value={entry.product} onChange={e=>patch({product:Number(e.target.value)})}>{options.map(x=><option key={x.i} value={x.i}>{x.name}</option>)}</select></label>}
  <label>{hero?"Headline":"Caption"}<input maxLength={90} placeholder={hero?"Collection headline":items[entry.product]?.name} value={entry.title||""} onChange={e=>patch({title:e.target.value})}/></label>
  {hero&&<label>Description<textarea maxLength={300} rows="3" value={entry.body||""} onChange={e=>patch({body:e.target.value})}/></label>}
 </div>:<div className="nt-panel">No {noun}s yet. Click “Add {noun}” above to create one.</div>}
 <div className="studio-row studio-save"><small role="status" style={{color:error?"#dc2626":msg?"#087b66":undefined,fontWeight:error||msg?600:undefined}}>{error||msg||(ready?"Updates appear on the live website within 15 seconds.":"Syncing with Supabase…")}</small><div>
 <button type="button" disabled={!group.dirty} onClick={()=>{set(null);pick(0);say("");fail("")}}>Discard</button>
 <button type="button" className="studio-primary" disabled={!group.dirty||busy} onClick={publish}>{busy?"Publishing…":"Publish changes"}</button></div></div>
 </fieldset>
}
