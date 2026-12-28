"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {useMedia} from "./media";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Heart,
  Home,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  Receipt,
  ReceiptText,
  Search,
  Send,
  ShoppingBag,
  Truck,
  User,
  UserPen,
  X,
} from "lucide-react";
import {useCatalog} from "./useCatalog";
import {defaults} from "./products";
import Coin from "./Coin";
import AuthModal, { InvoiceView, makeAvatarDataUrl } from "./AuthModal";
import { POLICY_SLUGS } from "./PolicyPage";
const PolicyPage = dynamic(() => import("./PolicyPage"), { ssr: false });
import { supabase } from "./supabase";
import {
  items,
  rates,
  lengths,
  shades,
  hues,
  reviews,


} from "./catalog";
const DEFAULT_STORE_SETTINGS = {
  store_name: "Nova Textile",
  whatsapp: "+92 310 8289013",
  support_email: "support@novatextile.pk",
  business_hours: "Mon–Sat, 10am–5pm",
  announcement_enabled: true,
  announcement_text: "Complimentary shipping on orders above Rs. 5,000",
  delivery_fee: 250,
  free_shipping_above: 5000,
  delivery_eta: "3 to 7 working days",
  cod_enabled: true,
  jazzcash_enabled: false,
  jazzcash_number: "",
  jazzcash_name: "",
  card_enabled: false,
};
const money = (n) => "Rs. " + n.toLocaleString("en-US");
const categories = [
  "All Products",
  "Unstitched",
  "Watches",
  "Fragrances",
  "Cufflinks",
  "Accessories",
  "Sale",
  "Saved",
];
const featured=[15,16,17,18,0,1,2,5,4,19,10,6];
const slugify = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const navMenus = [
  {
    label: "Fabrics",
    cat: "Unstitched",
    slug: "unstitched",
    subs: [
      { label: "All Unstitched Fabrics", cat: "Unstitched", sub: "", slug: "unstitched" },
      { label: "Summer Linen & Cotton", cat: "Unstitched", sub: "summer", slug: "summer-linen-cotton" },
      { label: "Winter Karandi & Khaddar", cat: "Unstitched", sub: "winter", slug: "winter-karandi-khaddar" },
      { label: "Wash & Wear & Blended", cat: "Unstitched", sub: "blended", slug: "wash-wear-blended" },
    ],
  },
  {
    label: "Watches",
    cat: "Watches",
    slug: "watches",
    subs: [
      { label: "All Watches", cat: "Watches", sub: "", slug: "watches" },
      { label: "Rolex", cat: "Watches", sub: "rolex", slug: "rolex-watches" },
      { label: "Omega", cat: "Watches", sub: "omega", slug: "omega-watches" },
      { label: "Tissot", cat: "Watches", sub: "tissot", slug: "tissot-watches" },
      { label: "Seiko", cat: "Watches", sub: "seiko", slug: "seiko-watches" },
    ],
  },
  {
    label: "Fragrances",
    cat: "Fragrances",
    slug: "fragrances",
    subs: [
      { label: "All Fragrances", cat: "Fragrances", sub: "", slug: "fragrances" },
      { label: "Oud & Evening Scents", cat: "Fragrances", sub: "oud", slug: "oud-fragrances" },
      { label: "Fresh & Aquatic", cat: "Fragrances", sub: "fresh", slug: "fresh-fragrances" },
    ],
  },
  {
    label: "Accessories",
    cat: "Cufflinks",
    slug: "accessories",
    subs: [
      { label: "All Cufflinks", cat: "Cufflinks", sub: "", slug: "accessories" },
      { label: "Onyx & Gold Finish", cat: "Cufflinks", sub: "gold", slug: "onyx-gold-cufflinks" },
      { label: "Pearl & Silver Finish", cat: "Cufflinks", sub: "silver", slug: "pearl-silver-cufflinks" },
    ],
  },
];
const ORDER_STAGES = [
  { key: "accepted", label: "Accepted by Shop", detail: "Your order has been accepted by Nova Textile", pct: 20 },
  { key: "processing", label: "Processing", detail: "Fabric cut, quality check & packing in progress", pct: 40 },
  { key: "dispatched", label: "Dispatched", detail: "Parcel packed & handed to courier", pct: 60 },
  { key: "out_for_delivery", label: "Out for Delivery", detail: "Rider is on the way to your address", pct: 80 },
  { key: "delivered", label: "Delivered", detail: "Order delivered successfully", pct: 100 },
];
function getOrderStageIndex(order) {
  const status = String(order?.status || "accepted").toLowerCase();
  const idx = ORDER_STAGES.findIndex((s) => s.key === status);
  return idx >= 0 ? idx : 0;
}
function isOrderReceived(order) {
  if (!order) return false;
  return Boolean(order.received || order.status === "delivered");
}
function formatStageTime(order, stageKey) {
  const hist = Array.isArray(order?.status_history) ? order.status_history : [];
  const hit = hist.find((h) => h?.status === stageKey);
  const raw = hit?.at || (stageKey === "accepted" ? order?.createdAt || order?.created_at : null);
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
function StageIcon({ stageKey }) {
  if (stageKey === "accepted") return <ClipboardCheck size={22} strokeWidth={2} aria-hidden="true" />;
  if (stageKey === "processing") return <Package size={22} strokeWidth={2} aria-hidden="true" />;
  if (stageKey === "dispatched") return <Truck size={22} strokeWidth={2} aria-hidden="true" />;
  if (stageKey === "out_for_delivery") return <MapPin size={22} strokeWidth={2} aria-hidden="true" />;
  return <Home size={22} strokeWidth={2} aria-hidden="true" />;
}
function LiveStepper({ order, onMarkReceived }) {
  const isCancelled = order?.status === "cancelled";
  const sIdx = getOrderStageIndex(order);
  const st = ORDER_STAGES[sIdx];
  const isDelivered = sIdx === ORDER_STAGES.length - 1;
  const linePct = Math.round((sIdx / (ORDER_STAGES.length - 1)) * 100);
  if (isCancelled) {
    return (
      <div className="liveStepperWrap">
        <div className="bagOrderLive" style={{ color: "#b91c1c" }}>
          <span><b>Order Cancelled</b> — Please contact Nova Textile support on WhatsApp for assistance.</span>
        </div>
      </div>
    );
  }
  return (
    <div className="ntTrackBox">
      <div className="ntTrackHead">
        <div className="ntTrackTitle">FOLLOW YOUR ORDER</div>
        <div className="ntTrackBadges">
          <span className="ntTrackIdPill">#{order.id}</span>
          {!isDelivered && <span className="ntTrackEtaPill">ETA: 3–7 working days</span>}
        </div>
      </div>

      <div className="ntTrackBody">
        <div className="ntTrackRail" aria-hidden="true">
          <div className="ntTrackRailFill" style={{ width: linePct + "%" }} />
        </div>
        <ol className="ntTrackSteps">
          {ORDER_STAGES.map((step, idx) => {
            const done = idx <= sIdx;
            const active = idx === sIdx && !isDelivered;
            const timeLabel = formatStageTime(order, step.key);
            return (
              <li key={step.key} className={"ntTrackStep" + (done ? " isDone" : "") + (active ? " isCurrent" : "")}>
                <div className="ntTrackDot" aria-hidden="true">
                  {done ? (
                    <Check size={16} strokeWidth={3} />
                  ) : (
                    <span className="ntTrackRing" />
                  )}
                </div>
                <div className="ntTrackStageInfo">
                  <span className="ntTrackIcon"><StageIcon stageKey={step.key} /></span>
                  <div className="ntTrackLabels">
                    <b>{step.label}</b>
                    <small>{done ? (timeLabel || "Completed") : "Pending"}</small>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="ntTrackFooterNote">
          <span className={isDelivered ? "liveDoneDot" : "livePulse"} aria-hidden="true" />
          <span><b>{st.label}</b> — {st.detail}</span>
        </div>
        {sIdx >= 3 && !isDelivered && onMarkReceived && (
          <button type="button" className="confirmRecvBtn" onClick={() => onMarkReceived(order.id)}>
            <Check size={16} strokeWidth={2.5} aria-hidden="true" /> Confirm Order Received (Move to History &amp; Invoice)
          </button>
        )}
      </div>
    </div>
  );
}
const colours=["Mocha","Black","Charcoal","Merlot"];
const tone = (i) => (i === 6 || i === 12 ? 1 : i === 4 || i === 13 ? 2 : 0);
function Photo({ i, c = tone(i), v = 0 }) {
  const product=items[i];
  if(product?.photos?.length)return <img className="fabricPhoto" alt={product.name} src={product.photos[v]||product.photos[0]} loading="lazy" decoding="async"/>;
  if(i>=15){
    const n=i-15;
    return <div className="editorial" style={{backgroundPosition:(n%3)*50+"% "+[0,48,100][Math.floor(n/3)]+"%",backgroundSize:"303% "+[328,282,306][Math.floor(n/3)]+"%",transform:"scale("+[1,1.32,1.65][v]+")",transformOrigin:v===1?"50% 24%":"50% 64%"}}/>;
  }
  if (rates[i])
    return v < 2 ? (
      <div
        className="model"
        style={{
          "--level": 0.2 + c * 49.8 + "%",
          "--side": (v ? 99.8 : 0.2) + "%",
          "--offset": (v ? 79.8 : 20.2) + "%",
        }}
      />
    ) : (
      <div
        className="cloth"
        style={{
          "--a": 0.3 + (v - 2) * 49.7 + "%",
          "--b": 0.3 + c * 49.7 + "%",
        }}
      />
    );
  return (
    <div
      className="pic"
      style={{
        "--x": 0.16 + (i % 4) * 33.23 + "%",
        "--y": 0.2 + Math.floor(i / 4) * 49.8 + "%",
        "--cy": 6 + Math.floor(i / 4) * 44 + "%",
        transform: "scale(" + [1, 1.4, 1.6][v] + ")",
        transformOrigin: v === 1 ? "50% 20%" : "50% 75%",
      }}
    />
  );
}
function Hero({slides}) {
  const [k, set] = useState(0),
    [paused, pause] = useState(false),
    [isMobile, setIsMobile] = useState(false),
    touch = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 740px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused) return;
    const delay = isMobile ? 15000 : 10000;
    let id = setTimeout(() => set((i) => (i + 1) % slides.length), delay);
    return () => clearTimeout(id);
  }, [paused, k, isMobile]);
  return (
    <>
    <main
      className="ready"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") set((k+1)%slides.length);
        if (e.key === "ArrowLeft") set((k+slides.length-1)%slides.length);
        if (e.key === " ") {
          e.preventDefault();
          pause(!paused);
        }
      }}
      onPointerDown={(e) => (touch.current = { x: e.clientX, y: e.clientY })}
      onPointerUp={(e) => {
        const dx = e.clientX - touch.current.x;
        const dy = e.clientY - touch.current.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy))
          set((k + (dx < 0 ? 1 : slides.length - 1)) % slides.length);
      }}
    >
      {slides.map(({label:a,title:b,body:c,key,src}, j) => (
        <section key={key} aria-hidden={j !== k} className={j === k ? "current" : ""}>
          <img src={src} alt={a||b} draggable={false} loading={j===0?"eager":"lazy"} fetchPriority={j===0?"high":"low"} decoding="async" />
          <article>
            <small>{a}</small>
            <h1>{b}</h1>
            <p>{c}</p>
          </article>
        </section>
      ))}
    <div className="heroDots" onKeyDown={e=>e.stopPropagation()} role="group" aria-label="Featured collections">
      {slides.map(({label,title,key},i)=><button key={key} aria-label={label||title} aria-pressed={k===i} onClick={()=>set(i)}/>)}
    </div>
    </main>
    </>
  );
}
function Clock() {
  const [left, set] = useState(null);
  useEffect(() => {
    const tick = () =>
      set(604800 - ((Math.floor(Date.now() / 1000) + 18000 - 345600) % 604800));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div id="clock">
      {[86400, 3600, 60, 1].map((u, i) => (
        <span key={u}>
          <b>
            {left === null
              ? "--"
              : String(Math.floor(left / u) % [8, 24, 60, 60][i]).padStart(
                  2,
                  "0",
                )}
          </b>
          {["Days", "Hours", "Mins", "Secs"][i]}
        </span>
      ))}
    </div>
  );
}
function Reviews(){
 const rows=[reviews,[
  ["Zain","","The ivory fabric looked lovely with a plain collar and matching shalwar."],
  ["Daniyal","","The watch sits comfortably under a cuff. I like how the dial catches the light."],
  ["Usman","","The five metre option left enough fabric for a wider shalwar."],
  ["Faraz","","Noir has become my go-to fragrance for evenings out."],
  ["Haris","","The navy shade pairs nicely with my brown sandals."]
 ]];
 return <section id="reviews" className="voices">
   <h2>Customer Reviews</h2><p>Sample reviews · Illustrative portraits</p>
   {rows.map((row,r)=><div key={r} className="ticker" tabIndex={0} aria-label={"Reviews row "+(r+1)}>
    <div className="belt">{[0,1].map(copy=><div className="batch" key={copy} aria-hidden={copy===1}>
     {row.map(([name,,quote],i)=><div className="quote" key={name}>
      <div><img className="portrait" alt="" loading="lazy" referrerPolicy="no-referrer" src={"https://randomuser.me/api/portraits/men/"+[32,11,52,75,22,12,36,46,59,78][r*5+i]+".jpg"}/><b>{name}</b><span className="stars">{i===3?"★★★★☆":"★★★★★"}</span></div>
      <p>{quote}</p>
     </div>)}
    </div>)}</div>
   </div>)}
 </section>
}
function Product({ p, quick, add, liked, like }) {
  const { i, name } = p,
    [c, color] = useState(tone(i)),
    [l, length] = useState(0),
    [q, quantity] = useState(1),
    [v, view] = useState(0),
    [zoom, change] = useState(false),
    [showAllSpecs, setShowAllSpecs] = useState(false);
  const colourName=p.shade||colours[i-15]||shades[c];
  const options = rates[i],
    price = options?.[l] ?? p.price,
    line = {
      name,productId:i,cut:l,
      price,
      q,
      variant: options
        ? colourName + " · " + lengths[l]
        : p.cat === "Fragrances"
          ? "100 ml"
          : "One size",
    };
  const lowerName=String(name||"").toLowerCase();
  const fabricType=/boski/.test(lowerName)?"Premium Boski":/karandi/.test(lowerName)?"Winter Karandi":/khaddar/.test(lowerName)?"Winter Khaddar":/wool|lawrencepur/.test(lowerName)?"Premium Wool":/linen/.test(lowerName)?"Pure Linen":/cotton/.test(lowerName)?"Egyptian Cotton":/suiting|gravity|gpt/.test(lowerName)?"Wrinkle-Free Wash & Wear":"Premium Wash & Wear";
  const seasonLabel=/karandi|khaddar|wool|lawrencepur/.test(lowerName)?"Winter":/linen|cotton/.test(lowerName)?"Summer":"For All Seasons";
  const detailRows=options?[
    ["Color",colourName],
    ["Fabric",fabricType],
    ["Fabric Length",lengths[l].replace(" m"," meter")],
    ["Wear Type","Formal & Everyday"],
    ["Fit Type","Unstitched (Tailor to Fit)"],
    ["Product Category","Unstitched Kameez Shalwar"],
    ["Season",seasonLabel],
  ]:p.cat==="Watches"?[
    ["Color / Finish",colourName||"Steel"],
    ["Category","Luxury Mens Watch"],
    ["Movement","Precision Quartz"],
    ["Packaging","Signature Nova Textile Box"],
    ["Season","For All Seasons"],
  ]:p.cat==="Fragrances"?[
    ["Volume","100 ml Eau de Parfum"],
    ["Category","Luxury Fragrance"],
    ["Longevity","Long-Lasting Formula"],
    ["Packaging","Signature Gift Box"],
    ["Season","For All Seasons"],
  ]:[
    ["Finish",colourName||"Polished Metallic"],
    ["Category","Mens Cufflinks"],
    ["Wear Type","Formal & Festive"],
    ["Packaging","Signature Presentation Box"],
    ["Season","For All Seasons"],
  ];
  const halfSpecCount = Math.ceil(detailRows.length / 2);
  const visibleSpecs = showAllSpecs ? detailRows : detailRows.slice(0, halfSpecCount);
  return (
    <div id="product">
      <div className={quick ? "" : "layout"}>
        {!quick && (
          <div className="pdpMediaCol">
            <div
              className={"large " + (zoom ? "zoom" : "")}
              onClick={() => change(!zoom)}
            >
              <div>
                <Photo i={i} c={c} v={v} />
              </div>
            </div>
            <div className="photos" id="thumbs">
              {(p.photos?.length?p.photos.map((_,j)=>j):options && i<15 ? [0,2,3,4] : [0,1,2]).map((j,index) => (
                <button
                  key={j}
                  aria-label={"Photo " + (index + 1)}
                  className={j === v ? "selected" : ""}
                  onClick={() => {
                    view(j);
                    change(false);
                  }}
                >
                  <Photo i={i} c={c} v={j} />
                </button>
              ))}
            </div>
            {options && (
              <p>
                Stitched look for reference. Only unstitched fabric is included.
              </p>
            )}
          </div>
        )}
        <div className="pdpInfoCol">
          <h1>{name}</h1>
          <span className="stars">★★★★★</span> {p.rating} / 5
          <h3 aria-live="polite">{money(price)}</h3>
          {options ? (
            <>
              <p>Colour · {colourName}</p>
              <div className="opts">
                {p.shade ? <button className="selected" aria-pressed="true">{p.shade}</button>:hues.map((h, j) => i>=12 && j!==tone(i)?null:(
                  <button
                    key={h}
                    aria-label={colours[i-15]||shades[j]}
                    className={j===c?"selected":""} aria-pressed={j===c}

                    onClick={() => color(j)}
                  >{colours[i-15]||shades[j]}</button>
                ))}
              </div>
              Fabric length
              <div className="opts lengths">
                {lengths.map((t, j) => (
                  <button
                    key={t}
                    className={l === j ? "selected" : ""}
                    aria-pressed={l===j} onClick={() => length(j)}
                  >
                    {t.replace(" m"," meter")}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p>{line.variant} {p.shade}</p>
          )}
          Quantity{" "}
          <div className="qty">
            <button onClick={() => quantity(Math.max(1, q - 1))}>−</button>
            {q}
            <button onClick={() => quantity(Math.min(99, q + 1))}>+</button>
          </div>
          <h3>Total {money(q * price)}</h3>
          {p.stock===false?<p role="status">Out of stock</p>:<div className="purchase">
            <button className="cart" onClick={() => add(line)}>
              Add to Cart
            </button>
            {!quick && (
              <button className="cart" onClick={() => add(line, true)}>
                Buy Now
              </button>
            )}
          </div>}
          {!quick&&<button className="wishText" onClick={like} aria-pressed={liked}><Icon name="wishlist"/>{liked?"Saved to wishlist":"Save to wishlist"}</button>}
          <div className="pdpDetailsBlock">
            <p className="pdpLead">
              {options
                ? `Crafted for refined Pakistani menswear, this ${name} reflects Nova Textile's signature attention to weave, fall, and everyday elegance—designed to make you stand out at every gathering.`
                : `Curated by Nova Textile with timeless craftsmanship and modern finishing, ${name} brings understated elegance to every formal and everyday look.`}
            </p>
            <p className="pdpDesc">
              {p.description || ({
                0:"A relaxed linen shalwar kameez fabric with a breathable weave and crisp drape. Ideal for a clean band collar, short button placket, and a classic straight cut.",
                4:"A soft, refined cotton fabric tailored for all-day comfort. Its smooth finish pairs effortlessly with a simple neckline, straight sleeves, and a matching shalwar.",
                6:"A classic blended fabric woven for structure and crease resistance. Pairs well with a stand collar, neatly finished cuffs, and formal tailoring.",
                1:"A deep green dial framed by a polished stainless steel bracelet that pairs effortlessly with ivory, black, and navy attire.",
                2:"Noir Eau de Parfum comes in a 100 ml flacon with a dark, understated finish and rich evening notes.",
                5:"Polished metallic frames surrounding dark onyx centres, designed for formal shirts and kameez with double cuffs.",
                10:"Warm amber, smoky oud, and soft woody notes blended in a long-lasting 100 ml Eau de Parfum.",
                15:"A warm mocha wash-and-wear fabric with an effortless drape for everyday shalwar kameez. Complements a crisp band collar and tonal buttons.",
                16:"Black karandi with a rich textured finish tailored for cooler evenings. Keep the stitching tonal for a refined winter silhouette.",
                17:"A subtle woven charcoal pattern that lends depth and poise. Works beautifully with a straight kameez and narrow placket.",
                18:"A deep merlot winter khaddar fabric offering warmth with a structured fall. Pair with a relaxed cut and clean cuffs.",
                19:"A deep blue chronograph dial framed by a brushed and polished steel bracelet for everyday sophistication.",
                20:"Brushed gold rectangular cufflinks crafted to elevate ivory, charcoal, or dark formal cuffs.",
                21:"An ivory dial paired with a stitched brown leather strap for timeless daily wear.",
                22:"Azure Eau de Parfum in a cobalt blue 100 ml bottle with crisp aquatic and citrus accords.",
                23:"Round pearl-tone cufflinks with a sleek silver finish crafted for formal occasions."
              })[i] || (options ? `Woven from ${fabricType.toLowerCase()} in a rich ${colourName.toLowerCase()} tone, offering a graceful fall and lasting comfort. Stitched look is shown for reference; only unstitched fabric (${lengths[l]}) is included.` : `Crafted to Nova Textile quality standards with premium materials and signature presentation packaging.`)}
            </p>
            <div className="pdpSpecs">
              <h4>Product Details:</h4>
              <ul>
                {visibleSpecs.map(([k,val])=><li key={k}><b>{k}:</b> <span>{val}</span></li>)}
              </ul>
              {detailRows.length > halfSpecCount && (
                <button
                  type="button"
                  className="pdpSeeMoreBtn"
                  aria-expanded={showAllSpecs}
                  onClick={() => setShowAllSpecs((v) => !v)}
                >
                  {showAllSpecs ? "See less" : "See more"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
const suitTitles={};
function Card({ p, save, saved, onOpen }) {
  const { i,name,rating,price,off }=p;
  const url=p.state||!slugify(name)?"#item-"+i:"#product/"+slugify(name);
  const title=suitTitles[i]||name;
  const handleOpen = (e) => {
    if (!onOpen || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onOpen(p, url);
  };
  return (
    <div>
      <div className="outfit">
        <a href={url} aria-label={title} onClick={handleOpen}><Photo i={i}/></a>
        <button type="button" className={"heart" + (saved ? " saved" : "")} aria-label={saved ? "Remove " + name + " from wishlist" : "Save " + name} aria-pressed={saved} onClick={save}>
          <Heart size={18} strokeWidth={2} aria-hidden="true" />
        </button>
        {p.stock===false?<span className="badge">Out of stock</span>:off && <span className="badge">Sale</span>}
      </div>
      <h3><a href={url} onClick={handleOpen}>{title}</a></h3>
      <div className="itemKind">{rates[i]?"Unstitched":p.cat}</div>
      {rating>0&&<div className="itemScore" aria-label={rating+" out of 5"}>
        <span aria-hidden="true" style={{"--score":rating*20+"%"}}>★★★★★</span>{rating.toFixed(1)}
      </div>}
      <div className="price">
        {off&&<del>{money(p.original||Math.round(price/(1-off/100)))}</del>}
        <b>{money(price)}</b>
        {off&&<span>{off}% OFF</span>}
      </div>
    </div>
  );
}
export default function Store() {
  const { revision, loaded: catalogLoaded } = useCatalog();
  const media=useMedia();
  const [orders,record]=useState([]);
  const [user,setUser]=useState(null);
  const [page,setPage]=useState(""),[ready,init]=useState(false);
  useEffect(()=>{
    try{
     // Session is synced in real time via Supabase Auth below
     const recent=JSON.parse(localStorage.getItem("nova-orders")||"[]");
     if(Array.isArray(recent))record(recent);
     buy(JSON.parse(sessionStorage.getItem("nova-now")||"null"));
     const data=JSON.parse(localStorage.getItem("nova-v1")||"{}");
     if(Array.isArray(data.saved))save(data.saved.filter(Number.isInteger));
     if(Array.isArray(data.cart))update(data.cart.filter(l=>l?.name&&l?.variant));
    }catch{}
    init(true);
  },[]);
  useEffect(() => {
    if (!supabase) return;
    const mapUser = (u) => {
      if (!u) return null;
      const fallbackName = (u.email || "User").split("@")[0].replace(/[._-]+/g, " ");
      const displayName = u.user_metadata?.full_name || fallbackName;
      return {
        id: u.id,
        name: displayName,
        email: u.email,
        photo: u.user_metadata?.avatar_url || makeAvatarDataUrl(displayName),
        provider: u.app_metadata?.provider || "email",
      };
    };
    supabase.auth.getSession().then(({ data }) => {
      setUser(mapUser(data?.session?.user));
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(mapUser(session?.user));
    });
    return () => listener?.subscription?.unsubscribe();
  }, []);
  function handleLogin(nextUser, closeAfter = true){setUser(nextUser);if(closeAfter)show("")}
  async function handleLogout(){if(supabase)await supabase.auth.signOut();setUser(null)}
  function markOrderReceived(orderId){
    const nextOrders = orders.map((o) => o.id === orderId ? { ...o, received: true, receivedAt: Date.now() } : o);
    record(nextOrders);
    try { localStorage.setItem("nova-orders", JSON.stringify(nextOrders)); } catch {}
  }
  function visit(name){show("");toggle(false);setProfileOpen(false);setSearchOpen(false);location.hash=name}
  const [menu,toggle]=useState(false), [query,search]=useState(""), [searchOpen,setSearchOpen]=useState(false), [profileOpen,setProfileOpen]=useState(false), [confirmLogout,setConfirmLogout]=useState(false);
  const searchWrap = useRef(null);
  useEffect(() => {
    if (!searchOpen && !profileOpen) return;
    const onDocClick = (e) => {
      if (searchWrap.current && !searchWrap.current.contains(e.target)) {
        setSearchOpen(false);
        setProfileOpen(false);
        setConfirmLogout(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setProfileOpen(false);
        setConfirmLogout(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, profileOpen]);
  const [subFilter, setSubFilter] = useState(""),
    [openNav, setOpenNav] = useState(""),
    [bagOrderQuery, setBagOrderQuery] = useState(""),
    [hideTracker, setHideTracker] = useState(false),
    [storeSettings, setStoreSettings] = useState(DEFAULT_STORE_SETTINGS);
  useEffect(() => {
    let stop = false;
    function loadSettings() {
      if (stop || document.hidden) return;
      fetch("/api/settings", { cache: "no-store" })
        .then((r) => r.json())
        .then((d) => { if (!stop && d?.settings) setStoreSettings((prev) => ({ ...prev, ...d.settings })); })
        .catch(() => {});
    }
    loadSettings();
    window.addEventListener("focus", loadSettings);
    return () => { stop = true; window.removeEventListener("focus", loadSettings); };
  }, []);
  const orderIdsKey = orders.map((o) => o.id).join(",");
  useEffect(() => {
    if (!orderIdsKey) return;
    let stop = false;
    async function syncOrders() {
      if (stop || document.hidden) return;
      try {
        const res = await fetch("/api/orders?ids=" + encodeURIComponent(orderIdsKey), { cache: "no-store" });
        if (!res.ok || stop) return;
        const json = await res.json();
        const remote = Array.isArray(json?.orders) ? json.orders : [];
        if (!remote.length || stop) return;
        const byId = new Map(remote.map((r) => [r.id, r]));
        record((prev) => {
          let changed = false;
          const next = prev.map((o) => {
            const r = byId.get(o.id);
            if (!r) return o;
            const sameStatus = o.status === r.status && JSON.stringify(o.status_history || []) === JSON.stringify(r.status_history || []);
            if (sameStatus) return o;
            changed = true;
            return {
              ...o,
              status: r.status || o.status || "accepted",
              status_history: r.status_history || o.status_history || [],
              received: r.status === "delivered" ? true : o.received,
              updatedAt: r.updated_at || o.updatedAt,
            };
          });
          if (changed) {
            try { localStorage.setItem("nova-orders", JSON.stringify(next)); } catch {}
            return next;
          }
          return prev;
        });
      } catch {}
    }
    syncOrders();
    const id = setInterval(syncOrders, 10000);
    window.addEventListener("focus", syncOrders);
    return () => { stop = true; clearInterval(id); window.removeEventListener("focus", syncOrders); };
  }, [orderIdsKey, page]);
  const [filter, set] = useState(categories[0]),
    [order, sort] = useState(0),
    [saved, save] = useState([]),
    [cart, update] = useState([]),
    [modal, show] = useState(""),
    [direct, buy] = useState(null),
    [current, open] = useState(null),
    [routeReady, setRouteReady] = useState(false),
    dialog = useRef();
  useEffect(()=>{if(ready)try{localStorage.setItem("nova-v1",JSON.stringify({saved,cart}))}catch{}},[ready,saved,cart]);
  useEffect(() => {
    function route() {
      let hash = location.hash;
      const colMatch = hash.match(/^#collection\/([a-z0-9-]+)$/i);
      if (colMatch) {
        const slug = colMatch[1].toLowerCase();
        let matchedCat = "";
        let matchedSub = "";
        for (const m of navMenus) {
          if (m.slug === slug) { matchedCat = m.cat; break; }
          const sub = m.subs.find((s) => s.slug === slug);
          if (sub) { matchedCat = sub.cat; matchedSub = sub.sub; break; }
        }
        if (!matchedCat) {
          const directCat = categories.find((c) => slugify(c) === slug);
          if (directCat) matchedCat = directCat;
        }
        if (matchedCat) {
          set(matchedCat);
          setSubFilter(matchedSub);
        }
        setPage("catalog");
        setOpenNav("");
        toggle(false);
        open(null);
        show("");
        setRouteReady(true);
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      const prodMatch = hash.match(/^#product\/([a-z0-9-]+)$/i);
      const itemMatch = hash.match(/^#item-(\d+)$/);
      let p = items[itemMatch?.[1]];
      if (!p && prodMatch) {
        p = items.find((x) => x.name && slugify(suitTitles[x.i] || x.name) === prodMatch[1].toLowerCase());
      }
      const isProductHash = Boolean(prodMatch || itemMatch);
      if (isProductHash && !p && !catalogLoaded) {
        setPage("");
        setOpenNav("");
        toggle(false);
        open(null);
        show("");
        return;
      }
      const dest=["#bag","#wishlist","#catalog","#checkout","#confirmed","#track","#history","#search",...POLICY_SLUGS.map(s=>"#"+s)].includes(hash)?hash.slice(1):"";
      setPage(dest);setOpenNav("");toggle(false);
      open(p?.name ? p : null);
      show("");
      setRouteReady(true);
      if (!p && !dest && hash && hash !== "#top") {
        requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      }
    }
    route();
    window.addEventListener("hashchange", route);
    window.addEventListener("popstate", route);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("popstate", route);
    };
  }, [revision, catalogLoaded]);
  useLayoutEffect(() => {
    if (current || page) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [current?.i, page]);
  useEffect(() => {
    let title = "Nova Textile | Pakistani Unstitched Menswear, Watches & Fragrances";
    let desc = "Shop premium Pakistani unstitched menswear fabrics, luxury watches, fragrances, and cufflinks with nationwide delivery.";
    if (current) {
      const label = suitTitles[current.i] || current.name;
      title = label + " | Nova Textile";
      desc = "Buy " + label + " at Nova Textile — Rs. " + current.price.toLocaleString("en-US") + ". Cash on Delivery & Card Payment available across Pakistan.";
    } else if (page === "catalog") {
      title = filter + " Collection | Nova Textile";
      desc = "Explore " + filter + " at Nova Textile. Premium menswear fabrics, watches, fragrances & accessories.";
    } else if (page === "checkout") {
      title = "Checkout | Nova Textile";
    } else if (page === "track") {
      title = "Track Your Order | Nova Textile";
    } else if (page === "history") {
      title = "Order History & Invoices | Nova Textile";
    } else if (page === "search") {
      title = "Search Products | Nova Textile";
    } else if (POLICY_SLUGS.includes(page)) {
      const titles = {
        "privacy-policy": "Privacy Policy | Nova Textile",
        "terms-of-service": "Terms of Service | Nova Textile",
        "delivery-policy": "Delivery Policy | Nova Textile",
        "payment-faqs": "Payment FAQs | Nova Textile",
        "exchange-return-policy": "Exchange & Return Policy | Nova Textile",
      };
      title = titles[page] || "Customer Service | Nova Textile";
    } else if (page === "bag") {
      title = "Shopping Bag | Nova Textile";
    } else if (page === "wishlist") {
      title = "My Wishlist | Nova Textile";
    }
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", desc);
  }, [current, page, filter]);
  useEffect(() => {
    if (modal !== "" && !dialog.current.open) dialog.current.showModal();
    if (modal === "") dialog.current.close();
  }, [modal]);
  function go(t, sub = "", slug = "") {
    set(t);
    setSubFilter(sub);
    setOpenNav("");
    toggle(false);
    location.hash = "collection/" + (slug || slugify(t));
    window.scrollTo(0,0);
  }
  function outdated(lines){
    return lines.some(line=>{
      const product=items.find(x=>x.name===line.name);
      if(!product||product.stock===false)return true;
      const cut=line.cut??lengths.findIndex(t=>line.variant.endsWith(t));
      return (rates[product.i]?.[cut]??product.price)!==line.price;
    });
  }
  function checkout(line){
    if(outdated(line?[line]:cart))return alert("Your bag has changed. Remove unavailable items and add them again.");
    buy(line);
    try{sessionStorage.setItem("nova-now",JSON.stringify(line))}catch{}
    visit("checkout");
  }
  async function confirmOrder(meta = {}){
    if(outdated(rows))return alert("Price or availability changed. Please review your bag.");
    const nowIso = new Date().toISOString();
    const n2 = String(meta.customer||"").replace(/[^a-zA-Z]/g,"").toUpperCase().slice(0,2).padEnd(2,"X");
    const c2 = String(meta.city||"").replace(/[^a-zA-Z]/g,"").toUpperCase().slice(0,2).padEnd(2,"X");
    const p2 = String(meta.phone||"").replace(/\D/g,"").slice(-2).padStart(2,"0");
    let finalId = `NT-${n2}${c2}-${p2}${crypto.randomUUID().slice(0,2).toUpperCase()}`;
    let finalHistory = [{status:"accepted",at:nowIso}];
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: meta.customer || "",
          phone: meta.phone || "",
          email: meta.email || "",
          address: meta.address || "",
          city: meta.city || "",
          province: meta.province || "",
          postal_code: meta.postal_code || "",
          payment_method: meta.payment || "Cash on Delivery (COD)",
          lines: rows,
          user_id: user?.id || null,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.order?.id) {
          finalId = json.order.id;
          if (Array.isArray(json.order.status_history)) finalHistory = json.order.status_history;
        }
      }
    } catch {}
    const order={
      id:finalId,
      date:new Date().toLocaleDateString("en-GB"),
      createdAt:Date.now(),
      status:"accepted",
      status_history:finalHistory,
      payment:meta.payment||"Cash on Delivery (COD)",
      customer:meta.customer||"",
      phone:meta.phone||"",
      email:meta.email||"",
      address:meta.address||"",
      city:meta.city||"",
      province:meta.province||"",
      lines:rows
    };
    const nextOrders=[order,...orders].slice(0,20);
    record(nextOrders);
    setHideTracker(false);
    try{localStorage.setItem("nova-orders",JSON.stringify(nextOrders));sessionStorage.removeItem("nova-now")}catch{}
    if(!direct)update([]);
    buy(null);
    visit("confirmed");
  }
  function add(l, now = false) {
    if (now) {
      checkout(l);
    } else {
      const same=x=>x.name===l.name&&x.variant===l.variant;
      update(cart.some(same)?cart.map(x=>same(x)?{...x,q:x.q+l.q}:x):[...cart,l]);
      visit("bag");
    }
  }
  const matches=items.filter(p=>p.name && (p.name+" "+p.cat).toLowerCase().includes(query.trim().toLowerCase()));
  const openProductDirect = (p, url) => {
    setPage("");
    setOpenNav("");
    toggle(false);
    setSearchOpen(false);
    show("");
    open(p);
    setRouteReady(true);
    if (typeof window !== "undefined" && window.location.hash !== url) {
      window.history.pushState(null, "", url);
    }
  };
  const renderCard=(p) => (
                <Card
                  key={p.i}
                  p={p}
                  onOpen={openProductDirect}
                  saved={saved.includes(p.i)}
                  save={() =>
                    save(
                      saved.includes(p.i)
                        ? saved.filter((i) => i !== p.i)
                        : [...saved, p.i],
                    )
                  }
                />
              );
  const activeOrders = orders.filter((o) => !isOrderReceived(o) && o.status !== "cancelled");
  const historyOrders = orders.filter((o) => isOrderReceived(o));
  const rows = direct ? [direct] : cart;
  const list = items
    .filter(
      (p) =>
        p.name &&
        (filter === "All Products" ||
          p.cat === filter ||
          (filter === "Unstitched" && rates[p.i]) ||
          (filter === "Accessories" && p.cat === "Cufflinks") ||
          (filter === "Sale" && p.off) ||
          (filter === "Saved" && saved.includes(p.i))) &&
        (!subFilter ||
          (subFilter === "summer" && [0, 4].includes(p.i)) ||
          (subFilter === "winter" && [16, 17, 18].includes(p.i)) ||
          (subFilter === "blended" && [6, 15].includes(p.i)) ||
          (subFilter === "rolex" && [1].includes(p.i)) ||
          (subFilter === "omega" && [19].includes(p.i)) ||
          (subFilter === "tissot" && [21].includes(p.i)) ||
          (subFilter === "seiko" && [1, 19].includes(p.i)) ||
          (subFilter === "oud" && [2, 10].includes(p.i)) ||
          (subFilter === "fresh" && [22].includes(p.i)) ||
          (subFilter === "gold" && [5, 20].includes(p.i)) ||
          (subFilter === "silver" && [23].includes(p.i))),
    )
    .sort(
      (a, b) =>
        [0, a.price - b.price, b.price - a.price, b.rating - a.rating][order],
    );
  const filters=(<div className="row">
              <h2>{page==="catalog"?filter:"All Products"}{subFilter&&<button className="subChip" onClick={()=>{setSubFilter("");location.hash="collection/"+slugify(filter)}}>{subFilter} ×</button>}</h2>
              <div className="tools">
                <select
                  aria-label="Category"
                  value={filter}
                  onChange={(e) => set(e.target.value)}
                >
                  {categories.map((t) => (
                    <option key={t} value={t}>{t==="All Products"?"All categories":t}</option>
                  ))}
                </select>
                <select
                  aria-label="Sort"
                  value={order}
                  onChange={(e) => sort(+e.target.value)}
                >
                  {["Sort by", "Price ↑", "Price ↓", "Rating"].map((t, j) => (
                    <option key={t} value={j}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>);
  return (
    <>
      {storeSettings.announcement_enabled && storeSettings.announcement_text && (
        <div className="notice">{storeSettings.announcement_text}</div>
      )}
      <header className={current||page?"siteHead":"siteHead floating"} onMouseLeave={()=>setOpenNav("")}>
        <button className="hamb" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}><Icon name="menu"/></button>
        <div className="identity"><Coin/><a href="#top" onClick={()=>{toggle(false);setOpenNav("")}}><strong className="brandWord">Nova <span className="brandAccent">Textile</span></strong></a></div>
        <nav className={menu?"expanded":""}>
          {navMenus.map((m) => (
            <div
              key={m.label}
              className={"navGroup" + (openNav === m.label ? " open" : "")}
              onMouseEnter={() => setOpenNav(m.label)}
            >
              <button
                type="button"
                className="navTrigger"
                aria-expanded={openNav === m.label}
                onClick={() => {
                  if (openNav === m.label) go(m.cat, "", m.slug);
                  else setOpenNav(m.label);
                }}
              >
                {m.label} <svg className="navCaret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div className="navDrop" role="menu">
                {m.subs.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    role="menuitem"
                    onClick={() => go(s.cat, s.sub, s.slug)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <a href="#best" onClick={()=>toggle(false)}>Best Sellers</a>
          <a href="#looks" onClick={()=>toggle(false)}>Lookbook</a>
          <button type="button" className="navSale" onClick={()=>go("Sale","","sale")}>Sale</button>
        </nav>
        <div className="actions" ref={searchWrap}>
          {["search","account","wishlist","track","bag"].map(t=><button key={t} className={t==="track"&&activeOrders.length>0?"trackActionBtn hasActive":undefined} aria-label={t==="account"&&user?user.name:t==="track"?"Track Order":t} aria-expanded={t==="search"?searchOpen:t==="account"&&user?profileOpen:undefined} title={t==="account"&&user?user.name:t==="track"?(activeOrders.length>0?`Track Order (${activeOrders.length} active)`:"Track Order"):undefined} onClick={()=>{toggle(false);if(t==="search"){show("");setProfileOpen(false);setSearchOpen(v=>!v)}else if(t==="account"){setSearchOpen(false);if(user){setConfirmLogout(false);setProfileOpen(v=>!v)}else{show("account")}}else if(["bag","wishlist","track"].includes(t)){setSearchOpen(false);setProfileOpen(false);visit(t)}else{setSearchOpen(false);setProfileOpen(false);show(t)}}}>{t==="account"&&user?<img className="avatarImg avatarNav" src={user.photo||makeAvatarDataUrl(user.name)} alt={user.name}/>:<Icon name={t}/>}{t==="wishlist"&&saved.length>0&&<sup>{saved.length}</sup>}{t==="track"&&activeOrders.length>0&&<sup className="trackLiveBadge">{activeOrders.length}</sup>}{t==="bag"&&cart.length>0&&<sup>{cart.reduce((n,p)=>n+p.q,0)}</sup>}</button>)}
          {profileOpen && user && (
            <div className="profileDrop" role="dialog" aria-label="My Profile">
              <div className="profileDropHead">
                <img className="avatarImg avatarDrop" src={user.photo||makeAvatarDataUrl(user.name)} alt={user.name}/>
                <div className="profileDropInfo">
                  <b>{user.name}</b>
                  <span>{user.email}</span>
                </div>
              </div>
              <div className="profileDropMenu">
                <button type="button" onClick={()=>{setProfileOpen(false);show("edit")}}>
                  <span className="profileMenuBtnLeft"><UserPen size={16} strokeWidth={2} aria-hidden="true"/><span>Edit Profile</span></span>
                </button>
                <button type="button" onClick={()=>{setProfileOpen(false);visit("history")}}>
                  <span className="profileMenuBtnLeft"><ReceiptText size={16} strokeWidth={2} aria-hidden="true"/><span>Order History</span></span>
                  <span className="profileCountBadge">{historyOrders.length}</span>
                </button>
              </div>
              <div className="profileDropFoot">
                <button type="button" className="profileDropLogout" onClick={()=>{setProfileOpen(false);setConfirmLogout(true)}}>
                  <LogOut size={15} strokeWidth={2} aria-hidden="true"/><span>Logout</span>
                </button>
              </div>
            </div>
          )}
          {searchOpen && (
            <div className="searchDrop" role="dialog" aria-label="Search products">
              <div className="searchDropRow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7"/></svg>
                <input
                  autoFocus
                  type="search"
                  placeholder="Search fabrics, watches, perfume..."
                  value={query}
                  onChange={(e) => search(e.target.value)}
                />
                <button type="button" className="searchDropClose" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              </div>
              <div className="searchDropList">
                {matches.length ? matches.slice(0, 8).map((p) => (
                  <a
                    key={p.i}
                    href={"#item-"+p.i}
                    onClick={() => setSearchOpen(false)}
                  >
                    <div className="searchThumb"><Photo i={p.i} /></div>
                    <div className="searchItemInfo">
                      <span>{suitTitles[p.i] || p.name}</span>
                      <small>{rates[p.i] ? "Unstitched" : p.cat}</small>
                    </div>
                    <b>{money(p.price)}</b>
                  </a>
                )) : <p className="searchDropEmpty">No matching products found.</p>}
              </div>
            </div>
          )}
        </div>
      </header>
      <a className="whatsapp" href={`https://wa.me/${String(storeSettings.whatsapp||"923108289013").replace(/\D/g,"").replace(/^0/,"92")}?text=Salam%20Nova%20Textile!%20I%20would%20like%20to%20inquire%20about%20your%20collection.`} target="_blank" rel="noopener noreferrer" aria-label={`Chat on WhatsApp (${storeSettings.whatsapp})`} title={`WhatsApp: ${storeSettings.whatsapp}`}>
        <svg viewBox="0 0 32 32" width="34" fill="white"><path fill="none" stroke="white" strokeWidth="2" d="M4 28l1.8-6A12.5 12.5 0 1 1 10 26.5Z"/><path d="M11 9q-5 3 1 10t11 3q1-2 0-3l-4-2-2 2q-4-2-5-5l2-2-2-3Z"/></svg>
      </a>
      {page==="checkout" ? <div key="view-checkout"><Checkout lines={rows} submit={confirmOrder} direct={direct} user={user} settings={storeSettings}/></div> :
       page==="confirmed" ? <div key="view-confirmed"><Confirmation order={orders[0]} settings={storeSettings}/></div> :
       page==="track" ? <div key="view-track"><Tracking orders={orders.filter(o=>!isOrderReceived(o))} historyCount={historyOrders.length} settings={storeSettings} onMarkReceived={markOrderReceived} onOpenHistory={()=>visit("history")} onTrackFound={(found)=>{const next=[found,...orders.filter(x=>x.id!==found.id)].slice(0,20);record(next);try{localStorage.setItem("nova-orders",JSON.stringify(next))}catch{}}}/></div> :
       page==="history" ? <div key="view-history"><OrderHistoryPage orders={historyOrders} user={user}/></div> :
       page==="search" ? <div key="view-search"><SearchPage onOpenProduct={openProductDirect} onVisit={visit}/></div> :
       POLICY_SLUGS.includes(page) ? <div key={"view-"+page}><PolicyPage slug={page} settings={storeSettings}/></div> :
       page==="catalog" ? <div key="view-catalog" className="wrap" id="products">
            {filters}
            <div id="grid" className="productGrid">
              {list.map(renderCard)}
            </div>
            {!list.length && "Tap a heart to save a product."}
          </div>
 : page ? <div key={"view-"+page} className="wrap shopping">
       <h1>{page==="bag"?"Shopping bag":"My wishlist"}</h1>
       {page==="wishlist" ? saved.length ? <div className="productGrid">{saved.filter(id=>items[id]?.name).map(id=>renderCard(items[id]))}</div> : <p>Tap the heart on a product to save it here.</p>
       : cart.length ? <div className="basket"><div>{cart.map((l,j)=>{
        const p=items.find(x=>x.name===l.name);
        if(!p||outdated([l]))return <div className="bagLine" key={j}>{l.name} · Price or availability changed <button onClick={()=>update(cart.filter((_,k)=>k!==j))}>Remove</button></div>;
        const adjust=n=>update(cart.map((x,k)=>k===j?{...x,q:Math.max(1,x.q+n)}:x));
        return <div className="bagLine" key={j}>
         <a className="bagPhoto" href={"#item-"+p.i}><Photo i={p.i} c={Math.max(0,shades.findIndex(c=>l.variant.startsWith(c)))}/></a>
         <div><a href={"#item-"+p.i}>{p.name}</a><p>{l.variant}</p>
         <div className="qty"><button aria-label="Decrease quantity" disabled={l.q===1} onClick={()=>adjust(-1)}>−</button>{l.q}<button aria-label="Increase quantity" onClick={()=>adjust(1)}>+</button></div></div>
         <div>{money(l.price*l.q)}<button onClick={()=>update(cart.filter((_,k)=>k!==j))}>Remove</button></div>
        </div>})}</div>
        <aside><h2>Order summary</h2><div className="row">Subtotal <b>{money(cart.reduce((sum,l)=>sum+l.price*l.q,0))}</b></div>
        <button className="cart" onClick={()=>checkout(null)}>Checkout</button></aside></div>:<p>Your bag is empty. Add items from the store to place a new order.</p>}
      </div> : current ? (
        <div key={"view-product-"+current.i}>
        <Product key={current.i+"-"+(current.version||current.name)} p={current} add={add} liked={saved.includes(current.i)} like={()=>save(saved.includes(current.i)?saved.filter(i=>i!==current.i):[...saved,current.i])}/>
        <section className="wrap relatedItems"><h2>You May Also Like</h2>
          <div className="productGrid">{items.filter(p=>p.name&&p.i!==current.i).sort((a,b)=>Number(b.cat===current.cat)-Number(a.cat===current.cat)).slice(0,4).map(renderCard)}</div>
        </section></div>
      ) : (!routeReady || (typeof window !== "undefined" && /^#(item-\d+|product\/|collection\/|bag$|wishlist$|catalog$|checkout$|confirmed$|track$|history$|search$|privacy-policy$|terms-of-service$|delivery-policy$|payment-faqs$|exchange-return-policy$)/i.test(window.location.hash))) ? (
        <div key="view-loading" style={{ minHeight: "65vh" }} />
      ) : (
        <div key="view-home">
          {media.hero.entries.length>0&&<Hero key={media.hero.revision||"initial"} slides={media.hero.entries}/>}
          <Categories go={go}/>
          <div className="wrap" id="products">
            {filters}
            <div className="productGrid">{(filter==="All Products"&&!order?[...list.filter(p=>p.i>=1000).reverse(),...featured.map(i=>items[i]).filter(p=>p.name),...list.filter(p=>p.i<1000&&!featured.includes(p.i))].slice(0,12):list.slice(0,12)).map(renderCard)}</div>
            {!list.length&&<p>Save a product using the heart to see it here.</p>}
            <button className="viewMore" onClick={()=>go(filter)}>View More</button>
          </div>
          {items.some(p=>p.name&&(p.best??defaults.includes(p.i)))&&<BestSellers renderCard={renderCard}/>}
          {media.looks.entries.length>0&&<Looks key={media.looks.revision||"initial"} reels={media.looks.entries}/>}
          <div id="sale">
            <h2>Weekly Sale</h2>
            <em>Up to 30% off</em>
            <Clock />
            <button onClick={() => go("Sale")}>
              Shop the sale ↗
            </button>
          </div>
          <Reviews />
        </div>
      )}
      <StoreFooter show={show} go={go} user={user} openSearch={()=>{window.scrollTo({top:0,behavior:"smooth"});show("");setProfileOpen(false);setSearchOpen(true)}}/>
      {confirmLogout && (
        <div className="ntCenterOverlay" role="alertdialog" aria-modal="true" aria-label="Confirm logout" onClick={(e)=>{if(e.target===e.currentTarget)setConfirmLogout(false)}}>
          <div className="ntLogoutModal">
            <div className="ntLogoutIcon"><LogOut size={22} strokeWidth={2} aria-hidden="true"/></div>
            <h3>Logout?</h3>
            <p>Are you sure you want to sign out of your Nova Textile account?</p>
            <div className="ntLogoutBtns">
              <button type="button" className="ntLogoutCancel" onClick={()=>setConfirmLogout(false)}>Cancel</button>
              <button type="button" className="ntLogoutConfirm" onClick={async()=>{setConfirmLogout(false);await handleLogout()}}>Logout</button>
            </div>
          </div>
        </div>
      )}
      <dialog id="drawer" ref={dialog} onCancel={() => show("")} onClick={(e) => { if (e.target === dialog.current) show(""); }}>
        <button className="drawerClose" type="button" aria-label="Close" onClick={() => show("")}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        {modal==="search"?<div className="find"><h2>Search</h2>
          <input autoFocus type="search" placeholder="Search products" value={query} onChange={e=>search(e.target.value)}/>
          {matches.length?matches.map(p=><a key={p.i} href={"#item-"+p.i} onClick={()=>show("")}>{p.name} ↗</a>):<p>No matching products</p>}
        </div>:(modal==="account"||modal==="history"||modal==="edit")?<AuthModal key={modal} initialView={modal==="history"?"history":modal==="edit"?"edit":"main"} user={user} onLogin={handleLogin} onLogout={handleLogout} onClose={()=>show("")} onVisit={visit} savedCount={saved.length} bagCount={cart.reduce((n,p)=>n+p.q,0)} activeOrderCount={activeOrders.length} historyOrders={historyOrders}/>:null}
      </dialog>
    </>
  );
}

function Icon({name}){
 const props = { size: 21, strokeWidth: 1.75, "aria-hidden": true };
 if (name === "wishlist") return <Heart {...props} />;
 if (name === "menu") return <Menu {...props} />;
 if (name === "search") return <Search {...props} />;
 if (name === "account") return <User {...props} />;
 if (name === "track") return <Truck {...props} />;
 return <ShoppingBag {...props} />;
}

function Looks({reels}){
 const [count,setCount]=useState(Math.min(3,reels.length));
 useEffect(()=>{
   const small=window.matchMedia("(max-width: 760px)");
   const resize=()=>setCount(small.matches?1:Math.min(3,reels.length));
   resize();
   small.addEventListener("change",resize);
   return ()=>small.removeEventListener("change",resize);
 },[]);
 const [step,move]=useState(0),[visible,see]=useState(false);
 const rail=useRef(null),start=useRef(0),done=useRef(new Set());
 const index=(step%reels.length+reels.length)%reels.length;
 useEffect(()=>{
   const obs=new IntersectionObserver(([entry])=>see(entry.intersectionRatio>=.25),{threshold:.25});
   obs.observe(rail.current);return ()=>obs.disconnect();
 },[]);
 function next(n){
   done.current.clear();
   move(s=>s+n);
 }
 function finish(i){
   if((i-index+reels.length)%reels.length>=count)return;
   done.current.add(i);
   if(done.current.size===count)next(1);
 }
 useEffect(()=>{
   const videos=rail.current.querySelectorAll("video");
   done.current.clear();
   videos.forEach((v,i)=>{
     v.pause();
     if(v.currentTime)v.currentTime=0;
   });
 },[step,count]);
 useEffect(()=>{
   const videos=rail.current.querySelectorAll("video");
   function sync(){
     videos.forEach((v,i)=>{
       const active=(i-index+reels.length)%reels.length<count;
       if(!active||!visible||document.hidden||done.current.has(i))v.pause();
       else {v.muted=true;v.play().catch(()=>{});}
     });
   }
   sync();
   document.addEventListener("visibilitychange",sync);
   return ()=>document.removeEventListener("visibilitychange",sync);
 },[step,index,visible,count]);
 return <section id="looks" className="wrap">
  <div className="row"><h2>Shop the Look</h2><div className="tools"><button className="ctrl" aria-label="Previous look" onClick={()=>next(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><button className="ctrl" aria-label="Next look" onClick={()=>next(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div></div>
  <div className="reels" ref={rail} onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=start.current-e.changedTouches[0].clientX;if(Math.abs(dx)>50)next(Math.sign(dx))}}>
   {reels.map(({key,product:id,backup,src,title},i)=>{
    const pos=(i-index+reels.length)%reels.length,active=pos<count;
    return <div key={key} aria-hidden={!active} inert={!active} className={"lookCard slot"+pos} style={{"--pos":pos===reels.length-1&&pos>=count?-1:pos}}>
     <video muted playsInline preload={active?"metadata":"none"} aria-label={"Look "+(i+1)}
      style={{objectPosition:key==="fabric"?"68% center":key==="perfume"?"61% center":"center"}}
      src={src}
      onEnded={()=>finish(i)} onClick={e=>{const v=e.currentTarget;if(v.paused){done.current.delete(i);v.play().catch(()=>{})}else v.pause()}}
      onError={e=>{const v=e.currentTarget;if(backup&&!v.dataset.fallback){v.dataset.fallback="yes";v.src="/"+backup+".mp4";if(active&&visible)v.play().catch(()=>{})}else if(active)finish(i)}}/>
     {items[id]?.name&&<a href={"#item-"+id}>{title||items[id].name}<span>↗</span></a>}
    </div>})}
  </div>
 </section>
}

const help={
 "Hello":"Salam! Welcome to Nova Textile 👋 How can I help you today? Ask about fabrics, watches, perfumes, delivery, payment, or order tracking!\n\nاردو: السلام علیکم! نووا ٹیکسٹائل میں خوش آمدید — کپڑے، گھڑیاں، پرفیوم، ڈلیوری یا آرڈر کے بارے میں کچھ بھی پوچھیں!",
 "Delivery":"• Nationwide delivery across Pakistan in 3–7 working days.\n• Free delivery on orders above Rs. 5,000 (Rs. 250 standard fee below Rs. 5,000).\n\nاردو: پورے پاکستان میں 3 سے 7 ورکنگ دن میں ڈلیوری۔ Rs. 5,000 سے زائد آرڈر پر ڈلیوری بالکل مفت ہے۔",
 "Track order":"• Every order gets a unique Tracking ID (e.g. NT-XXXX-XXXX).\n• Open Track Order from the top bar to see live status: Accepted → Processing → Dispatched → Out for Delivery → Delivered.\n\nاردو: ہر آرڈر کی الگ ٹریکنگ آئی ڈی ملتی ہے۔ اوپر Track Order آئیکن سے اپنا آرڈر لائیو ٹریک کریں۔",
 "Returns":"• Easy 7-day Exchange & Return policy on unused, uncut fabrics & sealed items.\n• Damaged or wrong item? Nova Textile covers 100% return shipping. WhatsApp: +92 310 8289013.\n\nاردو: 7 دن کے اندر آسان تبدیلی اور واپسی کی سہولت (ان سلا کپڑا غیر کٹا اور اصل پیکنگ میں ہونا ضروری ہے)۔",
 "Payment":"• Cash on Delivery (COD) available nationwide with zero hidden charges.\n• Completed orders include a downloadable PDF invoice in Order History.\n\nاردو: پورے پاکستان میں کیش آن ڈلیوری (COD) کی سہولت دستیاب ہے، کوئی اضافی چارجز نہیں۔",
 "Privacy":"• We only collect your name, phone & address to deliver your parcel safely.\n• Your data is never sold or shared with third parties.\n\nاردو: آپ کی ذاتی معلومات مکمل محفوظ ہیں اور صرف پارسل کی ترسیل کے لیے استعمال ہوتی ہیں۔",
 "Terms":"• All prices are in PKR. Stitched photos are for styling reference; unstitched suits include fabric only.\n\nاردو: تمام قیمتیں PKR میں ہیں۔ سلے ہوئے سوٹ کی تصاویر صرف ریفرنس کے لیے ہیں، آرڈر میں ان سلا کپڑا شامل ہوتا ہے۔"
};
const topics=[
 ["Hello","hello hi hey salam assalam salaam aoa سلام"],
 ["Delivery","shipping delivery parcel courier charges free kitny din kab milega pohanchay ڈلیوری"],
 ["Track order","tracking status track order kahan mera ٹریک"],
 ["Payment","payment cod cash pay paisay invoice ادائیگی پیسے"],
 ["Returns","return exchange refund replace change wapis تبدیلی واپسی"],
 ["Privacy","privacy data safe private security پرائیویسی"],
 ["Terms","terms conditions policy rules شرائط پالیسی"],
 ["Fabric","fabric fabrics cotton linen kapra kapray suit shalwar unstitched meter metres thaan tan kurta blended کپڑا"],
 ["Fragrances","fragrance perfume perfumes oud noir khushbu scent attar پرفیوم"],
 ["Watches","watch watches time ghari ghadi regent گھڑی"],
 ["Cufflinks","cufflinks cufflink onyx cuff buttons"],
 ["Sale","sale discount deals offers off sasta سیل"]
];
function reply(q){
 if(help[q])return [help[q]];
 const words=(q.toLowerCase().match(/[a-z0-9\u0600-\u06FF]+/g)||[]);
 const scores=topics.map(([name,examples])=>[name,words.reduce((n,w)=>n+(examples.split(" ").includes(w)?1:0),0)]).sort((a,b)=>b[1]-a[1]);
 const tag=scores[0][1]?scores[0][0]:"";
 if(help[tag])return [help[tag]];
 const limit=Number(words.find(w=>/^\d{3,}$/.test(w)));
 const cut=words.includes("thaan")||words.includes("tan")?3:words.includes("6")?2:words.includes("5")?1:0;
 const specific=items.find(p=>p.name&&words.includes(p.name.toLowerCase().split(" ")[0]));
 const results=items.filter(p=>p.name&&(specific?p===specific:tag==="Fabric"?rates[p.i]:tag==="Sale"?p.off:tag?p.cat===tag:limit||/price|rates|products|budget|qeemat/.test(q.toLowerCase())))
 .map(p=>({id:p.i,text:p.name+(rates[p.i]?" · "+lengths[cut]:""),price:rates[p.i]?.[cut]??p.price})).filter(p=>!limit||p.price<=limit).sort((a,b)=>a.price-b.price);
 return results.length?["Explore these options",results]:[limit?"No matching items within that budget.":"Ask about fabrics, watches, perfume, delivery or sale prices. Try “5 meter linen”."];
}
function StoreFooter({show,go,user,openSearch}){
 const [hint,showHint]=useState(true);
 const [subEmail,setSubEmail]=useState(""),[subMsg,setSubMsg]=useState(""),[subErr,setSubErr]=useState("");
 useEffect(()=>{
   if(!subMsg)return;
   const t=setTimeout(()=>setSubMsg(""),10000);
   return ()=>clearTimeout(t);
 },[subMsg]);
 function handleSubscribe(e){
   e.preventDefault();
   setSubErr("");setSubMsg("");
   const clean=subEmail.trim().toLowerCase();
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)){
     setSubErr("Please enter a valid email address.");
     return;
   }
   try{
     const list=JSON.parse(localStorage.getItem("nova-subscribers")||"[]");
     const arr=Array.isArray(list)?list:[];
     if(arr.includes(clean)){
       setSubMsg("You're already subscribed! We'll keep you updated with Nova Textile offers.");
     }else{
       localStorage.setItem("nova-subscribers",JSON.stringify([clean,...arr].slice(0,100)));
       setSubMsg("Subscribed! Thank you for joining Nova Textile.");
     }
   }catch{
     setSubMsg("Subscribed! Thank you for joining Nova Textile.");
   }
   setSubEmail("");
 }
 const [open,toggle]=useState(false),[history,log]=useState([]),[draft,type]=useState(""),end=useRef(null);
 async function ask(q){
   if(!q.trim())return;
   showHint(false);toggle(true);type("");
   const answer=reply(q);
   const row=[q,...answer];
   log(h=>[...h.slice(-12),row]);
   if(!answer[0].startsWith("Ask about") || !window.LanguageModel)return;
   let session;
   try {
     if(await window.LanguageModel.availability()!=="available")return;
     const choices=[...topics.map(([name])=>name),...items.filter(p=>p.name).map(p=>p.name)];
     session=await window.LanguageModel.create();
     const label=(await session.prompt("Classify a shopper request. Return just one exact label from "+choices.join(", ")+" or Unknown. Request: "+q)).trim();
     if(choices.includes(label))log(h=>h.map(m=>m===row?[q,...reply(label+" "+q)]:m));
   }catch{}finally{session?.destroy()}
 }
 useEffect(()=>{if(open)end.current.scrollTop=end.current.scrollHeight},[history,open]);
 return <>
 <footer className="wrap novaFoot" id="footer">
 <div className="benefits">{[
 ["Free Delivery","On orders over Rs. 5,000","M2 5h12v12H2zM14 9h4l4 5v3h-8M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M21 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0"],
 ["Support","Ask Nova anytime","M3 15v-3a9 9 0 0 1 18 0v5q0 4-8 4M3 12h4v6H3zM17 12h4v6h-4z"],
 ["Cash on Delivery","Preview checkout","M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3"]
 ].map(([a,b,d])=><div key={a}><svg viewBox="0 0 24 24"><path d={d}/></svg><div><b>{a}</b><br/>{b}</div></div>)}</div>
 <div className="footCols">
 <div className="contact"><b>Need help</b>
 {[
 ["WhatsApp:","+92 310 8289013","M4 20l1-4a9 9 0 1 1 4 4l-5 1M9 8q-1 6 7 8","https://wa.me/923108289013"],
 ["Days:","(Mon–Sat, 10am–5pm)","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2",""],
 ["Phone:","+92 310 8289013","M3 4l4-1 3 5-2 2q2 4 6 6l2-2 5 3-1 4Q5 20 3 4Z","tel:+923108289013"],
 ["Email:","support@novatextile.pk","M2 5h20v14H2zM2 6l10 8L22 6","mailto:support@novatextile.pk"]
 ].map(([label,value,path,href])=><div className="contactRow" key={label}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d={path}/></svg><span><strong>{label}</strong> {href?<a className="footUnderline" href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noopener noreferrer":undefined}>{value}</a>:<span className="contactVal">{value}</span>}</span></div>)}
 <button type="button" className="footChatLink" onClick={()=>toggle(true)}>Chat with Nova</button></div>
 <div className="footPolicyCol"><b>Customer Service</b><ul>{[["privacy-policy","Privacy Policy"],["terms-of-service","Terms of Service"],["delivery-policy","Delivery Policy"],["payment-faqs","Payment FAQs"],["exchange-return-policy","Exchange & Return Policy"]].map(([slug,label])=><li key={slug}><a className="footUnderline" href={"#"+slug}>{label}</a></li>)}</ul></div>
 <div><b>Quick links</b><a href="#search" onClick={()=>toggle(false)}>Search</a><a href="#track" onClick={()=>toggle(false)}>Track Order</a><button onClick={()=>go("All Products")}>All Products</button><a href="#best">Best Sellers</a></div>
 <div><b>Our Brand</b>Nova Textile brings together Pakistani unstitched menswear, watches, cufflinks and fragrances. Choose your fabric by the metre or the full thaan.</div>
 </div>
 <div className="subscribe">
  <b>Subscribe to our emails</b>
  <p className="subscribeSub">Get exclusive seasonal drops, unstitched collections &amp; sale alerts.</p>
  <form className="subscribeForm" onSubmit={handleSubscribe}>
   <div className="subscribeInputWrap">
    <Mail size={16} strokeWidth={1.9} className="subscribeIco" aria-hidden="true"/>
    <input type="email" required value={subEmail} onChange={e=>{setSubEmail(e.target.value);if(subErr)setSubErr("")}} placeholder="Enter your email address" aria-label="Email address"/>
   </div>
   <button type="submit" className="subscribeBtn"><span>Subscribe</span><Send size={14} strokeWidth={2.2} aria-hidden="true"/></button>
  </form>
  {subMsg&&<div className="subscribeOk" role="status"><CheckCircle2 size={15} strokeWidth={2.2} aria-hidden="true"/><span>{subMsg}</span></div>}
  {subErr&&<div className="subscribeErr" role="alert">{subErr}</div>}
 <div className="socials" aria-label="Social channels coming soon" title="Social channels coming soon">
 {[
 ["Facebook","M14 22V13h3l.5-4H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9Z"],
 ["Instagram","M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 7h1"],
 ["YouTube","M6 5h12q4 0 4 4v6q0 4-4 4H6q-4 0-4-4V9q0-4 4-4ZM10 9v6l5-3Z"],
 ["TikTok","M13 3h3q1 4 5 4v3q-3 0-5-2v8a6 6 0 1 1-7-6v3a3 3 0 1 0 4 3Z"]
 ].map(([name,d])=><svg key={name} role="img" aria-label={name} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="1.8"><path d={d}/></svg>)}</div>
 <div className="payments" title="Payment preview"><span className="mc"><i/>Mastercard</span><span className="cod">CASH ON<br/>DELIVERY</span><span className="bank">BANK<br/>TRANSFER</span><span className="visa">VISA</span></div>© 2026 Nova Textile · Pakistan · PKR</div>
 </footer>
 {hint&&!open&&<div className="chatPromptStack">
   <div className="chatGreetCard">
     <span>👋 Hi! How can we help?</span>
     <button type="button" className="chatGreetClose" onClick={()=>showHint(false)} aria-label="Dismiss greeting">
       <X size={13} strokeWidth={2.4} aria-hidden="true"/>
     </button>
   </div>
   <div className="chatQuickList">
     {[
       ["I have a question","Hello"],
       ["Delivery & Track Order","Delivery"],
     ].map(([label,q])=><button type="button" key={label} className="chatQuickChip" onClick={()=>ask(q)}>{label}</button>)}
   </div>
 </div>}
 <button type="button" className="novaChat" aria-label="Chat with Nova" aria-expanded={open} onClick={()=>{showHint(false);toggle(!open)}}>
   <MessageCircle size={25} strokeWidth={2} aria-hidden="true"/>
   {hint&&!open&&<span className="chatUnreadDot" aria-hidden="true">1</span>}
 </button>
 {open&&<aside className="chatBox">
  <div className="chatHead">
   <div className="chatHeadLeft">
    <img className="chatBrandLogo" src="/icon.svg" alt="Nova Textile"/>
    <div>
     <b>Nova Textile</b>
     <span className="chatOnline"><i aria-hidden="true"/>Shopping Assistant · Online</span>
    </div>
   </div>
   <button type="button" className="chatCloseBtn" aria-label="Close chat" onClick={()=>toggle(false)}><X size={17} strokeWidth={2.2} aria-hidden="true"/></button>
  </div>
  <div className="messages" ref={end} aria-live="polite">
   <div className="chatRow bot">
    <img className="chatMsgAvatar" src="/icon.svg" alt="Nova"/>
    <div className="chatBubbleWrap">
     <small className="chatSender">Nova</small>
     <div className="chatBubble">Salam! What can I help you find today?</div>
    </div>
   </div>
   {history.map(([q,a,links],i)=>{
    const userLabel=user?.name?user.name.split(/\s+/)[0]:"User";
    return <div className="chatTurn" key={i}>
     <div className="chatRow mineRow">
      <div className="chatBubbleWrap">
       <small className="chatSender">{userLabel}</small>
       <div className="chatBubble">{q}</div>
      </div>
      {user?<img className="chatMsgAvatar userPhoto" src={user.photo||makeAvatarDataUrl(user.name)} alt={userLabel}/>:<span className="chatMsgAvatar userGuest" aria-hidden="true"><User size={14} strokeWidth={2.2}/></span>}
     </div>
     <div className="chatRow bot">
      <img className="chatMsgAvatar" src="/icon.svg" alt="Nova"/>
      <div className="chatBubbleWrap">
       <small className="chatSender">Nova</small>
       <div className="chatBubble">
        <span>{a}</span>
        {links?.length>0&&<div className="chatLinks">{links.map(l=><a key={l.id} href={"#item-"+l.id} onClick={()=>toggle(false)}><span>{l.text}</span><b>{money(l.price)}</b></a>)}</div>}
       </div>
      </div>
     </div>
    </div>;
   })}
  </div>
  <div className="suggest">{["5 m linen","Perfume","Delivery","Sale"].map(q=><button type="button" key={q} onClick={()=>ask(q)}>{q}</button>)}</div>
  <form className="chatForm" onSubmit={e=>{e.preventDefault();ask(draft)}}>
   <input autoFocus maxLength={180} placeholder="Ask Nova anything..." aria-label="Message" value={draft} onChange={e=>type(e.target.value)}/>
   <button type="submit" className="chatSendBtn" aria-label="Send" disabled={!draft.trim()}><Send size={15} strokeWidth={2.2} aria-hidden="true"/></button>
  </form>
 </aside>}
 </>
}

function BestSellers({renderCard}){
 const track=useRef(null), [hold,setHold]=useState(false);
 function slide(dir){
   const el=track.current;
   if(!el||el.children.length<2)return;
   const delta=el.children[1].offsetLeft-el.children[0].offsetLeft;
   const max=el.scrollWidth-el.clientWidth;
   const left=dir>0&&el.scrollLeft>=max-2?0:dir<0&&el.scrollLeft<2?max:el.scrollLeft+dir*delta;
   el.scrollTo({left,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 }
 useEffect(()=>{
   if(hold||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
   const timer=setInterval(()=>{
     const box=track.current.getBoundingClientRect();
     if(!document.hidden&&box.top<innerHeight&&box.bottom>0&&!track.current.contains(document.activeElement))slide(1);
   },4500);
   return ()=>clearInterval(timer);
 },[hold]);
 return <section id="best" className="wrap" onMouseEnter={()=>setHold(true)} onMouseLeave={()=>setHold(false)}>
   <div className="row"><h2>Best Sellers</h2><div className="tools">
    <button className="ctrl" aria-label="Previous best seller" onClick={()=>slide(-1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
    <button className="ctrl" aria-label="Next best seller" onClick={()=>slide(1)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>
   </div></div>
   <div className="productGrid" ref={track} onTouchStart={()=>setHold(true)} onTouchEnd={()=>setHold(false)} onTouchCancel={()=>setHold(false)}>
   {items.filter(p=>p.name&&(p.best??defaults.includes(p.i))).map(renderCard)}
   </div>
 </section>
}

const collectionCards=[
  {label:"UNSTITCHED",cat:"Unstitched",i:15,v:0},
  {label:"Winter Karandi",cat:"Unstitched",i:16,v:0},
  {label:"WATCHES",cat:"Watches",i:1,v:0},
  {label:"Fragrances",cat:"Fragrances",i:10,v:0},
  {label:"Cufflinks",cat:"Cufflinks",i:5,v:0},
  {label:"WINTER SALE",cat:"Sale",i:18,v:0}
];
function Categories({go}){
 const rail=useRef(null),[at,setAt]=useState(0);
 function jump(i){
   const el=rail.current;
   if(!el?.children[i])return;
   setAt(i);
   el.scrollTo({left:el.children[i].offsetLeft,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
 }
 return <section className="wrap categories">
  <div className="catHead">
    <h2>Explore Our Collection</h2>
    <p className="catSub">Find your perfect Unstitched Suits, Watches, Fragrances &amp; Accessories, all in one place</p>
  </div>
  <div id="cats" ref={rail} onScroll={e=>{
    const el=e.currentTarget;
    const step=el.children[1]?.offsetLeft||1;
    setAt(Math.min(collectionCards.length-1,Math.max(0,Math.round(el.scrollLeft/step))));
  }}>
   {collectionCards.map((c,idx)=><button key={c.label} onClick={()=>go(c.cat)}>
    <div className="catImg"><Photo i={c.i} v={c.v}/></div>
    <span className="catLabel">{c.label} <span className="catArrow" aria-hidden="true">→</span></span>
   </button>)}
  </div>
  <div className="catDots" role="group" aria-label="Collection slides">
    {collectionCards.map((c,i)=><button key={c.label} aria-label={"Show "+c.label} aria-pressed={at===i} onClick={()=>jump(i)}/>)}
  </div>
 </section>
}

function OrderSummary({lines,settings=DEFAULT_STORE_SETTINGS}){
 const subtotal=lines.reduce((n,l)=>n+l.price*l.q,0);
 const freeAbove=Number(settings?.free_shipping_above ?? 5000);
 const fee=Number(settings?.delivery_fee ?? 250);
 const shipping=subtotal>freeAbove?0:fee;
 return <aside className="receipt">
  <h2>Order summary</h2>
  {lines.map((l,j)=>{
    const product=items.find(p=>p.name===l.name);
    return <div className="receiptLine" key={j}>
     {product&&<div className="receiptPhoto"><Photo i={product.i} c={Math.max(0,shades.findIndex(c=>l.variant.startsWith(c)))}/></div>}
     <div><b>{l.name}</b><p>{l.variant} · Qty {l.q}</p></div>
     <b>{money(l.price*l.q)}</b>
    </div>
  })}
  <div className="sum"><span>Subtotal</span>{money(subtotal)}</div>
  <div className="sum"><span>Delivery</span>{shipping?money(shipping):"Free"}</div>
  <div className="sum finalSum"><span>Total</span>{money(subtotal+shipping)}</div>
 </aside>
}
function Checkout({lines,submit,direct,user,settings=DEFAULT_STORE_SETTINGS}){
 const [error,setError]=useState("");
 const [fieldErrors,setFieldErrors]=useState({});
 const [method,setMethod]=useState("cod");
 const [jcTid,setJcTid]=useState("");
 const [copiedJc,setCopiedJc]=useState(false);
 if(!lines.length)return <EmptyOrder/>;
 const clearFieldErr=(k)=>setFieldErrors(prev=>prev[k]?{...prev,[k]:""}:prev);
 function place(e){
   e.preventDefault();
   setError("");
   const formEl=e.currentTarget;
   const form=new FormData(formEl);
   const name=String(form.get("name")||"").trim();
   const phone=String(form.get("phone")||"").trim();
   const email=String(form.get("email")||"").trim();
   const address=String(form.get("address")||"").trim();
   const city=String(form.get("city")||"").trim();
   const province=String(form.get("province")||"").trim();
   const postal=String(form.get("postal")||"").trim();
   const errs={};
   if(!name)errs.name="Full name is required.";
   else if(name.length<2)errs.name="Enter at least 2 characters for your name.";
   if(!phone)errs.phone="Mobile number is required.";
   else if(!/^(?:[+]92|0)3[0-9]{9}$/.test(phone.replace(/[ -]/g,"")))errs.phone="Enter a valid Pakistani mobile number (e.g. 0310 8289013).";
   if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))errs.email="Enter a valid email address.";
   if(!address)errs.address="Street address is required.";
   else if(address.length<5)errs.address="Please enter your complete street address.";
   if(!city)errs.city="City is required.";
   else if(city.length<2)errs.city="Please enter a valid city name.";
   if(!province)errs.province="Please select your province or region.";
   if(postal&&!/^[0-9]{5}$/.test(postal))errs.postal="Postal code must be 5 digits.";
   let paymentLabel = "Cash on Delivery (COD)";
   if (method === "jazzcash" && settings.jazzcash_enabled) {
     const cleanTid = jcTid.trim();
     if (!cleanTid || cleanTid.length < 4) errs.jcTid="Please enter your JazzCash Transaction ID (TID).";
     else paymentLabel = "JazzCash (TID: " + cleanTid + ")";
   }
   if(Object.keys(errs).length){
     setFieldErrors(errs);
     setError("Please fill in all required fields highlighted in red.");
     const firstKey=Object.keys(errs)[0];
     const target=formEl.elements.namedItem(firstKey);
     if(target&&typeof target.focus==="function")target.focus();
     return;
   }
   setFieldErrors({});
   submit({
     payment: paymentLabel,
     customer: name,
     phone,
     email,
     address,
     city,
     province,
     postal_code: postal,
   });
 }
 return <section className="wrap orderPage">
  <h1>Checkout</h1>
  <p className="previewNote">Estimated delivery: {settings.delivery_eta || "3 to 7 working days"} across Pakistan once accepted by {settings.store_name || "Nova Textile"}.</p>
  <form className="orderGrid" onSubmit={place} autoComplete="off" noValidate>
   <div className="delivery">
    <h2>Customer details</h2>
    <div className="fields">
     <label>Full name *<input name="name" className={fieldErrors.name?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.name} defaultValue={user?.name||""} onChange={()=>clearFieldErr("name")} placeholder="First and last name"/>{fieldErrors.name&&<span className="fieldErr" role="alert">{fieldErrors.name}</span>}</label>
     <label>Mobile number *<input name="phone" type="tel" className={fieldErrors.phone?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.phone} onChange={()=>clearFieldErr("phone")} placeholder="0310 8289013"/>{fieldErrors.phone&&<span className="fieldErr" role="alert">{fieldErrors.phone}</span>}</label>
     <label className="wide">Email (optional)<input name="email" type="email" className={fieldErrors.email?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.email} defaultValue={user?.email||""} onChange={()=>clearFieldErr("email")} placeholder="you@example.com"/>{fieldErrors.email&&<span className="fieldErr" role="alert">{fieldErrors.email}</span>}</label>
    </div>
    <h2>Delivery address</h2>
    <div className="fields">
     <label className="wide">Street address *<input name="address" className={fieldErrors.address?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.address} onChange={()=>clearFieldErr("address")} placeholder="House, street, sector or area"/>{fieldErrors.address&&<span className="fieldErr" role="alert">{fieldErrors.address}</span>}</label>
     <label>City *<input name="city" className={fieldErrors.city?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.city} onChange={()=>clearFieldErr("city")} placeholder="City"/>{fieldErrors.city&&<span className="fieldErr" role="alert">{fieldErrors.city}</span>}</label>
     <label>Province or region *<select name="province" className={fieldErrors.province?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.province} defaultValue="" onChange={()=>clearFieldErr("province")}><option disabled value="">Select region</option>{["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan","Islamabad Capital Territory","Gilgit-Baltistan","Azad Jammu and Kashmir"].map(v=><option key={v}>{v}</option>)}</select>{fieldErrors.province&&<span className="fieldErr" role="alert">{fieldErrors.province}</span>}</label>
     <label>Postal code (optional)<input name="postal" className={fieldErrors.postal?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.postal} inputMode="numeric" onChange={()=>clearFieldErr("postal")} placeholder="5 digits"/>{fieldErrors.postal&&<span className="fieldErr" role="alert">{fieldErrors.postal}</span>}</label>
     <label>Country<input value="Pakistan" readOnly/></label>
    </div>
    <h2>Payment Method</h2>
    <div className="payOptions">
      <label className={"codChoice" + (method==="cod"?" activePay":"")}>
        <input type="radio" name="payment" value="cod" checked={method==="cod"} onChange={()=>setMethod("cod")}/>
        Cash on Delivery
        <span>COD</span>
      </label>
      {settings.jazzcash_enabled && (
        <label className={"codChoice" + (method==="jazzcash"?" activePay":"")}>
          <input type="radio" name="payment" value="jazzcash" checked={method==="jazzcash"} onChange={()=>setMethod("jazzcash")}/>
          JazzCash Transfer
          <span>0% Fee</span>
        </label>
      )}
    </div>
    {method==="jazzcash" && settings.jazzcash_enabled && (
      <div className="cardPanel">
        <p style={{margin:"0 0 10px",fontSize:"13.5px"}}>
          Send total amount to JazzCash account: <b>{settings.jazzcash_number || settings.whatsapp}</b>
          {settings.jazzcash_name ? ` (${settings.jazzcash_name})` : ""}
          {" "}
          <button type="button" style={{textDecoration:"underline",fontWeight:600,marginLeft:"6px"}} onClick={()=>{navigator.clipboard?.writeText(settings.jazzcash_number||settings.whatsapp);setCopiedJc(true);setTimeout(()=>setCopiedJc(false),2000)}}>
            {copiedJc ? "Copied ✓" : "Copy Number"}
          </button>
        </p>
        <div className="fields">
          <label className="wide">JazzCash Transaction ID (TID) *
            <input name="jcTid" type="text" className={fieldErrors.jcTid?"fieldInvalid":undefined} aria-invalid={!!fieldErrors.jcTid} value={jcTid} onChange={e=>{setJcTid(e.target.value);clearFieldErr("jcTid")}} placeholder="Enter TID from JazzCash SMS / receipt"/>
            {fieldErrors.jcTid&&<span className="fieldErr" role="alert">{fieldErrors.jcTid}</span>}
          </label>
        </div>
      </div>
    )}
   </div>
   <div><OrderSummary lines={lines} settings={settings}/>{error&&<p role="alert" className="authErr">{error}</p>}<button className="cart">{method==="jazzcash"?"Confirm JazzCash Order →":"Confirm Order (COD) →"}</button></div>
  </form>
 </section>
}
function EmptyOrder(){
 return <section className="wrap orderPage"><h1>No items yet</h1><a href="#catalog">Browse the collection →</a></section>
}
function Confirmation({order,settings=DEFAULT_STORE_SETTINGS}){
 if(!order)return <EmptyOrder/>;
 const stageIdx = getOrderStageIndex(order);
 const stage = ORDER_STAGES[stageIdx];
 return <section className="wrap orderPage compact">
  <div className="checkMark">✓</div><h1>Order Accepted by Shop</h1>
  <p>Order <b>{order.id}</b> · {order.date} · <b>{order.payment||"Cash on Delivery (COD)"}</b></p>
  <p className="liveStatusNote"><span className="livePulse" aria-hidden="true"/> Status: <b>{stage.label}</b> — {stage.detail}</p>
  <div className="deliveryEtaPill" style={{margin:"0 auto 18px"}}>
    Estimated Delivery: <b>{settings.delivery_eta || "3 to 7 working days"}</b>
  </div>
  <OrderSummary lines={order.lines} settings={settings}/>
  <a className="cart" href="#track">Track Order Progress →</a><a href="#top">Continue shopping</a>
 </section>
}
function Tracking({orders,historyCount,settings=DEFAULT_STORE_SETTINGS,onMarkReceived,onOpenHistory,onTrackFound}){
 const [lookupId, setLookupId] = useState("");
 const [lookupBusy, setLookupBusy] = useState(false);
 const [lookupErr, setLookupErr] = useState("");
 async function handleLookup(e){
   e.preventDefault();
   const clean = lookupId.trim().toUpperCase();
   if(!clean) return;
   setLookupBusy(true);
   setLookupErr("");
   try {
     const res = await fetch("/api/orders?ids=" + encodeURIComponent(clean), { cache: "no-store" });
     const json = await res.json();
     const found = json?.orders?.[0];
     if (!found) {
       setLookupErr("No order found with ID " + clean + ". Please check your Order ID.");
     } else {
       onTrackFound({
         id: found.id,
         date: new Date(found.created_at).toLocaleDateString("en-GB"),
         createdAt: Date.parse(found.created_at) || Date.now(),
         status: found.status || "accepted",
         status_history: found.status_history || [],
         payment: found.payment_method || "Cash on Delivery (COD)",
         customer: found.customer_name || "",
         city: found.city || "",
         lines: Array.isArray(found.lines) ? found.lines : [],
         received: found.status === "delivered",
       });
       setLookupId("");
     }
   } catch {
     setLookupErr("Could not check order right now. Please try again.");
   } finally {
     setLookupBusy(false);
   }
 }
 return <section className="wrap orderPage trackPageWide">
  <div className="trackPageHead">
   <h1>Track Your Order</h1>
   <p>Live status updates directly from Nova Textile. Orders are delivered within <b>{settings.delivery_eta || "3 to 7 working days"}</b> after shop acceptance.</p>
   <form className="trackLookupForm" onSubmit={handleLookup}>
     <Search size={17} strokeWidth={2} className="trackLookupIco" aria-hidden="true"/>
     <input
       type="text"
       placeholder="Enter Tracking ID (e.g. NT-ZELA-13K7)"
       value={lookupId}
       onChange={(e)=>setLookupId(e.target.value)}
     />
     <button type="submit" disabled={lookupBusy}>{lookupBusy ? "Checking..." : "Track"}</button>
   </form>
   {lookupErr && <p className="authErr" role="alert" style={{marginTop:"8px"}}>{lookupErr}</p>}
  </div>
  {orders.length ? (
    <div className="bagOrderList" style={{margin:"24px 0 28px"}}>
      {orders.map((ord) => (
          <div className="bagOrderCard trackOrderCardWide" key={ord.id}>
            <div className="trackMeta">
              <b>{ord.id} · {ord.date}</b>
              <span>{ord.payment || "Cash on Delivery (COD)"}</span>
            </div>
            <div className="trackOrderGrid">
              <div className="trackLeftCol">
                <LiveStepper order={ord} onMarkReceived={onMarkReceived} />
              </div>
              <div className="trackRightCol">
                <OrderSummary lines={ord.lines} settings={settings}/>
              </div>
            </div>
          </div>
      ))}
    </div>
  ) : <p style={{margin:"24px 0",textAlign:"center"}}>No active orders right now. Enter your Tracking ID above to track an order.</p>}
 </section>
}
function SearchPage({onOpenProduct,onVisit}){
 const [q,setQ]=useState("");
 const clean=q.trim().toLowerCase();
 const prodResults=clean?items.filter((p)=>{
  if(!p?.name)return false;
  const hay=[p.name,p.cat,p.shade,p.description,rates[p.i]?"unstitched fabric suit shalwar kameez":"",String(p.price||"")].filter(Boolean).join(" ").toLowerCase();
  return clean.split(/\s+/).every((word)=>hay.includes(word));
 }):[];
 const storePages=[
  {slug:"track",title:"Track Your Order",keywords:"track order status parcel delivery shipping"},
  {slug:"history",title:"Order History & Invoices",keywords:"order history invoice receipt completed"},
  {slug:"delivery-policy",title:"Delivery Policy",keywords:"delivery shipping charges free days pakistan"},
  {slug:"payment-faqs",title:"Payment FAQs",keywords:"payment cod cash jazzcash faq invoice"},
  {slug:"exchange-return-policy",title:"Exchange & Return Policy",keywords:"exchange return refund replace policy"},
  {slug:"privacy-policy",title:"Privacy Policy",keywords:"privacy data policy"},
  {slug:"terms-of-service",title:"Terms of Service",keywords:"terms service conditions policy"},
  {slug:"bag",title:"Shopping Bag",keywords:"bag cart checkout"},
  {slug:"wishlist",title:"My Wishlist",keywords:"wishlist saved heart favorites"},
 ];
 const pageResults=clean?storePages.filter((pg)=>clean.split(/\s+/).every((w)=>(pg.title+" "+pg.keywords).toLowerCase().includes(w))):[];
 return <section className="wrap searchPage">
  <div className="searchPageHead">
   <h1>Search</h1>
  </div>
  <div className="spBoxWrap">
   <div className="spInputBox">
    <div className="spField">
     <span className="spFloatLabel">Search</span>
     <input
      autoFocus
      type="text"
      value={q}
      onChange={(e)=>setQ(e.target.value)}
      placeholder="Search products, fabrics, watches, policies..."
      aria-label="Search"
     />
    </div>
    {q&&<button type="button" className="spClearBtn" aria-label="Clear search" onClick={()=>setQ("")}><X size={14} strokeWidth={2.2} aria-hidden="true"/></button>}
    <span className="spDivider" aria-hidden="true"/>
    <span className="spSearchIcon" aria-hidden="true"><Search size={19} strokeWidth={1.9}/></span>
   </div>
   {clean&&(
    <div className="spResultsPanel" role="region" aria-label="Search results">
     {prodResults.length>0&&(
      <div className="spGroup">
       <div className="spGroupLabel">PRODUCTS</div>
       <div className="spList">
        {prodResults.map((p)=>{
         const title=suitTitles[p.i]||p.name;
         const url=p.state||!slugify(p.name)?"#item-"+p.i:"#product/"+slugify(p.name);
         return <a key={p.i} href={url} className="spRow" onClick={(e)=>{e.preventDefault();onOpenProduct(p,url)}}>
          <div className="spThumb"><Photo i={p.i}/></div>
          <div className="spRowText">
           <b>{title}</b>
           <small>{rates[p.i]?"Unstitched":p.cat}{p.shade?" · "+p.shade:""}</small>
          </div>
          <span className="spRowPrice">{money(p.price)}</span>
         </a>;
        })}
       </div>
      </div>
     )}
     {pageResults.length>0&&(
      <div className="spGroup">
       <div className="spGroupLabel">PAGES</div>
       <div className="spList">
        {pageResults.map((pg)=>(
         <a key={pg.slug} href={"#"+pg.slug} className="spPageRow" onClick={(e)=>{e.preventDefault();onVisit(pg.slug)}}>
          <b>{pg.title}</b>
         </a>
        ))}
       </div>
      </div>
     )}
     {prodResults.length===0&&pageResults.length===0&&(
      <div className="spEmpty">No results found for “{q.trim()}”. Try another keyword.</div>
     )}
    </div>
   )}
  </div>
 </section>;
}
function downloadReceiptInvoice(order, user) {
  const subtotal = order.lines.reduce((s, l) => s + l.price * l.q, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;
  const rowsHtml = order.lines
    .map(
      (l) =>
        `<tr><td style="padding:10px 0;border-bottom:1px dashed #d8d5cc"><b>${l.name}</b><br/><small style="color:#666">${l.variant || ""} · Qty ${l.q}</small></td><td style="padding:10px 0;border-bottom:1px dashed #d8d5cc;text-align:right;font-weight:700">Rs. ${(l.price * l.q).toLocaleString("en-US")}</td></tr>`,
    )
    .join("");
  const w = window.open("", "_blank", "width=560,height=780");
  if (!w) {
    window.print();
    return;
  }
  w.document.write(`<!doctype html><html><head><title>Invoice #${order.id} - Nova Textile</title><style>body{font-family:Arial,sans-serif;background:#f4f3ef;margin:0;padding:28px;color:#171715}.sheet{background:#fff;max-width:460px;margin:auto;padding:28px;border-radius:6px;box-shadow:0 8px 28px rgba(0,0,0,.08)}.top{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1px dashed #d8d5cc;padding-bottom:16px;margin-bottom:16px}h1{margin:0;font-size:22px}.badge{background:#e7f7ef;color:#0d7a47;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}.meta{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12.5px;margin-bottom:16px}.meta small{display:block;color:#777}table{width:100%;border-collapse:collapse;font-size:13.5px}.sum{display:flex;justify-content:space-between;padding:8px 0;font-size:13.5px;border-bottom:1px dashed #d8d5cc}.tot{display:flex;justify-content:space-between;padding-top:12px;font-size:17px;font-weight:700}@media print{body{background:#fff;padding:0}.sheet{box-shadow:none}}</style></head><body><div class="sheet"><div class="top"><div><h1>Nova Textile</h1><div style="color:#666;font-size:12px;margin-top:3px">Unstitched Menswear · Pakistan</div></div><span class="badge">Delivered</span></div><div class="meta"><div><small>Order ID</small><b>#${order.id}</b></div><div><small>Date</small><b>${order.date}</b></div><div><small>Customer</small><b>${order.customer || user?.name || "Nova Customer"}</b></div><div><small>Payment</small><b>${order.payment || "Cash on Delivery"}</b></div></div><table><tbody>${rowsHtml}</tbody></table><div class="sum"><span>Subtotal</span><b>Rs. ${subtotal.toLocaleString("en-US")}</b></div><div class="sum"><span>Delivery</span><b>${shipping ? "Rs. " + shipping.toLocaleString("en-US") : "Free"}</b></div><div class="tot"><span>Total Paid</span><span>Rs. ${total.toLocaleString("en-US")}</span></div></div><script>window.onload=()=>{window.print()}</script></body></html>`);
  w.document.close();
}
function OrderHistoryPage({orders,user}){
 const [selectedOrder,setSelectedOrder]=useState(null);
 useEffect(()=>{
  if(!selectedOrder)return;
  const onKey=e=>{if(e.key==="Escape")setSelectedOrder(null)};
  document.addEventListener("keydown",onKey);
  return ()=>document.removeEventListener("keydown",onKey);
 },[selectedOrder]);
 return <section className="wrap orderPage historyPage">
  <div className="historyPageHead">
   <h1>Order History &amp; Invoices</h1>
   <p>All your delivered &amp; completed Nova Textile orders.</p>
  </div>
  {orders.length===0 ? (
   <div className="historyEmptyBox">
    <ReceiptText size={32} strokeWidth={1.6} aria-hidden="true"/>
    <b>No completed orders yet</b>
    <p>Once an order is delivered, it will appear here with its invoice.</p>
   </div>
  ) : (
   <div className="historyPageGrid">
    {orders.map((ord)=>{
     const subtotal=ord.lines.reduce((s,l)=>s+l.price*l.q,0);
     const total=subtotal+(subtotal>5000?0:250);
     return <div className="historyPageCard" key={ord.id}>
      <div className="historyPageTop">
       <div>
        <b>#{ord.id}</b>
        <small>{ord.date} · {ord.payment||"Cash on Delivery (COD)"}</small>
       </div>
       <span className="invoiceStatus">Delivered</span>
      </div>
      <div className="historyPageItems">
       {ord.lines.map((l,idx)=>{
        const prod=items.find(p=>p.name===l.name);
        return <div className="historyPageLine" key={idx}>
         {prod&&<div className="historyPageThumb"><Photo i={prod.i} c={Math.max(0,shades.findIndex(c=>l.variant.startsWith(c)))}/></div>}
         <div className="historyPageItemInfo">
          <b>{l.name}</b>
          <small>{l.variant} · Qty {l.q}</small>
         </div>
         <span>{money(l.price*l.q)}</span>
        </div>;
       })}
      </div>
      <div className="historyPageFoot">
       <div className="historyPageTotal">
        <small>Total Paid</small>
        <b>{money(total)}</b>
       </div>
       <button type="button" className="historyInvoiceBtn" onClick={()=>setSelectedOrder(ord)}>
        <ReceiptText size={15} strokeWidth={2} aria-hidden="true"/>
        <span>View Invoice</span>
       </button>
      </div>
     </div>;
    })}
   </div>
  )}
  {selectedOrder&&(()=>{
   const subtotal=selectedOrder.lines.reduce((s,l)=>s+l.price*l.q,0);
   const shipping=subtotal>5000?0:250;
   const total=subtotal+shipping;
   return <div className="ntCenterOverlay" role="dialog" aria-modal="true" aria-label={"Invoice "+selectedOrder.id} onClick={e=>{if(e.target===e.currentTarget)setSelectedOrder(null)}}>
    <div className="receiptModalWrap">
     <div className="receiptModalBar">
      <button type="button" className="receiptDownloadBtn" onClick={()=>downloadReceiptInvoice(selectedOrder,user)}>
       <Download size={15} strokeWidth={2.2} aria-hidden="true"/>
       <span>Download</span>
      </button>
      <button type="button" className="receiptCloseBtn" aria-label="Close invoice" onClick={()=>setSelectedOrder(null)}>
       <X size={18} strokeWidth={2.2} aria-hidden="true"/>
      </button>
     </div>
     <div className="receipt historyReceiptCard">
      <div className="historyReceiptBrand">
       <div>
        <h2>Nova Textile</h2>
        <small>Invoice #{selectedOrder.id} · {selectedOrder.date}</small>
       </div>
       <span className="invoiceStatus">Delivered</span>
      </div>
      <div className="historyReceiptMeta">
       <div><small>Customer</small><b>{selectedOrder.customer||user?.name||"Nova Customer"}</b></div>
       <div><small>Payment</small><b>{selectedOrder.payment||"Cash on Delivery"}</b></div>
      </div>
      {selectedOrder.lines.map((l,j)=>{
       const product=items.find(p=>p.name===l.name);
       return <div className="receiptLine" key={j}>
        {product&&<div className="receiptPhoto"><Photo i={product.i} c={Math.max(0,shades.findIndex(c=>l.variant.startsWith(c)))}/></div>}
        <div><b>{l.name}</b><p>{l.variant} · Qty {l.q}</p></div>
        <b>{money(l.price*l.q)}</b>
       </div>;
      })}
      <div className="sum"><span>Subtotal</span><b>{money(subtotal)}</b></div>
      <div className="sum"><span>Delivery</span><b>{shipping?money(shipping):"Free"}</b></div>
      <div className="sum finalSum"><span>Total Paid</span><b>{money(total)}</b></div>
     </div>
    </div>
   </div>;
  })()}
 </section>;
}
