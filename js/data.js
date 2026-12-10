/* ==========================================================================
   PRISMATIC GAMES - Catalog data
   Edit this file to change products, prices, stock and events.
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

   PRODUCT PHOTOS (accessories, or any product you want shown flat, not 3D):
       img: "assets/products/mat-prism.webp"
   ========================================================================== */

window.STORE = {
  currency: "EUR",
  locale: "en-IE",
  freeShippingThreshold: 150,

  // Countdown banner - point it at your next big pre-order
  spotlight: {
    productId: "rb-legacy",
    date: "2027-02-12T00:00:00",
    kicker: "Pre-order window open",
    title: "Riftbound: Legacy",
    text: "Lock in launch-day booster displays at pre-order pricing. Price-drop guarantee until release.",
  },

  games: {
    riftbound: {
      name: "Riftbound",
      tagline: "League of Legends TCG",
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#e07dff" },
      emblem: "rune",
    },
    mtg: {
      name: "Magic: The Gathering",
      short: "Magic",
      tagline: "The original TCG",
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#2cff05", acc: "#2cff05" },
      emblem: "pentad",
    },
    pokemon: {
      name: "Pokémon TCG",
      short: "Pokémon",
      tagline: "Gotta crack 'em all",
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      emblem: "bolt",
    },
    universal: {
      name: "Universal",
      tagline: "Fits every game",
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      emblem: "star",
    },
  },

  categories: {
    booster:  { name: "Booster Boxes",        short: "Boosters" },
    bundle:   { name: "Bundles, ETBs & Decks", short: "Bundles & Decks" },
    playmat:  { name: "Playmats",             short: "Playmats" },
    sleeves:  { name: "Sleeves",              short: "Sleeves" },
    deckbox:  { name: "Deck Boxes",           short: "Deck Boxes" },
    binder:   { name: "Binders",              short: "Binders" },
    dice:     { name: "Dice & Counters",      short: "Dice & Counters" },
    storage:  { name: "Storage & Toploaders", short: "Storage" },
  },

  products: [
    /* ---------------- RIFTBOUND - booster displays ---------------- */
    { id: "rb-legacy", game: "riftbound", cat: "booster", set: "Legacy", name: "Riftbound Legacy Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 119.9, badge: "preorder", stock: 40, release: "Feb 2027",
      // 3D model built from official Legacy product photos
      faces: {
        front: "assets/products/rb-legacy/front.webp", left: "assets/products/rb-legacy/left.webp", right: "assets/products/rb-legacy/right.webp",
        top: "assets/products/rb-legacy/top.webp", header: "assets/products/rb-legacy/header.webp",
        base: "#242d42", dims: [200, 107, 138, 160],
      },
      art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      desc: "Pre-order Riftbound: Legacy. 24 sealed 14-card boosters straight from the distributor case." },
    { id: "rb-radiance", game: "riftbound", cat: "booster", set: "Radiance", name: "Riftbound Radiance Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 124.9, badge: "new", stock: 30,
      faces: {
        front: "assets/products/rb-radiance/front.webp", left: "assets/products/rb-radiance/left.webp", right: "assets/products/rb-radiance/right.webp",
        top: "assets/products/rb-radiance/top.webp", back: "assets/products/rb-radiance/back.webp", header: "assets/products/rb-radiance/header.webp",
        base: "#d6e6f4", dims: [200, 107, 138, 160],
      },
      art: { c1: "#0d1a2e", c2: "#3a6ea8", c3: "#bfe3ff", acc: "#ff7ad9" },
      desc: "The fifth Riftbound set puts Ekko, Evelynn, Seraphine and more in the spotlight. 180 cards with over 60 Showcase variants. 24 packs per display." },
    { id: "rb-vendetta", game: "riftbound", cat: "booster", set: "Vendetta", name: "Riftbound Vendetta Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 119.9, badge: "hot", stock: 14,
      faces: {
        front: "assets/products/rb-vendetta/front.webp", left: "assets/products/rb-vendetta/left.webp", right: "assets/products/rb-vendetta/right.webp",
        top: "assets/products/rb-vendetta/top.webp", back: "assets/products/rb-vendetta/back.webp", header: "assets/products/rb-vendetta/header.webp",
        base: "#b2143e", dims: [200, 107, 138, 160],
      },
      art: { c1: "#1f0710", c2: "#8a0f33", c3: "#ff4f7b", acc: "#3ddc84" },
      desc: "The fourth Riftbound set. A pool of 160+ cards with more than 50 Showcase cards. 24 sealed packs per display." },
    { id: "rb-unleashed", game: "riftbound", cat: "booster", set: "Unleashed", name: "Riftbound Unleashed Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 119.9, stock: 18,
      faces: {
        front: "assets/products/rb-unleashed/front.webp", left: "assets/products/rb-unleashed/left.webp", right: "assets/products/rb-unleashed/right.webp",
        top: "assets/products/rb-unleashed/top.webp", back: "assets/products/rb-unleashed/back.webp", header: "assets/products/rb-unleashed/header.webp",
        base: "#68368a", dims: [200, 107, 138, 160],
      },
      art: { c1: "#140a2a", c2: "#4b2290", c3: "#b48cff", acc: "#ff5fa8" },
      desc: "The third Riftbound set. Over 220 cards and 30+ alt-arts with new Legends and mechanics. 24 sealed packs per display." },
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
      desc: "The second Riftbound set. 24 booster packs, perfect for draft pods or chasing overnumbered champions." },
    { id: "rb-origins", game: "riftbound", cat: "booster", set: "Origins", name: "Riftbound Origins Booster Display",
      kind: "Booster Display", packs: 24, cards: 14, price: 109.9, compare: 124.9, badge: "sale", stock: 22,
      // Riot only shows Origins from the front: its sides and back are built from the front art
      faces: {
        front: "assets/products/rb-origins/front.webp", left: "assets/products/rb-origins/left.webp", right: "assets/products/rb-origins/right.webp",
        top: "assets/products/rb-origins/top.webp", back: "assets/products/rb-origins/back.webp", header: "assets/products/rb-origins/header.webp",
        base: "#212f3f", dims: [200, 107, 138, 160],
      },
      art: { c1: "#0b1220", c2: "#233a5c", c3: "#e8b54a", acc: "#2fd3e0" },
      desc: "Where it all began. The debut Riftbound set, with 24 sealed packs of Runeterra's finest." },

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
      desc: "30 Play Boosters, built for drafting and opening alike. Back to the halls of Strixhaven." },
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
      desc: "12 Collector Boosters loaded with foils, borderless treatments and serialised chase cards." },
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
      desc: "Return to the twilight plane. 30 Play Boosters per box." },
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
      desc: "Universes Beyond meets the four nations. 30 Play Boosters." },
    { id: "mtg-eoe-coll", game: "mtg", cat: "booster", set: "Edge of Eternities", name: "MTG Edge of Eternities Collector Booster Box",
      kind: "Collector Booster Box", packs: 12, cards: 15, price: 289.9, compare: 319.9, badge: "sale", stock: 6,
      // 3D model unwrapped from Wizards' official WPN product shots
      faces: {
        front: "assets/products/mtg-eoe-collector/front.webp", left: "assets/products/mtg-eoe-collector/left.webp", right: "assets/products/mtg-eoe-collector/right.webp",
        top: "assets/products/mtg-eoe-collector/top.webp",
        header: "assets/products/mtg-eoe-collector/header.webp",
        base: "#c8d232", dims: [200, 180, 107, 46],
      },
      render: "assets/products/mtg-eoe-collector.webp",   // thumbnail
      art: { c1: "#04060f", c2: "#14204a", c3: "#9b7bff", acc: "#5fe1ff" },
      desc: "Sci-fi Magic at its shiniest: 12 Collector Boosters." },

    /* ---------------- POKÉMON - booster boxes ---------------- */
    { id: "pkm-next", game: "pokemon", cat: "booster", set: "Mega Evolution: Next Set", name: "Pokémon TCG Mega Evolution Next Set Booster Box",
      kind: "Booster Box", packs: 36, cards: 10, price: 164.9, badge: "preorder", stock: 50, release: "Jan 2027",
      art: { c1: "#1b0b3a", c2: "#6a1fb8", c3: "#ff7ad9", acc: "#ffd23f" },
      desc: "Reserve your box for the next Mega Evolution expansion. 36 booster packs, limit 3 per customer." },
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
      desc: "36 booster packs of Mega Evolution firepower." },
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
      desc: "The start of a brand-new era. 36 booster packs." },
    { id: "pkm-destined", game: "pokemon", cat: "booster", set: "Destined Rivals", name: "Pokémon TCG Destined Rivals Booster Box",
      kind: "Booster Box", packs: 36, cards: 10, price: 189.9, stock: 3,
      art: { c1: "#120612", c2: "#5a0f3a", c3: "#ff3d6e", acc: "#ffd23f" },
      desc: "Team Rocket returns. Highly sought-after, with 36 booster packs." },

    /* ---------------- BUNDLES, ETBs & DECKS ---------------- */
    { id: "rb-proving", game: "riftbound", cat: "bundle", set: "Proving Grounds", name: "Riftbound Proving Grounds Box",
      kind: "Starter Box", price: 39.9, badge: "new", stock: 30, dims: [200, 150, 70],
      art: { c1: "#071a33", c2: "#16507e", c3: "#e8b54a", acc: "#2fd3e0" },
      desc: "Four ready-to-play decks plus tokens. The easiest way to learn Riftbound with friends." },
    { id: "rb-champ", game: "riftbound", cat: "bundle", set: "Champion Deck", name: "Riftbound Champion Deck",
      kind: "Champion Deck", price: 24.9, stock: 45, dims: [120, 170, 60],
      art: { c1: "#2a0b0b", c2: "#7a1f2a", c3: "#ff6a6a", acc: "#e8b54a" },
      desc: "A tournament-ready preconstructed deck built around a single champion." },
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
      desc: "9 Play Boosters, a foil promo, 30 foil + 30 non-foil basics, spindown and storage box." },
    { id: "mtg-commander", game: "mtg", cat: "bundle", set: "Commander", name: "MTG Commander Deck",
      kind: "Commander Deck", price: 49.9, stock: 14, dims: [130, 170, 80],
      art: { c1: "#140b07", c2: "#5b2312", c3: "#ff7a3d", acc: "#f3c06b" },
      desc: "A 100-card ready-to-play Commander deck with foil commander and collector booster sample." },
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
      desc: "9 booster packs, full-art promo, 65 sleeves, energy cards, dice and condition markers." },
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
      desc: "6 booster packs in a display-ready bundle." },

    /* ---------------- PLAYMATS ---------------- */
    { id: "mat-rb-nexus", game: "riftbound", cat: "playmat", name: "Riftbound Battlefield Zones Playmat", kind: "Playmat · 61×35cm",
      price: 29.9, badge: "new", stock: 20, art: { c1: "#071a33", c2: "#0f4c7a", c3: "#2fd3e0", acc: "#e8b54a" }, zones: "riftbound",
      desc: "Stitched-edge playmat with printed Base, Battlefield and Rune zones for Riftbound." },
    { id: "mat-prism", game: "universal", cat: "playmat", name: "Prismatic Holo Stitched Playmat", kind: "Playmat · 61×35cm",
      price: 34.9, badge: "hot", stock: 35, art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      desc: "Our house playmat. Prismatic artwork, anti-slip rubber base, smooth-glide cloth surface." },
    { id: "mat-mtg", game: "mtg", cat: "playmat", name: "Mana Forge Playmat", kind: "Playmat · 61×35cm",
      price: 24.9, stock: 18, art: { c1: "#140b07", c2: "#5b2312", c3: "#ff7a3d", acc: "#f3c06b" }, zones: "mtg",
      desc: "Molten-forge artwork with subtle zone markings for library, graveyard and exile." },
    { id: "mat-pkm", game: "pokemon", cat: "playmat", name: "Thunder Stadium Playmat", kind: "Playmat · 61×35cm",
      price: 24.9, stock: 16, art: { c1: "#0b1f5c", c2: "#1f63e0", c3: "#ffd23f", acc: "#ff4d6d" }, zones: "pokemon",
      desc: "Bright stadium artwork with Active, Bench and Prize zones." },

    /* ---------------- SLEEVES ---------------- */
    { id: "slv-matte-black", game: "universal", cat: "sleeves", name: "Jet Black Matte Sleeves (100)", kind: "Standard · 66×91mm",
      price: 11.9, stock: 120, art: { c1: "#0c0c10", c2: "#22222c", c3: "#55556a", acc: "#9a9ab0" },
      desc: "Tournament-legal matte sleeves with smooth shuffle and a dual-layer opaque core." },
    { id: "slv-prism", game: "universal", cat: "sleeves", name: "Prismatic Holo Sleeves (100)", kind: "Standard · 66×91mm",
      price: 14.9, badge: "hot", stock: 80, art: { c1: "#bf00ff", c2: "#5c007a", c3: "#2cff05", acc: "#eaffe3" },
      desc: "Our signature holo-foil back. Shuffles like butter, flashes like a chase rare." },
    { id: "slv-rb", game: "riftbound", cat: "sleeves", name: "Riftbound Rune Art Sleeves (70)", kind: "Standard · 66×91mm",
      price: 12.9, badge: "new", stock: 60, art: { c1: "#071a33", c2: "#0f4c7a", c3: "#2fd3e0", acc: "#e8b54a" },
      desc: "Art sleeves sized for a full Riftbound main deck plus runes." },
    { id: "slv-inner", game: "universal", cat: "sleeves", name: "Perfect Fit Inner Sleeves (100)", kind: "Inner · 64×89mm",
      price: 6.9, stock: 200, art: { c1: "#d9f3ff", c2: "#b5d8ee", c3: "#ffffff", acc: "#8fb7d1" },
      desc: "Crystal-clear inner sleeves for double-sleeving your high-value cards." },

    /* ---------------- DECK BOXES ---------------- */
    { id: "dbx-100", game: "universal", cat: "deckbox", name: "Vault 100+ Deck Box", kind: "Holds 100 double-sleeved",
      price: 19.9, stock: 40, dims: [92, 128, 82], art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      desc: "Magnetic-closure deck box with a dice tray drawer. Fits 100 double-sleeved cards." },
    { id: "dbx-rb", game: "riftbound", cat: "deckbox", name: "Riftbound Rune Deck Box", kind: "Holds 80 sleeved",
      price: 17.9, badge: "new", stock: 22, dims: [92, 128, 72], art: { c1: "#071a33", c2: "#0f4c7a", c3: "#2fd3e0", acc: "#e8b54a" },
      desc: "Separate compartment for your rune deck and champion legend." },
    { id: "dbx-cmd", game: "mtg", cat: "deckbox", name: "Commander Flip Deck Case", kind: "Holds 133 sleeved",
      price: 24.9, stock: 15, dims: [100, 130, 96], art: { c1: "#1a0d06", c2: "#4a1d0c", c3: "#ff7a3d", acc: "#f3c06b" },
      desc: "Leather-feel commander case with a display window for your general." },

    /* ---------------- BINDERS ---------------- */
    { id: "bnd-9", game: "universal", cat: "binder", name: "Prismatic Zip 9-Pocket Binder", kind: "360 cards · side-loading",
      price: 29.9, badge: "hot", stock: 30, art: { c1: "#000000", c2: "#2d2d2d", c3: "#bf00ff", acc: "#2cff05" },
      desc: "Zippered, side-loading pockets and a padded cover. Keeps your collection mint." },
    { id: "bnd-4", game: "pokemon", cat: "binder", name: "Trainer 4-Pocket Binder", kind: "160 cards · side-loading",
      price: 19.9, stock: 25, art: { c1: "#0b1f5c", c2: "#1f63e0", c3: "#ffd23f", acc: "#ff4d6d" },
      desc: "Compact binder for your trade stack or set progress." },

    /* ---------------- DICE & COUNTERS ---------------- */
    { id: "dice-prism", game: "universal", cat: "dice", name: "Prismatic Dice Set (7)", kind: "Resin · holo inclusions",
      price: 12.9, stock: 50, art: { c1: "#bf00ff", c2: "#5c007a", c3: "#2cff05", acc: "#eaffe3" },
      desc: "Seven-piece polyhedral set with holo-flake inclusions." },
    { id: "dice-rb", game: "riftbound", cat: "dice", name: "Riftbound Counter & Token Kit", kind: "Acrylic tokens + dice",
      price: 14.9, badge: "new", stock: 35, art: { c1: "#071a33", c2: "#0f4c7a", c3: "#2fd3e0", acc: "#e8b54a" },
      desc: "Buff, might and point tracker tokens for Riftbound." },
    { id: "dice-spin", game: "mtg", cat: "dice", name: "Life Counter Spindown d20", kind: "Metal · 22mm",
      price: 9.9, stock: 60, art: { c1: "#140b07", c2: "#5b2312", c3: "#ff7a3d", acc: "#f3c06b" },
      desc: "Weighty metal spindown life counter." },

    /* ---------------- STORAGE ---------------- */
    { id: "sto-top", game: "universal", cat: "storage", name: "Toploaders 35pt (25)", kind: "Rigid · 3×4in",
      price: 4.9, stock: 300, art: { c1: "#d9f3ff", c2: "#a8cfe6", c3: "#ffffff", acc: "#8fb7d1" },
      desc: "Rigid toploaders for pulls worth protecting." },
    { id: "sto-mag", game: "universal", cat: "storage", name: "Magnetic One-Touch 35pt (5)", kind: "UV-protected",
      price: 12.9, stock: 90, art: { c1: "#e9f6ff", c2: "#bcdcef", c3: "#ffffff", acc: "#19e3ff" },
      desc: "UV-resistant magnetic holders for display-grade cards." },
    { id: "sto-crate", game: "universal", cat: "storage", name: "Bulk Storage Box (1000)", kind: "Holds 1000 cards",
      price: 7.9, stock: 70, dims: [170, 80, 80], art: { c1: "#1e1a2b", c2: "#2f2a42", c3: "#ff9a3c", acc: "#ffe14a" },
      desc: "Sturdy two-row storage box for bulk." },
  ],

  events: [
    { day: "Mon", time: "19:00", game: "riftbound", title: "Riftbound Constructed Night", fee: 8, seats: 32 },
    { day: "Wed", time: "19:00", game: "pokemon",   title: "Pokémon League & Trade Night", fee: 0, seats: 40 },
    { day: "Fri", time: "19:30", game: "mtg",       title: "Friday Night Magic Draft", fee: 15, seats: 24 },
    { day: "Sat", time: "14:00", game: "riftbound", title: "Riftbound Booster Draft", fee: 25, seats: 24 },
    { day: "Sun", time: "13:00", game: "mtg",       title: "Commander Sunday", fee: 5, seats: 48 },
  ],
};
