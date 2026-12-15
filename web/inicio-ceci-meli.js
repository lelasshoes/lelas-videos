/* Lelas - Inicio: título «2 pares por $59 mil» (14/12, v2).
   v1 (GTM 150) dejaba solo Ceci y Meli y escondía «2x1 en tus fav!»: el dueño pidió dejar todos los productos.
   Ahora: el carrusel «Nuevo Lanzamiento» queda entero (mismo diseño de Tiendanube), solo cambia el título
   y arranca mostrando Birken Meli y Ceci. El carrusel «2x1 en tus fav!» queda como estaba. */
(function () {
  if (location.pathname !== '/' || window.__lelasInicioCM) return;
  window.__lelasInicioCM = 1;
  var css = '.lx-cmh{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}' +
    '.lx-cmh .k{background:#A40A0C;color:#fff;font-weight:700;font-size:11px;letter-spacing:.06em;padding:4px 11px;border-radius:99px}' +
    '.lx-cmh .t{font-size:22px;line-height:1.15;font-weight:700;color:#1a1a1a}.lx-cmh .t b{color:#A40A0C}' +
    '.lx-cmh .l{font-size:13px;color:#555}.lx-cmh .l i{font-style:normal;color:#F5B301}';
  function go() {
    var s = document.querySelector('[data-store="home-products-new"]');
    if (!s) return false;
    var h = s.querySelector('.heading-block'), sw = s.querySelector('.js-products-list-swiper');
    if (!h || !sw || !sw.swiper) return false;
    var st = document.createElement('style'); st.className = 'lx-cm-ui'; st.textContent = css; document.head.appendChild(st);
    h.innerHTML = '<div class="lx-cmh"><span class="k">LAS MÁS VENDIDAS</span><div class="t">Llevá 2 pares por <b>$59 mil</b></div>' +
      '<div class="l"><i>★★★★★</i> 4,9 · 5.699 reseñas · Combiná Ceci y Meli</div></div>';
    var reales = [...sw.querySelectorAll('.js-item-product:not(.swiper-slide-duplicate)')];
    var i = reales.findIndex(function (x) { var e = x.querySelector('.js-item-name'); return e && e.textContent.trim() === 'Birken Meli'; });
    var c = reales.findIndex(function (x) { var e = x.querySelector('.js-item-name'); return e && e.textContent.trim() === 'Ceci'; });
    var k = Math.min(i < 0 ? 99 : i, c < 0 ? 99 : c);
    if (k < 99) { try { sw.swiper.slideToLoop ? sw.swiper.slideToLoop(k, 0) : sw.swiper.slideTo(k, 0); } catch (e) {} }
    return true;
  }
  var n = 0, t = setInterval(function () { if (go() || ++n > 60) clearInterval(t); }, 250);


  /* 14/12 v3: sin invierno en el inicio (solo se esconde acá; productos y categorías siguen en Tiendanube) */
  var inv = /borcego|bota|texana|pantufla|pantubota|impermeable/i;
  var st2 = document.createElement('style'); st2.textContent = '[id^="ns-section-banners_grid"],[id^="ns-section-featured-categories"]{display:none!important}'; document.head.appendChild(st2);
  function invierno() {
    var fc = document.querySelector('[id^="ns-section-featured-categories"]');
    if (!fc) return false;
    [...fc.querySelectorAll('a')].forEach(function (a) { if (inv.test(a.textContent)) { var it = a.closest('.swiper-slide') || a.parentElement; it.style.setProperty('display', 'none', 'important'); } });
    var sw = [...fc.querySelectorAll('*')].find(function (e) { return e.swiper; });
    if (sw) try { sw.swiper.update(); } catch (e) {}
    return true;
  }
  /* «2x1 en tus fav!» arranca en Ceci y Meli (no se saca ningún producto) */
  function fav() {
    var f = document.querySelector('[id^="ns-section-featured_products"]');
    var sw = f && [...f.querySelectorAll('*')].find(function (e) { return e.swiper; });
    if (!sw) return false;
    var nm = [...sw.querySelectorAll('.js-item-product:not(.swiper-slide-duplicate)')].map(function (x) { var e = x.querySelector('.js-item-name'); return e ? e.textContent.trim() : ''; });
    var k = Math.min.apply(null, ['Ceci', 'Birken Meli'].map(function (x) { var i = nm.indexOf(x); return i < 0 ? 99 : i; }));
    if (k < 99) try { sw.swiper.slideToLoop ? sw.swiper.slideToLoop(k, 0) : sw.swiper.slideTo(k, 0); } catch (e) {}
    return true;
  }
  var m = 0, t2 = setInterval(function () { var a = invierno(), b = fav(); if ((a && b) || ++m > 60) clearInterval(t2); }, 250);
})();
