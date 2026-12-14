/* Lelas - Inicio Ceci y Meli, versión sencilla (14/12, opción B elegida por el dueño).
   Usa las tarjetas originales de Tiendanube (se mueven, no se copian: el botón Comprar sigue andando).
   Opción (window.__lxOpInicio): 'A' título + Ceci y Meli; 'B' + línea de reseñas; 'C' + reseñas subidas. */
(function () {
  if (location.pathname !== '/' || window.__lelasInicioCM) return;
  window.__lelasInicioCM = 1;
  var OP = window.__lxOpInicio || 'B';
  var css = '.lx-cmh{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}' +
    '.lx-cmh .k{background:#A40A0C;color:#fff;font-weight:700;font-size:11px;letter-spacing:.06em;padding:4px 11px;border-radius:99px}' +
    '.lx-cmh .t{font-size:22px;line-height:1.15;font-weight:700;color:#1a1a1a}.lx-cmh .t b{color:#A40A0C}' +
    '.lx-cmh .l{font-size:13px;color:#555}.lx-cmh .l i{font-style:normal;color:#F5B301}' +
    '.lx-cmg{display:grid!important;grid-template-columns:1fr 1fr;gap:12px;width:100%;text-align:left}' +
    '.lx-cmg>.js-item-product{width:auto!important;margin:0!important;transform:none!important}' +
    '@media (min-width:768px){.lx-cmg{max-width:560px;margin:0 auto;gap:20px}}' +
    '[data-store="home-products-featured"],[id^="ns-section-featured_products"]{display:none!important}';
  function go() {
    var s = document.querySelector('[data-store="home-products-new"]');
    if (!s) return false;
    var sw = s.querySelector('.js-products-list-swiper'); if (!sw) return false;
    var items = [...sw.querySelectorAll('.js-item-product:not(.swiper-slide-duplicate)')];
    var pick = function (n) { return items.find(function (x) { var e = x.querySelector('.js-item-name'); return e && e.textContent.trim() === n; }); };
    var c = pick('Ceci'), m = pick('Birken Meli'); if (!c || !m) return false;
    var st = document.createElement('style'); st.className = 'lx-cm-ui'; st.textContent = css; document.head.appendChild(st);
    var h = s.querySelector('.heading-block');
    h.innerHTML = '<div class="lx-cmh"><span class="k">LAS MÁS VENDIDAS</span><div class="t">Llevá 2 pares por <b>$59 mil</b></div>' +
      (OP === 'B' ? '<div class="l"><i>★★★★★</i> 4,9 · 5.699 reseñas · Combiná Ceci y Meli</div>' : '') + '</div>';
    var g = document.createElement('div'); g.className = 'lx-cmg';
    [c, m].forEach(function (x) { x.classList.remove('swiper-slide'); x.removeAttribute('style'); g.appendChild(x); });
    var cont = s.querySelector('.js-products-list-slider-container');
    cont.parentNode.insertBefore(g, cont); cont.style.display = 'none';
    return true;
  }
  function resenas() {
    var s = document.querySelector('[data-store="home-products-new"]');
    var r = [...document.querySelectorAll('.js-nubesdk-slot')].find(function (e) { return /reseñas/.test(e.innerText.slice(0, 60)); });
    if (!s || !r) return false;
    s.parentNode.insertBefore(r, s.nextSibling); return true;
  }
  var listo = false, rl = OP !== 'C', n = 0;
  var t = setInterval(function () { if (!listo) listo = go(); if (listo && !rl) rl = resenas(); if ((listo && rl) || ++n > 60) clearInterval(t); }, 250);
})();
