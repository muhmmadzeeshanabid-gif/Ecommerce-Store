import { useRef, useEffect } from "react";
export default function Coin({ large = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const btn = ref.current;
    const depth = large ? 7 : 2;
    const mark =
      "M29 31H42L59 56V35H48V31H74V39L68 35H65V71H59L39 42V66L46 69V71H27V69L34 66V35L29 33Z";
    function face(z) {
      const side = Math.abs(z) !== depth,
        id = (large ? "ft" : "hd") + (z + depth),
        back = z === -depth;
      const tone = side ? "#999" : "#141416";
      return `<svg aria-hidden="true" viewBox="0 0 100 100" style="transform:translateZ(${z}px) rotateY(${back ? 180 : 0}deg);backface-visibility:${side ? "visible" : "hidden"}">
<defs><linearGradient id="g${id}" x2="0" y2="1"><stop stop-color="${tone}"/><stop offset=".42" stop-color="${side ? "#fafafa" : "#303033"}"/><stop offset=".50" stop-color="${side ? "#888" : "#101012"}"/><stop offset=".8" stop-color="#070709"/><stop offset="1" stop-color="#444"/></linearGradient><path id="arc${id}" d="M10 52A40 40 0 0 1 90 52"/></defs>
<g fill="url(#g${id})" stroke="${side ? "none" : "#c4c4c6"}" stroke-width=".42"><path fill-rule="evenodd" d="M50 1a49 49 0 1 0 .01 0M50 17a33 33 0 1 0 .01 0"/><path d="${mark}"/><path d="M44 24H73L76 33L70 29H61V46L54 36V29H44L40 33Z"/></g>
${side ? "" : `<text fill="#fafafa" font-family="Georgia,serif" font-weight="bold" font-size="9" letter-spacing="1.8"><textPath href="#arc${id}" startOffset="50%" text-anchor="middle">NOVA TEXTILE</textPath></text>` + [-84, -56, -28, 0, 28, 56, 84].map((a) => `<path transform="rotate(${a} 50 50)" fill="#fff" d="M50 87l1 3h3l-2.5 1.7 1 3-2.5-1.8-2.5 1.8 1-3L46 90h3Z"/>`).join("")}
</svg>`;
    }
    btn.innerHTML =
      "<span class=disc>" +
      Array.from({ length: depth * 2 + 1 }, (_, i) => face(i - depth)).join(
        "",
      ) +
      "</span>";

    let angle = 0,
      speed = 0,
      tilt = 0,
      last,
      drag = false,
      moved = 0,
      frame = 0;
    function draw() {
      btn.firstChild.style.transform =
        "rotateX(" + tilt + "deg) rotateY(" + angle + "deg)";
    }
    function move() {
      frame = 0;
      if (drag) return;
      angle += speed;
      speed *= 0.963;
      tilt *= 0.89;
      if (Math.abs(speed) < 1.4)
        angle += (Math.round(angle / 180) * 180 - angle) * 0.105;
      draw();
      if (
        Math.abs(speed) > 0.01 ||
        Math.abs(tilt) > 0.1 ||
        (Math.abs(angle % 180) > 0.08 && Math.abs(angle % 180) < 179.92)
      )
        frame = requestAnimationFrame(move);
    }
    function go(s) {
      speed = s;
      if (!frame) frame = requestAnimationFrame(move);
    }
    btn.onpointerdown = (e) => {
      btn.setPointerCapture(e.pointerId);
      drag = true;
      last = e.clientX;
      moved = 0;
      speed = 0;
    };
    btn.onpointermove = (e) => {
      if (!drag) return;
      let dx = e.clientX - last;
      last = e.clientX;
      moved += Math.abs(dx);
      angle += dx * 2;
      speed = Math.max(-32, Math.min(32, dx * 1.6));
      tilt = Math.max(-28, Math.min(28, tilt - e.movementY));
      draw();
    };
    btn.onlostpointercapture = () => {
      drag = false;
      go(moved < 4 ? 20 : speed);
    };
    btn.onpointerenter = (e) => {
      if (
        !drag &&
        e.pointerType === "mouse" &&
        !frame &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        go(13);
    };
    btn.onclick = (e) => {
      if (!e.detail) go(20);
    };

    return () => cancelAnimationFrame(frame);
  }, [large]);
  return (
    <button
      className="coinBtn"
      ref={ref}
      aria-label="Spin Nova Textile coin"
      title="Drag to spin or tap"
    />
  );
}
