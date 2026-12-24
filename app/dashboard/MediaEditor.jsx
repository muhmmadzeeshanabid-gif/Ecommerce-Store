"use client";
import {useEffect,useRef,useState} from "react";
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2, Upload } from "lucide-react";
import {supabase} from "../supabase";
import {items} from "../catalog";
import {useMedia} from "../media";
import {useCatalog} from "../useCatalog";

function Glyph({name}){
 const props={size:16,strokeWidth:2,"aria-hidden":true};
 if(name==="up")return <ArrowUp {...props}/>;
 if(name==="down")return <ArrowDown {...props}/>;
 if(name==="remove")return <Trash2 {...props}/>;
 if(name==="edit")return <Pencil size={14} strokeWidth={2} aria-hidden="true"/>;
 if(name==="add")return <Plus {...props}/>;
 return <Upload {...props}/>;
}
export default function MediaEditor({ui,tab}){
 const data=useMedia();
 useCatalog();
 return ["hero","looks"].map((kind,i)=><div key={kind} hidden={tab!==i}>
  <Playlist active={tab===i} live={!!ui.session} ready={data.ready} section={kind} server={data[kind]}/>
 </div>)
}
function Playlist({active,live,ready,section,server}){
 const hero=section==="hero",noun=hero?"slide":"video";
 const [local,set]=useState(null),[selected,pick]=useState(0),[busy,wait]=useState(false),[msg,say]=useState(""),[error,fail]=useState("");
 const player=useRef(null);
 useEffect(()=>{if(!active)player.current?.pause()},[active]);
 const urls=useRef(new Set()),upload=useRef(null);
 useEffect(()=>()=>urls.current.forEach(url=>URL.revokeObjectURL(url)),[]);
 const group=local||server, entries=group.entries;
 const index=Math.min(selected,entries.length-1),entry=entries[index];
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
 async function publish(){
  if(!live||!ready||busy)return;
  const invalid=entries.findIndex(x=>!x.src||(hero?!x.title.trim():!items[x.product]?.name));
  if(invalid>=0){pick(invalid);return fail(hero?"Choose an image and enter a headline.":"Choose a video and a product.")}
  wait(true);fail("");say("");
  try{
   const bucket=supabase.storage.from("nova-media");
   const list=[];
   for(const {file,...row} of entries){
    if(file){
     const path=section+"/"+crypto.randomUUID()+"."+file.type.split("/")[1];
     const result=await bucket.upload(path,file,{contentType:file.type});
     if(result.error)throw result.error;
     row.src=bucket.getPublicUrl(path).data.publicUrl;
    }
    list.push(row)
   }
   const db=supabase.from("nova_media");
   const payload={section,entries:list,revision:crypto.randomUUID()};
   const request=group.revision?db.update(payload).eq("section",section).eq("revision",group.revision):db.insert(payload);
   const result=await request.select().single();
   if(result.error)throw Error("Could not publish. Reload to check the latest version and your permissions.");
   set(payload);say("Published to the homepage.");
  }catch(e){fail(e.message||"Could not upload media. Try again.")}finally{wait(false)}
 }
 useEffect(()=>{if(local&&!local.dirty&&local.revision===server.revision)set(null)},[server,local]);
 const title=x=>x.title||(hero?"Untitled slide":items[x.product]?.name||"Select product");
 return <fieldset className="studio-grid" disabled={busy}>
 <div className="studio-row">
  <div><b>{hero?"Hero slider":"Shop the Look"}</b><small>{entries.length} {noun}{entries.length===1?"":"s"} · {live?(group.dirty?"Unpublished changes":"Homepage"):"Preview only · Changes reset on refresh"}</small></div>
  <button className="studio-primary" disabled={entries.length>=30} onClick={add}><Glyph name="add"/>Add {noun}</button>
 </div>
 <div className="studio-list nt-panel">
  <div className="studio-caption">Display order</div>
  {entries.map((x,i)=><button key={x.key} aria-pressed={index===i} onClick={()=>pick(i)}>
   <small>{String(i+1).padStart(2,"0")}</small>
   {x.src?hero?<img src={x.src} alt=""/>:<video src={x.src} muted playsInline preload="metadata" onError={e=>{if(x.backup&&!e.target.dataset.retry){e.target.dataset.retry="1";e.target.src="/"+x.backup+".mp4"}}}/>:<Glyph name="upload"/>}
   <span>{title(x)}</span><Glyph name="edit"/>
  </button>)}
  {!entries.length&&<small>Section hidden. Add a {noun} to show it again.</small>}
 </div>
 {entry?<div className="nt-panel studio-editor">
  <div className="studio-row"><b>{hero?"Slide":"Video"} {index+1}</b><div>
  <button aria-label="Move up" disabled={!index} onClick={()=>move(-1)}><Glyph name="up"/></button>
  <button aria-label="Move down" disabled={index===entries.length-1} onClick={()=>move(1)}><Glyph name="down"/></button>
  <button aria-label={"Delete "+noun} className="studio-delete" onClick={remove}><Glyph name="remove"/>Delete</button></div></div>
  <div className={"studio-frame "+(hero?"wide":"portrait")}>
   {entry.src?hero?<><img src={entry.src} alt={entry.title}/><div><small>{entry.label}</small><b>{entry.title}</b><span>{entry.body}</span></div></>:<video ref={player} key={entry.src} src={entry.src} muted controls playsInline preload="metadata" onError={e=>{if(entry.backup&&!e.target.dataset.retry){e.target.dataset.retry="1";e.target.src="/"+entry.backup+".mp4"}}}/>:<button onClick={()=>upload.current.click()}><Glyph name="upload"/>Choose {hero?"image":"video"}</button>}
  </div>
  <div className="studio-row studio-upload"><button onClick={()=>upload.current.click()}><Glyph name="upload"/>{entry.src?"Replace":"Upload"} {hero?"image":"video"}</button><small>{hero?"JPG, PNG, WebP · 8 MB":"MP4, WebM · 50 MB"}</small></div>
  <input hidden ref={upload} type="file" accept={hero?"image/png,image/webp,image/jpeg":"video/mp4,video/webm"} onChange={attach}/>
  {hero?<label>Collection label<input maxLength={60} value={entry.label} onChange={e=>patch({label:e.target.value})}/></label>:
  <label>Linked product<select value={entry.product} onChange={e=>patch({product:Number(e.target.value)})}>{options.map(x=><option key={x.i} value={x.i}>{x.name}</option>)}</select></label>}
  <label>{hero?"Headline":"Caption"}<input maxLength={90} placeholder={hero?"Collection headline":items[entry.product]?.name} value={entry.title||""} onChange={e=>patch({title:e.target.value})}/></label>
  {hero&&<label>Description<textarea maxLength={300} rows="3" value={entry.body} onChange={e=>patch({body:e.target.value})}/></label>}
 </div>:<div className="nt-panel">No {noun}s selected.</div>}
 <div className="studio-row studio-save"><small role="status">{error||msg||(live&&!ready?"Waiting for Supabase…":live?"Updates appear within 15 seconds.":"Admin sign-in required to publish.")}</small><div>
 <button disabled={!group.dirty} onClick={()=>{set(null);pick(0);say("");fail("")}}>Discard</button>
 <button className="studio-primary" disabled={!live||!ready||!group.dirty} onClick={publish}>{busy?"Publishing…":"Publish changes"}</button></div></div>
 </fieldset>
}
