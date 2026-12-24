import {items,rates} from "./catalog";
const originals=items.slice(),originalRates={...rates};
export const defaults=[0,1,2,5,4,10,6];
export function seed(p){
 const off=p.off||0;
 return {name:p.name,cat:p.cat,shade:p.shade||"",photos:p.photos||[],description:"",price:p.price,
  prices:rates[p.i]||[],stock:true,best:defaults.includes(p.i),off,original:Math.round(p.price/(1-off/100))};
}
export function apply(rows,admin=false){
 const list=originals.slice(),cuts={...originalRates};
 for(const row of rows){
  const i=row.id, p=row.data;
  if(!p||row.state==="deleted"||(!admin&&row.state==="draft")){
    list[i]={i,name:""};delete cuts[i];continue;
  }
  list[i]={rating:originals[i]?.rating||0,...p,i,off:p.off||undefined,state:row.state||"published",version:row.version};
  if(p.cat==="Clothing")cuts[i]=p.prices;
  else delete cuts[i];
 }
 return {list,cuts};
}
