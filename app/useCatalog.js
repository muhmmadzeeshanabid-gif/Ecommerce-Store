"use client";
import {useState,useEffect} from "react";
import {supabase} from "./supabase";
import {apply} from "./products";
import {items,rates} from "./catalog";
export function useCatalog(){
 const [revision,bump]=useState(0);
 useEffect(()=>{
  if(!supabase)return;
  let done=false,busy=false,last="[]";
  async function load(){
   if(done||busy||document.hidden)return;
   busy=true;
   try{
    const {data,error}=await supabase.rpc("nova_storefront");
    if(done||error||!Array.isArray(data))return;
    const next=JSON.stringify(data);
    if(next===last)return;
    last=next;
    const {list,cuts}=apply(data);
    items.length=list.length;
    for(let i=0;i<list.length;i++)items[i]=list[i]||{i,name:""};
    for(const k of Object.keys(rates))delete rates[k];
    Object.assign(rates,cuts);
    bump(v=>v+1);
   }finally{busy=false}
  }
  load();
  const timer=setInterval(load,12000);
  window.addEventListener("focus",load);
  window.addEventListener("storage",load);
  document.addEventListener("visibilitychange",load);
  return ()=>{done=true;clearInterval(timer);window.removeEventListener("focus",load);window.removeEventListener("storage",load);document.removeEventListener("visibilitychange",load)};
 },[]);
 return revision;
}
