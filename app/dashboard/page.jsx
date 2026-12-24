import { Inter } from "next/font/google";
import Console from "./Console";
import "./dashboard.css";
const inter = Inter({subsets:["latin"],display:"swap"});
export const metadata={title:"Store dashboard",robots:{index:false,follow:false}};
export default function Dashboard(){
 return <div id="ntdesk" style={{"--face":inter.style.fontFamily}}><Console/></div>
}
