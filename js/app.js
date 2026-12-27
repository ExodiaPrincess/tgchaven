/* ==========================================================================
   PRISMATIC GAMES - Storefront logic (vanilla JS, no build step)
   ========================================================================== */
(() => {
  "use strict";

  const S = window.STORE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const byId = Object.fromEntries(S.products.map((p) => [p.id, p]));
  const shown = (id) => (byId[id] && !byId[id].off ? byId[id] : null);       // null when hidden on the stock page
  const money = new Intl.NumberFormat(S.locale, { style: "currency", currency: S.currency });
  const fmt = (n) => money.format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ------------------------------------------------------------------ icons */
  const EMBLEM = {
    rune: `<svg viewBox="0 0 100 100"><path d="M50 6 88 28v44L50 94 12 72V28Z"/><path d="M50 22 70 50 50 78 30 50Z"/><circle cx="50" cy="50" r="6" fill="currentColor" stroke="none"/><path d="M50 6v16M50 78v16M12 28l18 22M88 28 70 50M12 72l18-22M88 72 70 50" opacity=".55"/></svg>`,
    pentad: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><path d="M50 20 67.6 74.3 21.5 40.7h57L32.4 74.3Z" opacity=".5"/><circle cx="50" cy="20" r="9" fill="currentColor" stroke="none"/><circle cx="78.5" cy="40.7" r="9" fill="currentColor" stroke="none" opacity=".85"/><circle cx="67.6" cy="74.3" r="9" fill="currentColor" stroke="none" opacity=".7"/><circle cx="32.4" cy="74.3" r="9" fill="currentColor" stroke="none" opacity=".85"/><circle cx="21.5" cy="40.7" r="9" fill="currentColor" stroke="none" opacity=".7"/></svg>`,
    bolt: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="34" opacity=".4"/><path d="M57 14 30 56h19l-6 30 28-44H52l5-28Z" fill="currentColor" stroke="none"/></svg>`,
    helm: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="9" fill="currentColor" stroke="none"/><path d="M50 4v92M4 50h92M17.5 17.5l65 65M82.5 17.5l-65 65"/></svg>`,
    ink: `<svg viewBox="0 0 100 100"><path d="M50 5 89 27.5v45L50 95 11 72.5v-45Z"/><path d="M50 24c13 17 19 26 19 35a19 19 0 0 1-38 0c0-9 6-18 19-35Z" fill="currentColor" stroke="none"/></svg>`,
    star: `<svg viewBox="0 0 100 100"><path d="M50 4C54 38 62 46 96 50 62 54 54 62 50 96 46 62 38 54 4 50 38 46 46 38 50 4Z" fill="currentColor" stroke="none"/><circle cx="50" cy="50" r="30" opacity=".35"/></svg>`,
  };
  const ICON = {
    plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
    check: `<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    close: `<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    minus: `<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>`,
    shield: `<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    truck: `<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
    cal: `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>`,
    spark: `<svg viewBox="0 0 24 24"><path d="M12 1c.7 6.3 4.7 10.3 11 11-6.3.7-10.3 4.7-11 11-.7-6.3-4.7-10.3-11-11 6.3-.7 10.3-4.7 11-11Z"/></svg>`,
  };

  /* --------------------------------------------------------------- helpers */
  const game = (p) => S.games[p.game];
  const art = (p) => p.art || game(p).art;
  const emblemOf = (p) => EMBLEM[game(p).emblem] || EMBLEM.star;
  const vars = (a) => `--c1:${a.c1};--c2:${a.c2};--c3:${a.c3};--acc:${a.acc};`;
  const brandWord = (p) => ({ riftbound: "RIFTBOUND", mtg: "MAGIC", pokemon: "POKÉMON", onepiece: "ONE PIECE", lorcana: "LORCANA", universal: "PRISMATIC" }[p.game]);
  const GAMES = Object.keys(S.games).filter((g) => g !== "universal");      // shop order = order in data.js
  const PAGE = document.body.dataset.page || null;                          // the game this page is about; null on other pages
  const GEAR_PAGE = document.body.dataset.view === "accessories";
  const SHOP = document.body.dataset.view === "shop";                       // all products: search results and sorting
  const HOME = !PAGE && !document.body.dataset.view;
  const gameShort = (g) => S.games[g].short || S.games[g].name;
  const perPack = (p) => (p.packs ? p.price / p.packs : null);
  const isBoxShaped = (p) => ["booster", "bundle", "deckbox"].includes(p.cat) || (p.cat === "storage" && p.dims);

  function dimsOf(p) {
    if (p.faces && p.faces.front && p.faces.dims) return p.faces.dims;
    if (p.dims) return p.dims;
    if (p.cat === "booster") {
      if (/Collector/.test(p.kind)) return [176, 150, 104];
      return { riftbound: [180, 212, 110], mtg: [196, 190, 112], pokemon: [176, 228, 100] }[p.game] || [180, 220, 100];
    }
    return [160, 200, 90];
  }

  function boxHTML(p, scale = 1, extraClass = "") {
    const [w, h, d, hh = 0] = dimsOf(p).map((n) => Math.round(n * scale));
    const a = art(p);
    const title = p.cat === "deckbox" || p.cat === "storage" ? p.name.replace(/\s*\(.*\)/, "") : p.set || p.name;
    const cls = [
      "box3d",
      p.cat === "deckbox" || p.cat === "storage" ? "is-deckbox" : "",
      w > h * 1.2 ? "is-wide" : "",
      w > h * 2.5 ? "is-long-box" : "",
      extraClass,
    ].join(" ");
    const longTitle = title.length > 16 ? " is-long" : "";
    const backText = p.packs ? `${p.packs} booster packs<br>${p.cards} cartas por pack` : esc(p.kind);
    if (p.faces && p.faces.front && p.faces.shape) return SHAPES[p.faces.shape](p, w, h, d);
    if (p.faces && p.faces.front) return photoBoxHTML(p, w, h, d, hh, cls, title, backText);
    return `
      <div class="${cls}" style="--w:${w}px;--h:${h}px;--d:${d}px;${vars(a)}">
        <div class="face front">
          <div class="bx-brand">${brandWord(p)}</div>
          <div class="bx-emblem">${emblemOf(p)}</div>
          ${p.packs ? `<div class="bx-packs"><span><b>${p.packs}</b>packs</span></div>` : ""}
          <div class="bx-title${longTitle}">${esc(title)}</div>
          <div class="bx-kind">${esc(p.kind)}</div>
          <div class="foil"></div>
        </div>
        <div class="face back">
          <div class="bx-back-title">${esc(title)}</div>
          <div class="bx-back-text">${backText}</div>
          <div class="bx-barcode"></div>
        </div>
        <div class="face right"><div class="bx-spine">${brandWord(p)}<span>${esc(title)}</span></div></div>
        <div class="face left"><div class="bx-spine">${brandWord(p)}<span>${esc(p.kind)}</span></div></div>
        <div class="face top"><div class="bx-emblem">${emblemOf(p)}</div></div>
        <div class="face bottom"></div>
      </div>`;
  }

  /** 3D box textured with real product imagery (official box art).
   *  faces.front is required; left / right / top / back are optional - when missing,
   *  the edges of the front image are wrapped around the box so it still looks solid.
   *  faces.header adds the stand-up header card of an open booster display
   *  (its height is the 4th value of `dims`). */
  const cssUrl = (src) => `url(${new URL(src, location.href).href.replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29")})`;
  /** Soft edges: every face stops `r` px short of the corner (CSS border) and these slanted strips
   *  bridge the gap. They carry on the artwork and are shaded so they read as a curve. */
  function roundedEdges(p, w, h, d, r) {
    const f = p.faces, L = r * 1.414 + 0.6;
    const px = (n) => `${n.toFixed(2)}px`;
    const LIGHT = "rgba(255,255,255,0),rgba(255,255,255,.2) 45%,rgba(255,255,255,.04)", DARK = "rgba(0,0,0,.08),rgba(0,0,0,.4)";
    const strip = (cls, sw, sh, move, src, bw, x, y, dir, shade) =>
      `<i class="${cls}" style="width:${px(sw)};height:${px(sh)};margin:${px(-sh / 2)} 0 0 ${px(-sw / 2)};transform:${move};background:linear-gradient(${dir},${shade}),${cssUrl(src)} ${px(x)} ${px(y)}/${px(bw)} ${px(h)} no-repeat ${p.faces.base || "#222"}"></i>`;
    const X = w / 2 - r / 2, Y = h / 2 - r / 2, Z = d / 2 - r / 2, at = (x, y, z, rot) => `translate3d(${px(x)},${px(y)},${px(z)}) ${rot}`;
    const rb = r < 4 ? 0 : r;                                            // printed cartons keep a crisp bottom edge
    let out = "";
    for (const s of [1, -1]) {                                           // s: 1 = right, -1 = left
      out += strip("bv", L, h - r - rb, at(s * X, (r - rb) / 2, Z, `rotateY(${s * 45}deg)`), f.front, w, s > 0 ? L - w : 0, -r, s > 0 ? "90deg" : "270deg", LIGHT);
      const own = s > 0 ? f.right || f.side : f.left || f.sideLeft || f.side;
      const bw = own ? d : w, bx = own ? (s > 0 ? -r : 0) : s > 0 ? d - w - r : 0;   // no side photo: the front art wraps round
      for (const t of rb ? [-1, 1] : [-1]) out += strip(s > 0 ? "bv" : "bv bv-l", d - r, L, at(s * X, t * Y, -r / 2, `rotateY(${s * 90}deg) rotateX(${-t * 45}deg)`), own || f.front, bw, bx, t < 0 ? 0 : L - h, t < 0 ? "0deg" : "180deg", t < 0 ? LIGHT : DARK);
    }
    for (const t of rb ? [-1, 1] : [-1]) {                               // t: -1 = top, 1 = bottom
      out += strip("bv", w - 2 * r, L, at(0, t * Y, Z, `rotateX(${-t * 45}deg)`), f.front, w, -r, t < 0 ? 0 : L - h, t < 0 ? "0deg" : "180deg", t < 0 ? LIGHT : DARK);
      for (const s of [1, -1]) {
        const k = r * 1.55, c = (2 * r) / 3;
        out += strip(s > 0 ? "bv bv-c" : "bv bv-c bv-l", k, k, at(s * (w / 2 - c), t * (h / 2 - c), d / 2 - c, `rotateY(${s * 45}deg) rotateX(${-t * 35.3}deg)`), f.front, w, s > 0 ? k - w : 0, t < 0 ? 0 : k - h, "0deg", t < 0 ? "rgba(255,255,255,.12),rgba(255,255,255,.12)" : "rgba(0,0,0,.25),rgba(0,0,0,.25)");
      }
    }
    return out;
  }
  /** Edge radius at catalogue size: soft leatherette deck boxes are rounder than printed cartons. */
  const edgeRadius = (p) => p.faces.round ?? (p.cat === "deckbox" ? 5 : 2.6);

  function photoBoxHTML(p, w, h, d, hh, cls, title, backText) {
    const r = edgeRadius(p) * (w / dimsOf(p)[0]);
    const f = p.faces;
    const rightSrc = f.right || f.side, leftSrc = f.left || f.sideLeft || f.side;
    const header = f.header && hh
      ? `<div class="face header-face" style="background-image:${cssUrl(f.header)}"></div>
         <div class="face header-back" style="--hmask:${cssUrl(f.header)}"></div>`
      : "";
    const full = (src) => `background-image:${cssUrl(src)};background-size:100% 100%`;
    const edge = (pos) => `background-image:${cssUrl(f.front)};background-size:${w}px ${h}px;background-position:${pos}`;
    const side = (src, pos) => (src ? `class="face ${pos === "right center" ? "right" : "left"}" style="${full(src)}"` : `class="face ${pos === "right center" ? "right" : "left"} edge" style="${edge(pos)}"`);
    return `
      <div class="${cls} is-photo${header ? " is-display" : ""}" style="--w:${w}px;--h:${h}px;--d:${d}px;--hh:${hh}px;--r:${r.toFixed(2)}px;--rb:${r < 4 ? 0 : r.toFixed(2)}px;${f.turn ? `--turn:${f.turn}deg;` : ""}--base:${f.base || "#e3dbd1"};${vars(art(p))}">
        <div class="face front" style="${full(f.front)}"><div class="foil"></div></div>
        ${f.back
          ? `<div class="face back" style="${full(f.back)}"></div>`
          : `<div class="face back"><div class="bx-back-title">${esc(title)}</div><div class="bx-back-text">${backText}</div><div class="bx-barcode"></div></div>`}
        <div ${side(rightSrc, "right center")}></div>
        <div ${side(leftSrc, "left center")}></div>
        <div class="face top${f.top ? "" : " edge"}" style="${f.top ? full(f.top) : edge("center top")}"></div>
        <div class="face bottom"></div>
        ${roundedEdges(p, w, h, d, r)}
        ${header}
      </div>`;
  }

  /* Accessories that aren't plain boxes. They carry the .box3d class, so cards, quick view and
     hero turn them sideways exactly like the booster boxes. Pick one with `faces.shape`. */
  const px = (n) => `${n.toFixed(2)}px`;
  const shapeHTML = (p, w, h, d, name, inner) =>
    `<div class="box3d is-shape is-${name}" style="--w:${w}px;--h:${h}px;--d:${d}px;--base:${p.faces.base || "#222"};--inner:${p.faces.inner || "#444"};${vars(art(p))}">${inner}</div>`;

  /** Playmat: the printed art bent over a few wide strips. A real mat is only 2mm thick, about
   *  1px at this size, so there's no separate rim (it showed up as a dark outline). */
  function matShape(p, w, h, d) {
    const n = 10, sw = w / n, bend = 0.44, lap = 3, img = cssUrl(p.faces.front);
    let x = 0, z = 0;
    const pts = Array.from({ length: n }, (_, i) => {
      const a = bend * (1 - (2 * (i + 0.5)) / n);                  // left end turned one way, right end the other
      const pt = { a, x: x + (Math.cos(a) * sw) / 2, z: z - (Math.sin(a) * sw) / 2 };
      x += Math.cos(a) * sw; z -= Math.sin(a) * sw;
      return pt;
    });
    const zMid = Math.min(...pts.map((q) => q.z)) / 2;
    const at = (q) => `translate3d(${px(q.x - x / 2)},0,${px(q.z - zMid)}) rotateY(${q.a.toFixed(4)}rad)`;
    // strips overlap by `lap` px; the overlap tucks in behind the next strip, so no seams show
    const strips = pts.map((q, i) =>
      `<i style="width:${px(sw + 2 * lap)};margin-left:${px(-sw / 2 - lap)};background-image:${img};background-size:${w}px ${h}px;background-position:${px(lap - i * sw)} 0;transform:${at(q)}"></i>`).join("");
    return shapeHTML(p, w, h, d, "mat", strips);
  }

  /** Zip album: rounded spine, two padded covers with soft edges and the zipper groove between them.
   *  The covers are thin stacked sheets whose size follows a curve, so the edge reads as round. */
  function albumShape(p, w, h, d) {
    const f = p.faces, rs = d * 0.46, t = d * 0.41, soft = t * 0.5, step = 1.8, R = w * 0.075;
    const tone = (c, k) => `color-mix(in srgb, var(--${c}) ${Math.round(k)}%, #000)`;
    const sheet = (z, inset, bg, extra = "") => {
      const c = px(R - inset);
      return `<i style="left:${px(rs - 0.5)};top:${px(inset)};width:${px(w - rs - inset + 0.5)};height:${px(h - 2 * inset)};border-radius:0 ${c} ${c} 0;transform:translateZ(${px(z)});background:${bg};${extra}"></i>`;
    };
    let out = "";
    const cover = (zFront) => {
      const n = Math.ceil(t / step);
      for (let i = n; i >= 0; i--) {
        const u = (i / n) * t, v = Math.min(u, t - u), k = v < soft ? 1 - Math.sqrt(1 - (1 - v / soft) ** 2) : 0;
        out += sheet(zFront - u, k * soft * 0.62, tone("base", 88 - 34 * (i / n) + (i < n / 2 ? 6 : 0)));
      }
    };
    cover(-d / 2 + t);
    for (const z of [-d * 0.07, -1, 1, d * 0.07]) out += sheet(z, d * 0.17, Math.abs(z) <= 1 ? "var(--inner)" : tone("inner", 55));
    cover(d / 2);
    const lip = soft * 0.62;
    out += sheet(d / 2 + 0.3, lip, `${cssUrl(f.front)} ${px(-rs)} ${px(-lip)}/${w}px ${h}px no-repeat`,
      "box-shadow:inset -5px 0 6px -3px rgba(0,0,0,.28),inset 0 4px 5px -3px rgba(255,255,255,.28),inset 0 -5px 6px -3px rgba(0,0,0,.3);");
    // spine: half an ellipse made of narrow slats, lit from the front
    const m = 7, P = Array.from({ length: m + 1 }, (_, i) => { const a = (Math.PI * i) / m; return [rs * (1 - Math.sin(a)), (d / 2) * Math.cos(a)]; });
    for (let i = 0; i < m; i++) {
      const [x0, z0] = P[i], [x1, z1] = P[i + 1], len = Math.hypot(x1 - x0, z1 - z0) + 0.7, rot = Math.atan2(z1 - z0, x0 - x1);
      const shade = 0.02 + 0.42 * (i / m) ** 1.4;
      out += `<i style="left:${px((x0 + x1) / 2 - len / 2)};top:${px(lip * 0.6)};width:${px(len)};height:${px(h - lip * 1.2)};transform:translateZ(${px((z0 + z1) / 2)}) rotateY(${rot.toFixed(4)}rad);background:linear-gradient(rgba(0,0,0,${shade.toFixed(2)}),rgba(0,0,0,${shade.toFixed(2)})),${cssUrl(f.left)} ${px(-(m - 1 - i) * (d / m))} 0/${px(d)} 100% no-repeat"></i>`;
    }
    for (const y of [lip * 0.6, h - lip * 0.6]) out += `<i style="left:0;top:${px(y - d / 2)};width:${px(rs + 1)};height:${px(d)};border-radius:${px(rs)} 0 0 ${px(rs)}/${px(d / 2)} 0 0 ${px(d / 2)};transform:rotateX(90deg);background:${tone("base", 62)}"></i>`;
    return shapeHTML(p, w, h, d, "album", out);
  }

  /** Soft pack: the cut-out photo with real thickness behind its outline. */
  function pouchShape(p, w, h, d) {
    const n = Math.max(5, Math.ceil(d / 3.6)), img = cssUrl(p.faces.front);     // closer sheets on thicker packs, so no gaps show
    const layers = Array.from({ length: n }, (_, i) => `<i class="po-edge" style="--m:${img};transform:translateZ(${px(-d / 2 + (i * d) / n)})"></i>`).join("");
    return shapeHTML(p, w, h, d, "pouch", `${layers}<i class="po-front" style="background-image:${img};transform:translateZ(${px(d / 2)})"></i>`);
  }
  /** Booster pack: flat crimped ends and a body that swells up in the middle. The photo is repeated on thin
   *  sheets, each a little smaller and further forward, so the steps read as one smooth curve. */
  function packShape(p, w, h, d) {
    const n = w > 125 ? 9 : 5, img = cssUrl(p.faces.front), crimp = h * 0.06;      // fewer sheets on the small cards keeps scrolling light
    let out = (w > 125 ? [1, 2, 3] : [1.2]).map((i) => `<i class="po-edge" style="--m:${img};transform:translateZ(${px(-i * 0.9)})"></i>`).join("");
    for (let i = 0; i <= n; i++) {
      const t = i / n, k = 1 - Math.sqrt(1 - t * t), x = w * 0.2 * k, y = crimp + h * 0.1 * k;
      // light from the left, shade on the right; only where the sheet is safely inside the outline
      const lit = t > 0.35 ? `linear-gradient(97deg,rgba(255,255,255,${(0.26 * (1 - t)).toFixed(2)}),transparent 34%,transparent 62%,rgba(0,0,0,${(0.5 * (1 - t) + 0.1).toFixed(2)})),` : "";
      out += `<i style="background-image:${lit}${img};transform:translateZ(${px((t * d) / 2)});${i ? `clip-path:inset(${px(y)} ${px(x + 1)} round ${px(4 + w * 0.12 * k)})` : ""}"></i>`;
    }
    return shapeHTML(p, w, h, d, "pack", out);
  }
  const SHAPES = { mat: matShape, album: albumShape, pouch: pouchShape, pack: packShape };

  /** Official angled product render (transparent PNG/WebP from the distributor).
   *  Shown as a floating object that slowly turns side to side, with a light sheen
   *  clipped to the product's silhouette. */
  function renderObjHTML(p, scale = 1) {
    const [w, h] = (p.renderDims || dimsOf(p)).map((n) => Math.round(n * scale));
    return `
      <div class="sway" style="--w:${w}px;--h:${h}px;--mask:${cssUrl(p.render)};${vars(art(p))}">
        <img src="${esc(p.render)}" alt="${esc(p.name)}" draggable="false" />
        <span class="sheen"></span>
      </div>`;
  }
  /** The product as an object: textured 3D box if we have flat faces, else the official
   *  angled render, else the generated 3D box. */
  const hasFaces = (p) => !!(p.faces && p.faces.front);
  const useRender = (p) => !!p.render && !hasFaces(p);
  const objectHTML = (p, scale = 1) => (useRender(p) ? renderObjHTML(p, scale) : boxHTML(p, scale));
  /** On-screen size of the product object: [width, full height incl. display header]. */
  const objSize = (p) => {
    if (useRender(p)) return (p.renderDims || dimsOf(p)).slice(0, 2);
    const [w, h, , hh = 0] = dimsOf(p);
    return [w, h + (hasFaces(p) ? hh : 0)];
  };

  /** Spinning box used in hero / spotlight / quick view / mega menu */
  function spinnerHTML(p, o = {}) {
    const sc = o.scale || 1;
    const [w, h] = objSize(p).map((n) => Math.round(n * sc));
    const a = art(p);
    const style = [
      o.x != null ? `left:${o.x}` : "",
      o.y != null ? `top:${o.y}` : "",
      `--w:${w}px`, `--h:${h}px`, `--c3:${a.c3}`,
      `--z:${o.z || 0}px`, `--sc:${o.sc || 1}`,
      `--spin:${o.spin || 24}s`, `--spin-delay:${o.spinDelay || 0}s`,
      `--bob:${o.bob || 6}s`, `--bob-delay:${o.bobDelay || 0}s`,
    ].filter(Boolean).join(";");
    return `
      <div class="spinner" style="${style}">
        <div class="halo"></div>
        <div class="shadow"></div>
        <div class="tilt${useRender(p) ? " tilt--flat" : ""}">${objectHTML(p, sc)}</div>
      </div>`;
  }

  /* Accessory renders ---------------------------------------------------- */
  function hashColors(p, n) {
    const a = art(p);
    const pool = [a.c3, a.acc, "#bf00ff", "#2cff05", "#d94dff", "#8f00bf", a.c2, "#7dff5c", "#2d2d2d"];
    let h = [...p.id].reduce((s, c) => s + c.charCodeAt(0), 0);
    return Array.from({ length: n }, (_, i) => pool[(h + i * 7 + ((h >> i) & 3)) % pool.length]);
  }

  function renderPlaymat(p) {
    const z = p.zones;
    const zones = z === "riftbound" ? 6 : z === "mtg" ? 4 : z === "pokemon" ? 5 : 0;
    return `<div class="render"><div class="r-mat">
      ${zones ? `<div class="mat-zones mat-zones--${z}">${"<i></i>".repeat(zones)}</div>` : `<div class="mat-emblem">${emblemOf(p)}</div><div class="mat-word">PRISMATIC</div>`}
      <div class="foil"></div></div></div>`;
  }
  function renderSleeves(p) {
    const variant = /Holo/i.test(p.name) ? " slv--holo" : /Inner/i.test(p.name) ? " slv--clear" : "";
    const one = `<div class="slv${variant}"><div class="mat-emblem">${emblemOf(p)}</div></div>`;
    return `<div class="render"><div class="r-sleeves">${one}${one}${one}</div></div>`;
  }
  function renderBinder(p) {
    const n = /4-Pocket/.test(p.name) ? 4 : 9;
    const cols = hashColors(p, n * 2);
    const page = (off) => `<div class="bpage bpage--${n}">${cols.slice(off, off + n).map((c) => `<i style="--cc:${c}"></i>`).join("")}</div>`;
    return `<div class="render"><div class="r-binder">${page(0)}${page(n)}</div></div>`;
  }
  function renderDice(p) {
    const a = art(p);
    const id = `g-${p.id}`;
    const tokens = /Token/.test(p.name);
    return `<div class="render"><div class="r-dice"><svg viewBox="0 0 100 100">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.c3}"/><stop offset=".5" stop-color="${a.c2}"/><stop offset="1" stop-color="${a.c1}"/></linearGradient>
        <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.acc}"/><stop offset="1" stop-color="${a.c2}"/></linearGradient>
      </defs>
      <g class="d20">
        <path d="M38 16 66 32v32L38 80 10 64V32Z" fill="url(#${id})" stroke="rgba(255,255,255,.55)" stroke-width="1"/>
        <path d="M38 28 55 58H21Z" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
        <path d="M38 16v12M66 32 55 58M66 64 55 58M38 80 38 80 55 58M38 80 21 58M10 64l11-6M10 32l11 26M66 32 38 28M10 32l28-4" stroke="rgba(255,255,255,.35)" stroke-width="1"/>
        <text x="38" y="51" text-anchor="middle" font-family="Geist, sans-serif" font-weight="900" font-size="11" fill="#fff" stroke="none">20</text>
      </g>
      ${tokens
        ? `<g transform="translate(70 64)"><circle r="14" fill="url(#${id}b)" stroke="rgba(255,255,255,.6)" stroke-width="1"/><circle r="9" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1"/><text y="4" text-anchor="middle" font-family="Geist, sans-serif" font-weight="900" font-size="10" fill="#120a04" stroke="none">+1</text></g>
           <g transform="translate(80 34)"><circle r="9" fill="${a.c3}" stroke="rgba(255,255,255,.6)" stroke-width="1"/></g>`
        : `<g transform="translate(74 66) rotate(14)"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="url(#${id}b)" stroke="rgba(255,255,255,.55)" stroke-width="1"/>
             <g fill="#fff" stroke="none"><circle cx="-7" cy="-7" r="2.6"/><circle cx="0" cy="0" r="2.6"/><circle cx="7" cy="7" r="2.6"/></g></g>`}
    </svg></div></div>`;
  }
  function renderToploaders(p) {
    const cols = hashColors(p, 3);
    return `<div class="render"><div class="r-top">${cols.map((c) => `<div class="tl"><i style="--cc:${c}"></i></div>`).join("")}</div></div>`;
  }

  /** Biggest size that fits a card. Turned sideways, a deep box also takes up part of its depth. */
  function cardScale(p) {
    const [w, h] = objSize(p), d = p.faces.shape ? 0 : dimsOf(p)[2] || 0;
    return Math.min(1.5, (p.cat === "playmat" ? 278 : 250) / w, 195 / h, 250 / (0.85 * w + 0.53 * d), (p.faces.header ? 214 : 228) / (h + 0.3 * d));
  }

  function mediaHTML(p, scale) {
    if (useRender(p)) return renderObjHTML(p, scale ?? 240 / Math.max(...objSize(p)));
    if (hasFaces(p)) return boxHTML(p, scale ?? cardScale(p));
    if (p.img && !(p.faces && p.faces.front)) return `<img class="photo" src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" />`;
    if (isBoxShaped(p)) {
      const [w, h] = dimsOf(p);
      return boxHTML(p, scale ?? Math.min(1.5, 185 / Math.max(w, h)));
    }
    switch (p.cat) {
      case "playmat": return renderPlaymat(p);
      case "sleeves": return renderSleeves(p);
      case "binder": return renderBinder(p);
      case "dice": return renderDice(p);
      case "storage": return renderToploaders(p);
      default: return boxHTML(p, 0.8);
    }
  }

  const thumbHTML = (p) => {
    const src = p.render || (p.faces && p.faces.front) || p.img;
    return src
      ? `<span class="ci__thumb ci__thumb--img" style="${vars(art(p))}"><img src="${esc(src)}" alt="" loading="lazy" /></span>`
      : `<span class="ci__thumb" style="${vars(art(p))}">${emblemOf(p)}</span>`;
  };

  function badgeHTML(p) {
    if (!p.badge) return "";
    const label = { preorder: "Pré-venda", hot: "Em alta", new: "Novo", sale: "Promoção" }[p.badge];
    return `<span class="badge badge--${p.badge}">${label}</span>`;
  }
  const soldOut = (p) => p.stock <= 0;
  function stockHTML(p) {
    if (soldOut(p)) return `<span class="stock stock--out">Esgotado</span>`;
    if (p.badge === "preorder") return `<span class="stock stock--pre">Lançamento: ${esc(p.release || "brevemente")}</span>`;
    if (p.stock <= 5) return `<span class="stock stock--low">${p.stock === 1 ? "Resta apenas 1" : `Restam apenas ${p.stock}`}</span>`;
    return `<span class="stock">Em stock · envio em 24h</span>`;
  }
  /** Next to a reduced price: the normal price struck through and the % off. */
  const cutHTML = (p) => (p.compare ? `<b class="cut"><span class="sr-only">Desconto: </span>−${p.cut}%</b>` : "");
  const wasHTML = (p) => (p.compare ? `<span class="was"><s><span class="sr-only">Preço anterior: </span>${fmt(p.compare)}</s>${cutHTML(p)}</span>` : "");
  function priceHTML(p) {
    const pp = perPack(p);
    return `<div class="price">
      <strong>${fmt(p.price)}${wasHTML(p)}</strong>
      ${pp ? `<small>${fmt(pp)} / pack</small>` : `<small>${p.cat === "pack" ? "1 booster" : esc(p.kind)}</small>`}
    </div>`;
  }

  function cardHTML(p, i) {
    const metaParts = p.packs ? [p.kind, `${p.packs} packs`] : p.cat === "pack" ? [p.kind, `${p.cards} cartas`] : [S.categories[p.cat].short];
    const displayName = ["booster", "bundle", "pack"].includes(p.cat) ? p.set + (p.cat === "bundle" ? ` ${p.kind}` : "") : p.name;
    return `
      <article class="pc" style="--i:${i % 4};${vars(art(p))}" data-id="${p.id}">
        <button class="pc__media" data-quick="${p.id}" aria-label="Ver ${esc(p.name)}">
          ${badgeHTML(p)}
          <span class="pc__game">${esc(gameShort(p.game))}</span>
          ${mediaHTML(p)}
          <span class="pc__quick">Vista rápida</span>
        </button>
        <div class="pc__body">
          <p class="pc__meta">${metaParts.map(esc).join(" · ")}</p>
          <h3 class="pc__name"><button data-quick="${p.id}">${esc(displayName)}</button></h3>
          ${stockHTML(p)}
          <div class="pc__row">
            ${priceHTML(p)}
            <button class="add-btn" data-add="${p.id}" aria-label="${soldOut(p) ? "Esgotado" : "Adicionar ao carrinho"}: ${esc(p.name)}"${soldOut(p) ? " disabled" : ""}>${ICON.plus}</button>
          </div>
        </div>
      </article>`;
  }

  /* ================================================================= STATE */
  const state = {
    show: "featured",    // front page: featured | preorder
    kindMatch: null,     // game page: one kind of box, e.g. "Collector"
    sort: { boxes: "featured", gear: "featured", shop: "featured" },
    gear: "all",
    gearGame: null,      // accessories page: only what fits this game
    cart: loadCart(),
  };

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem("pg-cart") || "[]");
      return Array.isArray(raw) ? raw.filter((l) => byId[l.id] && l.qty > 0) : [];
    } catch { return []; }
  }
  function saveCart() {
    try { localStorage.setItem("pg-cart", JSON.stringify(state.cart)); } catch { /* storage unavailable */ }
  }

  /** Prices and stock saved on the stock page (admin.html) replace the ones in data.js; the cart follows. */
  function applyStock(rows) {
    rows.forEach((r) => {
      const p = byId[r.id];
      if (!p) return;
      const full = Number(r.price);
      p.price = STOCK.final(full, r.discount); p.stock = r.stock; p.off = !r.visible;
      delete p.compare;
      if (p.badge === "sale") delete p.badge;
      if (p.price < full) { p.compare = full; p.cut = r.discount; if (p.badge !== "preorder") p.badge = "sale"; }
    });
    INDEX = searchIndex();      // so that searching "promoção" finds today's discounts
    S.products.splice(0, S.products.length, ...S.products.filter((p) => !p.off));
    const before = cartQty();
    state.cart.forEach((l) => { l.qty = byId[l.id].off ? 0 : Math.min(l.qty, byId[l.id].stock); });
    state.cart = state.cart.filter((l) => l.qty > 0);
    if (cartQty() < before) {
      saveCart();
      toast(`<span><b>Atualizámos o teu carrinho</b><br><span class="muted">Alguns artigos já não têm stock suficiente.</span></span><button data-open="cart">Ver carrinho</button>`);
    }
  }

  /* ================================================================= HERO */
  function renderHero() {
    const stage = $("#heroStage");
    if (!stage) return;
    const spots = [
      { x: "12%", y: "47%", z: -150, sc: 1.05, spin: 30, spinDelay: -9,  bob: 7, bobDelay: -2 },
      { x: "50%", y: "54%", z: 80,   sc: 1.22, spin: 24, spinDelay: 0,   bob: 6, bobDelay: 0 },
      { x: "88%", y: "55.5%", z: -150, sc: 1.15, spin: 34, spinDelay: -17, bob: 7, bobDelay: -4 },
    ];
    // game pages show three boxes of the same size, so they stand a little further apart
    // (closer together on phones, and smaller on narrow screens where the text stands right beside them)
    const [l, r] = innerWidth <= 600 ? ["14%", "86%"] : ["9%", "91%"];
    const fit = innerWidth > 960 ? Math.min(1, innerWidth / 1440) : 1;
    const pageSpots = [{ x: l, y: "49%", sc: 0.98 * fit }, { y: "55%", sc: 1.05 * fit }, { x: r, y: "49%", sc: 0.98 * fit }];
    const ids = PAGE ? S.games[PAGE].hero : GEAR_PAGE ? S.heroGear : ["pkm-phantasmal", "rb-radiance", "mtg-strix-play"];
    const picks = ids.map((id, i) => ({ id, ...spots[i], ...(!HOME && pageSpots[i]) })).filter((o) => shown(o.id));
    stage.innerHTML = `<div class="stage__inner">
      <div class="stage__floor"></div>
      ${picks.map((o) => spinnerHTML(byId[o.id], o)).join("")}
    </div>`;

    // sparkles
    const sp = $("#sparkles");
    const star = `<svg viewBox="0 0 24 24"><path d="M12 0c.8 7 4.2 11 12 12-7.8 1-11.2 5-12 12-.8-7-4.2-11-12-12 7.8-1 11.2-5 12-12Z"/></svg>`;
    placeSparkles(sp, star);
  }
  /** Scatter sparkles over the hero, but never on top of the headline, copy or buttons. */
  function placeSparkles(sp = $("#sparkles"), star = sp && sp.dataset.star) {
    if (!sp) return;
    sp.dataset.star = star;
    const hero = sp.getBoundingClientRect();
    const pad = 18;
    const keepOut = [...document.querySelectorAll(".hero__copy > *")].map((el) => el.getBoundingClientRect())
      .filter((r) => r.width && r.height)
      .map((r) => ({ l: r.left - hero.left - pad, t: r.top - hero.top - pad, r: r.right - hero.left + pad, b: r.bottom - hero.top + pad }));
    const out = [];
    for (let tries = 0; out.length < 22 && tries < 400; tries++) {
      const s = 6 + Math.random() * 16, x = Math.random() * hero.width, y = Math.random() * hero.height;
      if (keepOut.some((k) => x + s > k.l && x < k.r && y + s > k.t && y < k.b)) continue;
      out.push(`<span class="sparkle" style="left:${(x / hero.width) * 100}%;top:${(y / hero.height) * 100}%;--s:${s}px;--t:${3 + Math.random() * 4}s;--dl:${-Math.random() * 6}s">${star}</span>`);
    }
    sp.innerHTML = out.join("");
  }

  /* ============================================================ GAME TILES */
  function renderGameTiles() {
    if (!$("#gameTiles")) return;
    const tiles = GAMES.filter((g) => g !== PAGE).map((g) => {
      const G = S.games[g];
      const sample = S.products.find((p) => p.game === g && p.cat === "booster" && p.badge !== "preorder") || S.products.find((p) => p.game === g);
      if (!sample) return "";
      const count = S.products.filter((p) => p.game === g).length;
      return `<a class="gtile" style="${vars(G.art)}" href="${G.page}">
        <div class="gtile__box">${objectHTML(sample, (([w, h]) => Math.min(0.55, 120 / h, 125 / w))(objSize(sample)))}</div>
        <span class="gtile__tag">${esc(G.tagline)}</span>
        <h3 class="gtile__name">${esc(G.name)}</h3>
        <span class="gtile__cta">Ver ${count} produtos ${ICON.arrow}</span>
      </a>`;
    });
    $("#gameTiles").innerHTML = tiles.join("");
  }

  /* ========================================================= BOOSTER GRID */
  const SORTS = [
    ["featured", "Ordenar"], ["popular", "Mais populares"], ["new", "Novidades"],
    ["price-desc", "Preço: maior primeiro"], ["price-asc", "Preço: menor primeiro"],
    ["ppp", "Melhor preço por pack"], ["name", "Nome: A a Z"],
  ];
  // Most popular = most `sold` (data.js). Until sales are filled in: "hot" products, then the front page picks.
  const picks = [...S.featured, ...S.featuredGear];
  const popularity = (p) => [p.sold || 0, p.badge === "hot" ? 1 : 0, picks.includes(p.id) ? 1 : 0];
  const freshness = (p) => ({ new: 0, preorder: 1 }[p.badge] ?? 2);
  const SORT_BY = {
    popular: (a, b) => { const x = popularity(a), y = popularity(b); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2]; },
    new: (a, b) => freshness(a) - freshness(b),
    "price-desc": (a, b) => b.price - a.price,
    "price-asc": (a, b) => a.price - b.price,
    ppp: (a, b) => (perPack(a) ?? 1e9) - (perPack(b) ?? 1e9),               // things without packs go last
    name: (a, b) => a.name.localeCompare(b.name),
  };
  const sortList = (list, by) => (SORT_BY[by] ? [...list].sort(SORT_BY[by]) : list);
  const sortOptions = (now, skip = []) => SORTS.filter(([v]) => !skip.includes(v)).map(([v, l]) => `<option value="${v}"${v === now ? " selected" : ""}>${l}</option>`).join("");

  function renderBoosters() {
    if (PAGE) return renderGameBoxes();
    if (!HOME) return;
    // front page: a short selection; each game's full range is on its own page
    const lists = {
      featured: S.featured.map(shown).filter(Boolean),
      preorder: S.products.filter((p) => p.badge === "preorder"),
    };
    $("#gameChips").innerHTML = GAMES.map((g) => `<a class="chip" href="${S.games[g].page}">${esc(gameShort(g))}</a>`).join("");
    $("#kindTabs").innerHTML = [["featured", "Destaques"], ["preorder", "Pré-vendas"]].map(([v, l]) =>
      `<button class="kind-tab ${state.show === v ? "is-active" : ""}" data-show="${v}">${l}<span>${lists[v].length}</span></button>`).join("");
    fillGrid("#boosterGrid", sortList(lists[state.show], state.sort.boxes), "De momento não há nada aqui. Escolhe um jogo acima para veres toda a gama.");
  }

  function renderGameBoxes() {
    const own = (cat) => S.products.filter((p) => p.game === PAGE && p.cat === cat);
    const boxes = own("booster");
    const kinds = [...new Set(boxes.map((p) => p.kind))];
    const chips = $("#kindChips");
    chips.hidden = kinds.length < 2;                                         // only Magic sells more than one kind of box
    chips.innerHTML = [["", "Todas as caixas"], ...kinds.map((k) => [k.split(" ")[0], k.replace(/ Box$/, "s")])].map(([v, l]) =>
      `<button class="chip ${(state.kindMatch || "") === v ? "is-active" : ""}" data-kindmatch="${esc(v)}">${esc(l)}</button>`).join("");
    fillGrid("#boosterGrid", sortList(boxes.filter((p) => !state.kindMatch || p.kind.startsWith(state.kindMatch)), state.sort.boxes), "Ainda não há nada aqui. Volta depois da próxima reposição.");
    const packs = own("pack");
    $("#packs").hidden = !packs.length;
    fillGrid("#packGrid", packs);
    const bundles = own("bundle");
    $("#bundles").hidden = !bundles.length;
    fillGrid("#bundleGrid", bundles);
  }

  function fillGrid(sel, list, emptyText = "") {
    $(sel).innerHTML = list.length ? list.map(cardHTML).join("") : `<div class="empty">${emptyText}</div>`;
    watchPictures($(sel));
  }

  /* ============================================================ GEAR GRID */
  const GEAR = ["playmat", "sleeves", "deckbox", "binder", "dice", "storage"];
  /** Gear for one game: its own first, then what fits every game. Without a game: everything. */
  const gearOf = (g) => {
    const gear = S.products.filter((p) => GEAR.includes(p.cat));
    return g ? [...gear.filter((p) => p.game === g), ...gear.filter((p) => p.game === "universal")] : gear;
  };
  function renderGear() {
    if (!$("#gearGrid")) return;
    if (HOME) {                                                              // front page: a short selection, the rest is on accessories.html
      $("#gearTabs").innerHTML = [["Todos os acessórios", "accessories.html"], ...GEAR.map((c) => [S.categories[c].short, `accessories.html#gear-${c}`])]
        .map(([l, href]) => `<a class="chip" href="${href}">${l}</a>`).join("");
      return fillGrid("#gearGrid", S.featuredGear.map(shown).filter(Boolean));
    }
    if (GEAR_PAGE) {
      $("#gearGames").innerHTML = [["", "Todos os jogos"], ...GAMES.map((g) => [g, gameShort(g)])].map(([v, l]) =>
        `<button class="chip ${(state.gearGame || "") === v ? "is-active" : ""}" data-geargame="${v}">${esc(l)}</button>`).join("");
    }
    const all = gearOf(PAGE || state.gearGame);
    const of = (c) => (c === "all" ? all : all.filter((p) => p.cat === c));
    const types = GEAR.filter((c) => of(c).length);
    if (!types.includes(state.gear)) state.gear = "all";
    $("#gearTabs").innerHTML = [["all", "Tudo"], ...types.map((c) => [c, S.categories[c].short])].map(([v, l]) =>
      `<button class="${GEAR_PAGE ? "kind-tab " : ""}${state.gear === v ? "is-active" : ""}" data-gear="${v}">${l}${GEAR_PAGE ? `<span>${of(v).length}</span>` : ""}</button>`).join("");
    fillGrid("#gearGrid", sortList(of(state.gear), state.sort.gear));
  }

  /* ================================================ SEARCH + ALL PRODUCTS */
  const words = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  // extra words people type that aren't in the product's name
  const ALSO = {
    booster: "booster box boxes display caixa", pack: "booster pack packs individual individuais avulso solto saqueta carteira", bundle: "bundle deck baralho", playmat: "playmat mat tapete accessories acessorios", sleeves: "sleeves capas micas protetores accessories acessorios",
    deckbox: "deck box deckbox caixa baralho accessories acessorios", binder: "binder album folder pasta dossier accessories acessorios", dice: "dice dados accessories acessorios", storage: "storage arrumacao caixa accessories acessorios",
  };
  const ALSO_BADGE = { preorder: "pre venda encomenda order preorder", sale: "promocao desconto saldo sale", new: "novo novidade new" };
  const SMALL = new Set("a o e de do da dos das para com the of and for".split(" "));      // "playmat do pikachu" = "playmat pikachu"
  const searchIndex = () => S.products.map((p) => ({
    p,
    name: words(p.name),
    about: words([GEAR.includes(p.cat) ? "" : p.kind, p.set, p.game, S.games[p.game].name, S.categories[p.cat].short, ALSO[p.cat], ALSO_BADGE[p.badge] || "", p.compare ? ALSO_BADGE.sale : "", p.id, p.id.replace(/\W/g, ""), /Elite Trainer/.test(p.kind) ? "etb" : ""].join(" ")),
    desc: words(`${p.desc || ""} ${p.kind}`),
  }));
  let INDEX = searchIndex();
  /** Every word typed must start a word of the product; best matches first. "sleeve", "sleeves", "pokemon" and "Pokémon" all work. */
  function searchProducts(q) {
    const typed = words(q), real = typed.filter((t) => !SMALL.has(t));
    const terms = (real.length ? real : typed).map((t) => (t.length > 3 ? t.replace(/s$/, "") : t));
    if (!terms.length) return S.products;
    const phrase = terms.join(" "), exact = (e) => (terms.length > 1 && [e.name, e.about].some((f) => f.join(" ").includes(phrase)) ? 4 : 0);
    const find = (fields) => INDEX.filter((e) => !e.p.off)
      .map((e) => ({ p: e.p, score: terms.reduce((sum, t) => {
        const at = fields.findIndex((f) => e[f].some((w) => w.startsWith(t)));
        return sum < 0 || at < 0 ? -1 : sum + 3 - at + (fields.some((f) => e[f].includes(t)) ? 2 : 0);      // whole words beat beginnings of words
      }, 0), extra: exact(e) }))
      .filter((e) => e.score > 0).sort((a, b) => b.score + b.extra - a.score - a.extra).map((e) => e.p);
    const hits = find(["name", "about"]);
    return hits.length ? hits : find(["name", "about", "desc"]);            // descriptions only when nothing else fits
  }

  const TYPES = [["", "Tudo"], ["booster", "Booster Boxes"], ["pack", "Boosters individuais"], ["bundle", "Bundles e Decks"], ["gear", "Todos os acessórios"], ...["playmat", "sleeves", "deckbox", "binder", "dice", "storage"].map((c) => [c, S.categories[c].short])];
  const ofType = (p, t) => !t || p.cat === t || (t === "gear" && GEAR.includes(p.cat));
  const shop = { q: "", game: "", type: "" };
  const shopURL = (o) => {
    const u = new URLSearchParams(Object.entries(o).filter(([, v]) => v && v !== "featured"));
    return "shop.html" + (String(u) ? `?${u}` : "");
  };
  function readShopURL() {
    const u = new URLSearchParams(location.search), one = (k, ok) => (ok.includes(u.get(k)) ? u.get(k) : "");
    shop.q = (u.get("q") || "").trim();
    shop.game = one("game", GAMES);
    shop.type = one("type", TYPES.map((t) => t[0]));
    state.sort.shop = one("sort", SORTS.map((x) => x[0])) || "featured";
    $("#finderInput").value = shop.q;
  }
  function renderShop() {
    if (!SHOP) return;
    const found = searchProducts(shop.q);
    const inGame = (g) => found.filter((p) => !g || p.game === g || p.game === "universal");
    const list = inGame(shop.game);
    const shown = list.filter((p) => ofType(p, shop.type));
    const title = shop.q ? `Resultados para “${shop.q}”` : shop.game ? S.games[shop.game].name : "Todos os produtos";
    $("#shopTitle").textContent = title;
    $("#shopCount").textContent = `${shown.length} ${shown.length === 1 ? "produto" : "produtos"}`;
    document.title = `${title} | Prismatic Games`;
    $("#shopGames").innerHTML = [["", "Todos os jogos"], ...GAMES.map((g) => [g, gameShort(g)])].map(([v, l]) =>
      `<button class="chip ${shop.game === v ? "is-active" : ""}" data-shopgame="${v}">${esc(l)}</button>`).join("");
    $("#shopTypes").innerHTML = TYPES.map(([v, l]) => [v, l, list.filter((p) => ofType(p, v)).length]).filter(([v, , n]) => n || v === shop.type).map(([v, l, n]) =>
      `<button class="kind-tab ${shop.type === v ? "is-active" : ""}" data-shoptype="${v}">${esc(l)}<span>${n}</span></button>`).join("");
    fillGrid("#shopGrid", sortList(shown, state.sort.shop), `Nada encontrado. Experimenta o nome de um set, uma personagem ou um tipo, como “sleeves”. <button class="link" data-shopreset>Ver todos os produtos</button>`);
    history.replaceState(null, "", shopURL({ ...shop, sort: state.sort.shop }));
  }

  const resultHTML = (p) => `<button type="button" class="sr" data-quick="${p.id}">${thumbHTML(p)}<span><span class="sr__name">${esc(p.name)}</span><br><span class="sr__meta">${esc(p.kind)}</span></span><span class="sr__price">${cutHTML(p)}${fmt(p.price)}</span></button>`;

  /** Each product list has its own sort menu: boxes, gear, or shop (all products). */
  function setupSorting() {
    const render = { boxes: renderBoosters, gear: renderGear, shop: renderShop };
    $$("select[data-sort]").forEach((el) => {
      const which = el.dataset.sort;
      el.innerHTML = sortOptions(state.sort[which], which === "gear" ? ["ppp"] : []);
      el.addEventListener("change", () => { state.sort[which] = el.value; render[which](); });
    });
  }

  /** Live results under the search bar. */
  function renderFinderDrop() {
    const q = $("#finderInput").value.trim(), drop = $("#finderDrop");
    drop.hidden = !q;
    if (!q) return;
    const list = searchProducts(q);
    drop.innerHTML = list.length
      ? `${list.slice(0, 6).map(resultHTML).join("")}<a class="see-all" href="${esc(shopURL({ q }))}">${seeAll(list.length)} ${ICON.arrow}</a>`
      : `<p class="muted">Nada encontrado para “${esc(q)}”. Experimenta o nome de um set, uma personagem ou um tipo, como “sleeves”.</p>`;
  }
  const seeAll = (n) => (n === 1 ? "Ver o resultado" : `Ver os ${n} resultados`);
  /** The search bar under the header. On shop.html it filters the list in place; elsewhere it shows live results. */
  function setupFinder() {
    const input = $("#finderInput");
    if (innerWidth > 600) input.placeholder = "Pesquisa por set, personagem, marca ou tipo";
    $("#finder").addEventListener("submit", (e) => {
      e.preventDefault();
      if (SHOP) { shop.q = input.value.trim(); renderShop(); $("#shop").scrollIntoView(); input.blur(); return; }
      location.href = shopURL({ q: input.value.trim() });
    });
    input.addEventListener("input", () => {
      if (SHOP) { shop.q = input.value.trim(); renderShop(); } else renderFinderDrop();
    });
    input.addEventListener("focus", () => { if (!SHOP) renderFinderDrop(); });
    document.addEventListener("click", (e) => { if (!e.target.closest(".finder__field, .finder__drop") || e.target.closest(".sr")) $("#finderDrop").hidden = true; });
    $(".finder").addEventListener("keydown", (e) => { if (e.key === "Escape") { $("#finderDrop").hidden = true; e.stopPropagation(); } });
    $(".finder").addEventListener("focusout", (e) => { if (e.relatedTarget && !e.relatedTarget.closest(".finder")) $("#finderDrop").hidden = true; });
  }

  /** The shop's details from data.js. Text that needs a detail (data-with) stays hidden until it is filled in; data-without is the wording used meanwhile. */
  function renderTerms() {
    const co = S.company || {}, has = (list) => list.split(" ").every((k) => co[k]);
    $$("[data-company]").forEach((el) => { el.textContent = co[el.dataset.company] || ""; });
    $$("[data-with]").forEach((el) => { el.hidden = !has(el.dataset.with); });
    $$("[data-without]").forEach((el) => { el.hidden = has(el.dataset.without); });
    $$("[data-contact]").forEach((el) => { el.hidden = !(co.email || co.phone || co.address); });
    $$('[data-fill="freeShipping"]').forEach((el) => { el.textContent = S.freeShippingThreshold; });
  }

  /* ============================================================ SPOTLIGHT */
  let countdownTimer;
  function renderSpotlight() {
    const sp = S.spotlight;
    const p = shown(sp.productId);
    const el = $("#spotlight");
    if (!el) return;
    el.parentElement.hidden = !p || !!(PAGE && p.game !== PAGE);
    if (el.parentElement.hidden) return;
    el.setAttribute("style", vars(art(p)));
    el.innerHTML = `
      <div class="spotlight__stage">${spinnerHTML(p, { scale: 1.15, spin: 20 })}</div>
      <div class="spotlight__copy">
        <p class="eyebrow">✦ ${esc(sp.kicker)}</p>
        <h3>${esc(sp.title)}</h3>
        <p>${esc(sp.text)}</p>
        <div class="countdown" id="countdown" aria-label="Tempo até ao lançamento"></div>
        <div class="spotlight__actions">
          <button class="btn btn--gold" data-add="${p.id}"${soldOut(p) ? " disabled" : ""}>${soldOut(p) ? "Esgotado" : "Pré-encomendar"}</button>
          <div class="spotlight__price">${fmt(p.price)}${wasHTML(p)}<small>${p.packs} packs · ${fmt(perPack(p))} / pack</small></div>
        </div>
      </div>`;
    const target = new Date(sp.date).getTime();
    const tick = () => {
      let d = Math.max(0, target - Date.now());
      const parts = [["Dias", 864e5], ["Horas", 36e5], ["Min", 6e4], ["Seg", 1e3]].map(([l, ms]) => {
        const v = Math.floor(d / ms); d -= v * ms;
        return `<div><b>${String(v).padStart(2, "0")}</b><span>${l}</span></div>`;
      });
      const cd = $("#countdown");
      if (cd) cd.innerHTML = parts.join("");
    };
    tick();
    clearInterval(countdownTimer);
    countdownTimer = setInterval(tick, 1000);
  }

  /* ============================================================ MEGA MENU */
  // Box links per game: [label, #address on that game's page, product type, kind]. Gear links are added by themselves.
  const BOX_LINKS = {
    riftbound: [["Booster Displays", "boosters", "booster"], ["Boosters individuais", "packs", "pack"], ["Starter Boxes e Decks", "bundles", "bundle"]],
    mtg: [["Play Boosters", "boosters-play", "booster", "Play"], ["Collector Boosters", "boosters-collector", "booster", "Collector"], ["Boosters individuais", "packs", "pack"], ["Bundles e Commander", "bundles", "bundle"]],
    pokemon: [["Booster Boxes", "boosters", "booster"], ["Boosters individuais", "packs", "pack"], ["ETBs e Bundles", "bundles", "bundle"]],
    onepiece: [["Booster Boxes", "boosters", "booster"], ["Boosters individuais", "packs", "pack"], ["Starter Decks e Sets", "bundles", "bundle"]],
    lorcana: [["Booster Displays", "boosters", "booster"], ["Boosters individuais", "packs", "pack"], ["Troves e Starter Sets", "bundles", "bundle"]],
  };
  const count = (f) => S.products.filter(f).length;
  const gearLinks = (g, page) => GEAR.map((c) => [S.categories[c].short, `${page}#gear-${c}`, gearOf(g).filter((p) => p.cat === c).length]).filter((l) => l[2]);
  const menu = () => [
    ...GAMES.map((g) => {
      const page = S.games[g].page;
      const boxes = (BOX_LINKS[g] || [["Booster Boxes", "boosters", "booster"]])
        .map(([l, at, cat, kind = ""]) => [l, `${page}#${at}`, count((p) => p.game === g && p.cat === cat && p.kind.startsWith(kind))]);
      return { title: gameShort(g), href: page, links: [...boxes, ...gearLinks(g, page)] };
    }),
    { title: "Acessórios", href: "accessories.html", links: gearLinks(null, "accessories.html") },
  ];

  function renderMenus() {
    const feat = shown(S.spotlight.productId);
    $("#mega").innerHTML =
      menu().map((col) => `<div class="mega__col">
        <h5><a href="${col.href}">${esc(col.title)}</a></h5>
        ${col.links.map(([l, href, n]) => `<a href="${href}">${esc(l)}<small>${n}</small></a>`).join("")}
      </div>`).join("") + (!feat ? "" :
      `<div class="mega__feature" style="${vars(art(feat))};background:radial-gradient(circle at 70% 30%, color-mix(in srgb, ${art(feat).c3} 40%, transparent), transparent 60%), linear-gradient(160deg, ${art(feat).c2}, ${art(feat).c1})">
        <div class="mini-stage">${spinnerHTML(feat, { scale: 0.5, x: "50%", y: "50%", spin: 16 })}</div>
        <p class="eyebrow" style="position:relative;margin-bottom:6px">✦ Pré-venda</p>
        <h6>${esc(S.spotlight.title)}</h6>
        <p>${p0(feat)}</p>
        <button class="btn btn--prism" data-quick="${feat.id}">Ver caixa</button>
      </div>`);

    $("#mobileNav").innerHTML =
      `<h6>Jogos</h6>
       ${GAMES.map((g) => `<a href="${S.games[g].page}"${g === PAGE ? ' aria-current="page"' : ""}>${esc(S.games[g].name)}</a>`).join("")}
       <h6>Loja</h6>
       <a href="shop.html">Todos os produtos</a>
       <a href="index.html#boosters">Caixas em destaque</a>
       <a href="shop.html?type=pack">Boosters individuais</a>
       <a href="index.html#preorders" style="color:var(--cyan)">Pré-vendas</a>
       <h6>Acessórios</h6>
       <a href="accessories.html">Todos os acessórios</a>
       ${GEAR.map((c) => `<a href="accessories.html#gear-${c}">${S.categories[c].name}</a>`).join("")}`;
    const here = PAGE ? S.games[PAGE].page : GEAR_PAGE ? "accessories.html" : null;
    if (here) $$(`.nav > a[href="${here}"]`).forEach((a) => a.setAttribute("aria-current", "page"));
  }
  const p0 = (p) => `${p.packs} packs · ${fmt(p.price)}`;

  /* =========================================================== NAVIGATION */
  /* Addresses that open a filtered view, on any page:
       #gear-sleeves (one type of gear) · #boosters-collector (one kind of box) · index.html#preorders */
  function route(hash, scroll = "smooth") {
    const id = decodeURIComponent(hash.slice(1));
    const [area, filter] = id.split("-");
    let target = id;
    if (area === "gear") {
      state.gear = filter || "all";
      renderGear();
      target = "gear";
    } else if (area === "boosters" || (id === "preorders" && HOME)) {
      state.show = id === "preorders" ? "preorder" : "featured";
      state.kindMatch = filter ? filter[0].toUpperCase() + filter.slice(1) : null;
      renderBoosters();
      target = "boosters";
    }
    if (scroll) scrollToId(target, scroll);
  }
  const pathOf = (a) => a.pathname.replace(/\/index\.html$/, "/");
  function scrollToId(id, how = "smooth") {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : how });
  }

  /* ================================================================ CART */
  function cartQty() { return state.cart.reduce((s, l) => s + l.qty, 0); }
  function cartTotal() { return state.cart.reduce((s, l) => s + byId[l.id].price * l.qty, 0); }

  function addToCart(id, qty = 1, btn) {
    const p = byId[id];
    if (!p || soldOut(p)) return;
    const line = state.cart.find((l) => l.id === id);
    const max = p.stock;
    if (line && line.qty >= max) { toast(`<span><b>Já tens todas as unidades disponíveis</b><br><span class="muted">${esc(p.name)}</span></span><button data-open="cart">Ver carrinho</button>`); return; }
    if (line) line.qty = Math.min(max, line.qty + qty);
    else state.cart.push({ id, qty: Math.min(max, qty) });
    saveCart();
    renderCart(true);
    if (btn && btn.classList.contains("add-btn")) {
      btn.classList.add("is-added");
      btn.innerHTML = ICON.check;
      setTimeout(() => { btn.classList.remove("is-added"); btn.innerHTML = ICON.plus; }, 1400);
    }
    toast(`${thumbHTML(p)}<span><b>Adicionado ao carrinho</b><br><span class="muted">${esc(p.name)}</span></span><button data-open="cart">Ver carrinho</button>`);
  }
  function setQty(id, qty) {
    const line = state.cart.find((l) => l.id === id);
    if (!line) return;
    line.qty = Math.max(0, Math.min(byId[id].stock, qty));
    if (!line.qty) state.cart = state.cart.filter((l) => l !== line);
    saveCart();
    renderCart();
  }

  function renderCart(bump = false) {
    const count = cartQty();
    const badge = $("#cartCount");
    badge.textContent = count;
    badge.classList.toggle("has-items", count > 0);
    if (bump) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }

    const total = cartTotal();
    const left = Math.max(0, S.freeShippingThreshold - total);
    const pct = Math.min(100, (total / S.freeShippingThreshold) * 100);
    $("#shipMeter").innerHTML = (left > 0
      ? `Faltam <b>${fmt(left)}</b> para teres envio grátis`
      : `<b>✦ Já tens envio grátis</b>`) + `<div class="bar"><i style="width:${pct}%"></i></div>`;

    if (!state.cart.length) {
      $("#cartBody").innerHTML = `<div class="cart-empty"><div class="bx-emblem-lg">${EMBLEM.star}</div><h4>O teu carrinho está vazio</h4><p>Está na hora de abrir qualquer coisa.</p><a class="btn btn--prism" href="${HOME || PAGE ? "" : "index.html"}#boosters">Ver booster boxes</a></div>`;
      $("#cartFoot").innerHTML = "";
      return;
    }
    $("#cartBody").innerHTML = state.cart.map((l) => {
      const p = byId[l.id];
      return `<div class="ci">
        ${thumbHTML(p)}
        <div>
          <p class="ci__name">${esc(p.name)}</p>
          <div class="ci__meta">${esc(p.kind)}${p.badge === "preorder" ? " · Pré-venda" : ""}</div>
          <div class="qty" aria-label="Quantidade">
            <button data-qty="${p.id}" data-delta="-1" aria-label="Diminuir">${ICON.minus.replace("<svg", '<svg width="14" height="14"')}</button>
            <span>${l.qty}</span>
            <button data-qty="${p.id}" data-delta="1" aria-label="Aumentar">${ICON.plus.replace("<svg", '<svg width="14" height="14"')}</button>
          </div>
        </div>
        <div class="ci__right">
          <span class="ci__price">${fmt(p.price * l.qty)}</span>
          <button class="ci__remove" data-remove="${p.id}">Remover</button>
        </div>
      </div>`;
    }).join("");
    $("#cartFoot").innerHTML = `
      <div class="row"><span>Subtotal</span><strong>${fmt(total)}</strong></div>
      <small>IVA incluído. Portes calculados ao finalizar a compra.${state.cart.some((l) => byId[l.id].badge === "preorder") ? " Os artigos em pré-venda são enviados no dia de lançamento." : ""}</small>
      <button class="btn btn--prism btn--block" data-checkout>Finalizar compra</button>
      <small>Ao finalizares a compra, aceitas os <a class="link" href="termos.html">Termos e condições</a>. Vê também a <a class="link" href="privacidade.html">Política de privacidade</a>.</small>`;
  }

  /* =========================================================== QUICK VIEW */
  let qvQty = 1;
  function openQuick(id) {
    const p = shown(id);
    if (!p) return;
    qvQty = 1;
    const box = p.render || hasFaces(p) || (isBoxShaped(p) && !p.img);
    const stage = box
      ? spinnerHTML(p, { scale: Math.min(1.6, (useRender(p) ? 360 : p.cat === "playmat" ? Math.min(390, innerWidth - 85) : hasFaces(p) ? 300 : 260) / Math.max(...objSize(p))), x: "50%", y: "48%", spin: 18 })
      : mediaHTML(p);
    const specs = p.packs
      ? [["Packs por caixa", p.packs], ["Cartas por pack", p.cards], ["Total de cartas", p.packs * p.cards], ["Preço por pack", fmt(perPack(p))]]
      : [["Categoria", S.categories[p.cat].name], p.cat === "pack" ? ["Cartas por pack", p.cards] : ["Formato", p.kind], ["Jogo", S.games[p.game].name], ["Disponibilidade", soldOut(p) ? "Esgotado" : p.badge === "preorder" ? "Pré-venda" : p.stock > 5 ? "Em stock" : `Restam ${p.stock}`]];
    if (p.release) specs.push(["Lançamento", p.release]);

    $("#quickviewCard").setAttribute("style", vars(art(p)));
    $("#quickviewCard").innerHTML = `
      <button class="icon-btn modal__close" data-close aria-label="Fechar">${ICON.close}</button>
      <div class="qv__stage">${stage}</div>
      <div class="qv__info">
        <div class="qv__tag">${badgeHTML(p)}<span>${esc(S.games[p.game].name)}</span></div>
        <h2>${esc(p.name)}</h2>
        <div class="qv__price"><strong>${fmt(p.price)}</strong>${wasHTML(p)}${p.packs ? `<small>${fmt(perPack(p))} por pack</small>` : ""}</div>
        ${stockHTML(p)}
        <p class="muted" style="margin:0">${esc(p.desc || "")}</p>
        <dl class="specs">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="qv__buy">
          <div class="qty qty--lg">
            <button data-qvqty="-1" aria-label="Diminuir">${ICON.minus.replace("<svg", '<svg width="16" height="16"')}</button>
            <span id="qvQty">1</span>
            <button data-qvqty="1" aria-label="Aumentar">${ICON.plus.replace("<svg", '<svg width="16" height="16"')}</button>
          </div>
          <button class="btn btn--prism" data-qvadd="${p.id}"${soldOut(p) ? " disabled" : ""}>${soldOut(p) ? "Esgotado" : `${p.badge === "preorder" ? "Pré-encomendar" : "Adicionar ao carrinho"} · ${fmt(p.price)}`}</button>
        </div>
        <div class="qv__notes">
          <span>${ICON.shield} Selado de fábrica, de distribuidores oficiais</span>
          ${p.cat === "pack" ? "" : `<span>${ICON.truck} Enviado em caixa dupla, com proteção nos cantos</span>`}
          ${p.badge === "preorder" ? `<span>${ICON.cal} Garantia de descida de preço até ao lançamento</span>` : ""}
        </div>
      </div>`;
    open("quickview");
  }

  /* ============================================================= SEARCH */
  function renderSearch(q = "") {
    const term = q.trim();
    const sugg = ["Riftbound", "Collector", "Booster Box", "Elite Trainer", "Sleeves", "Playmat", "Binder"];
    $("#searchSuggest").innerHTML = term ? "" : sugg.map((s) => `<button data-suggest="${s}">${s}</button>`).join("");
    const list = term ? searchProducts(term) : S.products.filter((p) => p.badge === "hot" || p.badge === "preorder").slice(0, 6);
    $("#searchResults").innerHTML =
      (term ? "" : `<p class="eyebrow" style="grid-column:1/-1;margin:6px 0 4px">✦ Em alta</p>`) +
      (list.length
        ? list.slice(0, 12).map(resultHTML).join("") + (term ? `<a class="see-all" style="grid-column:1/-1" href="${esc(shopURL({ q: term }))}">${seeAll(list.length)} ${ICON.arrow}</a>` : "")
        : `<p class="muted" style="grid-column:1/-1">Nada encontrado para “${esc(q)}”. Experimenta o nome de um set ou “sleeves”.</p>`);
  }

  /* ========================================================== OVERLAYS */
  const scrim = $("#scrim");
  let openId = null;
  let lastFocus = null;
  function open(id) {
    if (openId && openId !== id) closeAll(true);
    const el = document.getElementById(id);
    if (!el) return;
    lastFocus = document.activeElement;
    openId = id;
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("is-on"));
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    if (id === "search") {
      renderSearch($("#searchInput").value);
      setTimeout(() => $("#searchInput").focus(), 60);
    } else {
      setTimeout(() => ($("[data-close]", el) || el).focus(), 60);
    }
  }
  function closeAll(keepScrim = false) {
    $$(".drawer.is-open, .search.is-open, .modal.is-open").forEach((el) => {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    });
    openId = null;
    if (!keepScrim) {
      scrim.classList.remove("is-on");
      setTimeout(() => { if (!openId) scrim.hidden = true; }, 350);
      document.body.classList.remove("is-locked");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
  }

  /* =============================================================== TOAST */
  let toastTimer;
  function toast(html) {
    const t = $("#toast");
    t.innerHTML = html;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 3200);
  }

  /* ============================================================== CLICKS */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) {
      if (e.target === scrim || e.target.id === "quickview" || e.target.id === "search") closeAll();
      return;
    }
    const d = t.dataset;

    // a link to somewhere on this page: filter, scroll there and close any open menu
    if (t.tagName === "A" && t.hash && pathOf(t) === pathOf(location) && !(e.ctrlKey || e.metaKey || e.shiftKey)) {
      e.preventDefault();
      if (t.hash !== location.hash) history.pushState(null, "", t.hash);
      closeAll();
      route(t.hash);
      return;
    }
    if (d.gear) { state.gear = d.gear; renderGear(); return; }
    if ("geargame" in d) { state.gearGame = d.geargame || null; renderGear(); return; }
    if ("shopgame" in d) { shop.game = d.shopgame; renderShop(); return; }
    if ("shoptype" in d) { shop.type = d.shoptype; renderShop(); return; }
    if ("shopreset" in d) { shop.q = shop.game = shop.type = $("#finderInput").value = ""; renderShop(); return; }
    if (d.show) { state.show = d.show; renderBoosters(); return; }
    if ("kindmatch" in d) { state.kindMatch = d.kindmatch || null; renderBoosters(); return; }

    if (d.add) { e.preventDefault(); e.stopPropagation(); addToCart(d.add, 1, t); return; }
    if (d.quick) { e.preventDefault(); openQuick(d.quick); return; }
    if (d.qvqty) {
      const p = byId[$("[data-qvadd]").dataset.qvadd];
      qvQty = Math.max(1, Math.min(p.stock, qvQty + Number(d.qvqty)));
      $("#qvQty").textContent = qvQty;
      return;
    }
    if (d.qvadd) { addToCart(d.qvadd, qvQty); closeAll(); return; }
    if (d.qty) { const l = state.cart.find((x) => x.id === d.qty); if (l) setQty(d.qty, l.qty + Number(d.delta)); return; }
    if (d.remove) { setQty(d.remove, 0); return; }
    if ("checkout" in d) { toast(`<span><b>O checkout ainda é uma demonstração.</b><br><span class="muted">Ainda não é possível fazer pagamentos.</span></span>`); return; }
    if (d.suggest) { $("#searchInput").value = d.suggest; renderSearch(d.suggest); return; }
    if (d.open) { e.preventDefault(); open(d.open); return; }
    if ("close" in d) { closeAll(); return; }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openId) closeAll();
    if (e.key === "/" && !openId && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); if (scrollY > 40) open("search"); else $("#finderInput").focus(); }
  });
  $("#searchInput").addEventListener("input", (e) => renderSearch(e.target.value));
  $("#searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.value.trim()) location.href = shopURL({ q: e.target.value.trim() }); });
  if ($("#newsletterForm")) $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast(`<span><b>Já estás na lista ✦</b><br><span class="muted">Vais receber avisos de reposição.</span></span>`);
  });

  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ================================================================ INIT */
  // gentle pointer parallax on the hero stage (bound once; survives re-renders)
  if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    const hero = $(".hero") || document.createElement("div");
    const tiltStage = (rx, ry) => {
      const inner = $("#heroStage .stage__inner");
      if (!inner) return;
      inner.style.setProperty("--rx", `${rx}deg`);
      inner.style.setProperty("--ry", `${ry}deg`);
    };
    hero.addEventListener("pointermove", (e) => {
      const r = $("#heroStage").getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tiltStage((-y * 8).toFixed(2), (x * 14).toFixed(2));
    });
    hero.addEventListener("pointerleave", () => tiltStage(0, 0));
  }

  // Load official imagery first so each product takes its real proportions.
  function preloadBoxImages() {
    const load = (src) => new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
    const jobs = S.products.flatMap((p) => {
      const out = [];
      if (p.render && !p.faces) {
        out.push(load(p.render).then((im) => {
          if (p.renderDims) return;
          let h = p.cat === "booster" ? 270 : 220;                 // renders include perspective, so give them a bit more room
          let w = Math.round(h * (im.naturalWidth / im.naturalHeight));
          if (w > 300) { h = Math.round(h * (300 / w)); w = 300; }
          p.renderDims = [w, h];
        }).catch(() => {
          console.warn(`[Prismatic] Product render not found for "${p.id}": ${p.render}, using generated art.`);
          delete p.render;
        }));
      }
      if (p.faces && p.faces.front && !p.faces.dims) {               // size known: the picture can wait until it scrolls into view
        out.push(load(p.faces.front).then((im) => {
          if (p.faces.dims || p.dims) return;
          const [w0, , d] = dimsOf(p);
          let w = w0, h = Math.round(w * (im.naturalHeight / im.naturalWidth));
          if (h > 250) { w = Math.round(w * (250 / h)); h = 250; }   // keep tall boxes in frame
          p.faces.dims = [w, h, d];
        }).catch(() => {
          console.warn(`[Prismatic] Box image not found for "${p.id}": ${p.faces.front}, using ${p.render ? "the product render" : "generated art"}.`);
          delete p.faces;
        }));
      }
      return out;
    });
    return Promise.all(jobs);
  }

  /** Cards fetch their pictures as they come into view; if one is missing, that card falls back to the generated art. */
  const pictureCheck = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    pictureCheck.unobserve(target);
    const p = byId[target.dataset.id];
    if (!hasFaces(p) || p.checked) return;
    p.checked = true;
    const im = new Image();
    im.onerror = () => {
      console.warn(`[Prismatic] Box image not found for "${p.id}": ${p.faces.front}, using ${p.render ? "the product render" : "generated art"}.`);
      delete p.faces;
      $$(`.pc[data-id="${p.id}"]`).forEach((c) => { c.outerHTML = cardHTML(p, 0); });
    };
    im.src = p.faces.front;
  }), { rootMargin: "200px" });
  const watchPictures = (grid) => $$(".pc", grid).forEach((c) => pictureCheck.observe(c));

  function renderAll() {
    renderHero();
    renderGameTiles();
    renderBoosters();
    renderGear();
    renderShop();
    renderSpotlight();
    renderMenus();
    renderCart();
    // arriving on a link such as magic.html#gear-dice: show it once (a reload keeps the place you had scrolled to)
    if (location.hash.length > 1 && !routed) {
      const nav = performance.getEntriesByType("navigation")[0];
      route(location.hash, nav && nav.type !== "navigate" ? null : "instant");
    }
    routed = true;
  }
  let routed = false;
  window.addEventListener("popstate", () => { if (location.hash.length > 1) route(location.hash, null); });

  $("#year").textContent = new Date().getFullYear();
  if (SHOP) readShopURL();
  setupSorting();
  setupFinder();
  renderTerms();
  onScroll();
  // Render as soon as images are ready; on a slow network render after 1.5s and swap photos in when they land.
  const fallback = setTimeout(renderAll, 1500);
  const live = window.STOCK && STOCK.ready
    ? STOCK.load().then(applyStock).catch((e) => console.warn("[Prismatic] Live stock unavailable, using data.js.", e))
    : null;
  Promise.all([preloadBoxImages(), live]).then(() => { clearTimeout(fallback); renderAll(); });
  // stop the moving parts (hero boxes, sparkles, spotlight…) while they're scrolled out of view
  const offscreen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)));
  $$(".announce, main > section").forEach((el) => offscreen.observe(el));
  // headline size depends on the web font and the window width: re-scatter sparkles when either changes
  let sparkleTimer;
  addEventListener("resize", () => { clearTimeout(sparkleTimer); sparkleTimer = setTimeout(() => placeSparkles(), 250); });
  if (document.fonts) document.fonts.ready.then(() => placeSparkles());
})();
