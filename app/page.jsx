"use client";
import { useEffect, useRef, useState } from "react";
import Coin from "./Coin";
import {
  items,
  rates,
  lengths,
  shades,
  hues,
  reviews,

  slides,
} from "./catalog";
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
const colours=["Mocha","Black","Charcoal","Merlot"];
const tone = (i) => (i === 6 || i === 12 ? 1 : i === 4 || i === 13 ? 2 : 0);
function Photo({ i, c = tone(i), v = 0 }) {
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
function Hero() {
  const [k, set] = useState(0),
    [paused, pause] = useState(false),
    x = useRef(0);
  useEffect(() => {
    if (paused) return;
    let id = setTimeout(() => set((i) => (i + 1) % slides.length), 5200);
    return () => clearTimeout(id);
  }, [paused,k]);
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
      onPointerDown={(e) => (x.current = e.clientX)}
      onPointerUp={(e) => {
        if (Math.abs(e.clientX - x.current) > 30)
          set((k + (x.current > e.clientX ? 1 : slides.length-1)) % slides.length);
      }}
    >
      {slides.map(([a, b, c], j) => (
        <section key={a} aria-hidden={j !== k} className={j === k ? "current" : ""}>
          <img src={"/asset" + (j + 2) + ".webp"} alt={a} draggable={false} />
          <article>
            <small>{a}</small>
            <h1>{b}</h1>
            <p>{c}</p>
          </article>
        </section>
      ))}
    <div className="heroDots" onKeyDown={e=>e.stopPropagation()} role="group" aria-label="Featured collections">
      {slides.map(([label],i)=><button key={label} aria-label={label} aria-pressed={k===i} onClick={()=>set(i)}/>)}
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
    [zoom, change] = useState(false);
  const colourName=colours[i-15]||shades[c];
  const options = rates[i],
    price = options?.[l] ?? p.price,
    line = {
      name,
      price,
      q,
      variant: options
        ? colourName + " · " + lengths[l]
        : p.cat === "Fragrances"
          ? "100 ml"
          : "One size",
    };
  return (
    <div id="product">
      {!quick && (
        <div className="path">
          <a href="#catalog">← All Products</a> /{" "}
          {options ? "Unstitched" : p.cat}
        </div>
      )}
      <div className={quick ? "" : "layout"}>
        {!quick && (
          <div>
            <div
              className={"large " + (zoom ? "zoom" : "")}
              onClick={() => change(!zoom)}
            >
              <div>
                <Photo i={i} c={c} v={v} />
              </div>
            </div>
            <div className="photos" id="thumbs">
              {(options && i<15 ? [0,2,3,4] : [0,1,2]).map((j,index) => (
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
        <div>
          <h1>{name}</h1>
          <span className="stars">★★★★★</span> {p.rating} / 5
          <h3 aria-live="polite">{money(price)}</h3>
          {options ? (
            <>
              <p>Colour · {colourName}</p>
              <div className="opts">
                {hues.map((h, j) => i>=12 && j!==tone(i)?null:(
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
            <p>{line.variant}</p>
          )}
          Quantity{" "}
          <div className="qty">
            <button onClick={() => quantity(Math.max(1, q - 1))}>−</button>
            {q}
            <button onClick={() => quantity(Math.min(99, q + 1))}>+</button>
          </div>
          <h3>Total {money(q * price)}</h3>
          <div className="purchase">
            <button className="cart" onClick={() => add(line)}>
              Add to Cart
            </button>
            {!quick && (
              <button className="cart" onClick={() => add(line, true)}>
                Buy Now
              </button>
            )}
          </div>
          {!quick&&<button className="wishText" onClick={like} aria-pressed={liked}><Icon name="wishlist"/>{liked?"Saved to wishlist":"Save to wishlist"}</button>}
          <div className="aboutItem">
            <h3>{options?"About this suit":"Product details"}</h3>
            <p>{({
             0:"A relaxed linen shalwar kameez with a clean band collar and a straight cut. For the look shown, ask your tailor for a short button placket and a loose shalwar.",
             4:"A cotton suit suited to everyday wear. The simple neckline and straight sleeves keep the focus on the fabric. Pair it with a matching shalwar.",
             6:"A classic blended fabric for a tailored shalwar kameez. Try a stand collar and neatly finished cuffs for a more formal look.",
             1:"A deep green dial and a steel bracelet pair well with ivory and navy cuffs.",
             2:"Noir Eau de Parfum comes in a 100 ml bottle with a dark, understated finish.",
             5:"Polished frames surround dark onyx centres. Designed for shirts and kameez with double cuffs.",
             10:"Warm amber, smoky oud and soft woody notes in a 100 ml bottle."
             ,15:"A warm brown wash-and-wear fabric for an everyday shalwar kameez. A band collar complements the deep mocha tone.",
             16:"Black karandi with a textured finish. Keep the stitching tonal for a clean evening look.",
             17:"A subtle woven pattern gives this charcoal fabric depth. Try a straight kameez with a narrow placket.",
             18:"A rich wine shade for a winter khaddar suit. Pair a relaxed cut with simple cuffs.",
             19:"A deep blue chronograph dial framed by a polished steel bracelet.",
             20:"Brushed gold rectangular cufflinks to pair with ivory or dark cuffs.",
             21:"An ivory dial and brown leather strap for everyday wear.",
             22:"Azure Eau de Parfum in a cobalt blue 100 ml bottle.",
             23:"Round pearl-tone cufflinks with a silver finish for formal occasions."
            })[i]}</p>
            {options&&<p>Unstitched fabric only · {colourName} · {lengths[l]}. Stitching and accessories are not included.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
const suitTitles={
  0:"Linen Fabric – Summer Suit – Sage",
  4:"Ivory Cotton – Classic Suit – Ivory",
  6:"Classic Blended Fabric – Midnight Navy",
  15:"Wash & Wear – Classic Suit – Mocha",
  16:"Karandi – Textured Winter Suit – Black",
  17:"Dobby – Woven Suit – Charcoal Grey",
  18:"Khaddar – Winter Suit – Merlot"
};
function Card({ p, save, saved }) {
  const { i,name,rating,price,off }=p;
  const url="#item-"+i;
  const title=suitTitles[i]||name;
  return (
    <div>
      <div className="outfit">
        <a href={url} aria-label={title}><Photo i={i}/></a>
        <button className="heart" aria-label={"Save " + name} onClick={save}>
          {saved ? "♥" : "♡"}
        </button>
        {off && <span className="badge">Sale</span>}
      </div>
      <h3><a href={url}>{title}</a></h3>
      <div className="itemKind">{rates[i]?"Unstitched":p.cat}</div>
      <div className="itemScore" aria-label={rating+" out of 5"}>
        <span aria-hidden="true" style={{"--score":rating*20+"%"}}>★★★★★</span>{rating.toFixed(1)}
      </div>
      <div className="price">
        {off&&<del>{money(Math.round(price/(1-off/100)))}</del>}
        <b>{money(price)}</b>
        {off&&<span>{off}% OFF</span>}
      </div>
    </div>
  );
}
export default function Store() {
  const [orders,record]=useState([]);
  const [page,setPage]=useState(""),[ready,init]=useState(false);
  useEffect(()=>{
    try{
     const recent=JSON.parse(localStorage.getItem("nova-orders")||"[]");
     if(Array.isArray(recent))record(recent);
     buy(JSON.parse(sessionStorage.getItem("nova-now")||"null"));
     const data=JSON.parse(localStorage.getItem("nova-v1")||"{}");
     if(Array.isArray(data.saved))save(data.saved.filter(id=>items[id]?.name));
     if(Array.isArray(data.cart))update(data.cart.filter(l=>items.some(p=>p.name&&p.name===l.name)));
    }catch{}
    init(true);
  },[]);
  function visit(name){show("");toggle(false);location.hash=name}
  const [menu,toggle]=useState(false), [query,search]=useState("");
  const [filter, set] = useState(categories[0]),
    [order, sort] = useState(0),
    [saved, save] = useState([]),
    [cart, update] = useState([]),
    [modal, show] = useState(""),
    [direct, buy] = useState(null),
    [current, open] = useState(null),
    dialog = useRef();
  useEffect(()=>{if(ready)try{localStorage.setItem("nova-v1",JSON.stringify({saved,cart}))}catch{}},[ready,saved,cart]);
  useEffect(() => {
    function route() {
      let hash = location.hash;
      const dest=["#bag","#wishlist","#catalog","#checkout","#confirmed","#track"].includes(hash)?hash.slice(1):"";
      setPage(dest);toggle(false);
      let p = items[hash.match(/^#item-(\d+)$/)?.[1]];
      open(p?.name ? p : null);
      show("");
      requestAnimationFrame(() => {
        if (p || dest || !hash || hash === "#top")
          window.scrollTo({ top: 0, behavior: "instant" });
        else document.getElementById(hash.slice(1))?.scrollIntoView();
      });
    }
    route();
    window.addEventListener("hashchange", route);
    return () => window.removeEventListener("hashchange", route);
  }, []);
  useEffect(() => {
    if (modal !== "" && !dialog.current.open) dialog.current.showModal();
    if (modal === "") dialog.current.close();
  }, [modal]);
  function go(t) {
    set(t);
    location.hash = "catalog";
    window.scrollTo(0,0);
  }
  function checkout(line){
    buy(line);
    try{sessionStorage.setItem("nova-now",JSON.stringify(line))}catch{}
    visit("checkout");
  }
  function confirmOrder(){
    const order={id:"NT-"+crypto.randomUUID().slice(0,8).toUpperCase(),date:new Date().toLocaleDateString("en-GB"),lines:rows};
    const nextOrders=[order,...orders].slice(0,20);
    record(nextOrders);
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
  const renderCard=(p) => (
                <Card
                  key={p.i}
                  p={p}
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
          (filter === "Saved" && saved.includes(p.i))),
    )
    .sort(
      (a, b) =>
        [0, a.price - b.price, b.price - a.price, b.rating - a.rating][order],
    );
  const filters=(<div className="row">
              <h2>{page==="catalog"?filter:"All Products"}</h2>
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
      <div className="notice">
        Complimentary shipping on orders above Rs. 5,000
      </div>
      <header className={current||page?"siteHead":"siteHead floating"}>
        <button className="hamb" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}><Icon name="menu"/></button>
        <div className="identity"><Coin/><a href="#top" onClick={()=>toggle(false)}><strong>Nova Textile</strong></a></div>
        <nav className={menu?"expanded":""} onClick={()=>toggle(false)}>
          {["Unstitched","Watches","Fragrances","Accessories"].map(t=><button key={t} onClick={()=>go(t)}>{t}</button>)}
          <a href="#best">Best Sellers</a><a href="#looks">Looks</a><a href="#sale">Sale</a>
        </nav>
        <div className="actions">
          {["search","account","wishlist","bag"].map(t=><button key={t} aria-label={t} onClick={()=>{toggle(false);["bag","wishlist"].includes(t)?visit(t):show(t)}}><Icon name={t}/>{t==="wishlist"&&saved.length>0&&<sup>{saved.length}</sup>}{t==="bag"&&cart.length>0&&<sup>{cart.reduce((n,p)=>n+p.q,0)}</sup>}</button>)}
        </div>
      </header>
      <span className="whatsapp" role="img" aria-label="WhatsApp coming soon" title="WhatsApp coming soon">
        <svg viewBox="0 0 32 32" width="34" fill="white"><path fill="none" stroke="white" strokeWidth="2" d="M4 28l1.8-6A12.5 12.5 0 1 1 10 26.5Z"/><path d="M11 9q-5 3 1 10t11 3q1-2 0-3l-4-2-2 2q-4-2-5-5l2-2-2-3Z"/></svg>
      </span>
      {page==="checkout" ? <Checkout lines={rows} submit={confirmOrder} direct={direct}/> :
       page==="confirmed" ? <Confirmation order={orders[0]}/> :
       page==="track" ? <Tracking orders={orders}/> :
       page==="catalog" ?           <div className="wrap" id="products"><a className="backShop" href="#products">← Back to store</a>
            {filters}
            <div id="grid" className="productGrid">
              {list.map(renderCard)}
            </div>
            {!list.length && "Tap a heart to save a product."}
          </div>
 : page ? <div className="wrap shopping">
       <button onClick={()=>go("All Products")}>← Continue shopping</button>
       <h1>{page==="bag"?"Shopping bag":"My wishlist"}</h1>
       {page==="wishlist" ? saved.length ? <div className="productGrid">{saved.map(id=>renderCard(items[id]))}</div> : <p>Tap the heart on a product to save it here.</p>
       : cart.length ? <div className="basket"><div>{cart.map((l,j)=>{
        const p=items.find(x=>x.name===l.name);
        const adjust=n=>update(cart.map((x,k)=>k===j?{...x,q:Math.max(1,x.q+n)}:x));
        return <div className="bagLine" key={j}>
         <a className="bagPhoto" href={"#item-"+p.i}><Photo i={p.i} c={Math.max(0,shades.findIndex(c=>l.variant.startsWith(c)))}/></a>
         <div><a href={"#item-"+p.i}>{p.name}</a><p>{l.variant}</p>
         <div className="qty"><button aria-label="Decrease quantity" disabled={l.q===1} onClick={()=>adjust(-1)}>−</button>{l.q}<button aria-label="Increase quantity" onClick={()=>adjust(1)}>+</button></div></div>
         <div>{money(l.price*l.q)}<button onClick={()=>update(cart.filter((_,k)=>k!==j))}>Remove</button></div>
        </div>})}</div>
        <aside><h2>Order summary</h2><div className="row">Subtotal <b>{money(cart.reduce((sum,l)=>sum+l.price*l.q,0))}</b></div>
        <button className="cart" onClick={()=>checkout(null)}>Checkout</button></aside></div>:<p>Your bag is empty.</p>}
      </div> : current ? (
        <>
        <Product key={current.i} p={current} add={add} liked={saved.includes(current.i)} like={()=>save(saved.includes(current.i)?saved.filter(i=>i!==current.i):[...saved,current.i])}/>
        <section className="wrap relatedItems"><h2>You May Also Like</h2>
          <div className="productGrid">{items.filter(p=>p.name&&p.i!==current.i).sort((a,b)=>Number(b.cat===current.cat)-Number(a.cat===current.cat)).slice(0,4).map(renderCard)}</div>
        </section></>
      ) : (
        <>
          <Hero />
          <Categories go={go}/>
          <div className="wrap" id="products">
            {filters}
            <div className="productGrid">{(filter==="All Products"&&!order?featured.map(i=>items[i]):list.slice(0,12)).map(renderCard)}</div>
            {!list.length&&<p>Save a product using the heart to see it here.</p>}
            <button className="viewMore" onClick={()=>go(filter)}>View More</button>
          </div>
          <BestSellers renderCard={renderCard}/>
          <Looks />
          <div id="sale">
            <h2>Weekly Sale</h2>
            <em>Up to 30% off</em>
            <Clock />
            <button onClick={() => go("Sale")}>
              Shop the sale ↗
            </button>
          </div>
          <Reviews />
        </>
      )}
      <StoreFooter show={show} go={go}/>
      <dialog id="drawer" ref={dialog} onCancel={() => show("")}>
        <button style={{ float: "right" }} onClick={() => show("")}>
          Close ×
        </button>
        {modal==="search"?<div className="find"><h2>Search</h2>
          <input autoFocus type="search" placeholder="Search products" value={query} onChange={e=>search(e.target.value)}/>
          {matches.length?matches.map(p=><a key={p.i} href={"#item-"+p.i} onClick={()=>show("")}>{p.name} ↗</a>):<p>No matching products</p>}
        </div>:modal==="account"?<div className="find"><h2>My account</h2><p>Guest shopper</p><button onClick={()=>{show("");visit("wishlist")}}>Wishlist ({saved.length}) ↗</button><button onClick={()=>visit("bag")}>Shopping bag ↗</button></div>:null}
      </dialog>
    </>
  );
}

function Icon({name}){
 const paths={
   wishlist:"M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z",
   menu:"M2 5h20M2 12h20M2 19h20",
   search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7",
   account:"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2c0-7 18-7 18 0v2Z",
   bag:"M3 4h18v13q0 4-4 4H7q-4 0-4-4ZM8 4v3a4 4 0 0 0 8 0V4"
 };
 return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>
}

const reels=[
 ["fabric",null,0,"fabric"],
 ["perfume",null,2,"perfume"],
 ["6294e674f49946e49608fd061c8efec7",104174712,0,"fabric"],
 ["cdc5452abb984605b15a05bfa483473a",103734496,6,"cuff"],
 ["911244f0a0aa4bba99615acdc628cfec",103734223,5,"perfume"]
];
function Looks(){
 const [count,setCount]=useState(3);
 useEffect(()=>{
   const small=window.matchMedia("(max-width: 760px)");
   const resize=()=>setCount(small.matches?1:3);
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
 },[index,visible,count]);
 return <section id="looks" className="wrap">
  <div className="row"><h2>Shop the Look</h2><div className="tools"><button className="ctrl" aria-label="Previous look" onClick={()=>next(-1)}>←</button><button className="ctrl" aria-label="Next look" onClick={()=>next(1)}>→</button></div></div>
  <div className="reels" ref={rail} onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=start.current-e.changedTouches[0].clientX;if(Math.abs(dx)>50)next(Math.sign(dx))}}>
   {reels.map(([key,num,id,backup],i)=>{
    const pos=(i-index+reels.length)%reels.length,active=pos<count;
    return <div key={key} aria-hidden={!active} inert={!active} className={"lookCard slot"+pos} style={{"--pos":pos===4?-1:pos}}>
     <video muted playsInline preload="auto" aria-label={"Look "+(i+1)}
      style={{objectPosition:key==="fabric"?"68% center":key==="perfume"?"61% center":"center"}}
      src={num===null?"/"+key+".mp4":"https://buraqofficial.com/cdn/shop/videos/c/vp/"+key+"/"+key+".HD-1080p-2.5Mbps-"+num+".mp4?v=0"}
      onEnded={()=>finish(i)} onClick={e=>{const v=e.currentTarget;if(v.paused){done.current.delete(i);v.play().catch(()=>{})}else v.pause()}}
      onError={e=>{const v=e.currentTarget;if(num!==null&&!v.dataset.fallback){v.dataset.fallback="yes";v.src="/"+backup+".mp4";if(active&&visible)v.play().catch(()=>{})}}}/>
     <a href={"#item-"+id}>{items[id].name}<span>↗</span></a>
    </div>})}
  </div>
 </section>
}

const help={
 "Delivery":"Free shipping on orders over Rs. 5,000. Delivery dates are not available in this preview.",
 "Track order":"This is a preview store. No orders have been dispatched.",
 "Returns":"Exchange and return terms will be available before orders open.",
 "Payment":"Cash on delivery is shown for preview. No payment is collected.",
 "Privacy":"The shopping assistant works in your browser. Please do not enter private details.",
 "Terms":"Preview store only. Prices and reviews are samples. Checkout does not send orders."
};
const topics=[
 ["Delivery","shipping delivery parcel courier charges free kitny din kab milega pohanchay"],
 ["Track order","tracking status track order kahan mera"],
 ["Payment","payment cod cash pay paisay"],
 ["Returns","return exchange refund replace change wapis"],
 ["Fabric","fabric fabrics cotton linen kapra kapray suit shalwar unstitched meter metres thaan tan kurta blended"],
 ["Fragrances","fragrance perfume perfumes oud noir khushbu scent attar"],
 ["Watches","watch watches time ghari ghadi regent"],
 ["Cufflinks","cufflinks cufflink onyx cuff buttons"],
 ["Sale","sale discount deals offers off sasta"]
];
function reply(q){
 if(help[q])return [help[q]];
 const words=q.toLowerCase().match(/[a-z0-9]+/g)||[];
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
function StoreFooter({show,go}){
 const [hint,showHint]=useState(true);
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
 <div className="contact"><b>Need help?</b>
 {[
 ["WhatsApp","+92 3XX XXXXXXX","M4 20l1-4a9 9 0 1 1 4 4l-5 1M9 8q-1 6 7 8"],
 ["Hours","Mon–Sat, 10am–5pm","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2"],
 ["Phone","+92 3XX XXXXXXX","M3 4l4-1 3 5-2 2q2 4 6 6l2-2 5 3-1 4Q5 20 3 4Z"],
 ["Email","support@nova.example","M2 5h20v14H2zM2 6l10 8L22 6"]
 ].map(([label,value,path])=><div key={label}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={path}/></svg><span><strong>{label}</strong> {value}</span></div>)}
 <button onClick={()=>toggle(true)}>Chat with Nova ↗</button></div>
 <div><b>Customer Service</b>{[["Privacy","Privacy Policy"],["Terms","Terms of Service"],["Delivery","Delivery Policy"],["Payment","Payment FAQs"],["Returns","Exchange & Return Policy"]].map(([key,label])=><button key={key} onClick={()=>ask(key)}>•　{label}</button>)}</div>
 <div><b>Quick links</b><button onClick={()=>show("search")}>Search</button><a href="#track" onClick={()=>toggle(false)}>Track Order</a><button onClick={()=>go("All Products")}>All Products</button><a href="#best">Best Sellers</a></div>
 <div><b>Our Brand</b>Nova Textile brings together Pakistani unstitched menswear, watches, cufflinks and fragrances. Choose your fabric by the metre or the full thaan.</div>
 </div>
 <div className="subscribe"><b>Subscribe to our emails</b><div><input type="email" disabled placeholder="Email" aria-label="Email"/><span>→</span></div><span>Preview · Signups coming soon</span>
 <div className="socials" aria-label="Social channels coming soon" title="Social channels coming soon">
 {[
 ["Facebook","M14 22V13h3l.5-4H14V7q0-2 2-2h2V2h-3q-5 0-5 5v2H7v4h3v9Z"],
 ["Instagram","M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 7h1"],
 ["YouTube","M6 5h12q4 0 4 4v6q0 4-4 4H6q-4 0-4-4V9q0-4 4-4ZM10 9v6l5-3Z"],
 ["TikTok","M13 3h3q1 4 5 4v3q-3 0-5-2v8a6 6 0 1 1-7-6v3a3 3 0 1 0 4 3Z"]
 ].map(([name,d])=><svg key={name} role="img" aria-label={name} viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="1.8"><path d={d}/></svg>)}</div>
 <div className="payments" title="Payment preview"><span className="mc"><i/>Mastercard</span><span className="cod">CASH ON<br/>DELIVERY</span><span className="bank">BANK<br/>TRANSFER</span><span className="visa">VISA</span></div>© 2026 Nova Textile · Pakistan · PKR</div>
 </footer>
 {hint&&!open&&<div className="chatHint">
   <button onClick={()=>showHint(false)} aria-label="Dismiss chat greeting">×</button>
   <svg aria-hidden="true" viewBox="0 0 142 94">
    <defs><path id="helloCurve" d="M20 81 A60 60 0 0 1 130 47"/></defs>
    <text><textPath href="#helloCurve" startOffset="50%" textAnchor="middle">We Are Here!</textPath></text>
    <text x="1" y="91" fontSize="22">👋</text>
   </svg>
 </div>}
 <button className="novaChat" aria-label="Chat with Nova" aria-expanded={open} onClick={()=>{showHint(false);toggle(!open)}}><svg width="31" viewBox="0 0 32 32" fill="white"><path d="M16 3a13 12 0 1 1-6 23L4 29l1-8A13 12 0 0 1 16 3"/><path d="M10 18q6 6 12 0" fill="none" stroke="#967026" strokeWidth="2"/></svg></button>
 {open&&<aside className="chatBox"><div className="row"><b>Nova · Shopping Assistant</b><button aria-label="Close chat" onClick={()=>toggle(false)}>✕</button></div>
 <div className="messages" ref={end} aria-live="polite">Salam! What can I help you find?
 {history.map(([q,a,links],i)=><div key={i}><div className="mine">{q}</div>{a}{links?.map(l=><a key={l.id} href={"#item-"+l.id} onClick={()=>toggle(false)}>{l.text} · {money(l.price)} ↗</a>)}</div>)}</div>
 <div className="suggest">{["5 m linen","Perfume","Delivery"].map(q=><button key={q} onClick={()=>ask(q)}>{q}</button>)}</div>
 <form onSubmit={e=>{e.preventDefault();ask(draft)}}><input autoFocus maxLength={180} placeholder="Ask Nova…" aria-label="Message" value={draft} onChange={e=>type(e.target.value)}/><button aria-label="Send">→</button></form></aside>}
 </>
}

function BestSellers({renderCard}){
 const track=useRef(null), [hold,setHold]=useState(false);
 function slide(dir){
   const el=track.current;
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
    <button className="ctrl" aria-label="Previous best seller" onClick={()=>slide(-1)}>←</button>
    <button className="ctrl" aria-label="Next best seller" onClick={()=>slide(1)}>→</button>
   </div></div>
   <div className="productGrid" ref={track} onTouchStart={()=>setHold(true)} onTouchEnd={()=>setHold(false)} onTouchCancel={()=>setHold(false)}>
   {[0,1,2,5,4,10,6].map(i=>renderCard(items[i]))}
   </div>
 </section>
}

function Categories({go}){
 const rail=useRef(null),[at,setAt]=useState(0);
 function jump(i){
   const el=rail.current;
   el.scrollTo({left:el.children[i].offsetLeft,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
 }
 return <section className="wrap categories">
  <div className="row"><h2>Shop by Category</h2><div className="catNav">
    <button aria-label="Previous category" onClick={()=>jump((at+3)%4)}>←</button>
    <button aria-label="Next category" onClick={()=>jump((at+1)%4)}>→</button>
  </div></div>
  <div id="cats" ref={rail} onScroll={e=>{
    const el=e.currentTarget;
    setAt(Math.min(3,Math.max(0,Math.round(el.scrollLeft/(el.children[1].offsetLeft||1)))));
  }}>
   {[0,1,10,5].map((i,j)=><button key={i} onClick={()=>go(categories[j+1])}>
    <Photo i={i} v={i?0:2}/>{categories[j+1]}
   </button>)}
  </div>
  <div className="catDots">{categories.slice(1,5).map((c,i)=><button key={c} aria-label={"Show "+c} aria-pressed={at===i} onClick={()=>jump(i)}/>)}</div>
 </section>
}

function OrderSummary({lines}){
 const subtotal=lines.reduce((n,l)=>n+l.price*l.q,0);
 const shipping=subtotal>5000?0:250;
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
  <div className="sum"><span>Delivery {shipping?"(sample rate)":""}</span>{shipping?money(shipping):"Free"}</div>
  <div className="sum finalSum"><span>Due on delivery</span>{money(subtotal+shipping)}</div>
 </aside>
}
function Checkout({lines,submit,direct}){
 const [error,setError]=useState("");
 if(!lines.length)return <EmptyOrder/>;
 function place(e){
   e.preventDefault();
   const form=new FormData(e.currentTarget);
   if(!/^(?:[+]92|0)3[0-9]{9}$/.test(form.get("phone").replace(/[ -]/g,"")))return setError("Enter a mobile number such as 0300 1234567.");
   if(["name","address","city"].some(k=>!form.get(k).trim()))return setError("Please complete your delivery details.");
   submit();
 }
 return <section className="wrap orderPage">
  <a href={direct?"#item-"+items.find(p=>p.name===direct.name)?.i:"#bag"}>← {direct?"Back to product":"Shopping bag"}</a>
  <h1>Checkout</h1>
  <p className="previewNote">Demo checkout · Use sample details. No order will be sent or payment collected.</p>
  <form className="orderGrid" onSubmit={place} autoComplete="off">
   <div className="delivery">
    <h2>Customer details</h2>
    <div className="fields">
     <label>Full name<input name="name" required minLength={2} placeholder="First and last name"/></label>
     <label>Mobile number<input name="phone" type="tel" required placeholder="03XX XXXXXXX"/></label>
     <label className="wide">Email (optional)<input name="email" type="email" placeholder="you@example.com"/></label>
    </div>
    <h2>Delivery address</h2>
    <div className="fields">
     <label className="wide">Street address<input name="address" required minLength={5} placeholder="House, street, sector or area"/></label>
     <label>City<input name="city" required placeholder="City"/></label>
     <label>Province or region<select name="province" required defaultValue=""><option disabled value="">Select region</option>{["Punjab","Sindh","Khyber Pakhtunkhwa","Balochistan","Islamabad Capital Territory","Gilgit-Baltistan","Azad Jammu and Kashmir"].map(v=><option key={v}>{v}</option>)}</select></label>
     <label>Postal code (optional)<input inputMode="numeric" pattern="[0-9]{5}" placeholder="5 digits"/></label>
     <label>Country<input value="Pakistan" readOnly/></label>
    </div>
    <h2>Payment</h2>
    <label className="codChoice"><input type="radio" name="payment" defaultChecked/> Cash on delivery <span>COD</span></label>
   </div>
   <div><OrderSummary lines={lines}/>{error&&<p role="alert">{error}</p>}<button className="cart">Confirm demo order →</button></div>
  </form>
 </section>
}
function EmptyOrder(){
 return <section className="wrap orderPage"><h1>No items yet</h1><a href="#catalog">Browse the collection →</a></section>
}
function Confirmation({order}){
 if(!order)return <EmptyOrder/>;
 return <section className="wrap orderPage compact">
  <div className="checkMark">✓</div><h1>Demo order confirmed</h1>
  <p>Order <b>{order.id}</b> · {order.date}</p>
  <p>Saved in this browser only. No shipment has been booked.</p>
  <OrderSummary lines={order.lines}/>
  <a className="cart" href="#track">Track order →</a><a href="#top">Continue shopping</a>
 </section>
}
function Tracking({orders}){
 const [code,change]=useState(orders[0]?.id||""),[match,lookup]=useState(orders[0]);
 const [searched,mark]=useState(false);
 useEffect(()=>{change(orders[0]?.id||"");lookup(orders[0])},[orders]);
 return <section className="wrap orderPage compact">
  <h1>Track your order</h1><p>Look up a demo order saved in this browser.</p>
  <form className="lookup" onSubmit={e=>{e.preventDefault();lookup(orders.find(o=>o.id===code.trim().toUpperCase()));mark(true)}}>
   <input required aria-label="Order number" placeholder="NT-XXXXXXXX" value={code} onChange={e=>change(e.target.value)}/><button className="cart">Track</button>
  </form>
  {match?<><b>{match.id} · {match.date}</b><ol className="timeline">
   {["Confirmed","Processing","Dispatched","Delivered"].map((s,i)=><li key={s} aria-current={i===0?"step":undefined}>{s}</li>)}
   </ol><p>Preview only · Courier tracking is not connected.</p>
   <OrderSummary lines={match.lines}/></>:searched&&<p role="alert">No demo order found for that number on this device.</p>}
  <a href="#catalog">Continue shopping →</a>
 </section>
}
