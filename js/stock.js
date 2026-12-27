/* ==========================================================================
   PRISMATIC GAMES - Live stock and prices (Supabase database)
   Empty url = not connected: the shop shows the numbers written in js/data.js.
   ========================================================================== */
window.STOCK = (() => {
  "use strict";

  // From Supabase → Project Settings → API Keys. Both are meant to be public; the database rules protect the data.
  // NEVER put a secret key (sb_secret_… or service_role) here: it would let anyone change everything.
  const url = "https://ieffueeqwdhjamnfdtyk.supabase.co";
  const key = "sb_publishable_SMnbQaWZE6hdsrJ6JU-dzw_k0CB6L9m";

  const ready = !!(url && key) && !/^sb_secret_/.test(key);

  /** All saved rows: [{ id, price, stock, visible, discount, updated_at }]. */
  async function load() {
    const res = await fetch(`${url}/rest/v1/inventory?select=*`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store",
    });
    if (!res.ok) throw new Error(`Stock: ${res.status}`);
    return res.json();
  }
  /** What the customer pays: the price less the discount, to the cent. */
  const final = (price, discount) => Math.round(Math.round(price * 100) * (100 - (discount || 0)) / 100) / 100;
  return { url, key, ready, load, final };
})();
