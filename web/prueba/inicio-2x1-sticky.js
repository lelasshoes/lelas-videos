/* Lelas · inicio (prueba 15/12):
   1) «Armá tu 2x1»: reemplaza «2x1 en tus fav!» (repetía 4 de 6 productos del carrusel de arriba).
      Solo Ceci y Birken Meli, con sus 4 colores reales (variantes de la web) y letra Poppins.
   2) Botón fijo de compra en el celular, después de la foto principal.
   3) (opcional) sin el contador «La oferta termina en» en el inicio: window.__lxSinContador = 1 */
(function () {
  if (window.__lelas2x1) return; window.__lelas2x1 = 1;
  if (!document.body.classList.contains('template-home')) return;
  var R = '#A40A0C', G = '#F4C64E';
  var COL = { Negro: '#1d1d1d', Beige: '#d8c3a1', Verde: '#6d7452', 'Marrón': '#6e4b34' };
  var MOD = [
    { n: 'Ceci', u: '/productos/ceci/', h: 'Horma grande', c: ['Negro', 'Marrón', 'Beige', 'Verde'] },
    { n: 'Birken Meli', u: '/productos/birken-meli/', h: 'Horma normal', c: ['Negro', 'Marrón', 'Beige', 'Verde'] }
  ];

  var css = ''
    + '[id^="ns-section-featured_products"]{display:none!important}'
    + '#lx-2x1{font-family:Poppins,sans-serif;background:#fff;padding:34px 16px 30px;color:#1a1a1a}'
    + '#lx-2x1 *{box-sizing:border-box}'
    + '#lx-2x1 .w{max-width:760px;margin:0 auto;text-align:center}'
    + '#lx-2x1 h3{font-size:28px;font-weight:700;margin:0 0 6px;line-height:1.1}'
    + '#lx-2x1 h3 b{color:' + R + '}'
    + '#lx-2x1 .s{font-size:14px;color:#555;margin:0 0 18px}'
    + '#lx-2x1 .ps{display:flex;justify-content:center;gap:6px;margin:0 0 20px;flex-wrap:wrap}'
    + '#lx-2x1 .p{white-space:nowrap;font-size:12px;font-weight:600;background:#F4F4F4;border-radius:99px;padding:7px 12px}'
    + '#lx-2x1 .p i{font-style:normal;color:' + R + ';margin-right:4px}'
    + '#lx-2x1 .g{display:grid;grid-template-columns:1fr 1fr;gap:12px}'
    + '#lx-2x1 a.c{display:block;background:#F4F4F4;border-radius:16px;overflow:hidden;text-decoration:none;color:inherit;text-align:left}'
    + '#lx-2x1 .c .im{aspect-ratio:1/1;background:#eee center/cover no-repeat}'
    + '#lx-2x1 .c .tx{padding:12px 12px 14px}'
    + '#lx-2x1 .c .nm{font-size:16px;font-weight:700;margin:0}'
    + '#lx-2x1 .c .hm{font-size:12px;color:#666;margin:2px 0 8px}'
    + '#lx-2x1 .c .dt{display:flex;gap:6px;margin-bottom:12px}'
    + '#lx-2x1 .c .dt span{width:18px;height:18px;border-radius:50%;box-shadow:0 0 0 1px #fff,0 0 0 2px #ccc}'
    + '#lx-2x1 .c .bt{display:block;text-align:center;background:' + R + ';color:#fff;font-weight:600;font-size:13px;border-radius:10px;padding:10px 6px}'
    + '#lx-2x1 .tot{display:inline-block;margin-top:18px;font-size:14px;font-weight:600;color:' + R + ';text-decoration:underline}'
    + '@media (min-width:768px){#lx-2x1 h3{font-size:32px}#lx-2x1 .g{gap:20px;max-width:600px;margin:0 auto}#lx-2x1 .c .tx{padding:16px 18px 18px}#lx-2x1 .c .nm{font-size:18px}}'
    /* botón fijo (solo celular) */
    + '#lx-fija{position:fixed;left:0;right:0;bottom:0;z-index:9998;background:#fff;box-shadow:0 -4px 16px rgba(0,0,0,.12);padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;justify-content:space-between;gap:10px;font-family:Poppins,sans-serif;transform:translateY(110%);transition:transform .25s}'
    + '#lx-fija.on{transform:none}'
    + '#lx-fija .t{font-size:13px;line-height:1.2;color:#1a1a1a}'
    + '#lx-fija .t b{display:block;font-size:16px;color:' + R + '}'
    + '#lx-fija .t s{color:' + G + '}'
    + '#lx-fija a{flex:0 0 auto;background:' + R + ';color:#fff;font-weight:700;font-size:14px;border-radius:10px;padding:12px 22px;text-decoration:none}'
    + 'body.lx-fija-on #lb-btn{bottom:84px!important}'
    + 'body.lx-fija-on #lelasSocialProof{bottom:80px!important}'
    + '@media (min-width:768px){#lx-fija{display:none}}';
  if (window.__lxSinContador) css += '#lelas-timer-black{display:none!important}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* foto de cada modelo: la misma tarjeta del carrusel de arriba */
  function foto(nombre) {
    var cards = document.querySelectorAll('[data-store="home-products-new"] .js-item-product');
    for (var i = 0; i < cards.length; i++) {
      var nm = cards[i].querySelector('.js-item-name');
      if (nm && nm.textContent.trim().toLowerCase() === nombre.toLowerCase()) {
        var im = cards[i].querySelector('img');
        if (im) { var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || ''; var u = ss.split(',').pop().trim().split(' ')[0]; return u || im.currentSrc || im.src; }
      }
    }
    return '';
  }

  var box = document.createElement('section'); box.id = 'lx-2x1';
  function armar() {
    box.innerHTML = '<div class="w"><h3>Armá tu <b>2x1</b></h3>'
      + '<p class="s">2 pares por $59 mil. Combiná modelo, color y talle como quieras.</p>'
      + '<div class="ps"><span class="p"><i>1</i>Elegí 2 pares</span><span class="p"><i>2</i>Al carrito</span><span class="p"><i>3</i>Pagás $59 mil</span></div>'
      + '<div class="g">' + MOD.map(function (m) {
        var f = foto(m.n);
        return '<a class="c" href="' + m.u + '"><div class="im" style="background-image:url(\'' + f + '\')"></div><div class="tx">'
          + '<p class="nm">' + m.n + '</p><p class="hm">' + m.h + '</p>'
          + '<div class="dt">' + m.c.map(function (c) { return '<span title="' + c + '" style="background:' + COL[c] + '"></span>'; }).join('') + '</div>'
          + '<span class="bt">Elegir color y talle</span></div></a>';
      }).join('') + '</div>'
      + '<a class="tot" href="/2x1/">Ver todos los modelos del 2x1</a></div>';
  }

  var k = 0, t = setInterval(function () {
    var fav = document.querySelector('[id^="ns-section-featured_products"]');
    var ok = foto('Ceci') && foto('Birken Meli');
    if (fav && (ok || k > 40)) { armar(); fav.parentNode.insertBefore(box, fav); clearInterval(t); }
    else if (++k > 160) clearInterval(t);
  }, 250);

  /* botón fijo: aparece al pasar la foto principal, se va al llegar al mail/pie */
  var fija = document.createElement('div'); fija.id = 'lx-fija';
  fija.innerHTML = '<span class="t">2 pares por<b>$59 mil</b></span><a href="/2x1/">Comprar</a>';
  document.body.appendChild(fija);
  function mirar() {
    if (window.innerWidth >= 768) { fija.classList.remove('on'); document.body.classList.remove('lx-fija-on'); return; }
    var y = window.scrollY, vh = window.innerHeight;
    var nl = document.querySelector('#ns-section-newsletter');
    var fin = nl ? nl.getBoundingClientRect().top + y - vh : 1e9;
    var on = y > vh * 0.9 && y < fin;
    fija.classList.toggle('on', on); document.body.classList.toggle('lx-fija-on', on);
  }
  window.addEventListener('scroll', mirar, { passive: true }); window.addEventListener('resize', mirar); mirar();
})();
