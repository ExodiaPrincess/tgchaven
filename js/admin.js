/* ==========================================================================
   PRISMATIC GAMES - Private stock page (admin.html)
   The database decides who may save (see supabase/setup.sql); this page is only the form.
   ========================================================================== */
(() => {
  "use strict";
  const S = window.STORE, DB = window.STOCK;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const LOW = 5, KEY = "pg-admin";

  /* ---------------------------------------------------------------- session */
  let session = null;
  try { session = JSON.parse(localStorage.getItem(KEY)); } catch { /* no saved login */ }
  function keep(s) {
    session = s && { access: s.access_token, refresh: s.refresh_token, until: Date.now() + (s.expires_in - 60) * 1000 };
    try { session ? localStorage.setItem(KEY, JSON.stringify(session)) : localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
  }
  class Expired extends Error {}

  const send = (path, { token, ...o } = {}) => fetch(DB.url + path, {
    ...o, cache: "no-store",
    headers: { apikey: DB.key, Authorization: `Bearer ${token || DB.key}`, "Content-Type": "application/json", ...o.headers },
  });
  let renewing = null;
  const renew = () => (renewing = renewing || (async () => {
    const r = await send("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: session.refresh }) });
    if (r.status >= 500 || r.status === 429) throw new Error("busy");      // the service's problem: keep the login
    if (!r.ok) { keep(null); throw new Expired(); }
    keep(await r.json());
  })().finally(() => { renewing = null; }));
  /** A request made as the person logged in; renews the login when it runs out. */
  async function asMe(path, o) {
    if (!session) throw new Expired();
    if (Date.now() > session.until) await renew();
    let r = await send(path, { ...o, token: session.access });
    if (r.status === 401) { await renew(); r = await send(path, { ...o, token: session.access }); }
    if (r.status === 401) { keep(null); throw new Expired(); }
    return r;
  }

  /* ---------------------------------------------------------------- products */
  const saved = {};      // id → what the database has
  const draft = {};      // id → { price, stock, visible } as typed, only for changed rows
  const items = S.products.map((p) => ({ p, find: plain([p.name, p.set, p.kind, S.games[p.game].name, S.categories[p.cat].name].join(" ")) }));
  let discounts = true;  // false until supabase/descontos.sql has been run
  const MAX_OFF = 90;
  const base = (p) => saved[p.id] || { price: p.price, stock: p.stock, visible: true, discount: 0 };
  const now = (p) => draft[p.id] || base(p);
  const priceText = (n) => Number(n).toFixed(2).replace(".", ",");
  /** "119,90", "119.9" and "1.119,90" are all fine; anything unclear is refused. */
  function readPrice(t) {
    let s = String(t).replace(/[\s€]/g, "");
    if (s.includes(",")) s = s.replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
    const n = /^\d+(\.\d{1,2})?$/.test(s) ? Number(s) : NaN;
    return n > 0 && n < 1000000 ? n : null;
  }
  const readStock = (t) => (/^\d{1,5}$/.test(String(t).trim()) ? Number(t) : null);
  const readOff = (t) => { const s = String(t).replace(/[\s%]/g, "") || "0"; return /^\d{1,2}$/.test(s) && Number(s) <= MAX_OFF ? Number(s) : null; };
  const valid = (d) => readPrice(d.price) !== null && readStock(d.stock) !== null && readOff(d.discount) !== null;
  const offText = (d) => {
    const n = typeof d.price === "number" ? d.price : readPrice(d.price), off = readOff(d.discount);
    return off === null ? `De 0 a ${MAX_OFF}` : n && off ? `Fica a ${priceText(DB.final(n, off))} €` : "";
  };

  const FILTERS = [
    ["all", "Todos", () => true],
    ["todo", "Por confirmar", (p) => !saved[p.id]],
    ["low", "Stock baixo", (p) => base(p).stock > 0 && base(p).stock <= LOW],
    ["out", "Esgotados", (p) => base(p).stock === 0],
    ["sale", "Em promoção", (p) => base(p).discount > 0],
    ["off", "Escondidos", (p) => !base(p).visible],
  ];
  const view = { q: "", game: "", filter: "all" };

  function rowHTML(p) {
    const d = now(p), pic = p.render || (p.faces && p.faces.front) || p.img;
    const tag = !saved[p.id] ? `<b class="ad-tag">Por confirmar</b>` : "";
    return `<article class="ad-row" data-id="${esc(p.id)}">
      <img src="${esc(pic)}" alt="" loading="lazy" width="56" height="56" />
      <div class="ad-row__name"><h2>${esc(p.name)}</h2><p>${esc(S.games[p.game].short || S.games[p.game].name)} · ${esc(p.kind)}${p.badge === "preorder" ? " · Pré-venda" : ""} ${tag}</p></div>
      <label class="ad-field ad-price">Preço (€)<input class="ad-input" data-f="price" inputmode="decimal" autocomplete="off" value="${esc(typeof d.price === "number" ? priceText(d.price) : d.price)}" /></label>
      <div class="ad-field ad-stock"><span id="s-${esc(p.id)}">Stock</span><div class="ad-step">
        <button type="button" data-step="-1" aria-label="Menos um">−</button>
        <input class="ad-input" data-f="stock" inputmode="numeric" autocomplete="off" aria-labelledby="s-${esc(p.id)}" value="${esc(d.stock)}" />
        <button type="button" data-step="1" aria-label="Mais um">+</button></div></div>
      ${discounts ? `<label class="ad-field ad-off">Desconto (%)<input class="ad-input" data-f="discount" inputmode="numeric" autocomplete="off" placeholder="0" value="${esc(d.discount || "")}" /><small data-final></small></label>` : ""}
      <label class="ad-check"><input type="checkbox" data-f="visible"${d.visible ? " checked" : ""} /> Na loja</label>
      ${saved[p.id] ? "" : `<button type="button" class="ad-link" data-confirm>Está certo</button>`}
    </article>`;
  }
  function paintRow(el) {
    const d = draft[el.dataset.id];
    el.classList.toggle("is-changed", !!d);
    el.querySelector('[data-f="price"]').setAttribute("aria-invalid", !!d && readPrice(d.price) === null);
    el.querySelector('[data-f="stock"]').setAttribute("aria-invalid", !!d && readStock(d.stock) === null);
    const off = el.querySelector('[data-f="discount"]');
    if (off) {
      const p = S.products.find((x) => x.id === el.dataset.id);
      off.setAttribute("aria-invalid", !!d && readOff(d.discount) === null);
      el.querySelector("[data-final]").textContent = offText(now(p));
    }
    const ok = el.querySelector("[data-confirm]");
    if (ok) ok.hidden = !!d;
  }
  /** The products on screen: search, game and filter together. */
  function listed() {
    const terms = plain(view.q).split(/\s+/).filter(Boolean);
    const test = FILTERS.find((f) => f[0] === view.filter)[2];
    return items.filter(({ p, find }) => (!view.game || p.game === view.game) && test(p) && terms.every((t) => find.includes(t))).map((i) => i.p);
  }
  function render() {
    const list = listed(), sure = list.filter((p) => saved[p.id]).length;
    $("#bulk").hidden = !discounts || !list.length;
    $("#noDiscounts").hidden = discounts;
    $("#bulkGo").textContent = sure === 1 ? "Aplicar a 1 produto" : `Aplicar a ${sure} produtos`;
    $("#bulkGo").disabled = !sure;
    $("#bulkNote").textContent = sure < list.length ? `${list.length - sure} desta lista ${list.length - sure === 1 ? "fica" : "ficam"} de fora: confirma primeiro o preço.` : "";
    $("#filters").innerHTML = FILTERS.map(([k, l, f]) => `<button class="chip${k === view.filter ? " is-active" : ""}" data-filter="${k}" aria-pressed="${k === view.filter}">${l} <small>${S.products.filter(f).length}</small></button>`).join("");
    $("#rows").innerHTML = list.map(rowHTML).join("") || `<p class="empty">Nenhum produto encontrado.</p>`;
    document.querySelectorAll(".ad-row").forEach(paintRow);
    const todo = S.products.filter((p) => !saved[p.id]).length;
    $("#intro").textContent = todo
      ? `${todo} de ${S.products.length} produtos ainda têm números de exemplo. Corrige-os ou carrega em “Está certo” e depois em “Guardar”.`
      : "As alterações aparecem na loja assim que carregas em “Guardar”.";
    bar();
  }
  function bar() {
    const all = Object.values(draft), bad = all.filter((d) => !valid(d)).length;
    $("#saveBar").hidden = !all.length;
    $("#saveText").textContent = bad ? `${bad} ${bad === 1 ? "produto tem um número inválido" : "produtos têm números inválidos"}` : `${all.length} ${all.length === 1 ? "alteração" : "alterações"} por guardar`;
    $("#save").disabled = !!bad || saving;
  }
  function change(el, field, value, force) {
    const p = S.products.find((x) => x.id === el.dataset.id), b = base(p);
    const d = { ...now(p), ...(field && { [field]: value }) };
    const same = readPrice(d.price) === Number(b.price) && readStock(d.stock) === b.stock && d.visible === b.visible && readOff(d.discount) === (b.discount || 0);
    if (same && !force) delete draft[p.id]; else draft[p.id] = d;
    paintRow(el); bar();
  }

  let noteTimer;
  function note(text, bad) {
    const n = $("#note");
    n.textContent = text; n.hidden = false; n.classList.toggle("is-bad", !!bad);
    clearTimeout(noteTimer); noteTimer = setTimeout(() => { n.hidden = true; }, bad ? 9000 : 3500);
  }

  /* ---------------------------------------------------------------- screens */
  function show(id) {
    ["setup", "login", "panel"].forEach((x) => { $(`#${x}`).hidden = x !== id; });
    $("#logout").hidden = id !== "panel";
    if (id !== "panel") $("#saveBar").hidden = true;
    else bar();
  }
  function loginError(text) { $("#loginError").textContent = text; $("#loginError").hidden = !text; }
  /** Login ran out: typed changes stay in memory and are still there after logging in again. */
  function failed(e, doing) {
    if (e instanceof Expired) { show("login"); loginError("A sessão terminou. Entra outra vez para continuares."); }
    else note(`Não foi possível ${doing}. Verifica a ligação à internet e tenta outra vez.`, true);
  }
  const fromDB = (r) => ({ price: Number(r.price), stock: r.stock, visible: r.visible, discount: r.discount || 0 });
  async function refresh() {
    const [rows, probe] = await Promise.all([DB.load(), send("/rest/v1/inventory?select=discount&limit=1")]);
    if (probe.status < 500) discounts = probe.ok;
    Object.keys(saved).forEach((k) => delete saved[k]);
    rows.forEach((r) => { saved[r.id] = fromDB(r); });
  }
  async function start() {
    const r = await asMe("/rest/v1/admins?select=user_id");
    if (!r.ok) throw new Error(r.status);
    if (!(await r.json()).length) { keep(null); show("login"); loginError("Esta conta não tem acesso ao stock."); return; }
    await refresh();
    show("panel"); render();
  }

  $("#login").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, btn = f.querySelector("button");
    loginError(""); btn.disabled = true;
    try {
      const r = await send("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email: f.email.value.trim(), password: f.password.value }) });
      if (r.status === 429) loginError("Demasiadas tentativas. Espera uns minutos.");
      else if (r.status >= 500) loginError("O serviço não está a responder. Tenta daqui a pouco.");
      else if (!r.ok) loginError("Email ou palavra-passe errados.");
      else { keep(await r.json()); f.password.value = ""; await start(); }
    } catch { loginError("Não foi possível entrar. Verifica a ligação à internet."); }
    btn.disabled = false;
  });
  $("#logout").addEventListener("click", async () => {
    if (Object.keys(draft).length && !confirm("Tens alterações por guardar. Sair mesmo assim?")) return;
    try { await asMe("/auth/v1/logout?scope=local", { method: "POST" }); } catch { /* logged out here either way */ }
    keep(null); Object.keys(draft).forEach((k) => delete draft[k]);
    loginError(""); show("login");
  });

  let saving = false;
  $("#save").addEventListener("click", async () => {
    const sent = { ...draft };
    const rows = Object.entries(sent).map(([id, d]) => ({ id, price: readPrice(d.price), stock: readStock(d.stock), visible: d.visible, ...(discounts && { discount: readOff(d.discount) }) }));
    saving = true; bar();
    try {
      const r = await asMe("/rest/v1/inventory?on_conflict=id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=representation" }, body: JSON.stringify(rows) });
      if (r.status === 403) { note("Esta conta não tem autorização para alterar o stock.", true); return; }
      if (!r.ok) throw new Error(r.status);
      const back = await r.json();
      back.forEach((x) => {
        saved[x.id] = fromDB(x);
        if (draft[x.id] === sent[x.id]) delete draft[x.id];      // typed again while saving: keep it
      });
      render();
      note(`Guardado. ${back.length === 1 ? "O produto já está atualizado" : `${back.length} produtos já estão atualizados`} na loja.`);
    } catch (e) { failed(e, "guardar"); } finally { saving = false; if (!$("#panel").hidden) bar(); }
  });
  // the same discount for every confirmed product on screen; nothing changes in the shop until "Guardar"
  $("#bulk").addEventListener("submit", (e) => {
    e.preventDefault();
    const off = $("#bulkOff").value.trim() ? readOff($("#bulkOff").value) : null;
    if (off === null) { note(`Escreve um desconto entre 0 e ${MAX_OFF}. Usa 0 para tirar o desconto.`, true); $("#bulkOff").focus(); return; }
    listed().filter((p) => saved[p.id]).forEach((p) => {
      const d = { ...now(p), discount: off }, b = base(p);
      if (readPrice(d.price) === b.price && readStock(d.stock) === b.stock && d.visible === b.visible && off === b.discount) delete draft[p.id];
      else draft[p.id] = d;
    });
    $("#bulkOff").value = "";
    render();
    note(Object.keys(draft).length ? "Vê os preços finais e carrega em “Guardar”." : "Estes produtos já têm esse desconto.");
  });
  $("#undo").addEventListener("click", () => { Object.keys(draft).forEach((k) => delete draft[k]); render(); });

  $("#rows").addEventListener("input", (e) => {
    const f = e.target.dataset.f;
    if (f) change(e.target.closest(".ad-row"), f, f === "visible" ? e.target.checked : e.target.value);
  });
  $("#rows").addEventListener("click", (e) => {
    const b = e.target.closest("button"), row = e.target.closest(".ad-row");
    if (!b || !row) return;
    if ("confirm" in b.dataset) { change(row, null, null, true); return; }
    const box = row.querySelector('[data-f="stock"]');
    box.value = Math.min(99999, Math.max(0, (readStock(box.value) || 0) + Number(b.dataset.step)));
    change(row, "stock", box.value);
  });
  $("#filters").addEventListener("click", (e) => { const b = e.target.closest("[data-filter]"); if (b) { view.filter = b.dataset.filter; render(); } });
  $("#q").addEventListener("input", (e) => { view.q = e.target.value; render(); });
  $("#game").innerHTML = `<option value="">Todos os jogos</option>` + Object.entries(S.games).map(([k, g]) => `<option value="${esc(k)}">${esc(g.short || g.name)}</option>`).join("");
  $("#game").addEventListener("change", (e) => { view.game = e.target.value; render(); });
  addEventListener("beforeunload", (e) => { if (Object.keys(draft).length) e.preventDefault(); });
  // back on this tab with nothing half-typed: fetch what may have changed on another device
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !$("#panel").hidden && !Object.keys(draft).length) refresh().then(render).catch(() => {});
  });

  if (!DB.ready) show("setup");
  else if (!session) show("login");
  else start().catch((e) => { show("login"); if (e instanceof Expired) failed(e); else loginError("Não foi possível abrir o stock. Verifica a ligação e atualiza a página."); });
})();
