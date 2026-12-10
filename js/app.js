/* ==========================================================================
   PRISMATIC GAMES - Storefront logic (vanilla JS, no build step)
   ========================================================================== */
(() => {
  "use strict";

  const S = window.STORE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const byId = Object.fromEntries(S.products.map((p) => [p.id, p]));
  const money = new Intl.NumberFormat(S.locale, { style: "currency", currency: S.currency });
  const fmt = (n) => money.format(n);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ------------------------------------------------------------------ icons */
  const EMBLEM = {
    rune: `<svg viewBox="0 0 100 100"><path d="M50 6 88 28v44L50 94 12 72V28Z"/><path d="M50 22 70 50 50 78 30 50Z"/><circle cx="50" cy="50" r="6" fill="currentColor" stroke="none"/><path d="M50 6v16M50 78v16M12 28l18 22M88 28 70 50M12 72l18-22M88 72 70 50" opacity=".55"/></svg>`,
    pentad: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><path d="M50 20 67.6 74.3 21.5 40.7h57L32.4 74.3Z" opacity=".5"/><circle cx="50" cy="20" r="9" fill="currentColor" stroke="none"/><circle cx="78.5" cy="40.7" r="9" fill="currentColor" stroke="none" opacity=".85"/><circle cx="67.6" cy="74.3" r="9" fill="currentColor" stroke="none" opacity=".7"/><circle cx="32.4" cy="74.3" r="9" fill="currentColor" stroke="none" opacity=".85"/><circle cx="21.5" cy="40.7" r="9" fill="currentColor" stroke="none" opacity=".7"/></svg>`,
    bolt: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="34" opacity=".4"/><path d="M57 14 30 56h19l-6 30 28-44H52l5-28Z" fill="currentColor" stroke="none"/></svg>`,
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
  const brandWord = (p) => ({ riftbound: "RIFTBOUND", mtg: "MAGIC", pokemon: "POKÉMON", universal: "PRISMATIC" }[p.game]);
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
      extraClass,
    ].join(" ");
    const longTitle = title.length > 16 ? " is-long" : "";
    const backText = p.packs ? `${p.packs} booster packs<br>${p.cards} cards per pack` : esc(p.kind);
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
  function photoBoxHTML(p, w, h, d, hh, cls, title, backText) {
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
      <div class="${cls} is-photo${header ? " is-display" : ""}" style="--w:${w}px;--h:${h}px;--d:${d}px;--hh:${hh}px;--base:${f.base || "#e3dbd1"};${vars(art(p))}">
        <div class="face front" style="${full(f.front)}"><div class="foil"></div></div>
        ${f.back
          ? `<div class="face back" style="${full(f.back)}"></div>`
          : `<div class="face back"><div class="bx-back-title">${esc(title)}</div><div class="bx-back-text">${backText}</div><div class="bx-barcode"></div></div>`}
        <div ${side(rightSrc, "right center")}></div>
        <div ${side(leftSrc, "left center")}></div>
        <div class="face top${f.top ? "" : " edge"}" style="${f.top ? full(f.top) : edge("center top")}"></div>
        <div class="face bottom"></div>
        ${header}
      </div>`;
  }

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

  function mediaHTML(p, scale) {
    if (useRender(p)) return renderObjHTML(p, scale ?? 240 / Math.max(...objSize(p)));
    if (hasFaces(p) && isBoxShaped(p)) return boxHTML(p, scale ?? (([w, h]) => Math.min(1.5, 250 / w, 195 / h))(objSize(p)))   // wide flat boxes may use more width;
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
    const label = { preorder: "Pre-order", hot: "Hot", new: "New", sale: "Sale" }[p.badge];
    return `<span class="badge badge--${p.badge}">${label}</span>`;
  }
  function stockHTML(p) {
    if (p.badge === "preorder") return `<span class="stock stock--pre">Releases ${esc(p.release || "soon")}</span>`;
    if (p.stock <= 5) return `<span class="stock stock--low">Only ${p.stock} left</span>`;
    return `<span class="stock">In stock · ships in 24h</span>`;
  }
  function priceHTML(p) {
    const pp = perPack(p);
    return `<div class="price">
      <strong>${fmt(p.price)}${p.compare ? `<s>${fmt(p.compare)}</s>` : ""}</strong>
      ${pp ? `<small>${fmt(pp)} / pack</small>` : `<small>${esc(p.kind)}</small>`}
    </div>`;
  }

  function cardHTML(p, i) {
    const metaParts = p.packs ? [p.kind, `${p.packs} packs`] : [S.categories[p.cat].short];
    const displayName = p.cat === "booster" || p.cat === "bundle" ? p.set + (p.cat === "bundle" ? ` ${p.kind}` : "") : p.name;
    return `
      <article class="pc" style="--i:${i};${vars(art(p))}" data-id="${p.id}">
        <button class="pc__media" data-quick="${p.id}" aria-label="Quick view ${esc(p.name)}">
          ${badgeHTML(p)}
          <span class="pc__game">${esc(gameShort(p.game))}</span>
          ${mediaHTML(p)}
          <span class="pc__quick">Quick view</span>
        </button>
        <div class="pc__body">
          <p class="pc__meta">${metaParts.map(esc).join(" · ")}</p>
          <h3 class="pc__name"><button data-quick="${p.id}">${esc(displayName)}</button></h3>
          ${stockHTML(p)}
          <div class="pc__row">
            ${priceHTML(p)}
            <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${ICON.plus}</button>
          </div>
        </div>
      </article>`;
  }

  /* ================================================================= STATE */
  const state = {
    game: "all",
    kind: "booster",     // booster | bundle
    badge: null,         // e.g. "preorder"
    kindMatch: null,     // e.g. "Collector"
    sort: "featured",
    gear: "all",
    gearGame: null,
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

  /* ================================================================= HERO */
  function renderHero() {
    const stage = $("#heroStage");
    const picks = [
      { id: "pkm-phantasmal", x: "12%", y: "47%", z: -150, sc: 1.05, spin: 30, spinDelay: -9,  bob: 7, bobDelay: -2 },
      { id: "rb-radiance",    x: "50%", y: "54%", z: 80,   sc: 1.22, spin: 24, spinDelay: 0,   bob: 6, bobDelay: 0 },
      { id: "mtg-strix-play", x: "88%", y: "55.5%", z: -150, sc: 1.15, spin: 34, spinDelay: -17, bob: 7, bobDelay: -4 },
    ];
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
  function placeSparkles(sp = $("#sparkles"), star = sp.dataset.star) {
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
    const tiles = ["riftbound", "mtg", "pokemon"].map((g) => {
      const G = S.games[g];
      const sample = S.products.find((p) => p.game === g && p.cat === "booster" && p.badge !== "preorder");
      const count = S.products.filter((p) => p.game === g).length;
      return `<button class="gtile" style="${vars(G.art)}" data-go='${JSON.stringify({ game: g, kind: "booster" })}'>
        <div class="gtile__box">${objectHTML(sample, (([w, h]) => Math.min(0.55, 120 / h, 125 / w))(objSize(sample)))}</div>
        <span class="gtile__tag">${esc(G.tagline)}</span>
        <h3 class="gtile__name">${esc(G.name)}</h3>
        <span class="gtile__cta">Shop ${count} products ${ICON.arrow}</span>
      </button>`;
    });
    $("#gameTiles").innerHTML = tiles.join("");
  }

  /* ========================================================= BOOSTER GRID */
  function sortList(list) {
    const l = [...list];
    if (state.sort === "price-asc") l.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") l.sort((a, b) => b.price - a.price);
    if (state.sort === "ppp") l.sort((a, b) => (perPack(a) ?? a.price) - (perPack(b) ?? b.price));
    return l;
  }

  function sealedList(kind = state.kind) {
    return S.products.filter((p) =>
      p.cat === kind &&
      (state.game === "all" || p.game === state.game) &&
      (!state.badge || p.badge === state.badge) &&
      (!state.kindMatch || p.kind.includes(state.kindMatch))
    );
  }

  function renderChips() {
    const opts = [["all", "All games"], ["riftbound", "Riftbound"], ["mtg", "Magic"], ["pokemon", "Pokémon"]];
    $("#gameChips").innerHTML = opts.map(([v, l]) =>
      `<button class="chip ${state.game === v ? "is-active" : ""}" role="tab" aria-selected="${state.game === v}" data-game="${v}">
        ${l}</button>`).join("");

    const kinds = [["booster", "Booster Boxes"], ["bundle", "Bundles, ETBs & Decks"]];
    const extra = state.badge === "preorder" ? "Pre-orders only" : state.kindMatch ? `${state.kindMatch} only` : null;
    $("#kindTabs").innerHTML =
      kinds.map(([v, l]) => `<button class="kind-tab ${state.kind === v ? "is-active" : ""}" data-kind="${v}">${l}<span>${sealedList(v).length}</span></button>`).join("") +
      (extra ? `<button class="chip is-active" data-clear-extra style="margin:auto 0 8px auto">${esc(extra)} ${ICON.close.replace("<svg", '<svg width="14" height="14"')}</button>` : "");
  }

  function renderBoosters() {
    renderChips();
    const list = sortList(sealedList());
    $("#boosterGrid").innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<div class="empty">Nothing here yet. Try another game or check back after the next restock.</div>`;
  }

  /* ============================================================ GEAR GRID */
  const GEAR = ["playmat", "sleeves", "deckbox", "binder", "dice", "storage"];
  function renderGear() {
    const tabs = [["all", "All gear"], ...GEAR.map((c) => [c, S.categories[c].short])];
    $("#gearTabs").innerHTML =
      tabs.map(([v, l]) => `<button class="${state.gear === v ? "is-active" : ""}" role="tab" aria-selected="${state.gear === v}" data-gear="${v}">${l}</button>`).join("") +
      (state.gearGame ? `<button class="is-active" data-clear-geargame>${esc(gameShort(state.gearGame))} ✕</button>` : "");
    const list = S.products.filter((p) =>
      GEAR.includes(p.cat) &&
      (state.gear === "all" || p.cat === state.gear) &&
      (!state.gearGame || p.game === state.gearGame || p.game === "universal"));
    $("#gearGrid").innerHTML = list.length ? list.map(cardHTML).join("") : `<div class="empty">No gear in this category yet.</div>`;
  }

  /* ============================================================ SPOTLIGHT */
  let countdownTimer;
  function renderSpotlight() {
    const sp = S.spotlight;
    const p = byId[sp.productId];
    if (!p) return;
    const el = $("#spotlight");
    el.setAttribute("style", vars(art(p)));
    el.innerHTML = `
      <div class="spotlight__stage">${spinnerHTML(p, { scale: 1.15, spin: 20 })}</div>
      <div class="spotlight__copy">
        <p class="eyebrow">✦ ${esc(sp.kicker)}</p>
        <h3>${esc(sp.title)}</h3>
        <p>${esc(sp.text)}</p>
        <div class="countdown" id="countdown" aria-label="Time until release"></div>
        <div class="spotlight__actions">
          <button class="btn btn--gold" data-add="${p.id}">Pre-order now</button>
          <div class="spotlight__price">${fmt(p.price)}<small>${p.packs} packs · ${fmt(perPack(p))} / pack</small></div>
        </div>
      </div>`;
    const target = new Date(sp.date).getTime();
    const tick = () => {
      let d = Math.max(0, target - Date.now());
      const parts = [["Days", 864e5], ["Hrs", 36e5], ["Min", 6e4], ["Sec", 1e3]].map(([l, ms]) => {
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

  /* ============================================================== EVENTS */
  function renderEvents() {
    const colour = { riftbound: "var(--rb)", mtg: "var(--mtg)", pokemon: "var(--pkm)" };
    $("#schedule").innerHTML = S.events.map((e, i) => {
      const taken = Math.round(e.seats * (0.35 + ((i * 37) % 50) / 100));
      return `<li class="ev" style="--gc:${colour[e.game]}">
        <div class="ev__day"><b>${e.day}</b><span>${e.time}</span></div>
        <div>
          <h4 class="ev__title">${esc(e.title)}</h4>
          <div class="ev__meta">
            <span>${esc(gameShort(e.game))}</span>
            <span>${e.fee ? fmt(e.fee) + " entry" : "Free entry"}</span>
            <span style="display:inline-flex;gap:8px;align-items:center">${e.seats - taken} seats left <span class="seats"><i style="width:${(taken / e.seats) * 100}%"></i></span></span>
          </div>
        </div>
        <button class="btn btn--ghost" data-book="${i}">Reserve</button>
      </li>`;
    }).join("");
  }

  /* ============================================================ MEGA MENU */
  const MENU = [
    { title: "Riftbound", game: "riftbound", links: [
      ["Booster Displays", { game: "riftbound", kind: "booster" }],
      ["Proving Grounds & Decks", { game: "riftbound", kind: "bundle" }],
      ["Playmats", { gear: "playmat", gearGame: "riftbound" }],
      ["Sleeves", { gear: "sleeves", gearGame: "riftbound" }],
      ["Counters & Tokens", { gear: "dice", gearGame: "riftbound" }],
    ] },
    { title: "Magic", game: "mtg", links: [
      ["Play Booster Boxes", { game: "mtg", kind: "booster", kindMatch: "Play" }],
      ["Collector Booster Boxes", { game: "mtg", kind: "booster", kindMatch: "Collector" }],
      ["Bundles & Commander", { game: "mtg", kind: "bundle" }],
      ["Playmats", { gear: "playmat", gearGame: "mtg" }],
      ["Deck Boxes", { gear: "deckbox", gearGame: "mtg" }],
    ] },
    { title: "Pokémon", game: "pokemon", links: [
      ["Booster Boxes", { game: "pokemon", kind: "booster" }],
      ["Elite Trainer Boxes & Bundles", { game: "pokemon", kind: "bundle" }],
      ["Binders", { gear: "binder", gearGame: "pokemon" }],
      ["Playmats", { gear: "playmat", gearGame: "pokemon" }],
    ] },
    { title: "Accessories", game: "universal", links: GEAR.map((c) => [S.categories[c].name, { gear: c }]) },
  ];

  function countFor(go) {
    if (go.gear) return S.products.filter((p) => p.cat === go.gear && (!go.gearGame || p.game === go.gearGame || p.game === "universal")).length;
    return S.products.filter((p) => p.cat === go.kind && (!go.game || p.game === go.game) && (!go.kindMatch || p.kind.includes(go.kindMatch))).length;
  }

  function renderMenus() {
    const feat = byId[S.spotlight.productId];
    $("#mega").innerHTML =
      MENU.map((col) => `<div class="mega__col">
        <h5>${col.title}</h5>
        ${col.links.map(([l, go]) => `<a href="#" data-go='${JSON.stringify(go)}'>${l}<small>${countFor(go)}</small></a>`).join("")}
      </div>`).join("") +
      `<div class="mega__feature" style="${vars(art(feat))};background:radial-gradient(circle at 70% 30%, color-mix(in srgb, ${art(feat).c3} 40%, transparent), transparent 60%), linear-gradient(160deg, ${art(feat).c2}, ${art(feat).c1})">
        <div class="mini-stage">${spinnerHTML(feat, { scale: 0.5, x: "50%", y: "50%", spin: 16 })}</div>
        <p class="eyebrow" style="position:relative;margin-bottom:6px">✦ Pre-order</p>
        <h6>${esc(S.spotlight.title)}</h6>
        <p>${p0(feat)}</p>
        <button class="btn btn--prism" data-quick="${feat.id}">View box</button>
      </div>`;

    $("#mobileNav").innerHTML =
      `<h6>Shop</h6>
       <a href="#boosters" data-go='{"kind":"booster"}'>Booster Boxes</a>
       <a href="#boosters" data-go='{"kind":"booster","badge":"preorder"}' style="color:var(--cyan)">Pre-orders</a>
       <a href="#boosters" data-go='{"kind":"bundle"}'>Bundles, ETBs & Decks</a>
       <h6>Games</h6>
       ${["riftbound", "mtg", "pokemon"].map((g) => `<a href="#boosters" data-go='{"game":"${g}","kind":"booster"}'>${S.games[g].name}</a>`).join("")}
       <h6>Accessories</h6>
       ${GEAR.map((c) => `<a href="#gear" data-go='{"gear":"${c}"}'>${S.categories[c].name}</a>`).join("")}
       <h6>Community</h6>
       <a href="#play">Events & Play</a>`;
  }
  const p0 = (p) => `${p.packs} packs · ${fmt(p.price)}`;

  /* =========================================================== NAVIGATION */
  function go(o) {
    if (o.gear) {
      state.gear = o.gear;
      state.gearGame = o.gearGame || null;
      renderGear();
      closeAll();
      scrollToId("gear");
      return;
    }
    state.game = o.game || "all";
    state.kind = o.kind || "booster";
    state.badge = o.badge || null;
    state.kindMatch = o.kindMatch || null;
    renderBoosters();
    closeAll();
    scrollToId("boosters");
  }
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  /* ================================================================ CART */
  function cartQty() { return state.cart.reduce((s, l) => s + l.qty, 0); }
  function cartTotal() { return state.cart.reduce((s, l) => s + byId[l.id].price * l.qty, 0); }

  function addToCart(id, qty = 1, btn) {
    const p = byId[id];
    if (!p) return;
    const line = state.cart.find((l) => l.id === id);
    const max = p.stock || 99;
    if (line) line.qty = Math.min(max, line.qty + qty);
    else state.cart.push({ id, qty: Math.min(max, qty) });
    saveCart();
    renderCart(true);
    if (btn && btn.classList.contains("add-btn")) {
      btn.classList.add("is-added");
      btn.innerHTML = ICON.check;
      setTimeout(() => { btn.classList.remove("is-added"); btn.innerHTML = ICON.plus; }, 1400);
    }
    toast(`${thumbHTML(p)}<span><b>Added to cart</b><br><span class="muted">${esc(p.name)}</span></span><button data-open="cart">View cart</button>`);
  }
  function setQty(id, qty) {
    const line = state.cart.find((l) => l.id === id);
    if (!line) return;
    line.qty = Math.max(0, Math.min(byId[id].stock || 99, qty));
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
      ? `You're <b>${fmt(left)}</b> away from free tracked shipping`
      : `<b>✦ You've unlocked free tracked shipping</b>`) + `<div class="bar"><i style="width:${pct}%"></i></div>`;

    if (!state.cart.length) {
      $("#cartBody").innerHTML = `<div class="cart-empty"><div class="bx-emblem-lg">${EMBLEM.star}</div><h4>Your cart is empty</h4><p>Time to crack something open.</p><button class="btn btn--prism" data-go='{"kind":"booster"}'>Shop booster boxes</button></div>`;
      $("#cartFoot").innerHTML = "";
      return;
    }
    $("#cartBody").innerHTML = state.cart.map((l) => {
      const p = byId[l.id];
      return `<div class="ci">
        ${thumbHTML(p)}
        <div>
          <p class="ci__name">${esc(p.name)}</p>
          <div class="ci__meta">${esc(p.kind)}${p.badge === "preorder" ? " · Pre-order" : ""}</div>
          <div class="qty" aria-label="Quantity">
            <button data-qty="${p.id}" data-delta="-1" aria-label="Decrease">${ICON.minus.replace("<svg", '<svg width="14" height="14"')}</button>
            <span>${l.qty}</span>
            <button data-qty="${p.id}" data-delta="1" aria-label="Increase">${ICON.plus.replace("<svg", '<svg width="14" height="14"')}</button>
          </div>
        </div>
        <div class="ci__right">
          <span class="ci__price">${fmt(p.price * l.qty)}</span>
          <button class="ci__remove" data-remove="${p.id}">Remove</button>
        </div>
      </div>`;
    }).join("");
    $("#cartFoot").innerHTML = `
      <div class="row"><span>Subtotal</span><strong>${fmt(total)}</strong></div>
      <small>Taxes included. Shipping calculated at checkout.${state.cart.some((l) => byId[l.id].badge === "preorder") ? " Pre-order items ship on release day." : ""}</small>
      <button class="btn btn--prism btn--block" data-checkout>Checkout</button>`;
  }

  /* =========================================================== QUICK VIEW */
  let qvQty = 1;
  function openQuick(id) {
    const p = byId[id];
    if (!p) return;
    qvQty = 1;
    const box = p.render || hasFaces(p) || (isBoxShaped(p) && !p.img);
    const stage = box
      ? spinnerHTML(p, { scale: Math.min(1.6, (useRender(p) ? 360 : hasFaces(p) ? 300 : 260) / Math.max(...objSize(p))), x: "50%", y: "48%", spin: 18 })
      : mediaHTML(p);
    const specs = p.packs
      ? [["Packs per box", p.packs], ["Cards per pack", p.cards], ["Total cards", p.packs * p.cards], ["Price per pack", fmt(perPack(p))]]
      : [["Category", S.categories[p.cat].name], ["Format", p.kind], ["Game", S.games[p.game].name], ["Availability", p.stock > 5 ? "In stock" : `${p.stock} left`]];
    if (p.release) specs.push(["Release", p.release]);

    $("#quickviewCard").setAttribute("style", vars(art(p)));
    $("#quickviewCard").innerHTML = `
      <button class="icon-btn modal__close" data-close aria-label="Close">${ICON.close}</button>
      <div class="qv__stage">${stage}</div>
      <div class="qv__info">
        <div class="qv__tag">${badgeHTML(p)}<span>${esc(S.games[p.game].name)}</span></div>
        <h2>${esc(p.name)}</h2>
        <div class="qv__price"><strong>${fmt(p.price)}</strong>${p.compare ? `<s>${fmt(p.compare)}</s>` : ""}${p.packs ? `<small>${fmt(perPack(p))} per pack</small>` : ""}</div>
        ${stockHTML(p)}
        <p class="muted" style="margin:0">${esc(p.desc || "")}</p>
        <dl class="specs">${specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="qv__buy">
          <div class="qty qty--lg">
            <button data-qvqty="-1" aria-label="Decrease">${ICON.minus.replace("<svg", '<svg width="16" height="16"')}</button>
            <span id="qvQty">1</span>
            <button data-qvqty="1" aria-label="Increase">${ICON.plus.replace("<svg", '<svg width="16" height="16"')}</button>
          </div>
          <button class="btn btn--prism" data-qvadd="${p.id}">${p.badge === "preorder" ? "Pre-order" : "Add to cart"} · ${fmt(p.price)}</button>
        </div>
        <div class="qv__notes">
          <span>${ICON.shield} Factory sealed, sourced from official distributors</span>
          <span>${ICON.truck} Ships double-boxed with corner protection</span>
          ${p.badge === "preorder" ? `<span>${ICON.cal} Price-drop guarantee until release day</span>` : ""}
        </div>
      </div>`;
    open("quickview");
  }

  /* ============================================================= SEARCH */
  function renderSearch(q = "") {
    const term = q.trim().toLowerCase();
    const sugg = ["Riftbound", "Collector", "Booster Box", "Elite Trainer", "Sleeves", "Playmat", "Binder"];
    $("#searchSuggest").innerHTML = term ? "" : sugg.map((s) => `<button data-suggest="${s}">${s}</button>`).join("");
    const list = term
      ? S.products.filter((p) => [p.name, p.kind, p.set, S.games[p.game].name, S.categories[p.cat].name].join(" ").toLowerCase().includes(term))
      : S.products.filter((p) => p.badge === "hot" || p.badge === "preorder").slice(0, 6);
    $("#searchResults").innerHTML =
      (term ? "" : `<p class="eyebrow" style="grid-column:1/-1;margin:6px 0 4px">✦ Trending now</p>`) +
      (list.length
        ? list.map((p) => `<button class="sr" data-quick="${p.id}">${thumbHTML(p)}<span><span class="sr__name">${esc(p.name)}</span><br><span class="sr__meta">${esc(p.kind)}</span></span><span class="sr__price">${fmt(p.price)}</span></button>`).join("")
        : `<p class="muted" style="grid-column:1/-1">No results for “${esc(q)}”. Try a set name or “sleeves”.</p>`);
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

  /* ============================================================== EVENTS */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) {
      if (e.target === scrim || e.target.id === "quickview" || e.target.id === "search") closeAll();
      return;
    }
    const d = t.dataset;

    if (d.go) { e.preventDefault(); go(JSON.parse(d.go)); return; }
    if (d.filterGame) { e.preventDefault(); go({ game: d.filterGame, kind: "booster" }); return; }
    if (d.filterBadge) { e.preventDefault(); go({ kind: "booster", badge: d.filterBadge }); return; }
    if (d.gear && t.closest("#gearTabs")) { state.gear = d.gear; renderGear(); return; }
    if (d.gear) { e.preventDefault(); go({ gear: d.gear }); return; }
    if ("clearGeargame" in d) { state.gearGame = null; renderGear(); return; }
    if (d.game) { state.game = d.game; renderBoosters(); return; }
    if (d.kind) { state.kind = d.kind; state.kindMatch = null; if (d.kind !== "booster") state.badge = null; renderBoosters(); return; }
    if ("clearExtra" in d) { state.badge = null; state.kindMatch = null; renderBoosters(); return; }

    if (d.add) { e.preventDefault(); e.stopPropagation(); addToCart(d.add, 1, t); return; }
    if (d.quick) { e.preventDefault(); openQuick(d.quick); return; }
    if (d.qvqty) {
      const p = byId[$("[data-qvadd]").dataset.qvadd];
      qvQty = Math.max(1, Math.min(p.stock || 99, qvQty + Number(d.qvqty)));
      $("#qvQty").textContent = qvQty;
      return;
    }
    if (d.qvadd) { addToCart(d.qvadd, qvQty); closeAll(); return; }
    if (d.qty) { const l = state.cart.find((x) => x.id === d.qty); if (l) setQty(d.qty, l.qty + Number(d.delta)); return; }
    if (d.remove) { setQty(d.remove, 0); return; }
    if ("checkout" in d) { toast(`<span><b>Checkout is a demo.</b><br><span class="muted">Connect Shopify or Stripe Checkout to take payments.</span></span>`); return; }
    if (d.book) {
      const ev = S.events[Number(d.book)];
      toast(`<span><b>Seat requested ✦</b><br><span class="muted">${esc(ev.title)}, ${ev.day} ${ev.time}. We'll confirm by email.</span></span>`);
      return;
    }
    if (d.suggest) { $("#searchInput").value = d.suggest; renderSearch(d.suggest); return; }
    if (d.open) { e.preventDefault(); open(d.open); return; }
    if ("close" in d) { closeAll(); return; }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openId) closeAll();
    if (e.key === "/" && !openId && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open("search"); }
  });
  $("#searchInput").addEventListener("input", (e) => renderSearch(e.target.value));
  $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderBoosters(); });
  $("#newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.reset();
    toast(`<span><b>You're on the list ✦</b><br><span class="muted">Restock alerts incoming.</span></span>`);
  });

  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ================================================================ INIT */
  // gentle pointer parallax on the hero stage (bound once; survives re-renders)
  if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    const hero = $(".hero");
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
      if (p.render) {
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
      if (p.faces && p.faces.front) {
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

  function renderAll() {
    renderHero();
    renderGameTiles();
    renderBoosters();
    renderGear();
    renderSpotlight();
    renderMenus();
    renderCart();
  }

  $("#year").textContent = new Date().getFullYear();
  renderEvents();
  onScroll();
  // Render as soon as images are ready; on a slow network render after 1.5s and swap photos in when they land.
  const fallback = setTimeout(renderAll, 1500);
  preloadBoxImages().then(() => { clearTimeout(fallback); renderAll(); });
  // headline size depends on the web font and the window width: re-scatter sparkles when either changes
  let sparkleTimer;
  addEventListener("resize", () => { clearTimeout(sparkleTimer); sparkleTimer = setTimeout(() => placeSparkles(), 250); });
  if (document.fonts) document.fonts.ready.then(() => placeSparkles());
})();
