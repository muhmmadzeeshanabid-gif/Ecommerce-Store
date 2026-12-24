"use client";
import {useEffect,useState} from "react";
import {supabase} from "../supabase";
import Coin from "../Coin";
import Console from "./Console";

export default function Login(){
 const [mode,setMode]=useState(""),[checked,setChecked]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(""),[visible,reveal]=useState(false);
 useEffect(()=>{
  let active=true,version=0;
  try{
   if(sessionStorage.getItem("nova-preview")==="yes"){
    fetch("/api/dashboard-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:"admin@gmail.com",sync:true})}).catch(()=>{});
    setMode("preview");
   }
  }catch{}
  setChecked(true);
  const listener=supabase?.auth.onAuthStateChange((event,session)=>{
   const current=++version;
   if(!session){setMode(old=>old==="admin"?"":old);return}
   setMode(old=>old==="admin"?"":old);
   setTimeout(async()=>{
    if(!active||version!==current)return;
    const {data}=await supabase.from("nova_admins").select("user_id").eq("user_id",session.user.id).maybeSingle();
    if(!active||current!==version)return;
    if(data){
     try{sessionStorage.removeItem("nova-preview")}catch{}
     setMode("admin")
    }else if(event==="SIGNED_IN")setError("This account does not have administrator access.");
   },0)
  });
  return ()=>{active=false;listener?.data.subscription.unsubscribe()}
 },[]);
 async function login(e){
  e.preventDefault();
  const fields=new FormData(e.currentTarget),email=fields.get("email").trim().toLowerCase(),password=fields.get("password");
  setError("");
  setBusy(true);
  try{
   const authRes=await fetch("/api/dashboard-auth",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
   if(authRes.ok){
    try{sessionStorage.setItem("nova-preview","yes")}catch{}
    setMode("preview");setBusy(false);return
   }
   if(!supabase||password.length<6){setError("Check your email and password.");setBusy(false);return}
   const {error}=await supabase.auth.signInWithPassword({email,password});
   if(error)setError("Check your email and password.")
  }catch{setError("Unable to sign in. Please try again.")}
  finally{setBusy(false)}
 }
 if(mode)return <Console key={mode} preview={mode==="preview"} exitPreview={async()=>{try{await fetch("/api/dashboard-auth",{method:"DELETE"});sessionStorage.removeItem("nova-preview")}catch{}setMode("");setError("");reveal(false)}}/>;
 if(!checked)return <div className="nt-login" aria-busy="true"/>;
 return <div className="nt-login">
 <form onSubmit={login}>
  <div className="nt-word"><Coin/><span>Nova <span className="nt-gold">Textile</span></span></div>
  <div className="nt-login-title">Dashboard sign in</div>
  <p>Manage your store or explore the read-only preview.</p>
  <label>Email address<input required name="email" autoComplete="username" type="email" placeholder="you@example.com"/></label>
  <label>Password<div><input required name="password" type={visible?"text":"password"} autoComplete="current-password" placeholder="Enter password"/><button type="button" onClick={()=>reveal(!visible)}>{visible?"Hide":"Show"}</button></div></label>
  {error&&<p role="alert">{error}</p>}
  <button type="submit" disabled={busy}>{busy?"Signing in…":"Sign in →"}</button>
  <a href="/">← Back to store</a>
 </form></div>
}
