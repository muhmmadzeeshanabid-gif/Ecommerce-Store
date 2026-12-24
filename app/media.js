"use client";
import {useEffect,useState} from "react";
import {slides} from "./catalog";
import {supabase} from "./supabase";
const reels=[
 ["fabric",null,0,"fabric"],
 ["perfume",null,2,"perfume"],
 ["6294e674f49946e49608fd061c8efec7",104174712,0,"fabric"],
 ["cdc5452abb984605b15a05bfa483473a",103734496,6,"cuff"],
 ["911244f0a0aa4bba99615acdc628cfec",103734223,5,"perfume"]
];

export const initial={
 hero:slides.map(([label,title,body],i)=>({key:"slide"+i,label,title,body,src:"/asset"+(i+2)+".webp"})),
 looks:reels.map(([key,num,product,backup])=>({key,product,backup,src:num===null?"/"+key+".mp4":"https://buraqofficial.com/cdn/shop/videos/c/vp/"+key+"/"+key+".HD-1080p-2.5Mbps-"+num+".mp4?v=0"}))
};
export function useMedia(){
 const [state,set]=useState({hero:{entries:initial.hero},looks:{entries:initial.looks},ready:false});
 useEffect(()=>{
  let stop=false,loading=false;
  async function read(){
   if(stop||loading||document.hidden||!supabase)return;
   loading=true;
   try{
    const {data,error}=await supabase.from("nova_media").select("*");
    if(stop||error)return;
    set(prev=>{
     const next={...prev,ready:true};
     for(const row of data)if(row.revision!==prev[row.section]?.revision)next[row.section]=row;
     return next;
    })
   }finally{loading=false}
  }
  read();
  const t=setInterval(read,15000);
  window.addEventListener("focus",read);document.addEventListener("visibilitychange",read);
  return ()=>{stop=true;clearInterval(t);window.removeEventListener("focus",read);document.removeEventListener("visibilitychange",read)}
 },[]);
 return state;
}
