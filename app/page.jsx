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
  ids,
  titles,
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
const tone = (i) => (i === 6 ? 1 : i === 4 ? 2 : 0);
function Photo({ i, c = tone(i), v = 0 }) {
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
    </main>
    <div className="heroDots" role="group" aria-label="Featured collections">
      {slides.map(([label],i)=><button key={label} aria-label={label} aria-pressed={k===i} onClick={()=>set(i)}/>)}
    </div>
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
function Reviews() {
  const rail = useRef(),
    [run, set] = useState(true);
  function move(d) {
    let r = rail.current,
      w = r.children[1].offsetLeft - r.children[0].offsetLeft,
      m = Math.round((r.scrollWidth - r.clientWidth) / w) + 1;
    r.scrollTo({
      left: ((Math.round(r.scrollLeft / w) + d + m) % m) * w,
      behavior: "smooth",
    });
  }
  useEffect(() => {
    if (!run) return;
    let id = setInterval(() => {
      if (!rail.current.matches(":hover,:focus-within")) move(1);
    }, 6500);
    return () => clearInterval(id);
  }, [run]);
  return (
    <div className="wrap reviews" id="reviews">
      <div className="row">
        <div>
          <h2>Customer Reviews</h2>
          <div className="score">
            4.8 / 5 <span className="stars">★★★★★</span>
            <span>5 sample reviews</span>
          </div>
        </div>
        <div className="tools">
          <button className="ctrl" onClick={() => move(-1)}>
            ←
          </button>
          <button
            id="play"
            className="ctrl"
            aria-label={run ? "Pause" : "Play"}
            onClick={() => set(!run)}
          >
            {run ? "Ⅱ" : "▶"}
          </button>
          <button className="ctrl" onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>
      <div className="rail" ref={rail}>
        {reviews.map(([n, p, q], i) => (
          <div className="card" key={n}>
            <div className="by">
              <span className="avatar">{n[0]}</span>
              <b>{n}</b>
              <span className="stars">{i === 3 ? "★★★★☆" : "★★★★★"}</span>
            </div>
            <h3>{titles[i]}</h3>
            <p>“{q}”</p>
            <a className="related" href={"#item-" + ids[i]}>
              <Photo i={ids[i]} />
              {p}
              <span>↗</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
function Product({ p, quick, add }) {
  const { i, name } = p,
    [c, color] = useState(tone(i)),
    [l, length] = useState(0),
    [q, quantity] = useState(1),
    [v, view] = useState(0),
    [zoom, change] = useState(false);
  const options = rates[i],
    price = options?.[l] ?? p.price,
    line = {
      name,
      price,
      q,
      variant: options
        ? shades[c] + " · " + lengths[l]
        : p.cat === "Fragrances"
          ? "100 ml"
          : "One size",
    };
  return (
    <div id="product">
      {!quick && (
        <div className="path">
          <a href="#products">← All Products</a> /{" "}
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
              {Array.from({ length: options ? 5 : 3 }, (_, j) => (
                <button
                  key={j}
                  aria-label={"Photo " + (j + 1)}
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
          <h3>{money(price)}</h3>
          {options ? (
            <>
              <p>Colour · {shades[c]}</p>
              <div className="opts">
                {hues.map((h, j) => (
                  <button
                    key={h}
                    aria-label={shades[j]}
                    className={"tint " + (j === c ? "selected" : "")}
                    style={{ background: h }}
                    onClick={() => color(j)}
                  />
                ))}
              </div>
              Fabric length
              <div className="opts lengths">
                {lengths.map((t, j) => (
                  <button
                    key={t}
                    className={l === j ? "selected" : ""}
                    onClick={() => length(j)}
                  >
                    <b>{t}</b>
                    <br />
                    {money(options[j])}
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
          <div className="actions">
            <button className="cart" onClick={() => add(line)}>
              Add to Cart
            </button>
            {!quick && (
              <button className="cart" onClick={() => add(line, true)}>
                Buy Now
              </button>
            )}
          </div>
          <details>
            <summary>Delivery & payment</summary>Cash on delivery across
            Pakistan. Free shipping above Rs. 5,000.
          </details>
        </div>
      </div>
    </div>
  );
}
function Card({ p, save, saved, quick }) {
  const { i, name, rating, price, off } = p,
    [back, set] = useState(false),
    start = useRef(0),
    swiped = useRef(false),
    url = "#item-" + i;
  return (
    <div>
      <div
        className="outfit"
        onMouseEnter={() => {
          if (matchMedia("(hover:hover)").matches) set(true);
        }}
        onMouseLeave={() => set(false)}
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
          swiped.current = false;
        }}
        onTouchEnd={(e) => {
          if (Math.abs(start.current - e.changedTouches[0].clientX) > 34) {
            set(!back);
            swiped.current = true;
          }
        }}
      >
        <a
          href={url}
          aria-label={name}
          onClick={(e) => {
            if (swiped.current) e.preventDefault();
            swiped.current = false;
          }}
        >
          <Photo i={i} v={rates[i] && back ? 1 : 0} />
        </a>
        <button className="heart" aria-label={"Save " + name} onClick={save}>
          {saved ? "♥" : "♡"}
        </button>
        {off && <span className="badge">−{off}%</span>}
        {rates[i] && (
          <button className="turn" onClick={() => set(!back)}>
            ↻ {back ? "Front" : "Back"}
          </button>
        )}
      </div>
      <div className="fabricName">{rates[i] ? "Unstitched fabric" : p.cat}</div>
      <h3>
        <a href={url}>{name}</a>
      </h3>
      <div>
        <span className="stars">★★★★★</span> {rating}
      </div>
      <div className="price">
        {money(price)}
        {off && <del>{money(Math.round(price / (1 - off / 100)))}</del>}
      </div>
      <div className="pair">
        <button className="cart" onClick={quick}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
export default function Store() {
  const [menu,toggle]=useState(false), [query,search]=useState("");
  const [filter, set] = useState(categories[0]),
    [order, sort] = useState(0),
    [saved, save] = useState([]),
    [cart, update] = useState([]),
    [modal, show] = useState(""),
    [direct, buy] = useState(null),
    [current, open] = useState(null),
    dialog = useRef();
  useEffect(() => {
    function route() {
      let hash = location.hash;
      let p = items[hash.match(/^#item-(\d+)$/)?.[1]];
      open(p?.name ? p : null);
      show("");
      requestAnimationFrame(() => {
        if (p || hash === "#top")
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
    location.hash = "products";
    document.getElementById("products")?.scrollIntoView();
  }
  function add(l, now = false) {
    if (now) {
      buy(l);
      show("checkout");
    } else {
      update([...cart, l]);
      show("bag");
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
                  quick={() =>
                    rates[p.i]
                      ? show(p.i)
                      : add({
                          name: p.name,
                          variant:
                            p.cat === "Fragrances" ? "100 ml" : "One size",
                          price: p.price,
                          q: 1,
                        })
                  }
                />
              );
  const rows = modal === "checkout" && direct ? [direct] : cart;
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
  return (
    <>
      <div className="notice">
        Complimentary shipping on orders above Rs. 5,000
      </div>
      <header className={current?"siteHead":"siteHead floating"}>
        <button className="hamb" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}><Icon name="menu"/></button>
        <div className="identity"><Coin/><a href="#top" onClick={()=>toggle(false)}><strong>Nova Textile</strong></a></div>
        <nav className={menu?"expanded":""} onClick={()=>toggle(false)}>
          {["Unstitched","Watches","Fragrances","Accessories"].map(t=><button key={t} onClick={()=>go(t)}>{t}</button>)}
          <a href="#best">Best Sellers</a><a href="#looks">Looks</a><a href="#sale">Sale</a>
        </nav>
        <div className="actions">
          {["search","account","bag"].map(t=><button key={t} aria-label={t} onClick={()=>{toggle(false);show(t)}}><Icon name={t}/>{t==="bag"&&cart.length>0&&<sup>{cart.reduce((n,p)=>n+p.q,0)}</sup>}</button>)}
        </div>
      </header>
      <span className="whatsapp" role="img" aria-label="WhatsApp coming soon" title="WhatsApp coming soon">
        <svg viewBox="0 0 32 32" width="34" fill="white"><path fill="none" stroke="white" strokeWidth="2" d="M4 28l1.8-6A12.5 12.5 0 1 1 10 26.5Z"/><path d="M11 9q-5 3 1 10t11 3q1-2 0-3l-4-2-2 2q-4-2-5-5l2-2-2-3Z"/></svg>
      </span>
      {current ? (
        <Product key={current.i} p={current} add={add} />
      ) : (
        <>
          <Hero />
          <div className="wrap">
            <h2>Shop by Category</h2>
            <div id="cats">
              {[0, 1, 10, 5].map((i, j) => (
                <button key={i} onClick={() => go(categories[j + 1])}>
                  <Photo i={i} v={i ? 0 : 2} />
                  {categories[j + 1]}
                </button>
              ))}
            </div>
          </div>
          <div className="wrap" id="best"><h2>Best Sellers</h2>
            <div className="productGrid">{[0,1,2,5].map(i=>renderCard(items[i]))}</div>
          </div>
          <div className="wrap" id="products">
            <div className="row">
              <h2>{filter}</h2>
              <div className="tools">
                <select
                  aria-label="Category"
                  value={filter}
                  onChange={(e) => set(e.target.value)}
                >
                  {categories.map((t) => (
                    <option key={t}>{t}</option>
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
            </div>
            <div id="grid" className="productGrid">
              {list.map(renderCard)}
            </div>
            {!list.length && "Tap a heart to save a product."}
          </div>
          <Looks />
          <div id="sale">
            <h2>Weekly Sale</h2>
            <em>Up to 30% off</em>
            <Clock />
            <button style={{ color: "white" }} onClick={() => go("Sale")}>
              Shop the sale ↗
            </button>
          </div>
          <Reviews />
        </>
      )}
      <footer className="wrap">
        <div className="identity">
          <Coin large />
          <div className="brand">Nova Textile</div>
        </div>
        <div>
          © 2026 Nova Textile · Pakistan
          <br />
          <button onClick={() => go("All Products")}>All Products</button>
          <br />
          <a href="#sale">Weekly Sale</a>
        </div>
        <div>
          Customer Care
          <br />
          Complimentary shipping over Rs. 5,000
          <br />
          Pakistan · PKR
          <br />
          Preview store · Sample prices
        </div>
      </footer>
      <dialog id="drawer" ref={dialog} onCancel={() => show("")}>
        <button style={{ float: "right" }} onClick={() => show("")}>
          Close ×
        </button>
        {modal==="search"?<div className="find"><h2>Search</h2>
          <input autoFocus type="search" placeholder="Search products" value={query} onChange={e=>search(e.target.value)}/>
          {matches.length?matches.map(p=><a key={p.i} href={"#item-"+p.i} onClick={()=>show("")}>{p.name} ↗</a>):<p>No matching products</p>}
        </div>:modal==="account"?<div className="find"><h2>My account</h2><p>Guest shopper</p><button onClick={()=>{show("");go("Saved")}}>Wishlist ({saved.length}) ↗</button><button onClick={()=>show("bag")}>Shopping bag ↗</button></div>:typeof modal === "number" ? (
          <Product quick p={items[modal]} add={add} />
        ) : modal === "done" ? (
          <p>Preview complete. No order was sent.</p>
        ) : (
          <>
            <h2>{modal === "bag" ? "Shopping bag" : "Checkout"}</h2>
            {rows.map((l, j) => (
              <div className="row" key={j}>
                <p>
                  {l.name}
                  <br />
                  {l.variant} × {l.q} · {money(l.q * l.price)}
                </p>
                {modal === "bag" && (
                  <button
                    onClick={() => update(cart.filter((_, k) => j !== k))}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            {rows.length ? (
              <>
                <b>
                  Subtotal {money(rows.reduce((a, l) => a + l.q * l.price, 0))}
                </b>
                {modal === "bag" ? (
                  <button
                    className="cart"
                    onClick={() => {
                      buy(null);
                      show("checkout");
                    }}
                  >
                    Checkout
                  </button>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      show("done");
                    }}
                  >
                    <p>Demo only. Use sample details.</p>
                    <input required placeholder="Full name" />
                    <input required placeholder="Phone" />
                    <input required placeholder="Address and city" />
                    Cash on Delivery
                    <button className="cart">Preview order</button>
                  </form>
                )}
              </>
            ) : (
              "Your bag is empty."
            )}
          </>
        )}
      </dialog>
    </>
  );
}

const films = [["fabric",0,"68%"],["perfume",2,"61%"],["cuff",6,"59%"]];
function LookCard({film}) {
  const [file,id,position] = film;
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  useEffect(() => {
    const video = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .3) video.pause();
      else if (!manualPause.current && !matchMedia("(prefers-reduced-motion: reduce)").matches)
        video.play().catch(()=>{});
    }, {threshold: .3});
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <div className="lookCard">
    <video ref={ref} src={"/"+file+".mp4"} muted loop playsInline preload="metadata"
      aria-label={items[id].name} style={{objectPosition:position+" center"}}
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <button aria-label={(playing?"Pause ":"Play ")+items[id].name} onClick={()=>{
      const video=ref.current;
      manualPause.current=!video.paused;
      if(video.paused) video.play().catch(()=>{}); else video.pause();
    }}>{playing?"Ⅱ":"▶"}</button>
    <a href={"#item-"+id}>{items[id].name}<span>↗</span></a>
  </div>
}
function Looks(){
  return <section className="wrap" id="looks">
    <h2>Shop the Look</h2>
    <div className="lookRow">{films.map(f=><LookCard key={f[0]} film={f}/>)}</div>
  </section>
}

function Icon({name}){
 const paths={
   menu:"M2 5h20M2 12h20M2 19h20",
   search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l7 7",
   account:"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-2c0-7 18-7 18 0v2Z",
   bag:"M3 4h18v13q0 4-4 4H7q-4 0-4-4ZM8 4v3a4 4 0 0 0 8 0V4"
 };
 return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>
}
