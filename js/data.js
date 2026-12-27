/* ==========================================================================
   PRISMATIC GAMES - Catalog data
   Edit this file to change products, prices and stock.
   - `art` colours drive the CSS-rendered 3D boxes / accessory renders, and the
     glow behind products - set them to match the real box once you add photos.

   OFFICIAL BOX ART (sealed product - keeps the spinning 3D box):
     Put the flat, straight-on images in assets/products/ and add `faces`:
       faces: {
         front: "assets/products/rb-origins-front.webp",   // required
         left:  "...", right: "...",                       // optional (`side` = both)
         top:   "...", back: "...",                        // optional
         header: "...",                                    // optional: display header card
         dims:  [w, boxHeight, depth, headerHeight],       // optional (else from front image)
       },
     - See the Riftbound displays below for complete examples (built from Riot's product shots).
     - Missing side/top images are filled by wrapping the front image's edges.
     - A file that fails to load falls back to the generated art (warning in the console).

   OFFICIAL ANGLED RENDERS (the usual distributor/publisher product shot,
   ideally a transparent PNG/WebP) - floats and slowly turns, with a light sheen:
       render: "assets/products/rb-spiritforged-display.webp"
     Used when there are no `faces`; with `faces` it's the cart / search thumbnail.

   ROUNDED EDGES - boxes get soft corners automatically (deck boxes more than cartons).
     Add `round: 4` to `faces` to change how round one product is.

   ACCESSORY SHAPES - add `shape` to `faces` for things that aren't boxes:
       faces: { shape: "mat",   front: "...", dims: [w, h, thickness] }              playmat
       faces: { shape: "album", front: "...", left: "spine", base, inner, dims }     zip binder
       faces: { shape: "pouch", front: "cut-out with transparent background", dims } soft pack
       faces: { shape: "pack",  front: "cut-out with transparent background", dims } single booster

   MOST POPULAR - add `sold: 42` (how many you have sold) to a product and "Most popular"
     sorts by it. Products without a number follow: "hot" ones first, then the front page picks.

   PRODUCT PHOTOS (accessories, or any product you want shown flat, not 3D):
       img: "assets/products/my-product.webp"
   ========================================================================== */

window.STORE = {
  currency: "EUR",
  locale: "pt-PT",
  freeShippingThreshold: 150,

  // Your legal details, shown on termos.html and privacidade.html. Anything left empty is hidden there. The law requires them: fill them in BEFORE taking orders.
  company: {
    name: "",      // registered company name
    nipc: "",      // company tax number
    address: "",
    email: "",
    phone: "",
    hours: "",     // store opening hours
  },

  // Countdown banner - point it at your next big pre-order
  spotlight: {
    productId: "rb-legacy",
    date: "2027-02-12T00:00:00",
    kicker: "Pré-venda aberta",
    title: "Riftbound: Legacy",
    text: "Garante já os teus booster displays para o dia de lançamento, a preço de pré-venda. Se o preço baixar até ao lançamento, devolvemos a diferença.",
  },

  // The boxes shown on the front page (any product ids, in this order). Everything else lives on its game's page.
  featured: ["rb-radiance", "mtg-strix-play", "pkm-phantasmal", "op-18", "lor-hyperia", "rb-vendetta", "pkm-mega", "op-17"],

  // Accessories: the ones shown on the front page, and the three at the top of accessories.html [left, middle, right].
  // Gear marked game: "universal" shows on every game's page as well.
  featuredGear: ["slv-ds-purple", "mat-rb-vi", "dbx-rb-noxus", "mat-up-mega-charizard", "slv-op-luffy", "bnd-gg-18", "dbx-lor-mickey", "sto-up-toploader"],
  heroGear: ["slv-ds-purple", "dbx-rb-noxus", "dbx-lor-mickey"],

  // `page` is the game's own page, `hero` the three boxes at the top of it: [left, middle, right]
  games: {
    riftbound: {
      name: "Riftbound",
      tagline: "O TCG de League of Legends",
      page: "riftbound.html",
      hero: ["rb-vendetta", "rb-radiance", "rb-unleashed"],
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#e07dff" },
      emblem: "rune",
    },
    mtg: {
      name: "Magic: The Gathering",
      short: "Magic",
      tagline: "O TCG original",
      page: "magic.html",
      hero: ["mtg-strix-coll", "mtg-strix-play", "mtg-lorwyn-play"],
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#2cff05", acc: "#2cff05" },
      emblem: "pentad",
    },
    pokemon: {
      name: "Pokémon TCG",
      short: "Pokémon",
      tagline: "Abre-os todos",
      page: "pokemon.html",
      hero: ["pkm-mega", "pkm-phantasmal", "pkm-destined"],
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      emblem: "bolt",
    },
    onepiece: {
      name: "One Piece Card Game",
      short: "One Piece",
      tagline: "Faz-te ao mar",
      page: "one-piece.html",
      hero: ["op-17", "op-18", "op-14"],
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#2cff05", acc: "#2cff05" },
      emblem: "helm",
    },
    lorcana: {
      name: "Disney Lorcana",
      short: "Lorcana",
      tagline: "Dá tinta ao teu deck",
      page: "lorcana.html",
      hero: ["lor-vine", "lor-hyperia", "lor-wilds"],
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#e07dff" },
      emblem: "ink",
    },
    universal: {
      name: "Todos os jogos",
      tagline: "Serve para todos os jogos",
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      emblem: "star",
    },
  },

  categories: {
    booster:  { name: "Booster Boxes",        short: "Boosters" },
    pack:     { name: "Boosters individuais", short: "Boosters individuais" },
    bundle:   { name: "Bundles, ETBs e Decks", short: "Bundles e Decks" },
    playmat:  { name: "Playmats",             short: "Playmats" },
    sleeves:  { name: "Sleeves",              short: "Sleeves" },
    deckbox:  { name: "Deck Boxes",           short: "Deck Boxes" },
    binder:   { name: "Binders",              short: "Binders" },
    dice:     { name: "Dados e contadores",   short: "Dados e contadores" },
    storage:  { name: "Arrumação e Toploaders", short: "Arrumação" },
  },

  products: [
    /* ---------------- RIFTBOUND - booster displays ---------------- */
    { id: "rb-legacy", game: "riftbound", cat: "booster", set: "Legacy", name: "Riftbound Legacy Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 119.9, badge: "preorder", stock: 40, release: "fev. 2027",
      // 3D model built from official Legacy product photos
      faces: {
        front: "assets/products/rb-legacy/front.webp", left: "assets/products/rb-legacy/left.webp", right: "assets/products/rb-legacy/right.webp",
        top: "assets/products/rb-legacy/top.webp", header: "assets/products/rb-legacy/header.webp",
        base: "#242d42", dims: [200, 107, 138, 160],
      },
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      desc: "Pré-venda de Riftbound: Legacy. 24 boosters selados de 14 cartas, diretamente da caixa do distribuidor." },
    { id: "rb-radiance", game: "riftbound", cat: "booster", set: "Radiance", name: "Riftbound Radiance Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 124.9, badge: "new", stock: 30,
      faces: {
        front: "assets/products/rb-radiance/front.webp", left: "assets/products/rb-radiance/left.webp", right: "assets/products/rb-radiance/right.webp",
        top: "assets/products/rb-radiance/top.webp", back: "assets/products/rb-radiance/back.webp", header: "assets/products/rb-radiance/header.webp",
        base: "#d6e6f4", dims: [200, 107, 138, 160],
      },
      art: { c1: "#0d1a2e", c2: "#3a6ea8", c3: "#bfe3ff", acc: "#ff7ad9" },
      desc: "O quinto set de Riftbound põe Ekko, Evelynn, Seraphine e outros em destaque. 180 cartas, com mais de 60 variantes Showcase. 24 packs por display." },
    { id: "rb-vendetta", game: "riftbound", cat: "booster", set: "Vendetta", name: "Riftbound Vendetta Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 119.9, badge: "hot", stock: 14,
      faces: {
        front: "assets/products/rb-vendetta/front.webp", left: "assets/products/rb-vendetta/left.webp", right: "assets/products/rb-vendetta/right.webp",
        top: "assets/products/rb-vendetta/top.webp", back: "assets/products/rb-vendetta/back.webp", header: "assets/products/rb-vendetta/header.webp",
        base: "#b2143e", dims: [200, 107, 138, 160],
      },
      art: { c1: "#1f0710", c2: "#8a0f33", c3: "#ff4f7b", acc: "#3ddc84" },
      desc: "O quarto set de Riftbound. Mais de 160 cartas, incluindo mais de 50 cartas Showcase. 24 packs selados por display." },
    { id: "rb-unleashed", game: "riftbound", cat: "booster", set: "Unleashed", name: "Riftbound Unleashed Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 119.9, stock: 18,
      faces: {
        front: "assets/products/rb-unleashed/front.webp", left: "assets/products/rb-unleashed/left.webp", right: "assets/products/rb-unleashed/right.webp",
        top: "assets/products/rb-unleashed/top.webp", back: "assets/products/rb-unleashed/back.webp", header: "assets/products/rb-unleashed/header.webp",
        base: "#68368a", dims: [200, 107, 138, 160],
      },
      art: { c1: "#140a2a", c2: "#4b2290", c3: "#b48cff", acc: "#ff5fa8" },
      desc: "O terceiro set de Riftbound. Mais de 220 cartas e mais de 30 alt-arts, com novas Legends e mecânicas. 24 packs selados por display." },
    { id: "rb-spirit", game: "riftbound", cat: "booster", set: "Spiritforged", name: "Riftbound Spiritforged Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 114.9, stock: 9,
      // 360° model built from Riot's official product shots (front + both angled views); back is a stand-in
      faces: {
        front: "assets/products/rb-spiritforged/front.webp", left: "assets/products/rb-spiritforged/left.webp", right: "assets/products/rb-spiritforged/right.webp",
        top: "assets/products/rb-spiritforged/top.webp", back: "assets/products/rb-spiritforged/back.webp", header: "assets/products/rb-spiritforged/header.webp",
        base: "#e3dbd1", dims: [200, 107, 138, 160],
      },
      render: "assets/products/rb-spiritforged-display.webp",    // optional angled render: thumbnails / fallback
      art: { c1: "#1d1013", c2: "#5e1f26", c3: "#e9a07a", acc: "#f08a2e" },
      desc: "O segundo set de Riftbound. 24 booster packs, perfeitos para drafts ou para ir atrás dos campeões overnumbered." },
    { id: "rb-origins", game: "riftbound", cat: "booster", set: "Origins", name: "Riftbound Origins Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 109.9, stock: 22,
      // Riot only shows Origins from the front: its sides and back are built from the front art
      faces: {
        front: "assets/products/rb-origins/front.webp", left: "assets/products/rb-origins/left.webp", right: "assets/products/rb-origins/right.webp",
        top: "assets/products/rb-origins/top.webp", back: "assets/products/rb-origins/back.webp", header: "assets/products/rb-origins/header.webp",
        base: "#212f3f", dims: [200, 107, 138, 160],
      },
      art: { c1: "#0b1220", c2: "#233a5c", c3: "#e8b54a", acc: "#2fd3e0" },
      desc: "Onde tudo começou. O set de estreia de Riftbound, com 24 packs selados com o melhor de Runeterra." },

    /* ---------------- MAGIC - booster boxes ---------------- */
    { id: "mtg-strix-play", game: "mtg", cat: "booster", set: "Secrets of Strixhaven", name: "MTG Secrets of Strixhaven Play Booster Box",
      kind: "Play Booster Box", packs: 30, cards: 14, price: 154.9, badge: "new", stock: 18,
      // 360° model from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-sos-play/front.webp", left: "assets/products/mtg-sos-play/left.webp", right: "assets/products/mtg-sos-play/right.webp",
        top: "assets/products/mtg-sos-play/top.webp",
        base: "#37291d", dims: [230, 78, 118],
      },
      render: "assets/products/mtg-sos-play/render.webp",
      art: { c1: "#10142e", c2: "#2b3a8a", c3: "#7fb2ff", acc: "#f3c06b" },
      desc: "30 Play Boosters, feitos tanto para draft como para abrir por gosto. De volta aos corredores de Strixhaven." },
    { id: "mtg-strix-coll", game: "mtg", cat: "booster", set: "Secrets of Strixhaven", name: "MTG Secrets of Strixhaven Collector Booster Box",
      kind: "Collector Booster Box", packs: 12, cards: 15, price: 329.9, badge: "hot", stock: 4,
      // 3D model unwrapped from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-sos-collector/front.webp", left: "assets/products/mtg-sos-collector/left.webp", right: "assets/products/mtg-sos-collector/right.webp",
        top: "assets/products/mtg-sos-collector/top.webp",
        header: "assets/products/mtg-sos-collector/header.webp",
        base: "#2b1f16", dims: [200, 180, 107, 46],
      },
      art: { c1: "#0b0a14", c2: "#3a2a5e", c3: "#ffd36b", acc: "#ff9a3c" },
      desc: "12 Collector Boosters cheios de foils, cartas borderless e cartas serializadas muito procuradas." },
    { id: "mtg-lorwyn-play", game: "mtg", cat: "booster", set: "Lorwyn Eclipsed", name: "MTG Lorwyn Eclipsed Play Booster Box",
      kind: "Play Booster Box", packs: 30, cards: 14, price: 149.9, stock: 26,
      // 360° model from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-ecl-play/front.webp", left: "assets/products/mtg-ecl-play/left.webp", right: "assets/products/mtg-ecl-play/right.webp",
        top: "assets/products/mtg-ecl-play/top.webp",
        base: "#42a188", dims: [230, 78, 118],
      },
      render: "assets/products/mtg-ecl-play/render.webp",
      art: { c1: "#0c1a10", c2: "#2f5a22", c3: "#c9f27a", acc: "#f3c06b" },
      desc: "O regresso ao plano do crepúsculo. 30 Play Boosters por caixa." },
    { id: "mtg-tla-play", game: "mtg", cat: "booster", set: "Avatar: The Last Airbender", name: "MTG Avatar: The Last Airbender Play Booster Box",
      kind: "Play Booster Box", packs: 30, cards: 14, price: 159.9, stock: 12,
      // 360° model from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-tla-play/front.webp", left: "assets/products/mtg-tla-play/left.webp", right: "assets/products/mtg-tla-play/right.webp",
        top: "assets/products/mtg-tla-play/top.webp",
        base: "#bc5443", dims: [230, 78, 118],
      },
      render: "assets/products/mtg-tla-play/render.webp",
      art: { c1: "#1a0d06", c2: "#7a2c10", c3: "#ffb347", acc: "#7fe3ff" },
      desc: "Universes Beyond encontra as quatro nações. 30 Play Boosters." },
    { id: "mtg-eoe-coll", game: "mtg", cat: "booster", set: "Edge of Eternities", name: "MTG Edge of Eternities Collector Booster Box",
      kind: "Collector Booster Box", packs: 12, cards: 15, price: 289.9, stock: 6,
      // 3D model unwrapped from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-eoe-collector/front.webp", left: "assets/products/mtg-eoe-collector/left.webp", right: "assets/products/mtg-eoe-collector/right.webp",
        top: "assets/products/mtg-eoe-collector/top.webp",
        header: "assets/products/mtg-eoe-collector/header.webp",
        base: "#c8d232", dims: [200, 180, 107, 46],
      },
      render: "assets/products/mtg-eoe-collector.webp",   // thumbnail
      art: { c1: "#04060f", c2: "#14204a", c3: "#9b7bff", acc: "#5fe1ff" },
      desc: "Magic de ficção científica no seu melhor brilho: 12 Collector Boosters." },

    /* ---------------- POKÉMON - booster boxes ---------------- */
    { id: "pkm-flowing", game: "pokemon", cat: "booster", set: "Flowing Fists", name: "Pokémon TCG Mega Evolution: Flowing Fists Booster Box",
      kind: "Booster Box", packs: 36, cards: 10, price: 164.9, badge: "preorder", stock: 50, release: "fev. 2027",
      faces: {
        front: "assets/products/pkm-flowing-display/front.webp", left: "assets/products/pkm-flowing-display/left.webp", right: "assets/products/pkm-flowing-display/right.webp", top: "assets/products/pkm-flowing-display/top.webp", header: "assets/products/pkm-flowing-display/header.webp",
        base: "#1c2224", dims: [180, 170, 116, 102],
      },
      art: { c1: "#06201f", c2: "#0f5f66", c3: "#3fd0d8", acc: "#ffd23f" },
      desc: "Reserva a tua caixa da próxima expansão Mega Evolution, à venda a 6 de fevereiro de 2027. 36 booster packs." },
    { id: "pkm-phantasmal", game: "pokemon", cat: "booster", set: "Phantasmal Flames", name: "Pokémon TCG Phantasmal Flames Booster Box",
      kind: "Booster Box", packs: 36, cards: 10, price: 169.9, badge: "hot", stock: 7,
      // 3D model unwrapped from the official tcg.pokemon.com render
      faces: {
        front: "assets/products/pkm-phantasmal-display/front.webp", left: "assets/products/pkm-phantasmal-display/left.webp", right: "assets/products/pkm-phantasmal-display/right.webp",
        top: "assets/products/pkm-phantasmal-display/top.webp",
        header: "assets/products/pkm-phantasmal-display/header.webp",
        base: "#222c25", dims: [180, 170, 116, 100],
      },
      render: "assets/products/pkm-phantasmal-display.webp",   // official render, tcg.pokemon.com
      art: { c1: "#1a0606", c2: "#8a1a12", c3: "#ff8a3d", acc: "#ffd23f" },
      desc: "36 booster packs com todo o poder de fogo de Mega Evolution." },
    { id: "pkm-mega", game: "pokemon", cat: "booster", set: "Mega Evolution", name: "Pokémon TCG Mega Evolution Booster Box",
      kind: "Booster Box", packs: 36, cards: 10, price: 159.9, stock: 15,
      // 3D model unwrapped from the official tcg.pokemon.com render
      faces: {
        front: "assets/products/pkm-mega-display/front.webp", left: "assets/products/pkm-mega-display/left.webp", right: "assets/products/pkm-mega-display/right.webp",
        top: "assets/products/pkm-mega-display/top.webp",
        header: "assets/products/pkm-mega-display/header.webp",
        base: "#322e25", dims: [180, 170, 116, 100],
      },
      render: "assets/products/pkm-mega-display.webp",         // official render, tcg.pokemon.com
      art: { c1: "#0b1f5c", c2: "#1f63e0", c3: "#7fe3ff", acc: "#ffd23f" },
      desc: "O início de uma nova era. 36 booster packs." },
    { id: "pkm-destined", game: "pokemon", cat: "booster", set: "Destined Rivals", name: "Pokémon TCG Destined Rivals Booster Box",
      kind: "Booster Box", packs: 36, cards: 10, price: 189.9, stock: 3,
      faces: {
        front: "assets/products/pkm-destined-display/front.webp", left: "assets/products/pkm-destined-display/left.webp", right: "assets/products/pkm-destined-display/right.webp", top: "assets/products/pkm-destined-display/top.webp", header: "assets/products/pkm-destined-display/header.webp",
        base: "#8f1626", dims: [180, 164, 114, 104],
      },
      art: { c1: "#120612", c2: "#5a0f3a", c3: "#ff3d6e", acc: "#ffd23f" },
      desc: "O regresso da Team Rocket. Um set muito procurado, com 36 booster packs." },

    /* ---------------- ONE PIECE - booster boxes (English) ---------------- */
    { id: "op-18", game: "onepiece", cat: "booster", set: "The Dominance of God", name: "One Piece Card Game OP-18 The Dominance of God Booster Box",
      kind: "Booster Box", packs: 24, cards: 12, price: 109.9, badge: "new", stock: 20, art: { c1: "#1a0c10", c2: "#7a1524", c3: "#ff4a5e", acc: "#e8e4ee" },
      faces: { front: "assets/products/op-18/front.webp", side: "assets/products/op-18/right.webp", top: "assets/products/op-18/top.webp", header: "assets/products/op-18/header.webp",
        base: "#dcdce8", dims: [180, 66, 168, 118] },
      desc: "O booster set do 4.º aniversário. 24 boosters selados de 12 cartas, em inglês, por caixa." },
    { id: "op-17", game: "onepiece", cat: "booster", set: "The World's Strongest Warriors", name: "One Piece Card Game OP-17 The World's Strongest Warriors Booster Box",
      kind: "Booster Box", packs: 24, cards: 12, price: 199.9, badge: "hot", stock: 6, art: { c1: "#2a1c04", c2: "#a87a14", c3: "#ffcf3f", acc: "#ff5a3d" },
      faces: { front: "assets/products/op-17/front.webp", side: "assets/products/op-17/right.webp", top: "assets/products/op-17/top.webp", header: "assets/products/op-17/header.webp",
        base: "#c9992a", dims: [180, 66, 168, 118] },
      desc: "Luffy lidera os guerreiros mais fortes do mundo. 24 boosters selados de 12 cartas, em inglês, por caixa." },
    { id: "op-14", game: "onepiece", cat: "booster", set: "The Azure Sea's Seven", name: "One Piece Card Game OP-14 The Azure Sea's Seven Booster Box",
      kind: "Booster Box", packs: 24, cards: 12, price: 109.9, stock: 16, art: { c1: "#060c33", c2: "#1a2f9c", c3: "#4f74ff", acc: "#ffcf6a" },
      faces: { front: "assets/products/op-14/front.webp", side: "assets/products/op-14/right.webp", top: "assets/products/op-14/top.webp", header: "assets/products/op-14/header.webp",
        base: "#142a80", dims: [180, 66, 168, 118] },
      desc: "Os Seven Warlords em destaque. 24 boosters selados de 12 cartas, em inglês, por caixa." },
    { id: "op-13", game: "onepiece", cat: "booster", set: "Carrying On His Will", name: "One Piece Card Game OP-13 Carrying On His Will Booster Box",
      kind: "Booster Box", packs: 24, cards: 12, price: 249.9, stock: 4, art: { c1: "#240406", c2: "#8f0f16", c3: "#ff3b3b", acc: "#ffc24a" },
      faces: { front: "assets/products/op-13/front.webp", side: "assets/products/op-13/right.webp", top: "assets/products/op-13/top.webp", header: "assets/products/op-13/header.webp",
        base: "#8f0f18", dims: [180, 66, 168, 118] },
      desc: "Um dos sets de One Piece mais desejados. 24 boosters selados de 12 cartas, em inglês, por caixa." },
    { id: "op-eb05", game: "onepiece", cat: "booster", set: "Heroines Edition Vol.2", name: "One Piece Card Game EB-05 Heroines Edition Vol.2 Extra Booster Box",
      kind: "Booster Box", packs: 24, cards: 12, price: 199.9, stock: 8, art: { c1: "#33101f", c2: "#b04a78", c3: "#ff9fc8", acc: "#fff0a0" },
      faces: { front: "assets/products/op-eb05/front.webp", side: "assets/products/op-eb05/right.webp", top: "assets/products/op-eb05/top.webp", header: "assets/products/op-eb05/header.webp",
        base: "#e0a6c4", dims: [180, 66, 168, 118] },
      desc: "Um extra booster dedicado às heroínas de One Piece. 24 boosters selados de 12 cartas, em inglês, por caixa." },

    /* ---------------- LORCANA - booster displays ---------------- */
    { id: "lor-inkdark", game: "lorcana", cat: "booster", set: "Into the Inkdark", name: "Disney Lorcana Into the Inkdark Booster Display",
      kind: "Booster Display", packs: 24, cards: 12, price: 129.9, badge: "preorder", stock: 40, release: "1.º trim. 2027", art: { c1: "#04161a", c2: "#0c4a52", c3: "#2fe0d0", acc: "#8f7aff" },
      faces: { front: "assets/products/lor-inkdark/front.webp", side: "assets/products/lor-inkdark/right.webp", top: "assets/products/lor-inkdark/top.webp", header: "assets/products/lor-inkdark/header.webp",
        base: "#0f2428", dims: [210, 40, 126, 114] },
      desc: "Pré-venda do primeiro set de 2027, em que os vilões tomam conta de tudo. 24 boosters selados de 12 cartas por display." },
    { id: "lor-hyperia", game: "lorcana", cat: "booster", set: "Hyperia City", name: "Disney Lorcana Hyperia City Booster Display",
      kind: "Booster Display", packs: 24, cards: 12, price: 129.9, badge: "new", stock: 24, art: { c1: "#33200a", c2: "#b8862a", c3: "#ffd65a", acc: "#3fc8ff" },
      faces: { front: "assets/products/lor-hyperia/front.webp", side: "assets/products/lor-hyperia/right.webp", top: "assets/products/lor-hyperia/top.webp", header: "assets/products/lor-hyperia/header.webp",
        base: "#d9ab45", dims: [210, 40, 126, 114] },
      desc: "Miguel mostra o caminho até Hyperia City. 24 boosters selados de 12 cartas por display." },
    { id: "lor-vine", game: "lorcana", cat: "booster", set: "Attack of the Vine!", name: "Disney Lorcana Attack of the Vine! Booster Display",
      kind: "Booster Display", packs: 24, cards: 12, price: 159.9, stock: 9, art: { c1: "#0c0a24", c2: "#33246e", c3: "#8dff4a", acc: "#7fd8ff" },
      faces: { front: "assets/products/lor-vine/front.webp", side: "assets/products/lor-vine/right.webp", top: "assets/products/lor-vine/top.webp", header: "assets/products/lor-vine/header.webp",
        base: "#1c1638", dims: [210, 40, 126, 114] },
      desc: "Monsters, Inc. encontra a trepadeira invasora. 24 boosters selados de 12 cartas por display." },
    { id: "lor-wilds", game: "lorcana", cat: "booster", set: "Wilds Unknown", name: "Disney Lorcana Wilds Unknown Booster Display",
      kind: "Booster Display", packs: 24, cards: 12, price: 124.9, stock: 14, art: { c1: "#33160a", c2: "#b85a14", c3: "#ffa83f", acc: "#8fdc6a" },
      faces: { front: "assets/products/lor-wilds/front.webp", side: "assets/products/lor-wilds/right.webp", top: "assets/products/lor-wilds/top.webp", header: "assets/products/lor-wilds/header.webp",
        base: "#b8641c", dims: [210, 40, 126, 114] },
      desc: "Merida e o grupo de Toy Story exploram a natureza selvagem. 24 boosters selados de 12 cartas por display." },
    { id: "lor-winterspell", game: "lorcana", cat: "booster", set: "Winterspell", name: "Disney Lorcana Winterspell Booster Display",
      kind: "Booster Display", packs: 24, cards: 12, price: 119.9, stock: 12, art: { c1: "#0a1c33", c2: "#3a7ab8", c3: "#9fdcff", acc: "#ff9fd8" },
      faces: { front: "assets/products/lor-winterspell/front.webp", side: "assets/products/lor-winterspell/right.webp", top: "assets/products/lor-winterspell/top.webp", header: "assets/products/lor-winterspell/header.webp",
        base: "#b4d2e8", dims: [210, 40, 126, 114] },
      desc: "Stitch, Tinker Bell e Darkwing Duck na neve. 24 boosters selados de 12 cartas por display." },

    /* ---------------- BUNDLES, ETBs & DECKS ---------------- */
    { id: "rb-proving", game: "riftbound", cat: "bundle", set: "Proving Grounds", name: "Riftbound Proving Grounds Box",
      kind: "Starter Box", price: 39.9, badge: "new", stock: 30,
      faces: {
        front: "assets/products/rb-proving-grounds/front.webp", side: "assets/products/rb-proving-grounds/right.webp", top: "assets/products/rb-proving-grounds/top.webp",
        base: "#1b2a3f", dims: [180, 182, 46],
      },
      art: { c1: "#071a33", c2: "#16507e", c3: "#e8b54a", acc: "#2fd3e0" },
      desc: "Tudo o que 2 a 4 jogadores precisam para começar, com decks prontos a jogar criados à volta dos campeões favoritos dos fãs." },
    { id: "rb-champ-vi", game: "riftbound", cat: "bundle", set: "Unleashed Vi", name: "Riftbound Unleashed Champion Deck: Vi",
      kind: "Champion Deck", price: 24.9, stock: 45,
      faces: {
        front: "assets/products/rb-champion-vi/front.webp", left: "assets/products/rb-champion-vi/left.webp", right: "assets/products/rb-champion-vi/right.webp", top: "assets/products/rb-champion-vi/top.webp", header: "assets/products/rb-champion-vi/header.webp",
        base: "#4a1f7a", dims: [130, 171, 38, 20],
      },
      art: { c1: "#1e0a33", c2: "#6a2a9c", c3: "#e04fb0", acc: "#e8b54a" },
      desc: "Um deck de 56 cartas pronto a jogar, liderado por Vi: reforça as tuas unidades e lança-as pelos campos de batalha." },
    { id: "mtg-bundle", game: "mtg", cat: "bundle", set: "Secrets of Strixhaven", name: "MTG Secrets of Strixhaven Bundle",
      kind: "Bundle", price: 54.9, stock: 20,
      // 3D model unwrapped from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-sos-bundle/front.webp", left: "assets/products/mtg-sos-bundle/left.webp", right: "assets/products/mtg-sos-bundle/right.webp",
        top: "assets/products/mtg-sos-bundle/top.webp",
        base: "#5c2e1e", dims: [200, 137, 109],
      },
      render: "assets/products/mtg-sos-bundle.webp",      // thumbnail
      art: { c1: "#10142e", c2: "#2b3a8a", c3: "#7fb2ff", acc: "#f3c06b" },
      desc: "9 Play Boosters, uma promo foil, 30 terrenos básicos foil + 30 não foil, spindown e caixa de arrumação." },
    { id: "mtg-sos-commander", game: "mtg", cat: "bundle", set: "Prismari Artistry", name: "MTG Secrets of Strixhaven Commander Deck: Prismari Artistry",
      kind: "Commander Deck", price: 49.9, stock: 14,
      faces: {
        front: "assets/products/mtg-sos-commander/front.webp", left: "assets/products/mtg-sos-commander/left.webp", right: "assets/products/mtg-sos-commander/right.webp", top: "assets/products/mtg-sos-commander/top.webp",
        base: "#121212", dims: [120, 182, 52],
      },
      art: { c1: "#0b1026", c2: "#3a2a8c", c3: "#ff4f8a", acc: "#5fc8ff" },
      desc: "Um deck de Commander azul e vermelho de 100 cartas, pronto a jogar, de Secrets of Strixhaven, com 2 novas míticas foil." },
    { id: "pkm-etb", game: "pokemon", cat: "bundle", set: "Phantasmal Flames", name: "Pokémon TCG Phantasmal Flames Elite Trainer Box",
      kind: "Elite Trainer Box", price: 59.9, badge: "hot", stock: 11, dims: [180, 180, 100],
      // 3D model unwrapped from the official tcg.pokemon.com render
      faces: {
        front: "assets/products/pkm-phantasmal-etb/front.webp", left: "assets/products/pkm-phantasmal-etb/left.webp", right: "assets/products/pkm-phantasmal-etb/right.webp",
        top: "assets/products/pkm-phantasmal-etb/top.webp",
        base: "#1e2a44", dims: [200, 185, 105],
      },
      render: "assets/products/pkm-phantasmal-etb.webp",       // official render, tcg.pokemon.com
      art: { c1: "#1a0606", c2: "#8a1a12", c3: "#ff8a3d", acc: "#ffd23f" },
      desc: "9 booster packs, promo full-art, 65 sleeves, cartas de energia, dados e marcadores de condição." },
    { id: "pkm-bundle", game: "pokemon", cat: "bundle", set: "Mega Evolution", name: "Pokémon TCG Mega Evolution Booster Bundle",
      kind: "Booster Bundle", price: 32.9, stock: 24, dims: [160, 120, 60],
      // 3D model unwrapped from the official tcg.pokemon.com render
      faces: {
        front: "assets/products/pkm-mega-bundle/front.webp", left: "assets/products/pkm-mega-bundle/left.webp", right: "assets/products/pkm-mega-bundle/right.webp",
        top: "assets/products/pkm-mega-bundle/top.webp",
        base: "#151515", dims: [130, 190, 95],
      },
      render: "assets/products/pkm-mega-bundle.webp",          // official render, tcg.pokemon.com
      art: { c1: "#0b1f5c", c2: "#1f63e0", c3: "#7fe3ff", acc: "#ffd23f" },
      desc: "6 booster packs num bundle pronto a expor." },
    { id: "op-st31", game: "onepiece", cat: "bundle", set: "ST-31 Luffy", name: "One Piece Starter Deck ST-31: Monkey.D.Luffy (Red)",
      kind: "Starter Deck", price: 24.9, stock: 18, art: { c1: "#2a0508", c2: "#a0141e", c3: "#ff4a4a", acc: "#7fd8ff" },
      faces: { front: "assets/products/op-st31/front.webp", side: "assets/products/op-st31/right.webp", top: "assets/products/op-st31/top.webp", header: "assets/products/op-st31/header.webp",
        base: "#a8141e", dims: [120, 198, 27, 19] },
      desc: "Um deck vermelho rápido e agressivo, criado à volta dos Straw Hat. Pronto a jogar, com um booster pack OP-16 incluído." },
    { id: "op-st32", game: "onepiece", cat: "bundle", set: "ST-32 Zoro", name: "One Piece Starter Deck ST-32: Roronoa Zoro (Green)",
      kind: "Starter Deck", price: 19.9, stock: 18, art: { c1: "#04211a", c2: "#0f7a56", c3: "#3fe0a0", acc: "#ffd65a" },
      faces: { front: "assets/products/op-st32/front.webp", side: "assets/products/op-st32/right.webp", top: "assets/products/op-st32/top.webp", header: "assets/products/op-st32/header.webp",
        base: "#0f7050", dims: [120, 198, 27, 19] },
      desc: "Um deck verde rápido que rompe defesas com personagens do tipo Slash. Pronto a jogar, com um booster pack OP-16 incluído." },
    { id: "op-dp11", game: "onepiece", cat: "bundle", set: "DP-11 The Time of Battle", name: "One Piece Double Pack Set DP-11: The Time of Battle",
      kind: "Double Pack", price: 22.9, stock: 22, art: { c1: "#120406", c2: "#5a0f16", c3: "#ff4a3d", acc: "#7f9fff" },
      faces: { front: "assets/products/op-dp11/front.webp", side: "assets/products/op-dp11/right.webp", top: "assets/products/op-dp11/top.webp",
        base: "#0c0a0e", dims: [130, 195, 58] },
      desc: "Dois booster packs OP-16 e uma carta DON!!." },
    { id: "lor-trove-hyperia", game: "lorcana", cat: "bundle", set: "Hyperia City", name: "Disney Lorcana Hyperia City Illumineer's Trove",
      kind: "Illumineer's Trove", price: 54.9, badge: "new", stock: 14, art: { c1: "#33200a", c2: "#b8862a", c3: "#ffd65a", acc: "#3fc8ff" },
      faces: { front: "assets/products/lor-trove-hyperia/front.webp", side: "assets/products/lor-trove-hyperia/right.webp",
        base: "#c99a3a", dims: [178, 170, 140] },
      desc: "A grande caixa de colecionador de Hyperia City, com booster packs e acessórios." },
    { id: "lor-trove-vine", game: "lorcana", cat: "bundle", set: "Attack of the Vine!", name: "Disney Lorcana Attack of the Vine! Illumineer's Trove",
      kind: "Illumineer's Trove", price: 69.9, stock: 6, art: { c1: "#0c0a24", c2: "#33246e", c3: "#8dff4a", acc: "#7fd8ff" },
      faces: { front: "assets/products/lor-trove-vine/front.webp", side: "assets/products/lor-trove-vine/right.webp",
        base: "#191236", dims: [182, 162, 134] },
      desc: "Oito booster packs, seis dados de dano e um contador de lore rotativo." },
    { id: "lor-starter-hyperia", game: "lorcana", cat: "bundle", set: "Hyperia City", name: "Disney Lorcana Hyperia City 2-Player Starter Set",
      kind: "Starter Set", price: 24.9, stock: 26, art: { c1: "#14123a", c2: "#2f3a8c", c3: "#ff7fd0", acc: "#3fd8ff" },
      faces: { shape: "pouch", front: "assets/products/lor-starter-hyperia/front.webp",
        base: "#201c48", dims: [196, 183, 26] },
      desc: "Tudo o que dois jogadores precisam para jogar: Technically Terrific e Madcap Whimsy." },
    { id: "lor-quest-hunny", game: "lorcana", cat: "bundle", set: "The Great Hunny Rescue", name: "Disney Lorcana Illumineer's Quest: The Great Hunny Rescue",
      kind: "Illumineer's Quest", price: 49.9, stock: 10, art: { c1: "#0a1030", c2: "#26407a", c3: "#ffb43f", acc: "#9fe04a" },
      faces: { front: "assets/products/lor-quest-hunny/front.webp", side: "assets/products/lor-quest-hunny/right.webp",
        base: "#12183c", dims: [124, 196, 38] },
      desc: "Uma aventura cooperativa para 1 a 2 jogadores, com decks incluídos." },

    /* ---------------- PLAYMATS ---------------- */
    // Official Riftbound: Unleashed playmats, art from Riot's merch store
    { id: "mat-rb-vi", game: "riftbound", cat: "playmat", name: "Riftbound Playmat: Vi, Piltover Enforcer", kind: "Playmat · 61×35 cm",
      price: 29.9, badge: "new", stock: 20, art: { c1: "#2a0710", c2: "#a01c33", c3: "#e0405a", acc: "#ff8a3d" },
      faces: { shape: "mat", front: "assets/products/rb-mat-vi/front.webp", dims: [250, 146, 4] },
      desc: "Playmat oficial de Riftbound: Unleashed com arte de Vi. Superfície em neoprene, rebordo cosido e base em borracha." },
    { id: "mat-rb-leblanc", game: "riftbound", cat: "playmat", name: "Riftbound Playmat: LeBlanc, Deceiver", kind: "Playmat · 61×35 cm",
      price: 29.9, stock: 20, art: { c1: "#240606", c2: "#8f1414", c3: "#e02020", acc: "#d9a54a" },
      faces: { shape: "mat", front: "assets/products/rb-mat-leblanc/front.webp", dims: [250, 146, 4] },
      desc: "Playmat oficial de Riftbound: Unleashed com arte de LeBlanc. Superfície em neoprene, rebordo cosido e base em borracha." },
    { id: "mat-rb-master-yi", game: "riftbound", cat: "playmat", name: "Riftbound Playmat: Master Yi, Wuju Master", kind: "Playmat · 61×35 cm",
      price: 29.9, stock: 20, art: { c1: "#141f06", c2: "#5a7d12", c3: "#c3ef3a", acc: "#ff8a3d" },
      faces: { shape: "mat", front: "assets/products/rb-mat-master-yi/front.webp", dims: [250, 146, 4] },
      desc: "Playmat oficial de Riftbound: Unleashed com arte de Master Yi. Superfície em neoprene, rebordo cosido e base em borracha." },
    { id: "mat-rb-poppy", game: "riftbound", cat: "playmat", name: "Riftbound Playmat: Poppy, Keeper of the Hammer", kind: "Playmat · 61×35 cm",
      price: 29.9, stock: 20, art: { c1: "#06203f", c2: "#1f6fb8", c3: "#6cc6ff", acc: "#ffd97a" },
      faces: { shape: "mat", front: "assets/products/rb-mat-poppy/front.webp", dims: [250, 146, 4] },
      desc: "Playmat oficial de Riftbound: Unleashed com arte de Poppy. Superfície em neoprene, rebordo cosido e base em borracha." },
    // Magic mat from Gamegenic, Pokémon mats from Ultra PRO (official product photos)
    { id: "mat-gg-strixhaven", game: "mtg", cat: "playmat", name: "Gamegenic Prime Playmat: Secrets of Strixhaven Land", kind: "Playmat almofadado · 2 mm",
      price: 24.9, stock: 18, art: { c1: "#06181f", c2: "#1f5f78", c3: "#7fd0e0", acc: "#c8d43a" },
      faces: { shape: "mat", front: "assets/products/gg-mat-strixhaven/front.webp", dims: [250, 142, 4] },
      desc: "Playmat com licença oficial de Magic: The Gathering, com arte de um terreno Swamp, 2 mm de almofadado, costura plana e base antiderrapante." },
    { id: "mat-up-mega-charizard", game: "pokemon", cat: "playmat", name: "Ultra PRO Playmat: Mega Charizard X & Y", kind: "Playmat · 61×34 cm",
      price: 29.9, badge: "hot", stock: 16, art: { c1: "#0b1a3f", c2: "#a01818", c3: "#ff5a3d", acc: "#3fb8ff" },
      faces: { shape: "mat", front: "assets/products/up-mat-mega-charizard/front.webp", dims: [250, 142, 4] },
      desc: "Playmat com licença oficial de Pokémon TCG, com Mega Charizard X e Y. Superfície em tecido macio e base em borracha antiderrapante." },
    { id: "mat-up-pikachu", game: "pokemon", cat: "playmat", name: "Ultra PRO Playmat: Pikachu", kind: "Playmat · 61×34 cm",
      price: 24.9, stock: 16, art: { c1: "#3a2c04", c2: "#b8901a", c3: "#ffe14a", acc: "#ff4d4d" },
      faces: { shape: "mat", front: "assets/products/up-mat-pikachu/front.webp", dims: [250, 142, 4] },
      desc: "Playmat com licença oficial de Pokémon TCG, com Pikachu. Superfície em tecido macio e base em borracha antiderrapante." },
    // One Piece mats from Ultimate Guard (licensed Netflix series range), Lorcana mats from Ravensburger
    { id: "mat-ug-op-crew", game: "onepiece", cat: "playmat", name: "Ultimate Guard Playmat: One Piece Crew",
      kind: "Playmat · 61×35 cm", price: 24.9, stock: 16, art: { c1: "#2e2404", c2: "#b8921a", c3: "#ffd83f", acc: "#ff4a4a" },
      faces: { shape: "mat", front: "assets/products/ug-op-mat-crew/front.webp",
        dims: [250, 143, 4] },
      desc: "Playmat licenciado de One Piece (Netflix). Superfície em tecido macio, rebordo cosido e base em borracha antiderrapante de 2 mm." },
    { id: "mat-ug-op-fruits", game: "onepiece", cat: "playmat", name: "Ultimate Guard Playmat: One Piece Devil Fruits",
      kind: "Playmat · 61×35 cm", price: 24.9, stock: 16, art: { c1: "#1c0a2e", c2: "#5a2a8c", c3: "#c06aff", acc: "#7fdc4a" },
      faces: { shape: "mat", front: "assets/products/ug-op-mat-fruits/front.webp",
        dims: [250, 143, 4] },
      desc: "Playmat licenciado de One Piece (Netflix), todo coberto por um padrão de Devil Fruits. Rebordo cosido e base em borracha antiderrapante de 2 mm." },
    { id: "mat-lor-monsters", game: "lorcana", cat: "playmat", name: "Disney Lorcana Playmat: Monsters, Inc.",
      kind: "Playmat oficial", price: 19.9, stock: 18, art: { c1: "#0a1a24", c2: "#1f5a5a", c3: "#6fe0b0", acc: "#a06aff" },
      faces: { shape: "mat", front: "assets/products/lor-mat-monsters/front.webp",
        dims: [250, 143, 4] },
      desc: "Playmat oficial de Attack of the Vine!. Superfície em tecido e base antiderrapante." },
    { id: "mat-lor-goofy", game: "lorcana", cat: "playmat", name: "Disney Lorcana Playmat: Goofy",
      kind: "Playmat oficial", price: 19.9, stock: 18, art: { c1: "#062a33", c2: "#1a8a9c", c3: "#4fd8e0", acc: "#ff5a3d" },
      faces: { shape: "mat", front: "assets/products/lor-mat-goofy/front.webp",
        dims: [250, 143, 4] },
      desc: "Playmat oficial de Disney Lorcana com Goofy em pleno voo. Superfície em tecido e base antiderrapante." },

    /* ---------------- SLEEVES ---------------- */
    // Dragon Shield: fronts from dragonshield.com, sides and tops from official angled photos
    { id: "slv-ds-jet", game: "universal", cat: "sleeves", name: "Dragon Shield Matte Sleeves: Jet (100)", kind: "Standard · cartas 63×88 mm",
      price: 11.9, stock: 120, art: { c1: "#070b12", c2: "#1d2c3f", c3: "#4f86b8", acc: "#ffd23f" },
      faces: {
        front: "assets/products/ds-jet/front.webp", left: "assets/products/ds-jet/left.webp", right: "assets/products/ds-jet/right.webp",
        top: "assets/products/ds-jet/top.webp", base: "#10151d", dims: [140, 190, 88],
      },
      desc: "100 sleeves matte para cartas de tamanho standard, com verso opaco em preto jet." },
    { id: "slv-ds-purple", game: "universal", cat: "sleeves", name: "Dragon Shield Matte Sleeves: Purple (100)", kind: "Standard · cartas 63×88 mm",
      price: 11.9, badge: "hot", stock: 80, art: { c1: "#150a2e", c2: "#4b2a92", c3: "#b06cff", acc: "#ffd23f" },
      faces: {
        front: "assets/products/ds-purple/front.webp", left: "assets/products/ds-purple/left.webp", right: "assets/products/ds-purple/right.webp",
        top: "assets/products/ds-purple/top.webp", base: "#2a1450", dims: [140, 190, 88],
      },
      desc: "100 sleeves matte para cartas de tamanho standard, com verso opaco roxo." },
    { id: "slv-ds-might", game: "universal", cat: "sleeves", name: "Dragon Shield Dual Matte Sleeves: Might (100)", kind: "Standard · cartas 63×88 mm",
      price: 14.9, stock: 60, art: { c1: "#04170d", c2: "#0d6b3d", c3: "#3fe08a", acc: "#ffd23f" },
      faces: {
        front: "assets/products/ds-might/front.webp", left: "assets/products/ds-might/left.webp", right: "assets/products/ds-might/right.webp",
        top: "assets/products/ds-might/top.webp", base: "#0c1d14", dims: [140, 190, 88],
      },
      desc: "100 sleeves Dual Matte: verso verde com interior preto, para opacidade total." },
    { id: "slv-ds-perfect-fit", game: "universal", cat: "sleeves", name: "Dragon Shield Perfect Fit Sideloaders: Clear (100)", kind: "Inner sleeves · tamanho standard",
      price: 6.9, stock: 200, art: { c1: "#12282c", c2: "#4d7a7d", c3: "#cfe9e4", acc: "#ffd23f" },
      faces: { shape: "pouch", front: "assets/products/ds-perfect-fit/front.webp", base: "#8fa9a6", dims: [171, 190, 12] },
      desc: "100 inner sleeves transparentes de abertura lateral, para usar double-sleeve nas tuas cartas mais valiosas." },
    { id: "slv-op-luffy", game: "onepiece", cat: "sleeves", name: "One Piece Official Card Sleeves: Luffy (70)",
      kind: "Standard · cartas 63×88 mm", price: 9.9, stock: 60, art: { c1: "#240406", c2: "#8f0f16", c3: "#ff4a4a", acc: "#ffffff" },
      faces: { front: "assets/products/op-sleeves-luffy/front.webp",
        base: "#7a0c12", dims: [130, 183, 16] },
      desc: "70 sleeves oficiais do One Piece Card Game com Monkey.D.Luffy." },
    { id: "slv-op-kaido", game: "onepiece", cat: "sleeves", name: "One Piece Official Card Sleeves: Kaido (Limited Edition Vol.1)",
      kind: "Standard · cartas 63×88 mm", price: 9.9, stock: 30, art: { c1: "#0c0a1c", c2: "#3a2f6e", c3: "#a07fff", acc: "#ffb43f" },
      faces: { front: "assets/products/op-sleeves-kaido/front.webp",
        base: "#14101c", dims: [130, 179, 16] },
      desc: "Sleeves oficiais do One Piece Card Game com Kaido, da Limited Edition Vol.1." },
    { id: "slv-lor-mulan", game: "lorcana", cat: "sleeves", name: "Disney Lorcana Card Sleeves: Mulan (65)",
      kind: "Standard · cartas 63×88 mm", price: 8.9, stock: 45, art: { c1: "#06262e", c2: "#14788c", c3: "#4fd0e0", acc: "#ffe04a" },
      faces: { shape: "pouch", front: "assets/products/lor-sleeves-mulan/front.webp",
        base: "#8fb4c0", dims: [122, 195, 14] },
      desc: "65 sleeves com acabamento matte e arte de Mulan." },
    { id: "slv-lor-goofy", game: "lorcana", cat: "sleeves", name: "Disney Lorcana Card Sleeves: A Goofy Movie (65)",
      kind: "Standard · cartas 63×88 mm", price: 8.9, stock: 45, art: { c1: "#2a080c", c2: "#a01c28", c3: "#ff5a5a", acc: "#7f9fff" },
      faces: { shape: "pouch", front: "assets/products/lor-sleeves-goofy/front.webp",
        base: "#c08a90", dims: [122, 195, 14] },
      desc: "65 sleeves com acabamento matte e arte de Goofy, Max e Powerline." },

    /* ---------------- DECK BOXES ---------------- */
    { id: "dbx-gg-squire", game: "universal", cat: "deckbox", name: "Gamegenic Squire 100+ XL: Teal/Pink", kind: "Para 100 cartas em double-sleeve",
      price: 19.9, stock: 40, art: { c1: "#04201f", c2: "#0f7d78", c3: "#35d0c8", acc: "#ff5aa0" },
      faces: {
        front: "assets/products/gg-squire-teal/front.webp", side: "assets/products/gg-squire-teal/left.webp", top: "assets/products/gg-squire-teal/top.webp",
        base: "#0f8580", dims: [141, 190, 143],
      },
      desc: "Deck box convertível com tampa magnética amovível e espaço extra para tokens ou para um deck de Commander com inner sleeves mais grossas." },
    // Official Riftbound: Legacy Sanctum Boxes, one per region, unwrapped from the distributor photos
    { id: "dbx-rb-ionia", game: "riftbound", cat: "deckbox", name: "Riftbound Sanctum Box: Ionia", kind: "Para 70 cartas em double-sleeve",
      price: 17.9, badge: "preorder", stock: 22, release: "jan. 2027", art: { c1: "#141238", c2: "#4a3a9c", c3: "#5fe0c0", acc: "#c86bd8" },
      faces: {
        front: "assets/products/rb-sanctum-ionia/front.webp", left: "assets/products/rb-sanctum-ionia/side.webp", right: "assets/products/rb-sanctum-ionia/side.webp",
        top: "assets/products/rb-sanctum-ionia/top.webp", base: "#24456f", dims: [148, 190, 125], turn: 50,   // turn = resting angle, shows more of the side art
      },
      desc: "Deck box oficial de Riftbound: Legacy com arte de Ionia, expositor de Legend amovível e tampa amovível com marcador de pontos." },
    { id: "dbx-rb-noxus", game: "riftbound", cat: "deckbox", name: "Riftbound Sanctum Box: Noxus", kind: "Para 70 cartas em double-sleeve",
      price: 17.9, badge: "preorder", stock: 22, release: "jan. 2027", art: { c1: "#1c0707", c2: "#7c1d1d", c3: "#e0382c", acc: "#d9cf8a" },
      faces: {
        front: "assets/products/rb-sanctum-noxus/front.webp", left: "assets/products/rb-sanctum-noxus/side.webp", right: "assets/products/rb-sanctum-noxus/side.webp",
        top: "assets/products/rb-sanctum-noxus/top.webp", base: "#24456f", dims: [148, 190, 125], turn: 50,   // turn = resting angle, shows more of the side art
      },
      desc: "Deck box oficial de Riftbound: Legacy com arte de Noxus, expositor de Legend amovível e tampa amovível com marcador de pontos." },
    { id: "dbx-rb-demacia", game: "riftbound", cat: "deckbox", name: "Riftbound Sanctum Box: Demacia", kind: "Para 70 cartas em double-sleeve",
      price: 17.9, badge: "preorder", stock: 22, release: "jan. 2027", art: { c1: "#221604", c2: "#8a6414", c3: "#ffd23f", acc: "#fff0b8" },
      faces: {
        front: "assets/products/rb-sanctum-demacia/front.webp", left: "assets/products/rb-sanctum-demacia/side.webp", right: "assets/products/rb-sanctum-demacia/side.webp",
        top: "assets/products/rb-sanctum-demacia/top.webp", base: "#24456f", dims: [148, 190, 125], turn: 50,   // turn = resting angle, shows more of the side art
      },
      desc: "Deck box oficial de Riftbound: Legacy com arte de Demacia, expositor de Legend amovível e tampa amovível com marcador de pontos." },
    { id: "dbx-rb-freljord", game: "riftbound", cat: "deckbox", name: "Riftbound Sanctum Box: Freljord", kind: "Para 70 cartas em double-sleeve",
      price: 17.9, badge: "preorder", stock: 22, release: "jan. 2027", art: { c1: "#0a1c3f", c2: "#3a6fc0", c3: "#9fd0ff", acc: "#ff8a3d" },
      faces: {
        front: "assets/products/rb-sanctum-freljord/front.webp", left: "assets/products/rb-sanctum-freljord/side.webp", right: "assets/products/rb-sanctum-freljord/side.webp",
        top: "assets/products/rb-sanctum-freljord/top.webp", base: "#24456f", dims: [148, 190, 125], turn: 50,   // turn = resting angle, shows more of the side art
      },
      desc: "Deck box oficial de Riftbound: Legacy com arte de Freljord, expositor de Legend amovível e tampa amovível com marcador de pontos." },
    { id: "dbx-rb-piltover-zaun", game: "riftbound", cat: "deckbox", name: "Riftbound Sanctum Box: Piltover & Zaun", kind: "Para 70 cartas em double-sleeve",
      price: 17.9, badge: "preorder", stock: 22, release: "jan. 2027", art: { c1: "#14183a", c2: "#3c4c9c", c3: "#6fa8ff", acc: "#d9604a" },
      faces: {
        front: "assets/products/rb-sanctum-piltover-zaun/front.webp", left: "assets/products/rb-sanctum-piltover-zaun/side.webp", right: "assets/products/rb-sanctum-piltover-zaun/side.webp",
        top: "assets/products/rb-sanctum-piltover-zaun/top.webp", base: "#24456f", dims: [148, 190, 125], turn: 50,   // turn = resting angle, shows more of the side art
      },
      desc: "Deck box oficial de Riftbound: Legacy com arte de Piltover e Zaun, expositor de Legend amovível e tampa amovível com marcador de pontos." },
    { id: "dbx-rb-bilgewater", game: "riftbound", cat: "deckbox", name: "Riftbound Sanctum Box: Bilgewater", kind: "Para 70 cartas em double-sleeve",
      price: 17.9, badge: "preorder", stock: 22, release: "jan. 2027", art: { c1: "#06200f", c2: "#22703c", c3: "#6fe08a", acc: "#8a4fc0" },
      faces: {
        front: "assets/products/rb-sanctum-bilgewater/front.webp", left: "assets/products/rb-sanctum-bilgewater/side.webp", right: "assets/products/rb-sanctum-bilgewater/side.webp",
        top: "assets/products/rb-sanctum-bilgewater/top.webp", base: "#24456f", dims: [148, 190, 125], turn: 50,   // turn = resting angle, shows more of the side art
      },
      desc: "Deck box oficial de Riftbound: Legacy com arte de Bilgewater, expositor de Legend amovível e tampa amovível com marcador de pontos." },
    { id: "dbx-up-mythic", game: "mtg", cat: "deckbox", name: "Ultra PRO Mythic Edition Alcove Tower Deck Box", kind: "Para 100 cartas em double-sleeve",
      price: 41.9, stock: 15, art: { c1: "#120a04", c2: "#4a2408", c3: "#ff8a1f", acc: "#ffb35a" },
      faces: {
        front: "assets/products/up-mythic/front.webp", side: "assets/products/up-mythic/right.webp", top: "assets/products/up-mythic/top.webp",
        base: "#1c1c1c", dims: [110, 190, 110],
      },
      desc: "Com licença oficial de Magic: The Gathering. Pele sintética preta com o símbolo de Planeswalker bordado, tampa magnética e gaveta inferior para dados." },
    { id: "dbx-ug-op-luffy", game: "onepiece", cat: "deckbox", name: "Ultimate Guard Sidewinder 80+: One Piece Luffy",
      kind: "Para 80 cartas em double-sleeve", price: 27.9, stock: 20, art: { c1: "#240406", c2: "#a0121c", c3: "#ff4040", acc: "#ffd23f" },
      faces: { front: "assets/products/ug-op-luffy/front.webp", side: "assets/products/ug-op-luffy/right.webp", top: "assets/products/ug-op-luffy/top.webp",
        base: "#b01420", dims: [150, 136, 96] },
      desc: "Deck box licenciada de One Piece (Netflix) com fecho magnético, exterior resistente em Xenoskin e interior macio em microfibra." },
    { id: "dbx-ug-op-chopper", game: "onepiece", cat: "deckbox", name: "Ultimate Guard Sidewinder 80+: One Piece Chopper",
      kind: "Para 80 cartas em double-sleeve", price: 27.9, stock: 20, art: { c1: "#33101a", c2: "#b83a56", c3: "#ff7f98", acc: "#ffffff" },
      faces: { front: "assets/products/ug-op-chopper/front.webp", side: "assets/products/ug-op-chopper/right.webp", top: "assets/products/ug-op-chopper/top.webp",
        base: "#d8566e", dims: [150, 136, 96] },
      desc: "Deck box licenciada de One Piece (Netflix) com fecho magnético, exterior resistente em Xenoskin e interior macio em microfibra." },
    { id: "dbx-ug-op-fruits", game: "onepiece", cat: "deckbox", name: "Ultimate Guard Flip'n'Tray 80+: One Piece Devil Fruits",
      kind: "Para 80 cartas em double-sleeve + dados", price: 34.9, stock: 14, art: { c1: "#1c0a2e", c2: "#5a2a8c", c3: "#c06aff", acc: "#7fdc4a" },
      faces: { front: "assets/products/ug-op-fruits/front.webp", side: "assets/products/ug-op-fruits/left.webp", top: "assets/products/ug-op-fruits/top.webp",
        base: "#4a2a78", dims: [112, 190, 84] },
      desc: "Deck box licenciada de One Piece (Netflix) com dois tabuleiros: um para 80 cartas em double-sleeve, outro para dados e acessórios." },
    { id: "dbx-op-luffy", game: "onepiece", cat: "deckbox", name: "One Piece Official Card Case: Monkey.D.Luffy",
      kind: "Para 60 cartas", price: 7.9, stock: 40, art: { c1: "#04163a", c2: "#12489c", c3: "#4fa0ff", acc: "#ff5a3d" },
      faces: { front: "assets/products/op-case-luffy/front.webp", side: "assets/products/op-case-luffy/right.webp", top: "assets/products/op-case-luffy/top.webp",
        base: "#0d3f8c", round: 2, dims: [142, 184, 122] },
      desc: "Caixa oficial do One Piece Card Game com Luffy na frente." },
    { id: "dbx-lor-mulan", game: "lorcana", cat: "deckbox", name: "Disney Lorcana Deck Case: Mulan",
      kind: "Para 80 cartas com sleeves", price: 5.9, stock: 40, art: { c1: "#06262e", c2: "#14788c", c3: "#4fd0e0", acc: "#ffe04a" },
      faces: { front: "assets/products/lor-deck-mulan/front.webp", side: "assets/products/lor-deck-mulan/right.webp", top: "assets/products/lor-deck-mulan/top.webp",
        base: "#1c2448", round: 2, dims: [142, 184, 106] },
      desc: "Deck box oficial de Disney Lorcana. Leva até 80 cartas com sleeves." },
    { id: "dbx-lor-mickey", game: "lorcana", cat: "deckbox", name: "Disney Lorcana Deck Case: Mickey Mouse",
      kind: "Para 80 cartas com sleeves", price: 5.9, stock: 40, art: { c1: "#1e0a2e", c2: "#6a2a80", c3: "#d06fe0", acc: "#ffa04a" },
      faces: { front: "assets/products/lor-deck-mickey/front.webp", top: "assets/products/lor-deck-mickey/top.webp",
        base: "#2a1c4c", round: 2, dims: [138, 188, 106] },
      desc: "Deck box oficial de Disney Lorcana com Mickey feiticeiro. Leva até 80 cartas com sleeves." },

    /* ---------------- BINDERS ---------------- */
    { id: "bnd-gg-18", game: "universal", cat: "binder", name: "Gamegenic Zip-Up Album 18-Pocket: Purple", kind: "360 cartas · abertura lateral",
      price: 29.9, badge: "hot", stock: 30, art: { c1: "#1a0f2e", c2: "#5b3a92", c3: "#b98cf0", acc: "#e2ccff" },
      faces: { shape: "album", front: "assets/products/gg-zip-18-purple/front.webp", left: "assets/products/gg-zip-18-purple/left.webp", base: "#8a5fc0", inner: "#9a78c8", dims: [180, 212, 24] },
      desc: "20 páginas de abertura lateral com 18 bolsas cada, com fecho de correr a toda a volta. Serve para cartas em double-sleeve." },
    { id: "bnd-gg-8", game: "universal", cat: "binder", name: "Gamegenic Zip-Up Album 8-Pocket: Blue", kind: "160 cartas · abertura lateral",
      price: 19.9, stock: 25, art: { c1: "#06182e", c2: "#1c5490", c3: "#4fa0ec", acc: "#bfe0ff" },
      faces: { shape: "album", front: "assets/products/gg-zip-8-blue/front.webp", left: "assets/products/gg-zip-8-blue/left.webp", base: "#2a68a6", inner: "#2f8fc0", dims: [154, 200, 24] },
      desc: "20 páginas de abertura lateral com 8 bolsas cada, com fecho de correr a toda a volta. Compacto, ideal para playsets e trocas." },
    { id: "bnd-ug-op-crew", game: "onepiece", cat: "binder", name: "Ultimate Guard Zipfolio 360: One Piece Crew",
      kind: "360 cartas · abertura lateral", price: 39.9, stock: 14, art: { c1: "#2e2404", c2: "#b8921a", c3: "#ffd83f", acc: "#ff4a4a" },
      faces: { shape: "album", front: "assets/products/ug-op-zip-crew/front.webp", left: "assets/products/ug-op-zip-crew/left.webp",
        base: "#c9a21c", inner: "#a01424", dims: [156, 212, 24] },
      desc: "Binder licenciado de One Piece (Netflix) com fecho de correr. 20 páginas de abertura lateral com 18 bolsas cada, para cartas em double-sleeve." },
    { id: "bnd-lor-mickey", game: "lorcana", cat: "binder", name: "Disney Lorcana Card Portfolio: Mickey & Minnie",
      kind: "Portefólio para cartas", price: 19.9, stock: 20, art: { c1: "#33240c", c2: "#b8945a", c3: "#ffe0a0", acc: "#ff5a5a" },
      faces: { shape: "album", front: "assets/products/lor-portfolio/front.webp", left: "assets/products/lor-portfolio/left.webp",
        base: "#dcc8a8", inner: "#2a2622", dims: [166, 212, 20] },
      desc: "Portefólio oficial de Disney Lorcana para cartas, com Mickey no carrossel." },

    /* ---------------- DICE & COUNTERS ---------------- */
    { id: "dice-gg-neptune-rpg", game: "universal", cat: "dice", name: "Gamegenic Galaxy Series RPG Dice Set: Neptune (7)", kind: "d4, d6, d8, 2×d10, d12, d20",
      price: 12.9, stock: 50, art: { c1: "#071a33", c2: "#2a3f9c", c3: "#35c8c0", acc: "#ff4fa8" },
      faces: {
        front: "assets/products/gg-neptune-rpg/front.webp", left: "assets/products/gg-neptune-rpg/left.webp", right: "assets/products/gg-neptune-rpg/right.webp", header: "assets/products/gg-neptune-rpg/header.webp",
        base: "#e9eaee", dims: [130, 143, 26, 46],
      },
      desc: "Sete dados poliédricos com um remoinho de azul, roxo e brilho gelado." },
    { id: "dice-gg-neptune-d6", game: "universal", cat: "dice", name: "Gamegenic Galaxy Series D6 Set: Neptune (36)", kind: "36 dados · 12 mm",
      price: 14.9, stock: 35, art: { c1: "#0a1433", c2: "#3a2f9c", c3: "#7a5fe0", acc: "#35c8c0" },
      faces: {
        front: "assets/products/gg-neptune-d6/front.webp", left: "assets/products/gg-neptune-d6/left.webp", right: "assets/products/gg-neptune-d6/right.webp", header: "assets/products/gg-neptune-d6/header.webp",
        base: "#e9eaee", dims: [130, 143, 26, 46],
      },
      desc: "36 dados de seis faces com 12 mm, práticos como contadores em qualquer jogo de cartas." },
    { id: "dice-sd-mox-sapphire", game: "mtg", cat: "dice", name: "Sirius Dice Mox Sapphire Spindown d20", kind: "Spindown d20 · 55 mm",
      price: 34.9, stock: 12, art: { c1: "#1c0806", c2: "#1f3f9c", c3: "#4f7dff", acc: "#e0b43a" },
      faces: { shape: "pouch", front: "assets/products/sd-mox-sapphire/front.webp", base: "#b9b6ba", dims: [134, 190, 18] },
      desc: "Contador de vida gigante com licença oficial de Magic: The Gathering, com a Mox Sapphire dentro de um dado transparente." },

    /* ---------------- STORAGE ---------------- */
    { id: "sto-up-toploader", game: "universal", cat: "storage", name: "Ultra PRO Toploaders 3×4in Clear Regular (25)", kind: "Rígidos · até 35pt",
      price: 5.9, stock: 300, art: { c1: "#14122e", c2: "#5a54a8", c3: "#b9b4ff", acc: "#e0262c" },
      faces: {
        front: "assets/products/up-toploader/front.webp", left: "assets/products/up-toploader/left.webp", right: "assets/products/up-toploader/right.webp", top: "assets/products/up-toploader/top.webp",
        base: "#d8262c", dims: [143, 190, 98],
      },
      desc: "25 toploaders rígidos e transparentes para cartas de tamanho standard até 35pt de espessura." },
    { id: "sto-up-one-touch", game: "universal", cat: "storage", name: "Ultra PRO ONE-TOUCH Magnetic Holder 35pt", kind: "Para 1 carta · proteção UV",
      price: 4.9, stock: 90, art: { c1: "#1a1a1e", c2: "#5a5f68", c3: "#d8dee6", acc: "#e0262c" },
      faces: { shape: "pouch", front: "assets/products/up-one-touch/front.webp", base: "#aeb4ba", dims: [128, 190, 16] },
      desc: "Suporte magnético de duas peças com proteção UV, para uma carta standard até 35pt de espessura." },
    { id: "sto-gg-lair", game: "universal", cat: "storage", name: "Gamegenic Cards' Lair 1000+ PRO: Grey/Red", kind: "Para mais de 1000 cartas",
      price: 39.9, stock: 20, art: { c1: "#141416", c2: "#3a3c40", c3: "#8a8e96", acc: "#e0264a" },
      faces: {
        front: "assets/products/gg-lair-grey/front.webp", side: "assets/products/gg-lair-grey/side.webp", top: "assets/products/gg-lair-grey/top.webp",
        base: "#47474a", dims: [230, 58, 90], round: 4,
      },
      desc: "Caixa de arrumação premium para uma grande coleção, com espaço para deck boxes, dados e um playmat enrolado." },
    { id: "sto-op-nami-robin", game: "onepiece", cat: "storage", name: "One Piece Official Storage Box: Nami & Robin",
      kind: "Caixa para cartas", price: 9.9, stock: 24, art: { c1: "#04282e", c2: "#0f8a90", c3: "#3fd8d8", acc: "#ff8a3f" },
      faces: { front: "assets/products/op-storage-nami-robin/front.webp", side: "assets/products/op-storage-nami-robin/right.webp", top: "assets/products/op-storage-nami-robin/top.webp",
        base: "#5ab4b4", dims: [210, 90, 132] },
      desc: "Caixa de arrumação oficial do One Piece Card Game com Nami e Robin." },

    /* ================ SINGLE BOOSTER PACKS (cut-out photo, `shape: "pack"`) ================ */
    /* ---------------- RIFTBOUND ---------------- */
    { id: "pack-rb-legacy", game: "riftbound", cat: "pack", set: "Legacy", name: "Riftbound Legacy Booster Pack",
      kind: "Booster Pack", cards: 14, price: 5.9, stock: 60, badge: "preorder", release: "fev. 2027", art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      faces: { shape: "pack", front: "assets/products/pack-rb-legacy/front.webp", base: "#292f3c", dims: [128, 210, 25] },
      desc: "Pré-venda. Um booster selado de Legacy, com 14 cartas." },
    { id: "pack-rb-radiance", game: "riftbound", cat: "pack", set: "Radiance", name: "Riftbound Radiance Booster Pack",
      kind: "Booster Pack", cards: 14, price: 5.9, stock: 48, art: { c1: "#0d1a2e", c2: "#3a6ea8", c3: "#bfe3ff", acc: "#ff7ad9" },
      faces: { shape: "pack", front: "assets/products/pack-rb-radiance/front.webp", base: "#a0afbc", dims: [129, 210, 25] },
      desc: "Um booster selado de Radiance, com 14 cartas." },
    { id: "pack-rb-vendetta", game: "riftbound", cat: "pack", set: "Vendetta", name: "Riftbound Vendetta Booster Pack",
      kind: "Booster Pack", cards: 14, price: 5.9, stock: 36, art: { c1: "#1f0710", c2: "#8a0f33", c3: "#ff4f7b", acc: "#3ddc84" },
      faces: { shape: "pack", front: "assets/products/pack-rb-vendetta/front.webp", base: "#9f0e3a", dims: [129, 210, 25] },
      desc: "Um booster selado de Vendetta, com 14 cartas." },
    { id: "pack-rb-unleashed", game: "riftbound", cat: "pack", set: "Unleashed", name: "Riftbound Unleashed Booster Pack",
      kind: "Booster Pack", cards: 14, price: 5.9, stock: 36, art: { c1: "#140a2a", c2: "#4b2290", c3: "#b48cff", acc: "#ff5fa8" },
      faces: { shape: "pack", front: "assets/products/pack-rb-unleashed/front.webp", base: "#543966", dims: [124, 210, 25] },
      desc: "Um booster selado de Unleashed, com 14 cartas." },
    { id: "pack-rb-spirit", game: "riftbound", cat: "pack", set: "Spiritforged", name: "Riftbound Spiritforged Booster Pack",
      kind: "Booster Pack", cards: 14, price: 5.9, stock: 24, art: { c1: "#1d1013", c2: "#5e1f26", c3: "#e9a07a", acc: "#f08a2e" },
      faces: { shape: "pack", front: "assets/products/pack-rb-spirit/front.webp", base: "#ad9f89", dims: [125, 210, 25] },
      desc: "Um booster selado de Spiritforged, com 14 cartas." },
    { id: "pack-rb-origins", game: "riftbound", cat: "pack", set: "Origins", name: "Riftbound Origins Booster Pack",
      kind: "Booster Pack", cards: 14, price: 5.5, stock: 24, art: { c1: "#0b1220", c2: "#233a5c", c3: "#e8b54a", acc: "#2fd3e0" },
      faces: { shape: "pack", front: "assets/products/pack-rb-origins/front.webp", base: "#79777d", dims: [124, 210, 25] },
      desc: "Um booster selado de Origins, com 14 cartas." },
    /* ---------------- MAGIC ---------------- */
    { id: "pack-mtg-strix-play", game: "mtg", cat: "pack", set: "Secrets of Strixhaven", name: "MTG Secrets of Strixhaven Play Booster",
      kind: "Play Booster", cards: 14, price: 5.9, stock: 45, art: { c1: "#10142e", c2: "#2b3a8a", c3: "#7fb2ff", acc: "#f3c06b" },
      faces: { shape: "pack", front: "assets/products/pack-mtg-strix-play/front.webp", base: "#2e2d4b", dims: [112, 210, 25] },
      desc: "Um booster selado de Secrets of Strixhaven, com 14 cartas." },
    { id: "pack-mtg-strix-coll", game: "mtg", cat: "pack", set: "Secrets of Strixhaven", name: "MTG Secrets of Strixhaven Collector Booster",
      kind: "Collector Booster", cards: 15, price: 34.9, stock: 8, art: { c1: "#0b0a14", c2: "#3a2a5e", c3: "#ffd36b", acc: "#ff9a3c" },
      faces: { shape: "pack", front: "assets/products/pack-mtg-strix-coll/front.webp", base: "#453e36", dims: [112, 210, 25] },
      desc: "Um booster selado de Secrets of Strixhaven, com 15 cartas." },
    { id: "pack-mtg-lorwyn-play", game: "mtg", cat: "pack", set: "Lorwyn Eclipsed", name: "MTG Lorwyn Eclipsed Play Booster",
      kind: "Play Booster", cards: 14, price: 5.9, stock: 40, art: { c1: "#0c1a10", c2: "#2f5a22", c3: "#c9f27a", acc: "#f3c06b" },
      faces: { shape: "pack", front: "assets/products/pack-mtg-lorwyn-play/front.webp", base: "#272939", dims: [117, 210, 25] },
      desc: "Um booster selado de Lorwyn Eclipsed, com 14 cartas." },
    { id: "pack-mtg-tla-play", game: "mtg", cat: "pack", set: "Avatar: The Last Airbender", name: "MTG Avatar: The Last Airbender Play Booster",
      kind: "Play Booster", cards: 14, price: 6.5, stock: 30, art: { c1: "#1a0d06", c2: "#7a2c10", c3: "#ffb347", acc: "#7fe3ff" },
      faces: { shape: "pack", front: "assets/products/pack-mtg-tla-play/front.webp", base: "#616d7a", dims: [117, 210, 25] },
      desc: "Um booster selado de Avatar: The Last Airbender, com 14 cartas." },
    { id: "pack-mtg-eoe-coll", game: "mtg", cat: "pack", set: "Edge of Eternities", name: "MTG Edge of Eternities Collector Booster",
      kind: "Collector Booster", cards: 15, price: 29.9, stock: 10, art: { c1: "#04060f", c2: "#14204a", c3: "#9b7bff", acc: "#5fe1ff" },
      faces: { shape: "pack", front: "assets/products/pack-mtg-eoe-coll/front.webp", base: "#433947", dims: [117, 210, 25] },
      desc: "Um booster selado de Edge of Eternities, com 15 cartas." },
    /* ---------------- POKÉMON ---------------- */
    { id: "pack-pkm-flowing", game: "pokemon", cat: "pack", set: "Flowing Fists", name: "Pokémon TCG Mega Evolution: Flowing Fists Booster Pack",
      kind: "Booster Pack", cards: 10, price: 5.9, stock: 72, badge: "preorder", release: "fev. 2027", art: { c1: "#06201f", c2: "#0f5f66", c3: "#3fd0d8", acc: "#ffd23f" },
      faces: { shape: "pack", front: "assets/products/pack-pkm-flowing/front.webp", base: "#67785b", dims: [115, 210, 25] },
      desc: "Pré-venda. Um booster selado de Flowing Fists, com 10 cartas." },
    { id: "pack-pkm-phantasmal", game: "pokemon", cat: "pack", set: "Phantasmal Flames", name: "Pokémon TCG Phantasmal Flames Booster Pack",
      kind: "Booster Pack", cards: 10, price: 8.9, stock: 24, art: { c1: "#1a0606", c2: "#8a1a12", c3: "#ff8a3d", acc: "#ffd23f" },
      faces: { shape: "pack", front: "assets/products/pack-pkm-phantasmal/front.webp", base: "#816b59", dims: [115, 210, 25] },
      desc: "Um booster selado de Phantasmal Flames, com 10 cartas." },
    { id: "pack-pkm-mega", game: "pokemon", cat: "pack", set: "Mega Evolution", name: "Pokémon TCG Mega Evolution Booster Pack",
      kind: "Booster Pack", cards: 10, price: 7.9, stock: 36, art: { c1: "#0b1f5c", c2: "#1f63e0", c3: "#7fe3ff", acc: "#ffd23f" },
      faces: { shape: "pack", front: "assets/products/pack-pkm-mega/front.webp", base: "#87765a", dims: [115, 210, 25] },
      desc: "Um booster selado de Mega Evolution, com 10 cartas." },
    { id: "pack-pkm-destined", game: "pokemon", cat: "pack", set: "Destined Rivals", name: "Pokémon TCG Destined Rivals Booster Pack",
      kind: "Booster Pack", cards: 10, price: 9.9, stock: 18, art: { c1: "#120612", c2: "#5a0f3a", c3: "#ff3d6e", acc: "#ffd23f" },
      faces: { shape: "pack", front: "assets/products/pack-pkm-destined/front.webp", base: "#5e2c33", dims: [115, 210, 25] },
      desc: "Um booster selado de Destined Rivals, com 10 cartas." },
    /* ---------------- ONE PIECE ---------------- */
    { id: "pack-op-18", game: "onepiece", cat: "pack", set: "The Dominance of God", name: "One Piece Card Game OP-18 The Dominance of God Booster Pack",
      kind: "Booster Pack", cards: 12, price: 5.9, stock: 48, art: { c1: "#1a0c10", c2: "#7a1524", c3: "#ff4a5e", acc: "#e8e4ee" },
      faces: { shape: "pack", front: "assets/products/pack-op-18/front.webp", base: "#8e777d", dims: [129, 210, 25] },
      desc: "Um booster selado de The Dominance of God, com 12 cartas." },
    { id: "pack-op-17", game: "onepiece", cat: "pack", set: "The World's Strongest Warriors", name: "One Piece Card Game OP-17 The World's Strongest Warriors Booster Pack",
      kind: "Booster Pack", cards: 12, price: 9.9, stock: 18, art: { c1: "#2a1c04", c2: "#a87a14", c3: "#ffcf3f", acc: "#ff5a3d" },
      faces: { shape: "pack", front: "assets/products/pack-op-17/front.webp", base: "#a28645", dims: [128, 210, 25] },
      desc: "Um booster selado de The World's Strongest Warriors, com 12 cartas." },
    { id: "pack-op-13", game: "onepiece", cat: "pack", set: "Carrying On His Will", name: "One Piece Card Game OP-13 Carrying On His Will Booster Pack",
      kind: "Booster Pack", cards: 12, price: 14.9, stock: 12, art: { c1: "#240406", c2: "#8f0f16", c3: "#ff3b3b", acc: "#ffc24a" },
      faces: { shape: "pack", front: "assets/products/pack-op-13/front.webp", base: "#9d4841", dims: [130, 210, 25] },
      desc: "Um booster selado de Carrying On His Will, com 12 cartas." },
    { id: "pack-op-eb05", game: "onepiece", cat: "pack", set: "Heroines Edition Vol.2", name: "One Piece Card Game EB-05 Heroines Edition Vol.2 Extra Booster Pack",
      kind: "Booster Pack", cards: 12, price: 9.9, stock: 20, art: { c1: "#33101f", c2: "#b04a78", c3: "#ff9fc8", acc: "#fff0a0" },
      faces: { shape: "pack", front: "assets/products/pack-op-eb05/front.webp", base: "#b893a6", dims: [129, 210, 25] },
      desc: "Um booster selado de Heroines Edition Vol.2, com 12 cartas." },
    /* ---------------- LORCANA ---------------- */
    { id: "pack-lor-inkdark", game: "lorcana", cat: "pack", set: "Into the Inkdark", name: "Disney Lorcana Into the Inkdark Booster Pack",
      kind: "Booster Pack", cards: 12, price: 6.5, stock: 48, badge: "preorder", release: "1.º trim. 2027", art: { c1: "#04161a", c2: "#0c4a52", c3: "#2fe0d0", acc: "#8f7aff" },
      faces: { shape: "pack", front: "assets/products/pack-lor-inkdark/front.webp", base: "#217379", dims: [123, 210, 25] },
      desc: "Pré-venda. Um booster selado de Into the Inkdark, com 12 cartas." },
    { id: "pack-lor-hyperia", game: "lorcana", cat: "pack", set: "Hyperia City", name: "Disney Lorcana Hyperia City Booster Pack",
      kind: "Booster Pack", cards: 12, price: 6.5, stock: 36, art: { c1: "#33200a", c2: "#b8862a", c3: "#ffd65a", acc: "#3fc8ff" },
      faces: { shape: "pack", front: "assets/products/pack-lor-hyperia/front.webp", base: "#a17482", dims: [123, 210, 25] },
      desc: "Um booster selado de Hyperia City, com 12 cartas." },
    { id: "pack-lor-vine", game: "lorcana", cat: "pack", set: "Attack of the Vine!", name: "Disney Lorcana Attack of the Vine! Booster Pack",
      kind: "Booster Pack", cards: 12, price: 7.9, stock: 24, art: { c1: "#0c0a24", c2: "#33246e", c3: "#8dff4a", acc: "#7fd8ff" },
      faces: { shape: "pack", front: "assets/products/pack-lor-vine/front.webp", base: "#54485f", dims: [123, 210, 25] },
      desc: "Um booster selado de Attack of the Vine!, com 12 cartas." },
    { id: "pack-lor-wilds", game: "lorcana", cat: "pack", set: "Wilds Unknown", name: "Disney Lorcana Wilds Unknown Booster Pack",
      kind: "Booster Pack", cards: 12, price: 6.5, stock: 30, art: { c1: "#33160a", c2: "#b85a14", c3: "#ffa83f", acc: "#8fdc6a" },
      faces: { shape: "pack", front: "assets/products/pack-lor-wilds/front.webp", base: "#ab814a", dims: [123, 210, 25] },
      desc: "Um booster selado de Wilds Unknown, com 12 cartas." },
    { id: "pack-lor-winterspell", game: "lorcana", cat: "pack", set: "Winterspell", name: "Disney Lorcana Winterspell Booster Pack",
      kind: "Booster Pack", cards: 12, price: 5.9, stock: 24, art: { c1: "#0a1c33", c2: "#3a7ab8", c3: "#9fdcff", acc: "#ff9fd8" },
      faces: { shape: "pack", front: "assets/products/pack-lor-winterspell/front.webp", base: "#7f94a6", dims: [116, 210, 25] },
      desc: "Um booster selado de Winterspell, com 12 cartas." },
  ],
};
