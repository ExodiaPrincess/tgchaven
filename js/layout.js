/* ==========================================================================
   PRISMATIC GAMES - Parts shared by every page
   Change the announcement bar, header, menu links, footer or cart drawer here
   once and every page follows. Each page prints a part where it belongs with
     <script>LAYOUT.print("header")</script>
   ========================================================================== */
window.LAYOUT = {
  /* ---------------------------------------- announcement bar + header */
  header: `
  <!-- ============ Announcement bar ============ -->
  <div class="announce" aria-label="Avisos da loja">
    <div class="announce__track">
      <span>✦ Envio grátis com seguimento acima de 150 €</span>
      <span>✦ Todas as booster boxes seguem seladas de fábrica, em caixa reforçada</span>
      <span>✦ Pré-vendas com garantia de descida de preço</span>
      <span>✦ Envio grátis com seguimento acima de 150 €</span>
      <span>✦ Todas as booster boxes seguem seladas de fábrica, em caixa reforçada</span>
      <span>✦ Pré-vendas com garantia de descida de preço</span>
      <span>✦ Envio grátis com seguimento acima de 150 €</span>
      <span>✦ Todas as booster boxes seguem seladas de fábrica, em caixa reforçada</span>
      <span>✦ Pré-vendas com garantia de descida de preço</span>
      <span>✦ Envio grátis com seguimento acima de 150 €</span>
      <span>✦ Todas as booster boxes seguem seladas de fábrica, em caixa reforçada</span>
      <span>✦ Pré-vendas com garantia de descida de preço</span>
    </div>
  </div>

  <!-- ============ Header ============ -->
  <header class="header" id="top">
    <div class="header__inner">
      <button class="icon-btn header__burger" aria-label="Abrir menu" data-open="mobile-nav">
        <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
      </button>

      <a href="index.html" class="header__logo" aria-label="Página inicial da Prismatic Games">
        <img src="assets/logo.webp" alt="Prismatic Games" width="1451" height="750" />
      </a>

      <nav class="nav" aria-label="Principal">
        <div class="nav__item has-mega">
          <button class="nav__link">Loja <svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
          <div class="mega" id="mega"></div>
        </div>
        <a class="nav__link" href="riftbound.html">Riftbound</a>
        <a class="nav__link" href="magic.html">Magic</a>
        <a class="nav__link" href="pokemon.html">Pokémon</a>
        <a class="nav__link" href="one-piece.html">One Piece</a>
        <a class="nav__link" href="lorcana.html">Lorcana</a>
        <a class="nav__link" href="accessories.html">Acessórios</a>
        <a class="nav__link nav__link--hot" href="index.html#preorders">Pré-vendas</a>
      </nav>

      <div class="header__actions">
        <button class="icon-btn" aria-label="Pesquisar" data-open="search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        </button>
        <a class="icon-btn hide-sm" href="#account" aria-label="Conta">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>
        </a>
        <button class="icon-btn cart-btn" aria-label="Abrir carrinho" data-open="cart">
          <svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.1a2 2 0 0 1-2 1.9H8.2a2 2 0 0 1-2-1.9L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="cart-count" id="cartCount">0</span>
        </button>
      </div>
    </div>
  </header>

  <!-- ============ Search bar ============ -->
  <div class="finder">
    <form class="finder__inner" id="finder" action="shop.html" role="search">
      <div class="finder__field">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <label class="sr-only" for="finderInput">Pesquisar produtos</label>
        <input id="finderInput" name="q" type="search" placeholder="Pesquisar produtos" autocomplete="off" />
        <button class="finder__go" type="submit">Pesquisar</button>
      </div>
    </form>
    <div class="finder__drop" id="finderDrop" hidden></div>
  </div>`,

  /* ---------------------------------------- store promises + newsletter */
  promises: `
    <!-- ============ Trust strip ============ -->
    <section class="container trust">
      <div><svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg><strong>Selado e autêntico</strong><span>Apenas de distribuidores oficiais</span></div>
      <div><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg><strong>Envio em 24h</strong><span>Com seguimento, seguro e caixa dupla</span></div>
      <div><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg><strong>Garantia de descida de preço</strong><span>Se a pré-venda ficar mais barata, devolvemos a diferença</span></div>
      <div><svg viewBox="0 0 24 24"><path d="M21 12c0 4.4-4 8-9 8-1.4 0-2.8-.3-4-.8L3 20l1.3-3.9C3.5 14.9 3 13.5 3 12c0-4.4 4-8 9-8s9 3.6 9 8Z"/></svg><strong>Pessoas a sério</strong><span>Jogadores a responder às tuas perguntas</span></div>
    </section>

    <!-- ============ Newsletter ============ -->
    <section class="container">
      <div class="newsletter">
        <div>
          <h3>Não percas nenhuma reposição.</h3>
          <p class="muted">Avisos de stock e novas pré-vendas. No máximo, um email por semana. <a class="link" href="privacidade.html">Política de privacidade</a></p>
        </div>
        <form class="newsletter__form" id="newsletterForm">
          <label class="sr-only" for="nlEmail">Email</label>
          <input id="nlEmail" type="email" placeholder="nome@exemplo.pt" required />
          <button class="btn btn--prism" type="submit">Subscrever</button>
        </form>
      </div>
    </section>`,

  /* ---------------------------------------- footer, cart, menus, search, quick view */
  footer: `
  <!-- ============ Footer ============ -->
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <img src="assets/logo.webp" alt="Prismatic Games" width="1451" height="750" />
        <p class="muted">A tua loja de jogos de Riftbound, Magic: The Gathering, Pokémon, One Piece e Disney Lorcana.</p>
      </div>
      <div>
        <h4>Loja</h4>
        <a href="shop.html">Todos os produtos</a>
        <a href="riftbound.html">Riftbound</a>
        <a href="magic.html">Magic: The Gathering</a>
        <a href="pokemon.html">Pokémon TCG</a>
        <a href="one-piece.html">One Piece Card Game</a>
        <a href="lorcana.html">Disney Lorcana</a>
        <a href="index.html#preorders">Pré-vendas</a>
      </div>
      <div>
        <h4>Acessórios</h4>
        <a href="accessories.html#gear-playmat">Playmats</a>
        <a href="accessories.html#gear-sleeves">Sleeves</a>
        <a href="accessories.html#gear-deckbox">Deck Boxes</a>
        <a href="accessories.html#gear-binder">Binders</a>
      </div>
      <div>
        <h4>Ajuda</h4>
        <a href="termos.html#envios">Envios</a>
        <a href="termos.html#devolucoes">Devoluções</a>
        <a href="privacidade.html#contacto" data-contact hidden>Contactos</a>
      </div>
      <div>
        <h4>Legal</h4>
        <a href="termos.html">Termos e condições</a>
        <a href="privacidade.html">Política de privacidade</a>
      </div>
    </div>
    <div class="container footer__legal">
      <span>© <span id="year"></span> Prismatic Games. Todos os direitos reservados.</span>
      <span class="muted">Riftbound, Magic: The Gathering, Pokémon, One Piece e Disney Lorcana são marcas registadas dos respetivos proprietários. A Prismatic Games é um retalhista independente.</span>
    </div>
  </footer>

  <!-- ============ Overlays ============ -->
  <div class="scrim" id="scrim" hidden></div>

  <aside class="drawer drawer--right" id="cart" aria-label="Carrinho" aria-hidden="true">
    <div class="drawer__head">
      <h3>O teu carrinho</h3>
      <button class="icon-btn" data-close aria-label="Fechar carrinho"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="ship-meter" id="shipMeter"></div>
    <div class="drawer__body" id="cartBody"></div>
    <div class="drawer__foot" id="cartFoot"></div>
  </aside>

  <aside class="drawer drawer--left" id="mobile-nav" aria-label="Menu" aria-hidden="true">
    <div class="drawer__head">
      <img src="assets/logo.webp" alt="Prismatic Games" class="drawer__logo" />
      <button class="icon-btn" data-close aria-label="Fechar menu"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="drawer__body mnav" id="mobileNav"></div>
  </aside>

  <div class="search" id="search" aria-hidden="true">
    <div class="search__panel">
      <div class="search__bar">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="searchInput" type="search" placeholder="Pesquisa booster boxes, sleeves, playmats…" autocomplete="off" />
        <button class="icon-btn" data-close aria-label="Fechar pesquisa"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </div>
      <div class="search__suggest" id="searchSuggest"></div>
      <div class="search__results" id="searchResults"></div>
    </div>
  </div>

  <div class="modal" id="quickview" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Detalhes do produto">
    <div class="modal__card" id="quickviewCard"></div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>`,

  /** Put a part exactly where the calling <script> tag stands. */
  print(part) {
    const here = document.currentScript;
    here.insertAdjacentHTML("beforebegin", this[part]);
    here.remove();
  },
};
