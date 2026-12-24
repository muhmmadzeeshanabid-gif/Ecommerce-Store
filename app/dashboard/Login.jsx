"use client";
import {useEffect,useState} from "react";
import Coin from "../Coin";
import Console from "./Console";

export default function Login(){
 const [authed,setAuthed]=useState(false),[checked,setChecked]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(""),[visible,reveal]=useState(false);
 useEffect(()=>{
  let stop=false;
  fetch("/api/dashboard-auth",{method:"GET",credentials:"include",cache:"no-store"})
   .then(r=>r.ok?r.json():{authenticated:false})
   .then(data=>{
    if(stop)return;
    setAuthed(Boolean(data?.authenticated));
    setChecked(true);
   })
   .catch(()=>{
    if(!stop){setAuthed(false);setChecked(true)}
   });
  return ()=>{stop=true};
 },[]);
 async function login(e){
  e.preventDefault();
  const fields=new FormData(e.currentTarget),email=fields.get("email").trim().toLowerCase(),password=fields.get("password");
  setError("");
  setBusy(true);
  try{
   const authRes=await fetch("/api/dashboard-auth",{
    method:"POST",
    credentials:"include",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({email,password})
   });
   if(authRes.ok){
    setAuthed(true);
   }else{
    setError("Invalid admin email or password.");
   }
  }catch{setError("Unable to sign in. Please try again.")}
  finally{setBusy(false)}
 }
 if(authed)return <Console preview={true} exitPreview={async()=>{try{await fetch("/api/dashboard-auth",{method:"DELETE",credentials:"include"});sessionStorage.removeItem("nova-preview")}catch{}setAuthed(false);setError("");reveal(false)}}/>;
 if(!checked)return <div className="nt-login" aria-busy="true"/>;
 return <div className="nt-login">
 <form onSubmit={login}>
  <div className="nt-word"><Coin/><span>Nova <span className="nt-gold">Textile</span></span></div>
  <div className="nt-login-title">Admin Dashboard Sign In</div>
  <p>Restricted to Nova Textile administrators only.</p>
  <label>Admin email<input required name="email" autoComplete="username" type="email" placeholder="admin@gmail.com"/></label>
  <label>Password<div><input required name="password" type={visible?"text":"password"} autoComplete="current-password" placeholder="Enter password"/><button type="button" onClick={()=>reveal(!visible)}>{visible?"Hide":"Show"}</button></div></label>
  {error&&<p role="alert">{error}</p>}
  <button type="submit" disabled={busy}>{busy?"Signing in…":"Sign in"}</button>
  <a href="/">← Back to store</a>
 </form></div>
}
