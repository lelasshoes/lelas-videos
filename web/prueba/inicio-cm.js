/* Lelas - Inicio solo Ceci y Meli (14/12, PRUEBA, sin publicar).
   Solo en la página de inicio: saca los carruseles con otros modelos y las categorías de invierno,
   pone un bloque grande Ceci + Birken Meli debajo de la portada y sube las reseñas.
   No toca productos, precios, stock ni nombres de Tiendanube. */
(function () {
  if (location.pathname !== '/' || window.__lelasInicioCM) return;
  window.__lelasInicioCM = 1;
  var P = [
    { n: 'Ceci', u: '/productos/ceci/', i: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/imagen-de-codex-4-sept-2026-13_38_23-41feee09fa199c0d7e17885399164717-480-0.webp', r: '2.857', d: 'Deportiva, liviana, se puede mojar' },
    { n: 'Birken Meli', u: '/productos/birken-meli/', i: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_0218-d426e09b6841ec762b17902124626413-480-0.webp', r: '227', d: 'Hebilla regulable, plantilla de pana' }
  ];
  var css = '#lx-cm{padding:22px 14px 8px;background:#fff;font-family:Poppins,system-ui,sans-serif;text-align:center}' +
    '#lx-cm .k{display:inline-block;background:#A40A0C;color:#fff;font-weight:800;font-size:11px;letter-spacing:.06em;padding:4px 10px;border-radius:99px}' +
    '#lx-cm h2{margin:8px 0 2px!important;font-size:24px!important;line-height:1.15!important;font-weight:800!important;color:#1a1a1a!important}' +
    '#lx-cm h2 b{color:#A40A0C}' +
    '#lx-cm .s{margin:0 0 14px;font-size:13px;color:#555}' +
    '#lx-cm .g{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '#lx-cm a.c{display:block;text-decoration:none!important;color:#1a1a1a!important;border:1px solid #eee;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.07);background:#fff}' +
    '#lx-cm a.c img{display:block!important;width:100%!important;aspect-ratio:1/1;object-fit:cover}' +
    '#lx-cm .b{padding:9px 9px 11px;text-align:left}' +
    '#lx-cm .nm{font-size:16px;font-weight:800;line-height:1.1}' +
    '#lx-cm .st{font-size:11.5px;color:#666;margin:3px 0 2px}#lx-cm .st i{font-style:normal;color:#F5B301;letter-spacing:-1px}' +
    '#lx-cm .de{font-size:11px;color:#777;line-height:1.25;min-height:28px}' +
    '#lx-cm .pr{margin-top:5px;font-size:12px;color:#333}#lx-cm .pr b{display:block;font-size:17px;color:#A40A0C;font-weight:800}' +
    '#lx-cm .bt{margin-top:8px;background:#A40A0C;color:#fff;font-weight:800;font-size:13.5px;text-align:center;padding:10px 0;border-radius:10px}' +
    '#lx-cm .cb{margin:12px 0 0;font-size:12.5px;color:#1a1a1a;background:#F9F8F1;border-radius:10px;padding:8px}' +
    'body.lx-cm [data-store="home-products-new"],body.lx-cm [data-store="home-products-featured"],body.lx-cm [id^="ns-section-featured_products"],body.lx-cm [data-store="home-categories-featured"],body.lx-cm [data-store="home-banner-categories"]{display:none!important}';
  var st = document.createElement('style'); st.className = 'lx-cm-ui'; st.textContent = css; document.head.appendChild(st);
  function card(p) {
    return '<a class="c" href="' + p.u + '"><img src="' + p.i + '" alt="' + p.n + '" loading="eager"><div class="b">' +
      '<div class="nm">' + p.n + '</div><div class="st"><i>★★★★★</i> 4,9 (' + p.r + ')</div><div class="de">' + p.d + '</div>' +
      '<div class="pr"><b>2 por $59.990</b>por transferencia</div><div class="bt">Elegir ' + p.n.replace('Birken ', '') + '</div></div></a>';
  }
  function armar() {
    var por = document.getElementById('lx-portada');
    if (!por || document.getElementById('lx-cm')) return !!por;
    var w = document.createElement('section'); w.id = 'lx-cm';
    w.innerHTML = '<span class="k">LAS MÁS VENDIDAS</span><h2>Llevá 2 pares por <b>$59 mil</b></h2>' +
      '<p class="s">Elegí tu modelo. Podés combinar Ceci y Meli.</p><div class="g">' + card(P[0]) + card(P[1]) + '</div>' +
      '<p class="cb">🎁 Combiná colores y modelos como quieras</p>';
    por.parentNode.insertBefore(w, por.nextSibling);
    document.body.classList.add('lx-cm');
    return true;
  }
  function resenas() {
    var w = document.getElementById('lx-cm'); if (!w) return false;
    var r = [...document.querySelectorAll('div,section')].find(function (e) { return /\d[\d.]*\s*reseñas/.test(e.firstElementChild ? e.innerText.slice(0, 40) : '') && e.getBoundingClientRect().height > 200 && e.getBoundingClientRect().height < 1000; });
    if (!r || r.dataset.lxMov) return !!r;
    r.dataset.lxMov = 1; w.parentNode.insertBefore(r, w.nextSibling); return true;
  }
  var n = 0, t = setInterval(function () { var a = armar(), b = resenas(); if ((a && b) || ++n > 40) clearInterval(t); }, 250);
})();
