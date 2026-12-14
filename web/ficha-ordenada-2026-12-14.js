/* Lelas - Ficha ordenada Ceci y Meli: scripts sacados de GTM (etiqueta 18) el 14/12 */

(function () {
  if (window.__lelasFicha) return;
  window.__lelasFicha = true;

  var PRODUCTOS = ['ceci', 'birken-meli'];
  var slug = (location.pathname.match(/\/productos\/([^\/]+)/) || [])[1];
  if (!slug || PRODUCTOS.indexOf(slug) < 0) return;

  // Íconos de línea (estilo Lucide), sin emojis
  var ICON = {
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    sparkle: '<path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.3 2.3 4.7-5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l7-7"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/>',
    adjust: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    swap: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    ruler: '<path d="M3 15l12-12 6 6L9 21z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',
    star: '<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z"/>'
  };
  function icon(name) { return '<svg class="lx-i" viewBox="0 0 24 24" aria-hidden="true">' + ICON[name] + '</svg>'; }

  var MODELOS = {
    'ceci': {
      talle: '<b>Horma grande:</b> pedí un talle menos. La tira de adelante es fija; se ajusta en el tobillo.'
    },
    'birken-meli': {
      talle: '<b>Horma normal:</b> pedí tu talle de siempre. La tira tiene hebilla regulable.'
    }
  };
  var modelo = MODELOS[slug];
  var CATEGORIA_2X1 = '/2x1/';
  var REVIE = 'https://revie-reviewcache.b-cdn.net/tiendanube/5617986/5617986-';
  var rating = null;

  function money(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function toNumber(txt) { return parseFloat((txt || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0; }

  // Solo bloques cortos: evita agarrar el carrusel de reseñas u otros widgets grandes.
  function childWithText(parent, re, maxLen) {
    var kids = parent.children;
    for (var i = 0; i < kids.length; i++) {
      var t = kids[i].textContent.replace(/\s+/g, ' ').trim();
      if (t.length <= maxLen && re.test(t)) return kids[i];
    }
    return null;
  }

  // Puntaje y cantidad reales de Revie para este producto
  function loadRating() {
    var id = window.LS && LS.product && LS.product.id;
    if (!id || !window.fetch) return;
    fetch(REVIE + id + '.txt').then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.reviewCount > 0 && j.reviewAverageValue) {
        rating = { count: j.reviewCount, avg: j.reviewAverageValue };
        arrange();
      }
    }).catch(function () {});
  }




  // Precios sin «,00»: $59.990,00 → $59.990 (solo dentro de la ficha)
  var PRECIOS = '.js-price-display, .js-compare-price-display, .js-payment-discount-price-product, .js-free-shipping-minimum-message';
  function sinCentavos(pc) {
    var els = pc.querySelectorAll(PRECIOS);
    for (var i = 0; i < els.length; i++) {
      var walker = document.createTreeWalker(els[i], NodeFilter.SHOW_TEXT, null, false), n;
      while ((n = walker.nextNode())) {
        if (/\d,00\b/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/(\d),00\b/g, '$1');
      }
    }
  }

  function ratingHTML(sold) {
    var stars = '';
    for (var i = 0; i < 5; i++) stars += '<svg viewBox="0 0 24 24">' + ICON.star + '</svg>';
    var avg = (Math.round(rating.avg * 10) / 10).toString().replace('.', ',');
    var label = rating.avg >= 4.5 ? 'Excelente' : 'Muy bueno';
    var html = '<span class="lx-stars">' + stars + '</span>' + (sold ? '<b>' + avg + '</b>' : '<b>' + label + '</b> ' + avg) +
      ' <span class="lx-sep">|</span> <span>' + rating.count.toLocaleString('es-AR') + ' reseñas</span>';
    if (sold) html += ' <span class="lx-sep">|</span> <span class="lx-muted">' + sold + '</span>';
    return html;
  }

  function arrange() {
    var pc = document.querySelector('#single-product .product-content');
    if (!pc) return;
    var form = pc.querySelector('.js-product-form');
    var actions = form && form.querySelector('.product-actions');
    if (!actions) return;
    pc.classList.add('lelas-ficha');

    var pill = childWithText(pc, /^(Ú|U)ltimo stock/i, 40);
    if (pill && !pill.classList.contains('lelas-stock-pill')) pill.classList.add('lelas-stock-pill');

    sinCentavos(pc);

    var name = pc.querySelector('.js-product-name');
    var sold = pc.querySelector('.product-sold-count');

    var soldTxt = sold ? sold.textContent.replace(/\s+/g, ' ').trim().replace(/(\d)(?=(\d{3})+\b)/g, '$1.').replace(/vendidos/i, 'vendidas') : '';

    // Línea de reseñas (datos reales de Revie)
    if (name && rating && !pc.querySelector('.lx-rating')) {
      var row = document.createElement('a');
      row.className = 'lx-rating';
      row.href = '#revieList';
      row.innerHTML = ratingHTML(soldTxt);
      name.parentNode.insertBefore(row, name);
      pc.classList.add('lx-has-rating');
    }
    if (rating) {
      // Las estrellas propias de Revie quedan ocultas (la línea nueva ya muestra el dato)
      var rv = pc.querySelector('a.revieLink');
      while (rv && rv.parentElement !== pc && rv.parentElement) rv = rv.parentElement;
      if (rv && rv.parentElement === pc && !rv.classList.contains('lx-revie-stars')) rv.classList.add('lx-revie-stars');
    } else {
      // Mientras no hay datos: estrellas de Revie debajo del nombre
      var stars = childWithText(pc, /^\d[\d.]*\s*Rese(ñ|n)as$/i, 40);
      if (name && stars && !stars.classList.contains('lelas-rating-row')) {
        stars.classList.add('lelas-rating-row');
        name.parentNode.insertBefore(stars, name.nextSibling);
      }
    }

    // Oferta 2x1: precio por par + link al 2° par (el texto original del 2x1 queda igual)
    var promo = form.querySelector('.js-product-promo-container');
    var priceEl = pc.querySelector('.js-price-display');
    if (promo && /2\s*y\s*pag/i.test(promo.textContent) && priceEl) {
      var p = toNumber(priceEl.textContent);
      var offer = promo.querySelector('.lx-offer');
      if (!offer && p > 0) {
        offer = document.createElement('div');
        offer.className = 'lx-offer';
        var title = promo.querySelector('.promotion-detail-title');
        promo.insertBefore(offer, title ? title.nextSibling : promo.firstChild);
      }
      if (offer && p > 0 && offer.getAttribute('data-p') !== String(p)) {
        offer.innerHTML = '<div><div class="lx-offer-t">Llevá 2 pares</div><div class="lx-offer-s">Combiná con cualquier modelo del 2x1</div></div>' +
          '<div class="lx-offer-p"><b>' + money(p / 2) + '</b> <small>c/u</small><s>' + money(p) + '</s></div>';
        offer.setAttribute('data-p', String(p));
      }
      if (!promo.querySelector('.lelas-2do-par')) {
        var link = document.createElement('a');
        link.className = 'lelas-2do-par';
        link.href = CATEGORIA_2X1;
        link.textContent = 'Ver modelos para tu 2° par';
        promo.appendChild(link);
      }
    }

    // Calce: emoji → ícono de línea
    var calce = pc.querySelector('.lelas-calce > div');
    if (calce && calce.innerHTML.indexOf('\ud83d\udccf') === 0) {
      calce.style.cssText = 'display:flex;align-items:flex-start;gap:7px';
      calce.innerHTML = icon('ruler') + '<span>' + calce.innerHTML.replace('\ud83d\udccf ', '') + '</span>';
    }

    // ¿Me va a quedar? Recuadro corto pegado al selector de talle
    var variants = form.querySelector('.js-product-variants');
    if (variants && modelo.talle && !pc.querySelector('.lx-talle')) {
      var tl = document.createElement('div');
      tl.className = 'lx-talle';
      tl.innerHTML = icon('ruler') + '<span>' + modelo.talle + ' <a class="lx-guia">Guía de talles</a></span>';
      variants.parentNode.insertBefore(tl, variants.nextSibling);
      tl.querySelector('.lx-guia').addEventListener('click', function (e) {
        e.preventDefault();
        var tab = [].slice.call(document.querySelectorAll('#single-product p.nube-text')).filter(function (x) {
          return !x.children.length && /^Gu(í|i)a de talles$/i.test(x.textContent.trim());
        })[0];
        if (tab) { tab.scrollIntoView({ behavior: 'smooth', block: 'center' }); tab.click(); }
      });
    }

    // Materialidad → reseñas → famosos (famosos es de otra etiqueta y se ubica una sola vez)
    var fam = document.querySelector('.lf');
    var matTxt = [].slice.call(document.querySelectorAll('#single-product p.nube-text')).filter(function (x) {
      return !x.children.length && x.textContent.trim() === 'Materialidad';
    })[0];
    var wslot = document.getElementById('nube-sdk-slot-after_product_detail_shipping_options');
    var wcol = wslot;
    while (wcol && wcol.children.length === 1) wcol = wcol.children[0];
    var matCol = null;
    if (matTxt && wcol) for (var m = 0; m < wcol.children.length; m++) { if (wcol.children[m].contains(matTxt)) { matCol = wcol.children[m]; break; } }
    var resCol = null;
    if (wcol) for (var n = 0; n < wcol.children.length; n++) { if (/Lo que dicen nuestras clientas/i.test(wcol.children[n].textContent)) { resCol = wcol.children[n]; break; } }
    // Materialidad arriba de las reseñas (pedido del dueño 29/10); ambos son de Wigy, se reordenan dentro de su misma columna
    if (matCol && resCol && (resCol.compareDocumentPosition(matCol) & Node.DOCUMENT_POSITION_FOLLOWING)) wcol.insertBefore(matCol, resCol);
    var ultimo = resCol || matCol;
    if (fam && ultimo && ultimo.nextSibling !== fam) ultimo.parentNode.insertBefore(fam, ultimo.nextSibling);

    // Tarjeta de info debajo del botón
    var info = form.querySelector('.lelas-info');
    if (!info) {
      info = document.createElement('div');
      info.className = 'lelas-info';
      actions.parentNode.insertBefore(info, actions.nextSibling);
    }
    var despacho = childWithText(pc, /se despacha/i, 140);
    var envio = form.querySelector('.js-free-shipping-minimum-message');
    var transf = pc.querySelector('.js-modal-open-private');
    [despacho, envio, transf].forEach(function (el) {
      if (el && el.parentNode !== info) info.appendChild(el);
    });
    var garantia = info.querySelector('.lelas-garantia');
    if (!garantia) {
      garantia = document.createElement('div');
      garantia.className = 'lelas-garantia';
      garantia.innerHTML = '<span>' + icon('swap') + 'Cambio de talle en 10 días</span>';
    }
    if (info.lastElementChild !== garantia) info.appendChild(garantia);
    var desp = despacho || info.querySelector('.js-nubesdk-slot');
    var cajas = desp ? desp.querySelectorAll('.nube-box') : [];
    for (var i = 0; i < cajas.length; i++) {
      if (cajas[i].classList.contains('lelas-desp-box')) break;
      if (parseFloat(getComputedStyle(cajas[i]).borderTopWidth) > 0) { cajas[i].classList.add('lelas-desp-box'); break; }
    }
  }

  var timer = null;
  function schedule() {
    if (timer) clearTimeout(timer);
    timer = setTimeout(arrange, 120);
  }

  function start() {
    arrange();
    loadRating();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

;

/* v13: ficha estructura Smud con colores y letras de Lelas (Ceci y Meli) */
(function () {
  if (window.__kFicha) return; window.__kFicha = true;
  if (['ceci', 'birken-meli'].indexOf((location.pathname.match(/\/productos\/([^\/]+)/) || [])[1]) < 0) return;
  var tries = 0;
  // Espera a que el tag de la ficha (v8) arme su base: oferta, calce y variantes
  (function wait() {
    var ok = document.querySelector('.lelas-ficha .js-product-form .lx-offer') && document.querySelector('.lx-talle span') && window.LS && LS.variants;
    if (ok) {
      try { kMain(); } catch (e) { var s0 = document.getElementById('k-v9'); if (s0) s0.remove(); if (window.console) console.warn('Lelas ficha v10', e); }
      return;
    }
    if (++tries < 80) setTimeout(wait, 250);
  })();
  function kMain() {
  var css = "\n.lelas-ficha { --k-ink:#2B1A14; --k-ink2:#5E4A42; --k-mute:#8A7B74; --k-line:#E7DFD7; --k-surf:#F7F3EE; --k-red:#B4121B; color:var(--k-ink); }\n.lelas-ficha .lx-rating { font-size:13px !important; margin:0 0 6px !important; color:var(--k-ink2) !important; }\n.lelas-ficha .lx-rating .lx-stars svg { fill:var(--k-ink) !important; width:13px !important; height:13px !important; }\n.lelas-ficha .js-product-name { font-family:Poppins,sans-serif !important; font-size:28px !important; font-weight:600 !important; letter-spacing:-.6px !important; margin:0 0 6px !important; color:var(--k-ink) !important; }\n.lelas-ficha .js-price-container { margin-bottom:20px !important; }\n.lelas-ficha .js-price-display { font-family:Poppins,sans-serif !important; font-size:24px !important; font-weight:600 !important; color:var(--k-ink) !important; letter-spacing:-.3px; }\n.lelas-ficha .js-payment-discount-price-product-container { font-size:14px !important; color:var(--k-ink2) !important; margin-top:0 !important; }\n.lelas-ficha .js-payment-discount-price-product { font-size:14px !important; font-weight:600 !important; color:var(--k-red) !important; }\n.lelas-ficha .js-payment-discount-price-product-container * { color:inherit; }\n.lelas-ficha .js-payment-discount-price-product-container .js-payment-discount-price-product { color:var(--k-red) !important; }\n\n/* 2x1 */\n.lelas-ficha .js-product-promo-container { background:#fff !important; border:1px solid var(--k-ink) !important; border-radius:14px !important; padding:18px 16px 14px !important; margin:0 0 24px !important; }\n.lelas-ficha .js-product-promo-container .promotion-detail-title { background:var(--k-red) !important; border-radius:999px !important; font-size:10.5px !important; letter-spacing:.8px !important; text-transform:uppercase; padding:4px 10px !important; top:-11px !important; right:auto !important; left:14px !important; }\n.lelas-ficha .lx-offer-t { font-family:Poppins,sans-serif; font-weight:600 !important; font-size:16px !important; }\n.lelas-ficha .lx-offer-p b { font-family:Poppins,sans-serif; font-weight:600 !important; font-size:16px !important; }\n.lelas-ficha .lx-offer-p s, .lelas-ficha .lx-offer-p small { color:var(--k-mute) !important; }\n.lelas-ficha .js-product-promo-container .promotion-detail-scope { font-size:11.5px !important; color:var(--k-mute) !important; margin:8px 0 0 !important; }\n.lelas-ficha .js-product-promo-container .promotion-detail-scope + .promotion-detail-scope { margin-top:2px !important; }\n.lelas-ficha .lelas-2do-par { margin-top:10px !important; font-size:13px !important; color:var(--k-ink) !important; }\n\n/* Opciones */\n.lelas-ficha .js-product-variants { position:absolute !important; width:1px !important; height:1px !important; overflow:hidden !important; clip:rect(0 0 0 0) !important; }\n.lelas-ficha .k-opts { margin:0 0 20px; }\n.lelas-ficha .k-lab { display:flex; justify-content:space-between; align-items:baseline; font-size:12px; letter-spacing:1px; text-transform:uppercase; font-weight:600; color:var(--k-ink); margin:0 0 10px; }\n.lelas-ficha .k-lab span { text-transform:none; letter-spacing:0; font-weight:400; font-size:14px; color:var(--k-ink2); margin-left:6px; }\n.lelas-ficha .k-lab a { text-transform:none; letter-spacing:0; font-weight:500; font-size:13px; color:var(--k-ink) !important; text-decoration:underline; text-underline-offset:3px; cursor:pointer; }\n.lelas-ficha .k-sw { display:flex; gap:10px; margin:0 0 22px; }\n.lelas-ficha .k-sw button { width:58px; height:58px; padding:0; border-radius:12px; border:1px solid var(--k-line); background-color:var(--k-surf); background-repeat:no-repeat; cursor:pointer; outline:none; transition:box-shadow .15s; }\n.lelas-ficha .k-sw button.on { box-shadow:0 0 0 2px #fff, 0 0 0 3.5px var(--k-ink); border-color:transparent; }\n.lelas-ficha .k-sz { display:grid; grid-template-columns:repeat(auto-fill,minmax(88px,1fr)); gap:8px; }\n.lelas-ficha .k-sz button { height:48px; border-radius:10px; border:1px solid var(--k-line); background:#fff; font:500 15px/1 \"Golos Text\",sans-serif; color:var(--k-ink); cursor:pointer; position:relative; overflow:hidden; }\n.lelas-ficha .k-sz button.on { background:var(--k-ink); border-color:var(--k-ink); color:#fff; }\n.lelas-ficha .k-sz button.off { color:#BDB2AB; background:var(--k-surf); }\n.lelas-ficha .k-sz button.off:after { content:\"\"; position:absolute; left:-10%; top:50%; width:120%; border-top:1px solid #CFC5BE; transform:rotate(-20deg); }\n.lelas-ficha .k-fit { display:flex; gap:8px; align-items:flex-start; font-size:13px; line-height:1.45; color:var(--k-ink2); margin:12px 0 0; }\n.lelas-ficha .k-fit svg { width:16px; height:16px; flex:0 0 16px; margin-top:1px; stroke:currentColor; fill:none; stroke-width:1.6; }\n.lelas-ficha .k-fit b { color:var(--k-ink); }\n.lelas-ficha .lx-talle { display:none !important; }\n.lelas-ficha .js-product-stock { margin:0 !important; padding:0 !important; }\n.lelas-ficha .lx-w-envio { display:none !important; }\nbody:has(.lelas-ficha) .lf { padding-top:24px !important; }\n\n/* Stock + compra */\n.lelas-ficha .js-latest-products-available { display:block !important; font-size:13px !important; font-weight:500 !important; color:var(--k-ink) !important; margin:0 0 10px !important; }\n.lelas-ficha .js-latest-products-available:before { content:\"\"; display:inline-block; vertical-align:middle; margin:-2px 9px 0 2px; width:8px; height:8px; border-radius:50%; background:var(--k-red); box-shadow:0 0 0 3px rgba(180,18,27,.15); }\n.lelas-ficha .product-actions { gap:10px !important; align-items:stretch !important; }\n.lelas-ficha .js-quantity { border:1px solid var(--k-line) !important; border-radius:10px !important; height:52px !important; background:#fff !important; }\n.lelas-ficha .js-quantity * { border:0 !important; background:transparent !important; }\n.lelas-ficha .js-addtocart { height:52px !important; border-radius:10px !important; background:var(--k-ink) !important; border-color:var(--k-ink) !important; font-family:Poppins,sans-serif !important; font-weight:600 !important; font-size:16px !important; letter-spacing:.2px !important; text-transform:none !important; }\n\n/* Info: sin caja; solo despacho */\n.lelas-ficha .lelas-info { border:0 !important; border-radius:0 !important; margin:6px 0 0 !important; background:none !important; }\n.lelas-ficha .lelas-info > * { border:0 !important; padding:0 !important; }\n.lelas-ficha .lelas-info .js-modal-open-private, .lelas-ficha .lelas-info .lelas-garantia { display:none !important; }\n.lelas-ficha .lelas-info .nube-button { padding:8px 0 !important; }\n.lelas-ficha .k-trust { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin:14px 0 22px; padding:14px 0; border-top:1px solid var(--k-line); border-bottom:1px solid var(--k-line); }\n.lelas-ficha .k-trust div { display:flex; flex-direction:column; align-items:center; text-align:center; gap:6px; font-size:12px; line-height:1.3; color:var(--k-ink2); cursor:default; }\n.lelas-ficha .k-trust div[data-pay] { cursor:pointer; }\n.lelas-ficha .k-trust svg { width:22px; height:22px; stroke:var(--k-ink); fill:none; stroke-width:1.4; stroke-linecap:round; stroke-linejoin:round; }\n.lelas-ficha .k-trust b { color:var(--k-ink); font-weight:600; display:block; }\n\n/* Wigy: envío gratis sin tarjeta */\n.lelas-ficha .lx-w-envio > .nube-button > .nube-box { background:var(--k-surf) !important; border-radius:14px !important; }\n.lelas-ficha .lx-w-blue { color:var(--k-ink) !important; }\n.lelas-ficha .lx-w-grey { color:var(--k-mute) !important; }\n.lelas-ficha .lx-w-mat .nube-column[style] { border-radius:14px !important; }\n\n/* Secciones */\n.lelas-ficha .lx-w-res > .nube-column { background:transparent !important; }\n.lelas-ficha .lx-w-res .lx-w-h, body:has(.lelas-ficha) .lf h2 { font-family:Poppins,sans-serif !important; font-size:22px !important; font-weight:600 !important; letter-spacing:-.4px !important; color:var(--k-ink,#2B1A14) !important; }\nbody:has(.lelas-ficha) .lx-w-sticky .nube-button { animation:none !important; box-shadow:0 8px 20px rgba(43,26,20,.18) !important; font-family:Poppins,sans-serif !important; font-weight:600 !important; background:#2B1A14 !important; border-color:#2B1A14 !important; }\n\n/* v10: selector 1 par / 2 pares */\n.lelas-ficha .js-product-promo-container { border:0 !important; padding:0 !important; background:none !important; margin:0 0 24px !important; }\nbody .lelas-ficha .js-product-promo-container .promotion-detail-title { position:static !important; display:inline-block !important; background:none !important; color:var(--k-red) !important; padding:0 !important; font-size:12px !important; letter-spacing:1px !important; font-weight:700 !important; margin:0 0 10px !important; }\n.lelas-ficha .js-product-promo-container .lx-offer { display:none !important; }\n.lelas-ficha .k-b { position:relative; display:flex; align-items:center; gap:12px; padding:14px; border:1px solid var(--k-line); border-radius:12px; cursor:pointer; margin:0 0 8px; background:#fff; transition:border-color .15s, background .15s; }\n.lelas-ficha .k-b.on { border-color:var(--k-ink); box-shadow:inset 0 0 0 1px var(--k-ink); background:#FBF8F4; }\n.lelas-ficha .k-b i { flex:0 0 18px; width:18px; height:18px; border-radius:50%; border:1.5px solid #BFB3AB; position:relative; }\n.lelas-ficha .k-b.on i { border-color:var(--k-ink); }\n.lelas-ficha .k-b.on i:after { content:\"\"; position:absolute; inset:3px; border-radius:50%; background:var(--k-ink); }\n.lelas-ficha .k-b-t { flex:1; min-width:0; }\n.lelas-ficha .k-b-t b { display:block; font:600 15px/1.2 Poppins,sans-serif; color:var(--k-ink); }\n.lelas-ficha .k-b-t span { display:block; font-size:12.5px; color:var(--k-ink2); margin-top:3px; }\n.lelas-ficha .k-b-p { text-align:right; white-space:nowrap; }\n.lelas-ficha .k-b-p b { display:block; font:600 16px/1.2 Poppins,sans-serif; color:var(--k-ink); }\n.lelas-ficha .k-b-p s { display:block; font-size:12px; color:var(--k-mute); margin-top:2px; }\n.lelas-ficha .k-b em { position:absolute; top:-9px; right:12px; font-style:normal; background:var(--k-ink); color:#fff; font-size:10px; font-weight:700; letter-spacing:.8px; text-transform:uppercase; padding:3px 8px; border-radius:999px; }\n.lelas-ficha .js-product-promo-container .promotion-detail-scope { margin:6px 2px 0 !important; }\n.lelas-ficha .js-product-promo-container .lelas-2do-par { margin:10px 2px 0 !important; }\nbody .lelas-ficha .js-product-promo-container { margin:0 0 18px !important; padding:0 !important; border:0 !important; background:none !important; }\n.lelas-ficha .form-quantity-container { display:none !important; }\n.lelas-ficha .product-actions { grid-template-columns:1fr !important; display:block !important; }\n.lelas-ficha .k-opts { margin-bottom:22px; }\n\n.lelas-ficha .k-p2 { display:none; flex-basis:100%; margin:12px 0 0 30px; padding-top:12px; border-top:1px solid var(--k-line); cursor:default; }\n.lelas-ficha .k-b.on .k-p2 { display:block; }\n.lelas-ficha .k-b[data-q=\"2\"] { flex-wrap:wrap; }\n.lelas-ficha .k-p2-h { font-size:11px; letter-spacing:1px; text-transform:uppercase; font-weight:700; color:var(--k-ink); margin:0 0 8px; }\n.lelas-ficha .k-p2-h span { text-transform:none; letter-spacing:0; font-weight:400; font-size:13px; color:var(--k-ink2); margin-left:4px; }\n.lelas-ficha .k-p2-c { display:flex; gap:8px; margin:0 0 10px; }\n.lelas-ficha .k-p2-c button { width:40px; height:40px; padding:0; border-radius:9px; border:1px solid var(--k-line); background-color:var(--k-surf); background-repeat:no-repeat; cursor:pointer; }\n.lelas-ficha .k-p2-c button.on { box-shadow:0 0 0 2px #fff, 0 0 0 3px var(--k-ink); border-color:transparent; }\n.lelas-ficha .k-p2-s { display:flex; gap:6px; margin:0 0 10px; }\n.lelas-ficha .k-p2-s button { flex:1; height:36px; border-radius:8px; border:1px solid var(--k-line); background:#fff; font:500 13px/1 \"Golos Text\",sans-serif; color:var(--k-ink); cursor:pointer; position:relative; overflow:hidden; }\n.lelas-ficha .k-p2-s button.on { background:var(--k-ink); border-color:var(--k-ink); color:#fff; }\n.lelas-ficha .k-p2-s button.off { color:#BDB2AB; background:var(--k-surf); }\n.lelas-ficha .k-p2-s button.off:after { content:\"\"; position:absolute; left:-10%; top:50%; width:120%; border-top:1px solid #CFC5BE; transform:rotate(-15deg); }\n.lelas-ficha .k-p2-s.k-err button { border-color:var(--k-red); }\n\n.lelas-ficha .k-p1 { color:var(--k-ink2) !important; }\n.lelas-ficha .k-or { display:flex; align-items:center; gap:10px; margin:12px 0; color:var(--k-mute); font-size:12px; }\n.lelas-ficha .k-or:before, .lelas-ficha .k-or:after { content:\"\"; flex:1; border-top:1px solid var(--k-line); }\n.lelas-ficha button.k-p2-o-old { display:block; width:100%; height:44px; border-radius:10px; border:1px solid var(--k-ink); background:#fff; font:600 14px/1 Poppins,sans-serif; color:var(--k-ink); text-decoration:none; cursor:pointer; }\n.lelas-ficha .k-p2-n { font-size:12px; color:var(--k-mute); text-align:center; margin-top:6px; }\n\n.lelas-ficha .js-product-promo-container .lelas-2do-par { display:none !important; }\n\n/* v13: estilo Elemental */\n.lelas-ficha .lx-rating { text-transform:uppercase; font-size:12px !important; font-weight:700 !important; letter-spacing:.6px; color:var(--k-ink) !important; gap:6px !important; }\n.lelas-ficha .lx-rating .lx-stars svg { fill:#F2A81D !important; width:15px !important; height:15px !important; }\n.lelas-ficha .lx-rating .lx-muted { color:var(--k-ink) !important; }\n.lelas-ficha .k-ben { list-style:none; margin:0 0 14px; padding:0; }\n.lelas-ficha .k-ben li { display:flex; align-items:center; gap:10px; font-size:14.5px; font-weight:600; color:var(--k-ink); line-height:1.3; margin:0 0 9px; }\n.lelas-ficha .k-ben li i { flex:0 0 22px; width:22px; height:22px; border-radius:50%; background:#E5F4EA; display:flex; align-items:center; justify-content:center; }\n.lelas-ficha .k-ben li i svg { width:13px; height:13px; stroke:#1C8A4B; fill:none; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; }\n.lelas-ficha .k-soc { display:flex; align-items:center; gap:10px; font-size:13px; color:var(--k-ink2); margin:0 0 22px; cursor:pointer; }\n.lelas-ficha .k-soc .k-avs { display:flex; flex:0 0 auto; }\n.lelas-ficha .k-soc .k-avs > span { width:30px; height:30px; border-radius:50%; overflow:hidden; border:2px solid #fff; margin-left:-8px; position:relative; }\n.lelas-ficha .k-soc .k-avs > span:first-child { margin-left:0; }\n.lelas-ficha .k-soc .k-avs .lf-av { position:absolute; left:0; top:0; transform-origin:0 0; }\n.lelas-ficha .k-soc b { color:var(--k-ink); }\n.lelas-ficha .k-tot { display:flex; align-items:baseline; justify-content:space-between; gap:8px; padding:14px 0 12px; border-top:1px solid var(--k-line); margin:4px 0 10px; }\n.lelas-ficha .k-tot s { font-size:15px; color:var(--k-mute); margin-right:8px; }\n.lelas-ficha .k-tot b { font:700 24px/1 Poppins,sans-serif; color:var(--k-ink); letter-spacing:-.4px; }\n.lelas-ficha .k-tot em { font-style:normal; font-size:12.5px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; color:var(--k-red); text-align:right; }\n.lelas-ficha .k-tot em.k-nudge { cursor:pointer; text-decoration:underline; text-underline-offset:3px; text-transform:none; letter-spacing:0; font-size:13.5px; }\n.lelas-ficha .k-trust { display:none !important; }\n.lelas-ficha .k-acc { margin:14px 0 24px; border-top:1px solid var(--k-line); }\n.lelas-ficha .k-acc details { border-bottom:1px solid var(--k-line); }\n.lelas-ficha .k-acc summary { list-style:none; display:flex; align-items:center; gap:12px; padding:13px 0; font-size:15px; font-weight:600; color:var(--k-ink); cursor:pointer; }\n.lelas-ficha .k-acc summary::-webkit-details-marker { display:none; }\n.lelas-ficha .k-acc summary i { flex:0 0 34px; width:34px; height:34px; border-radius:50%; background:#E5F4EA; display:flex; align-items:center; justify-content:center; }\n.lelas-ficha .k-acc summary i svg { width:17px; height:17px; stroke:#1C8A4B; fill:none; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }\n.lelas-ficha .k-acc summary:after { content:\"\"; margin-left:auto; width:8px; height:8px; border-right:2px solid var(--k-ink); border-bottom:2px solid var(--k-ink); transform:rotate(45deg); transition:transform .2s; margin-right:4px; }\n.lelas-ficha .k-acc details[open] summary:after { transform:rotate(-135deg); }\n.lelas-ficha .k-acc .k-acc-b { padding:0 0 14px 46px; font-size:14px; line-height:1.5; color:var(--k-ink2); }\n.lelas-ficha .k-acc .k-acc-b a { color:var(--k-ink) !important; font-weight:600; text-decoration:underline; text-underline-offset:3px; cursor:pointer; }\n\n/* v14: bloques Smud / Gomex */\nbody .lelas-ficha .js-product-promo-container .promotion-detail-title { display:flex !important; align-items:center; gap:12px; width:100%; color:var(--k-ink) !important; font-size:12.5px !important; letter-spacing:1.2px !important; margin:0 0 14px !important; justify-content:center; }\nbody .lelas-ficha .js-product-promo-container .promotion-detail-title:before, body .lelas-ficha .js-product-promo-container .promotion-detail-title:after { content:\"\"; flex:1; border-top:1px solid #CFC5BE; }\n.lelas-ficha .k-b-t .k-save { display:inline-block; margin-top:6px; background:#E5F4EA; color:#1C8A4B; font-size:11.5px; font-weight:700; padding:3px 8px; border-radius:6px; }\n.lelas-ficha .lelas-info { display:none !important; }\n.lelas-ficha .k-ship { text-align:center; font-size:13px; color:var(--k-ink2); margin:10px 0 0; }\n.lelas-ficha .k-ship b { color:var(--k-ink); }\n.lelas-ficha .k-ship .k-dot { display:inline-block; width:7px; height:7px; border-radius:50%; background:#1C8A4B; margin-right:7px; vertical-align:middle; box-shadow:0 0 0 3px rgba(28,138,75,.15); }\n.lelas-ficha .k-rev { display:flex; gap:12px; align-items:flex-start; border:1px solid var(--k-line); border-radius:14px; padding:14px; margin:16px 0 0; background:#fff; box-shadow:0 4px 14px rgba(43,26,20,.05); min-height:84px; }\n.lelas-ficha .k-rev .k-rev-av { flex:0 0 40px; width:40px; height:40px; border-radius:50%; background:var(--k-surf); color:var(--k-ink); font:700 16px/40px Poppins,sans-serif; text-align:center; }\n.lelas-ficha .k-rev b { font:600 14px/1.2 Poppins,sans-serif; color:var(--k-ink); }\n.lelas-ficha .k-rev .k-st { color:#F2A81D; font-size:13px; letter-spacing:1px; margin-left:6px; }\n.lelas-ficha .k-rev p { margin:4px 0 0 !important; font-size:13.5px; line-height:1.4; color:var(--k-ink2); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }\n.lelas-ficha .k-rev .k-ver { font-size:11.5px; color:#1C8A4B; font-weight:600; margin-top:4px; }\nbody .lelas-ficha .k-trust { display:grid !important; grid-template-columns:repeat(4,1fr); gap:4px; border:0; background:var(--k-surf); border-radius:16px; padding:14px 6px; margin:18px 0 8px; }\n.lelas-ficha .k-trust div { font-size:11px !important; }\n.lelas-ficha .k-trust i { width:38px; height:38px; border-radius:50%; background:#fff; display:flex; align-items:center; justify-content:center; }\n.lelas-ficha .k-trust svg { width:19px !important; height:19px !important; }\n.lelas-ficha .k-secure { display:flex; justify-content:center; margin:0 0 6px; }\n.lelas-ficha .k-secure span { display:inline-flex; align-items:center; gap:6px; background:#E5F4EA; color:#1C8A4B; font-size:12px; font-weight:600; padding:6px 12px; border-radius:999px; }\n.lelas-ficha .k-secure svg { width:14px; height:14px; stroke:#1C8A4B; fill:none; stroke-width:2; }\n.lelas-ficha .k-x { display:flex; align-items:center; gap:12px; background:#fff; border:1px solid var(--k-line); border-radius:12px; padding:10px; text-decoration:none !important; cursor:pointer; }\n.lelas-ficha .k-x .k-x-img { flex:0 0 56px; width:56px; height:56px; border-radius:10px; background:var(--k-surf) center/cover no-repeat; }\n.lelas-ficha .k-x .k-x-t { flex:1; font-size:12.5px; color:var(--k-ink2); line-height:1.3; }\n.lelas-ficha .k-x .k-x-t b { display:block; font:600 14px/1.2 Poppins,sans-serif; color:var(--k-ink); margin-bottom:2px; }\n.lelas-ficha .k-x .k-x-btn { flex:0 0 auto; background:var(--k-ink); color:#fff; font:600 12px/1 Poppins,sans-serif; padding:9px 12px; border-radius:999px; }\n.lelas-ficha .k-all { display:block; text-align:center; font-size:12.5px; color:var(--k-ink) !important; text-decoration:underline; text-underline-offset:3px; margin-top:10px; cursor:pointer; }\n.lelas-ficha .lx-w-res .k-rh { text-align:center; margin:0 0 6px; }\n.lelas-ficha .lx-w-res .k-pill { display:inline-flex; align-items:center; gap:7px; border:1px solid var(--k-line); border-radius:999px; padding:6px 14px; font-size:11.5px; font-weight:700; letter-spacing:1.2px; color:var(--k-ink); }\n.lelas-ficha .lx-w-res .k-pill:before { content:\"\"; width:7px; height:7px; border-radius:50%; background:var(--k-red); }\n.lelas-ficha .lx-w-res .k-rh h3 { font:700 25px/1.15 Poppins,sans-serif !important; letter-spacing:-.6px; color:var(--k-ink) !important; margin:12px 0 6px !important; }\n.lelas-ficha .lx-w-res .k-rh h3 span { color:var(--k-red); }\n.lelas-ficha .lx-w-res .k-rh div.k-rs { font-size:14px; color:var(--k-ink2); }\n.lelas-ficha .lx-w-res .k-rh div.k-rs em { font-style:normal; color:#F2A81D; letter-spacing:1px; margin-right:6px; }\n.lelas-ficha .lx-w-res .k-hide { display:none !important; }\nbody .lelas-ficha .lx-w-res > .nube-column { padding-bottom:4px !important; }\nbody:has(.lelas-ficha) .lf { padding-top:8px !important; }\n\n/* v15 */\n.lelas-ficha .k-sz button i { position:absolute; left:0; right:0; bottom:4px; font-style:normal; font-size:10px; font-weight:700; color:var(--k-red); letter-spacing:.3px; }\n.lelas-ficha .k-sz button.on i { color:#FFB4B8; }\n.lelas-ficha .k-sz button.k-low { padding-bottom:10px; }\n.lelas-ficha .js-product-promo-container .promotion-detail-scope { display:none !important; }\n.lelas-ficha .k-acc .promotion-detail-scope { display:block !important; font-size:12.5px !important; color:var(--k-mute) !important; margin:8px 0 0 !important; }\n.k-sticky { display:none !important; } /* 30/11: queda solo la barra de Wigy */\n.k-sticky { position:fixed; left:0; right:0; bottom:0; z-index:2147483000; background:#fff; box-shadow:0 -6px 24px rgba(43,26,20,.12); padding:10px 14px calc(10px + env(safe-area-inset-bottom)); display:flex; align-items:center; gap:10px; transform:translateY(110%); transition:transform .25s ease; font-family:\"Golos Text\",sans-serif; }\n.k-sticky.show { transform:none; }\n.k-sticky .k-st-img { flex:0 0 44px; width:44px; height:44px; border-radius:10px; background:#F7F3EE center/cover no-repeat; }\n.k-sticky .k-st-t { flex:1; min-width:0; line-height:1.2; }\n.k-sticky .k-st-t b { display:block; font:600 14px/1.2 Poppins,sans-serif; color:#2B1A14; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.k-sticky .k-st-t span { font-size:12px; color:#5E4A42; }\n.k-sticky .k-st-t s { color:#8A7B74; margin-right:4px; }\n.k-sticky button { flex:0 0 auto; height:46px; padding:0 18px; border:0; border-radius:10px; background:#2B1A14; color:#fff; font:600 14.5px/1 Poppins,sans-serif; cursor:pointer; }\nbody:has(.lelas-ficha) .k-desc { position:relative; max-height:520px; overflow:hidden; transition:max-height .3s; }\nbody:has(.lelas-ficha) .k-desc.open { max-height:none; }\nbody:has(.lelas-ficha) .k-desc:not(.open):after { content:\"\"; position:absolute; left:0; right:0; bottom:0; height:140px; background:linear-gradient(rgba(255,255,255,0),#fff); }\nbody:has(.lelas-ficha) .k-desc-btn, body:has(.lelas-ficha) .k-desc-btn { display:block; width:100%; height:46px; margin:8px 0 24px; border:1px solid #2B1A14; border-radius:10px; background:#fff; color:#2B1A14; font:600 14px/1 Poppins,sans-serif; cursor:pointer; }\n\n.lelas-ficha .k-rec { margin:12px 0 0; padding:12px; background:var(--k-surf); border-radius:12px; }\n.lelas-ficha .k-rec-q { font-size:13px; color:var(--k-ink); font-weight:600; margin:0 0 8px; }\n.lelas-ficha .k-rec-n { display:flex; gap:6px; }\n.lelas-ficha .k-rec-n button { flex:1; height:34px; border-radius:8px; border:1px solid var(--k-line); background:#fff; font:500 14px/1 \"Golos Text\",sans-serif; color:var(--k-ink); cursor:pointer; }\n.lelas-ficha .k-rec-n button.on { background:var(--k-ink); color:#fff; border-color:var(--k-ink); }\n.lelas-ficha .k-rec-r { font-size:13px; color:#1C8A4B; margin-top:8px; }\n.lelas-ficha .k-rec-r:empty { display:none; }\nbody .lelas-ficha .js-latest-products-available.k-hide-stock { display:none !important; }\n\n\n/* ===== v13 · estructura Smud con colores y letras de Lelas ===== */\nbody:has(.lelas-ficha) { background:#FFFFFF !important; }\nbody:has(.lelas-ficha) .head-main, body:has(.lelas-ficha) .js-head-main { background:#FFFFFF !important; }\n.lelas-ficha { --k-ink:#111111; --k-ink2:#4A4A4A; --k-mute:#8A8A8A; --k-line:#EFE2D6; --k-surf:#FCF4E6; --k-red:#B4121B; --s-acc:#B4121B; --s-tint:#FFF6F4; --s-pop:#B4121B; --s-head:Poppins,\"Golos Text\",sans-serif; color:var(--k-ink); }\n.lelas-ficha .k-tag { display:inline-block; background:var(--k-surf); color:var(--k-ink); font-size:13px; padding:7px 14px; border-radius:999px; margin:2px 0 12px; }\n.lelas-ficha .lx-rating { display:flex !important; align-items:center; flex-wrap:wrap; font-size:13px !important; font-weight:400 !important; text-transform:none !important; letter-spacing:0 !important; color:var(--k-ink) !important; gap:6px !important; margin:0 0 8px !important; }\nbody .lelas-ficha .lx-rating .lx-stars svg { fill:#F5B301 !important; width:15px !important; height:15px !important; }\n.lelas-ficha .lx-rating b { font-weight:700 !important; }\n.lelas-ficha .lx-rating .k-avs { display:inline-flex; margin-left:4px; }\n.lelas-ficha .lx-rating .k-avs > span { width:22px; height:22px; border-radius:50%; overflow:hidden; border:2px solid #FFFFFF; margin-left:-7px; position:relative; }\n.lelas-ficha .lx-rating .k-avs > span:first-child { margin-left:0; }\n.lelas-ficha .lx-rating .k-avs .lf-av { position:absolute; left:0; top:0; transform-origin:0 0; }\nbody .lelas-ficha .js-product-name { font-family:var(--s-head) !important; font-weight:700 !important; font-size:32px !important; letter-spacing:-.6px !important; line-height:1.05 !important; color:var(--k-ink) !important; margin:0 0 10px !important; }\nbody .lelas-ficha .js-price-display { font-family:var(--s-head) !important; font-weight:700 !important; font-size:26px !important; letter-spacing:-.4px !important; color:var(--k-ink) !important; }\nbody .lelas-ficha .js-payment-discount-price-product-container, body .lelas-ficha .js-payment-discount-price-product-container * { font-size:14px !important; color:var(--k-ink2) !important; }\nbody .lelas-ficha .js-payment-discount-price-product-container .js-payment-discount-price-product { color:var(--k-ink) !important; font-weight:600 !important; }\n.lelas-ficha .js-price-container { margin-bottom:16px !important; }\n.lelas-ficha .k-inst { font-size:14px; color:var(--k-ink2); margin-top:2px; }\n.lelas-ficha .k-ben { list-style:none; display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:0 0 16px; padding:0; }\n.lelas-ficha .k-ben li { display:flex; align-items:center; gap:10px; background:var(--k-surf); border-radius:14px; padding:14px 12px; font-size:13.5px; font-weight:600; line-height:1.25; color:var(--k-ink); margin:0; border:0; }\n.lelas-ficha .k-ben li svg { flex:0 0 22px; width:22px; height:22px; stroke:var(--k-ink); fill:none; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; }\n.lelas-ficha .k-sdesc { font-size:15px; line-height:1.55; color:var(--k-ink); margin:0 0 22px !important; }\n.lelas-ficha .k-sdesc b { font-weight:700; }\n.lelas-ficha .k-lab { font-size:14px !important; letter-spacing:0 !important; text-transform:none !important; font-weight:400 !important; color:var(--k-ink2) !important; }\n.lelas-ficha .k-lab > div { color:var(--k-ink2); }\n.lelas-ficha .k-lab span { color:var(--k-ink) !important; font-size:14px !important; margin-left:4px !important; }\n.lelas-ficha .k-lab div:first-child:after { content:\"\"; }\n.lelas-ficha .k-lab a { font-size:13px !important; color:var(--k-ink) !important; }\n.lelas-ficha .k-sw { gap:12px; }\n.lelas-ficha .k-sw button { width:58px; height:58px; border-radius:50%; border:0; }\n.lelas-ficha .k-sw button.on { box-shadow:0 0 0 2.5px #FFFFFF, 0 0 0 4.5px var(--k-ink); }\n.lelas-ficha .k-sz { gap:8px; }\n.lelas-ficha .k-sz button { height:50px; border-radius:12px; border:1.5px solid var(--k-line); background:#fff; font:600 15px/1 var(--s-head); }\n.lelas-ficha .k-sz button.on { background:var(--s-acc); border-color:var(--s-acc); color:#fff; }\n.lelas-ficha .k-sz button i { font-size:9.5px; font-weight:700; text-transform:uppercase; letter-spacing:.5px; color:var(--k-red); bottom:5px; }\n.lelas-ficha .k-sz button.on i { color:#FFD3D6; }\n.lelas-ficha .k-fit { font-size:13px; color:var(--k-ink2); }\n.lelas-ficha .k-rec { background:none; padding:0; margin:10px 0 0; }\n.lelas-ficha .k-rec-q { font-size:13px; font-weight:600; color:var(--k-ink); text-decoration:underline; text-underline-offset:3px; cursor:pointer; display:inline-block; }\n.lelas-ficha .k-rec-body { display:none; margin-top:10px; background:var(--k-surf); border-radius:14px; padding:12px; }\n.lelas-ficha .k-rec.open .k-rec-body { display:block; }\n.lelas-ficha .k-rec-t { font-size:13px; color:var(--k-ink2); margin:0 0 8px; }\n.lelas-ficha .k-rec-n button { height:36px; border-radius:10px; border:0; background:#fff; font:600 14px/1 var(--s-head); }\n.lelas-ficha .k-rec-n button.on { background:var(--s-acc); color:#fff; }\n.lelas-ficha .k-rec-r { color:var(--k-ink); font-size:13px; }\nbody .lelas-ficha .js-product-promo-container .promotion-detail-title { font-family:var(--s-head) !important; font-size:14px !important; letter-spacing:.3px !important; font-weight:700 !important; color:var(--k-ink) !important; margin:0 0 14px !important; }\nbody .lelas-ficha .js-product-promo-container .promotion-detail-title:before, body .lelas-ficha .js-product-promo-container .promotion-detail-title:after { border-top:1px solid #E3CFBF !important; }\n.lelas-ficha .k-b { background:#fff; border:1.5px solid var(--k-line); border-radius:14px; padding:16px; margin:0 0 12px; }\n.lelas-ficha .k-b.on { border:2px solid var(--s-acc); padding:15.5px; background:var(--s-tint); box-shadow:none; }\n.lelas-ficha .k-b i { flex:0 0 22px; width:22px; height:22px; border:1.5px solid #D9C3B3; }\n.lelas-ficha .k-b.on i { border:2px solid var(--s-acc); }\n.lelas-ficha .k-b.on i:after { inset:4px; background:var(--s-acc); }\n.lelas-ficha .k-b-t b { font:700 21px/1.1 var(--s-head); letter-spacing:-.3px; color:var(--k-ink); }\n.lelas-ficha .k-b-t span { font-size:14px; color:var(--k-ink2); margin-top:3px; }\n.lelas-ficha .k-b-t .k-save { background:none; padding:0; margin-top:4px; color:var(--k-red); font-size:13px; font-weight:600; border-radius:0; }\n.lelas-ficha .k-b-p b { font:700 21px/1.1 var(--s-head); letter-spacing:-.3px; }\n.lelas-ficha .k-b-p s { font-size:13px; color:var(--k-mute); }\n.lelas-ficha .k-b em { top:-1px; right:16px; transform:translateY(-100%); background:var(--s-acc); color:#fff; border:0; border-radius:8px 8px 0 0; font-size:11px; font-weight:700; letter-spacing:.6px; padding:5px 10px 4px; }\n.lelas-ficha .k-b.on em { top:-2px; }\n.lelas-ficha .k-p2 { border-top-color:var(--k-line); }\n.lelas-ficha .k-p2-h { font-size:12px; letter-spacing:.4px; }\n.lelas-ficha .k-p2-c button { border-radius:50%; width:40px; height:40px; border:0; }\n.lelas-ficha .k-p2-c button.on { box-shadow:0 0 0 2px var(--s-tint), 0 0 0 3.5px var(--k-ink); }\n.lelas-ficha .k-p2-s button { border-radius:10px; border:1.5px solid var(--k-line); font:600 13px/1 var(--s-head); }\n.lelas-ficha .k-p2-s button.on { background:var(--s-acc); border-color:var(--s-acc); }\n.lelas-ficha .k-x { background:var(--k-surf); border:0; border-radius:14px; padding:10px; }\n.lelas-ficha .k-x .k-x-img { border-radius:10px; }\n.lelas-ficha .k-x .k-x-t b { font:700 15px/1.2 var(--s-head); }\n.lelas-ficha .k-x .k-x-btn { background:var(--s-acc); color:#fff; font:700 12px/1 var(--s-head); padding:9px 14px; border-radius:999px; text-decoration:none; }\nbody .lelas-ficha .k-tot, body .lelas-ficha .k-trust, body .lelas-ficha .k-secure, body .lelas-ficha .k-ship, body .lelas-ficha .k-rev, body .lelas-ficha .js-latest-products-available { display:none !important; }\n.lelas-ficha .lx-rating .lx-sep ~ .lx-sep, .lelas-ficha .lx-rating .lx-muted { display:none !important; }\n.lelas-ficha .k-cv:before { content:\":\"; margin:0 4px 0 -4px; color:var(--k-ink2); }\n.lelas-ficha .k-stock { font-size:13px; color:var(--k-red); font-weight:600; margin:2px 0 10px; }\n.lelas-ficha .buy-button-container { position:relative; }\n.lelas-ficha .js-addtocart { height:62px !important; border-radius:14px !important; background:var(--s-acc) !important; border-color:var(--s-acc) !important; font-family:var(--s-head) !important; font-weight:700 !important; font-size:19px !important; letter-spacing:-.2px !important; text-transform:none !important; }\nbody .lelas-ficha .k-has-sub .js-addtocart { height:68px !important; padding:0 0 22px !important; line-height:1 !important; }\n.lelas-ficha .k-cta-sub { position:absolute; left:0; right:0; bottom:13px; text-align:center; color:#fff; font-size:12.5px; pointer-events:none; opacity:.9; }\n.lelas-ficha .k-assure { text-align:center; margin:12px 0 22px; font-size:13px; color:var(--k-ink); line-height:1.4; }\n.lelas-ficha .k-assure > div { display:flex; align-items:center; justify-content:center; gap:6px; margin:6px 0; }\n.lelas-ficha .k-assure .k-as-1 { font-size:14px; font-weight:600; margin-bottom:10px; }\n.lelas-ficha .k-assure svg { width:14px; height:14px; stroke:var(--k-ink); fill:none; stroke-width:1.8; }\n.lelas-ficha .k-acc { border-top:1px solid var(--k-line); margin:0 0 30px; }\n.lelas-ficha .k-acc details { border-bottom:1px solid var(--k-line); }\n.lelas-ficha .k-acc summary { font:600 16px/1.3 var(--s-head); color:var(--k-ink); padding:18px 0; gap:0; }\n.lelas-ficha .k-acc summary i { display:none; }\n.lelas-ficha .k-acc summary:after { content:\"\"; flex:0 0 28px; width:28px; height:28px; border:0; border-radius:50%; background:#F6E7D6 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23111111' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M7 10l5 5 5-5'/%3E%3C/svg%3E\") center/14px no-repeat; transform:none; margin-left:auto; }\n.lelas-ficha .k-acc details[open] summary:after { transform:rotate(180deg); }\n.lelas-ficha .k-acc .k-acc-b { padding:0 0 18px; font-size:14.5px; line-height:1.55; color:var(--k-ink2); }\n.lelas-ficha .lx-w-res .k-rh { margin:0 0 14px; }\n.lelas-ficha .lx-w-res .k-pill { border:0; background:var(--s-acc); color:#fff; padding:7px 14px; font-size:12.5px; letter-spacing:0; font-weight:500; border-radius:999px; }\n.lelas-ficha .lx-w-res .k-pill:before { display:none; }\n.lelas-ficha .lx-w-res .k-rh h3 { font:700 34px/1.05 var(--s-head) !important; letter-spacing:-1px; color:var(--k-ink) !important; margin:14px 0 8px !important; }\n.lelas-ficha .lx-w-res .k-rh h3 span { color:var(--s-acc); }\n.lelas-ficha .lx-w-res .k-rh div.k-rs { font-size:15px; color:var(--k-ink); }\nbody:has(.lelas-ficha) .lf h2 { font-family:Poppins,sans-serif !important; font-weight:700 !important; font-size:30px !important; letter-spacing:-.8px !important; color:#522C1F !important; }\n.lelas-ficha .lx-w-mat .nube-column[style] { border-radius:20px !important; }\nbody:has(.lelas-ficha) .k-desc:not(.open):after { background:linear-gradient(rgba(255,255,255,0),#FFFFFF) !important; }\nbody:has(.lelas-ficha) .k-desc-btn { border-radius:14px; border:1.5px solid #522C1F; background:transparent; font:700 15px/1 Poppins,sans-serif; }\n.k-sticky { background:transparent !important; box-shadow:none !important; padding:10px 16px calc(12px + env(safe-area-inset-bottom)) !important; }\n.k-sticky .k-st-img, .k-sticky .k-st-t { display:none !important; }\n.k-sticky button { flex:1 !important; height:54px !important; border-radius:999px !important; background:#B4121B !important; color:#FFFFFF !important; font:700 17px/1 Poppins,sans-serif !important; letter-spacing:-.2px !important; text-transform:none !important; box-shadow:0 6px 20px rgba(0,0,0,.12); }\n\n.lelas-ficha .k-ugc { display:flex; gap:12px; overflow-x:auto; scroll-snap-type:x mandatory; margin:18px -16px 22px; padding:0 16px 6px; -webkit-overflow-scrolling:touch; scrollbar-width:none; }\n.lelas-ficha .k-ugc::-webkit-scrollbar { display:none; }\n.lelas-ficha .k-ugc-c { flex:0 0 74%; max-width:290px; scroll-snap-align:start; background:var(--k-surf); border-radius:20px; overflow:hidden; text-align:left; }\n.lelas-ficha .k-ugc-img { display:block; width:100%; aspect-ratio:4/5; background:#EADCCB center/cover no-repeat; }\n.lelas-ficha .k-ugc-b { padding:14px 16px 16px; }\n.lelas-ficha .k-ugc-n { display:flex; justify-content:space-between; align-items:center; gap:8px; }\n.lelas-ficha .k-ugc-n b { font:700 16px/1.2 var(--s-head); color:var(--k-ink); }\n.lelas-ficha .k-ugc-n span { color:var(--k-ink); font-size:13px; letter-spacing:1px; }\n.lelas-ficha .k-ugc-v { font-size:11.5px; font-weight:700; letter-spacing:.6px; text-transform:uppercase; color:var(--s-acc); margin:6px 0 8px; }\n.lelas-ficha .k-ugc-b p { margin:0 !important; font-size:14px; line-height:1.45; color:var(--k-ink2); display:-webkit-box; -webkit-line-clamp:4; -webkit-box-orient:vertical; overflow:hidden; }\n\n.lelas-ficha .k-ugc-c { background:#F9FAFB; border:1px solid #E5E7EB; border-radius:18px; }\n.lelas-ficha .k-ugc-n b { font:600 16px/1.2 \"Golos Text\",sans-serif; color:#111827; display:inline-flex; align-items:center; gap:5px; }\n.lelas-ficha .k-ugc-n b svg { width:16px; height:16px; }\n.lelas-ficha .k-ugc-n span { color:#F5B301; font-size:15px; letter-spacing:1px; }\n.lelas-ficha .k-ugc-b p { color:#374151; font-size:15px; margin-top:8px !important; }\n.lelas-ficha .lx-w-res .k-rh div.k-rs em { color:#F5B301; }\n\n/* Texto sobre fondo blanco en negro; dentro de las tarjetas crema sigue el marrón Lelas */\n.lelas-ficha .k-ben, .lelas-ficha .k-x, .lelas-ficha .k-rec-body, .lelas-ficha .k-tag { --k-ink:#522C1F; --k-ink2:#7A5A4E; color:#522C1F; }\n.lelas-ficha .k-ben li, .lelas-ficha .k-tag { color:#522C1F !important; }\nbody .lelas-ficha .breadcrumbs, body .lelas-ficha .breadcrumbs a, body .lelas-ficha .breadcrumbs span { color:#8A8A8A !important; }\nbody .lelas-ficha .lx-rating, body .lelas-ficha .lx-rating * { color:#111111 !important; }\nbody .lelas-ficha .js-payment-discount-price-product-container, body .lelas-ficha .js-payment-discount-price-product-container * { color:#4A4A4A !important; }\nbody .lelas-ficha .js-payment-discount-price-product-container .js-payment-discount-price-product { color:#111111 !important; }\n/* despacho y reseñas */\n.lelas-ficha .lelas-info .lelas-desp-box { background:var(--k-surf) !important; border-radius:12px !important; }\n.lelas-ficha .lx-w-res .nube-box { height:auto !important; }\n";
  var ICO = {
    ruler: '<path d="M3 15l12-12 6 6L9 21z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',
    truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    swap: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>'
  };
  function svg(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + '</svg>'; }
  if (!document.getElementById('k-fonts')) { var lk = document.createElement('link'); lk.id = 'k-fonts'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&display=swap'; document.head.appendChild(lk); }
  var st = document.getElementById('k-v9') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'k-v9' }));
  st.textContent = css;
  function tag() {
    var ws = document.getElementById('nube-sdk-slot-after_product_detail_shipping_options'); if (!ws) return;
    var w = ws; while (w && w.children.length === 1) w = w.children[0];
    [].forEach.call(w.children, function (k) { var t = k.textContent; if (/Te faltan|Envío gratis/.test(t) && t.length < 300) k.classList.add('lx-w-envio'); else if (/Materialidad/.test(t) && t.length < 3000) k.classList.add('lx-w-mat'); else if (/Lo que dicen/.test(t)) k.classList.add('lx-w-res'); });
    document.querySelectorAll('.lx-w-res .nube-column').forEach(function (e) { if (getComputedStyle(e).borderTopColor === 'rgb(229, 231, 235)') e.classList.add('lx-w-card'); });
    if (!document.querySelector('.lx-w-h')) { var hp = [].filter.call(document.querySelectorAll('.lx-w-res p'), function (p) { return !p.closest('.k-ugc, .k-rh'); })[0]; hp && hp.classList.add('lx-w-h'); }
    document.querySelectorAll('.lx-w-envio *').forEach(function (e) { var cs = getComputedStyle(e); if (cs.color === 'rgb(13, 110, 253)') e.classList.add('lx-w-blue'); if (cs.color === 'rgb(152, 162, 179)') e.classList.add('lx-w-grey'); var bi = cs.backgroundImage; if (/34, 197, 94/.test(bi)) e.style.setProperty('background-image', bi.replace(/rgb\(34, 197, 94\)/g, 'rgb(43, 26, 20)').replace(/rgb\(224, 224, 224\)/g, 'rgb(231, 223, 215)'), 'important'); });
    document.querySelectorAll('.nube-box').forEach(function (b) { var p = getComputedStyle(b).position; if ((p === 'fixed' || p === 'sticky') && /Agregar al carrito/.test(b.textContent) && b.textContent.length < 60) b.classList.add('lx-w-sticky-off'); });
  }
  tag();

  var form = document.querySelector('.lelas-ficha .js-product-form');
  var vars = form.querySelector('.js-product-variants');
  var selects = {};
  vars.querySelectorAll('.js-product-variants-group').forEach(function (g) {
    var lab = g.querySelector('label').textContent.trim().toLowerCase();
    selects[lab] = g.querySelector('select');
  });
  var sizeSel = selects.talle, colorSel = selects.color;
  var sizeIdx = +sizeSel.name.match(/\d/)[0], colorIdx = +colorSel.name.match(/\d/)[0];
  function opt(v, i) { return v['option' + i]; }
  var imgByColor = {};
  (LS.variants || []).forEach(function (v) { if (v.image_url && !imgByColor[opt(v, colorIdx)]) imgByColor[opt(v, colorIdx)] = v.image_url.replace('-1024-1024', '-240-0'); });
  function stockOf(size, color) { var v = (LS.variants || []).filter(function (v) { return opt(v, sizeIdx) === size && opt(v, colorIdx) === color; })[0]; return v && v.available ? (v.stock === null ? 999 : v.stock) : 0; }
  function stockOk(size, color) {
    return (LS.variants || []).some(function (v) { return opt(v, sizeIdx) === size && opt(v, colorIdx) === color && v.available && (v.stock === null || v.stock > 0); });
  }

  var slug = (location.pathname.match(/\/productos\/([^\/]+)/) || [])[1];
  var SWATCH = {
    'ceci': {'Marrón': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/imagen-de-codex-4-sept-2026-13_38_23-41feee09fa199c0d7e17885399164717-480-0.webp' }, 'Negro': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/estaticos-ceci-792ee107e00aed9c1a17721400514998-480-0.webp' }, 'Beige': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/estaticos-ceci-1-d96a92bb9005e1932617721400514535-480-0.webp' }, 'Verde': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_9456-77613b5cfbe969b44217608080972062-480-0.webp' }},
    'birken-meli': { 'Beige': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_0218-d426e09b6841ec762b17902124626413-640-0.webp', crop: [290, 475, 470] }, 'Marrón': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_0218-d426e09b6841ec762b17902124626413-640-0.webp', crop: [690, 265, 450] }, 'Verde': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_0218-d426e09b6841ec762b17902124626413-640-0.webp', crop: [265, 965, 460] }, 'Negro': { src: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/img_0218-d426e09b6841ec762b17902124626413-640-0.webp', crop: [705, 770, 460] } }
  };
  // Miniatura de color: misma foto y mismo encuadre para todos los colores del modelo
  function paintSw(b, color, px) {
    var conf = (SWATCH[slug] || {})[color];
    if (!conf) { if (imgByColor[color]) b.style.backgroundImage = 'url(' + imgByColor[color] + ')'; return; }
    b.style.backgroundImage = 'url(' + conf.src + ')';
    if (conf.crop) {
      var k = px / conf.crop[2];
      b.style.backgroundSize = Math.round(1024 * k) + 'px ' + Math.round(1280 * k) + 'px';
      b.style.backgroundPosition = -Math.round((conf.crop[0] - conf.crop[2] / 2) * k) + 'px ' + -Math.round((conf.crop[1] - conf.crop[2] / 2) * k) + 'px';
    } else { b.style.backgroundSize = 'cover'; b.style.backgroundPosition = 'center'; }
  }
  var box = document.querySelector('.k-opts') || document.createElement('div');
  box.className = 'k-opts';
  var fit = (document.querySelector('.lx-talle b') || {}).textContent || '';
  var fitTxt = document.querySelector('.lx-talle span');
  var fitLine = fitTxt ? fitTxt.innerHTML.split('<a')[0].replace(/\s*$/, '') : '';
  box.innerHTML =
    '<div class="k-lab"><div>Color<span class="k-cv"></span></div></div><div class="k-sw"></div>' +
    '<div class="k-lab"><div>Talle</div><a class="k-guia">Guía de talles</a></div><div class="k-sz"></div>' +
    (fitLine ? '<div class="k-fit">' + svg('ruler').replace('<svg', '<svg') + '<span>' + fitLine + '</span></div>' : '') +
    '<div class="k-rec"><div class="k-rec-q">¿Qué talle me queda?</div><div class="k-rec-body"><div class="k-rec-t">Tocá el número que usás:</div><div class="k-rec-n"></div><div class="k-rec-r"></div></div></div>';
  vars.parentNode.insertBefore(box, vars);
  var sw = box.querySelector('.k-sw'), sz = box.querySelector('.k-sz');
  [].forEach.call(colorSel.options, function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.title = o.value; b.dataset.v = o.value;
    paintSw(b, o.value, 58);
    b.onclick = function () { pick(colorSel, o.value); }; sw.appendChild(b);
  });
  [].forEach.call(sizeSel.options, function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = o.value; b.dataset.v = o.value;
    b.onclick = function () { pick(sizeSel, o.value); }; sz.appendChild(b);
  });
  function pick(sel, v) { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); if (window.jQueryNuvem) jQueryNuvem(sel).trigger('change'); sync(); }
  function sync() {
    box.querySelector('.k-cv').textContent = colorSel.value;
    sw.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === colorSel.value); });
    setTimeout(function () { stockAlert(); stockLine(); cuotas(); }, 120);
    sz.querySelectorAll('button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.v === sizeSel.value); b.classList.toggle('off', !stockOk(b.dataset.v, colorSel.value));
      var st = stockOf(b.dataset.v, colorSel.value), low = st > 0 && st <= 5;
      b.classList.toggle('k-low', low); var i = b.querySelector('i');
      if (low) { if (!i) { i = document.createElement('i'); b.appendChild(i); } i.textContent = st === 1 ? 'Último' : 'Últimos ' + st; } else if (i) i.remove();
    });
  }
  sync();
  box.querySelector('.k-guia').onclick = function () { var a = document.querySelector('.lx-guia'); if (a) a.click(); };
  // Recomendador de talle: número que usa la clienta + regla de horma del modelo
  var HORMA = { 'ceci': { d: -1, t: 'la Ceci tiene horma grande' }, 'birken-meli': { d: 0, t: 'la Meli tiene horma normal' } }[slug];
  if (HORMA) {
    var sizes = [].map.call(sizeSel.options, function (o) { return { v: o.value, n: o.value.split('/').map(Number) }; });
    var nums = []; sizes.forEach(function (x) { x.n.forEach(function (k) { if (k && nums.indexOf(k) < 0) nums.push(k); }); });
    nums.sort(function (a, b) { return a - b; });
    var rn = box.querySelector('.k-rec-n'), rr = box.querySelector('.k-rec-r');
    box.querySelector('.k-rec-q').onclick = function () { box.querySelector('.k-rec').classList.toggle('open'); };
    nums.forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = k;
      b.onclick = function () {
        rn.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        var t = Math.max(nums[0], k + HORMA.d), hit = sizes.filter(function (x) { return x.n.indexOf(t) >= 0; })[0] || sizes[0];
        pick(sizeSel, hit.v);
        rr.innerHTML = 'Te recomendamos el <b>' + hit.v + '</b>: ' + HORMA.t + '. Ya quedó seleccionado.';
      };
      rn.appendChild(b);
    });
  }


  var promo = form.querySelector('.js-product-promo-container');
  var offer = promo && promo.querySelector('.lx-offer');
  var qIn = form.querySelector('.js-quantity-input');
  if (promo && offer && qIn && !promo.querySelector('.k-bund')) {
    var p = +offer.getAttribute('data-p') || 0;
    var m = function (n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var bund = document.createElement('div'); bund.className = 'k-bund';
    bund.innerHTML =
      '<div class="k-b" data-q="1"><i></i><div class="k-b-t"><b>1 par</b><span>Precio regular</span></div><div class="k-b-p"><b>' + m(p) + '</b></div></div>' +
      '<div class="k-b" data-q="2"><em>Más elegido</em><i></i><div class="k-b-t"><b>2 pares</b><span>2 pares por ' + m(p) + '</span><span class="k-save">Ahorrás ' + m(p) + '</span></div><div class="k-b-p"><b>' + m(p / 2) + ' c/u</b><s>' + m(p * 2) + '</s></div></div>';
    offer.parentNode.insertBefore(bund, offer.nextSibling);
    var tot = document.createElement('div'); tot.className = 'k-tot';
    var actionsEl = form.querySelector('.product-actions'); actionsEl.parentNode.insertBefore(tot, actionsEl);
    var paintTot = function () {
      tot.innerHTML = mode === 2
        ? '<div><s>' + m(p * 2) + '</s><b>' + m(p) + '</b></div><em>Ahorrás ' + m(p) + '</em>'
        : '<div><b>' + m(p) + '</b></div><em class="k-nudge">Llevá 2 pares por ' + m(p) + ' →</em>';
      var n = tot.querySelector('.k-nudge'); if (n) n.onclick = function () { mode = 2; syncB(); };
    };
    var mode = 1, par2 = { color: colorSel.value, size: sizeSel.value };
    var SIS = ({'ceci': { name: 'Birken Meli', url: '/productos/birken-meli/', img: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/dsc08543-adb90e68947c45810217902124619697-480-0.webp' }, 'birken-meli': { name: 'Ceci', url: '/productos/ceci/', img: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/estaticos-ceci-1-d96a92bb9005e1932617721400514535-480-0.webp' }})[slug];
    var panel = document.createElement('div'); panel.className = 'k-p2';
    var link2 = (promo.querySelector('.lelas-2do-par') || {}).href || '/2x1/';
    panel.innerHTML = '<div class="k-p2-h k-p1">Par 1 <span></span></div>' +
      '<div class="k-p2-h">Par 2 <span></span></div><div class="k-p2-c"></div><div class="k-p2-s"></div>' +
      '<div class="k-or"><span>o</span></div>' +
      (SIS ? '<a class="k-x k-p2-o"><span class="k-x-img" style="background-image:url(' + SIS.img + ')"></span><span class="k-x-t"><b>' + SIS.name + '</b>Para tu segundo par</span><span class="k-x-btn">Elegir</span></a>' : '') +
      '<a class="k-all k-p2-all">Ver todos los modelos del 2x1</a>' +
      '<div class="k-p2-n">Guardamos este par en tu carrito y elegís el otro.</div>';
    bund.querySelector('.k-b[data-q="2"]').appendChild(panel);
    panel.onclick = function (e) { e.stopPropagation(); };
    var pc = panel.querySelector('.k-p2-c'), ps = panel.querySelector('.k-p2-s');
    [].forEach.call(colorSel.options, function (o) { var b = document.createElement('button'); b.type = 'button'; b.dataset.v = o.value; b.title = o.value; paintSw(b, o.value, 40); b.onclick = function () { par2.color = o.value; syncB(); }; pc.appendChild(b); });
    [].forEach.call(sizeSel.options, function (o) { var b = document.createElement('button'); b.type = 'button'; b.dataset.v = o.value; b.textContent = o.value; b.onclick = function () { par2.size = o.value; syncB(); }; ps.appendChild(b); });
    var touched = false;
    var syncB = function () {
      if (!touched) { par2.color = colorSel.value; par2.size = sizeSel.value; }
      bund.querySelectorAll('.k-b').forEach(function (b) { b.classList.toggle('on', +b.dataset.q === mode); }); paintTot();
      panel.querySelector('.k-p1 span').textContent = colorSel.value + ' · ' + sizeSel.value;
      panel.querySelector('.k-p2-h:not(.k-p1) span').textContent = par2.color + ' · ' + par2.size;
      var ctaBtn = form.querySelector('.js-addtocart'); if (ctaBtn && ctaBtn.tagName === 'INPUT') ctaBtn.value = mode === 2 ? 'Agregar los 2 pares' : 'Agregar al carrito';
      pc.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === par2.color); });
      ps.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === par2.size); b.classList.toggle('off', !stockOk(b.dataset.v, par2.color)); });
    };
    pc.addEventListener('click', function () { touched = true; }, true);
    ps.addEventListener('click', function () { touched = true; }, true);
    bund.querySelectorAll('.k-b').forEach(function (b) { b.onclick = function () { mode = +b.dataset.q; syncB(); }; });
    colorSel.addEventListener('change', syncB); sizeSel.addEventListener('change', syncB);
    box.addEventListener('click', function () { setTimeout(syncB, 30); });
    // Agregar al carrito con 2 pares: primero se suma el par 2 y después el theme agrega el par 1
    var cta = form.querySelector('.js-addtocart'), busy = false;
    var goOther = function (url, el) {
      el.style.opacity = '.6'; el.style.pointerEvents = 'none';
      var fd = new FormData(form); fd.set('quantity', '1');
      fetch(form.getAttribute('action') || '/comprar/', { method: 'POST', body: fd, credentials: 'same-origin' })
        .catch(function () {}).then(function () { location.href = url; });
    };
    var xo = panel.querySelector('.k-x'); if (xo) xo.onclick = function () { goOther(SIS.url, xo); };
    var xa = panel.querySelector('.k-p2-all'); xa.onclick = function () { goOther(link2, xa); };
    cta.addEventListener('click', function (e) {
      if (mode !== 2 || busy) return;
      if (!stockOk(par2.size, par2.color)) { e.preventDefault(); e.stopImmediatePropagation(); ps.classList.add('k-err'); setTimeout(function () { ps.classList.remove('k-err'); }, 1200); return; }
      e.preventDefault(); e.stopImmediatePropagation(); busy = true;
      var fd = new FormData(form); fd.set('quantity', '1');
      fd.set(sizeSel.name, par2.size); fd.set(colorSel.name, par2.color);
      fetch(form.getAttribute('action') || '/comprar/', { method: 'POST', body: fd, credentials: 'same-origin' })
        .catch(function () {}).then(function () { cta.click(); setTimeout(function () { busy = false; }, 1500); });
    }, true);
    syncB();
    var stockEl = form.querySelector('.js-latest-products-available');
    var anchorP = stockEl || form.querySelector('.product-actions');
    anchorP.parentNode.insertBefore(promo, anchorP);
  }

  // v13: beneficios, prueba social, total con ahorro y acordeón de compra (estilo Elemental)
  // Estilo Smud: frase en píldora, beneficios en tarjetas 2×2 y descripción corta con palabras clave en negrita
  var BI = {
    feather: '<path d="M20 4C10 4 5 10 5 19"/><path d="M5 19c6 0 11-3 13-9"/><path d="M9 15h5"/>',
    grip: '<path d="M4 17c3 2 13 2 16 0"/><path d="M6 13h12M8 9h8"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    strap: '<rect x="4" y="9" width="16" height="6" rx="3"/><path d="M15 9v6"/>',
    buckle: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M12 7v10M3 12h4M17 12h4"/>',
    soft: '<path d="M4 15c2-4 5-6 8-6s6 2 8 6"/><path d="M4 15h16"/>',
    base: '<path d="M3 16h18"/><path d="M5 16c0-3 3-6 7-6s7 3 7 6"/>',
    fit: '<path d="M3 15l12-12 6 6L9 21z"/><path d="M7 11l2 2M10 8l2 2"/>'
  };
  var MOD = {
    'ceci': {
      pill: 'Sandalias de goma livianas para todo el verano',
      ben: [['feather', 'Livianas y flexibles'], ['grip', 'Suela antideslizante'], ['drop', 'Se pueden mojar'], ['strap', 'Ajuste con abrojo']],
      txt: 'Sandalias de goma (PVC) <b>flexibles y livianas</b>, con <b>suela antideslizante</b> y ajuste con <b>abrojo en el tobillo</b>. Las podés <b>mojar</b> y se limpian con un paño húmedo.'
    },
    'birken-meli': {
      pill: 'La clásica de dos tiras, liviana y cómoda',
      ben: [['buckle', 'Hebilla regulable'], ['soft', 'Plantilla de pana'], ['base', 'Base de PVC liviano'], ['fit', 'Horma normal']],
      txt: 'Tiras de goma con <b>hebilla metálica regulable</b>, <b>plantilla de pana</b> y <b>base de PVC liviano</b>. <b>Horma normal</b>: pedí tu talle de siempre.'
    }
  }[slug];
  var priceBox = document.querySelector('.lelas-ficha .js-price-container');
  if (priceBox && MOD && !document.querySelector('.k-ben')) {
    var nameEl = document.querySelector('.lelas-ficha .js-product-name'), rat = document.querySelector('.lelas-ficha .lx-rating');
    var pill = document.createElement('div'); pill.className = 'k-tag'; pill.textContent = MOD.pill;
    (rat || nameEl).parentNode.insertBefore(pill, rat || nameEl);
    var ul = document.createElement('ul'); ul.className = 'k-ben';
    ul.innerHTML = MOD.ben.map(function (t) { return '<li><svg viewBox="0 0 24 24">' + BI[t[0]] + '</svg><span>' + t[1] + '</span></li>'; }).join('');
    priceBox.parentNode.insertBefore(ul, priceBox.nextSibling);
    var sd = document.createElement('p'); sd.className = 'k-sdesc'; sd.innerHTML = MOD.txt;
    ul.parentNode.insertBefore(sd, ul.nextSibling);
  }
  var actions = form.querySelector('.product-actions');
  var info = document.querySelector('.lelas-info');
  var trust = document.querySelector('.k-trust') || document.createElement('div');
  trust.className = 'k-trust';
  trust.innerHTML = '<div><i>' + svg('truck') + '</i><span><b>Envío gratis</b>desde $150.000</span></div>' +
    '<div data-pay><i>' + svg('bank') + '</i><span><b>Transferencia</b>10% de descuento</span></div>' +
    '<div><i>' + svg('swap') + '</i><span><b>Cambios</b>dentro de 10 días</span></div>' +
    '<div><i><svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2 6.4 20.2l1.1-6.3L2.9 9.5l6.3-.9z"/></svg></i><span><b><span class="k-avg">' + (((document.querySelector('.lx-rating') || {}).textContent || '').match(/\d,\d/) || ['4,8'])[0] + '</span> de 5</b>en reseñas</span></div>';


  // Despacho debajo del botón (dato de Wigy) y reseña corta
  var ship = document.querySelector('.k-ship') || document.createElement('div'); ship.className = 'k-ship';
  actions.parentNode.insertBefore(ship, actions.nextSibling);
  function paintShip() {
    var d = document.querySelector('.lelas-desp-box'); var t = d ? d.textContent.replace(/\s+/g, ' ') : '';
    var left = (t.match(/(\d+h\s*\d+m)/) || [])[1];
    ship.innerHTML = /HOY/i.test(t) ? '<span class="k-dot"></span>' + (left ? 'Si comprás en las próximas <b>' + left.replace('h', ' h').replace('m', ' min') + '</b>, lo despachamos hoy.' : 'Comprando hoy, <b>lo despachamos en el día</b>.') : '';
    ship.style.display = ship.innerHTML ? '' : 'none';
  }
  paintShip(); setInterval(paintShip, 30000);
  var revEl = document.querySelector('.k-rev') || ship; revEl.parentNode.insertBefore(trust, revEl.nextSibling);
  var acc = document.querySelector('.k-acc') || document.createElement('div');
  acc.className = 'k-acc';
  var IC = {
    truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',
    swap: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    ruler: '<path d="M3 15l12-12 6 6L9 21z"/><path d="M7 11l2 2M10 8l2 2M13 5l2 2"/>',
    two: '<rect x="3" y="8" width="8" height="12" rx="2"/><rect x="13" y="4" width="8" height="12" rx="2"/>'
  };
  function sum(ic, t, body, open) { return '<details' + (open ? ' open' : '') + '><summary><i><svg viewBox="0 0 24 24">' + IC[ic] + '</svg></i>' + t + '</summary><div class="k-acc-b">' + body + '</div></details>'; }
  acc.innerHTML =
    sum('truck', '¿Cómo son los envíos?', 'Enviamos a todo el país por Correo Argentino. El envío es gratis en compras desde $150.000. Si comprás antes del horario de corte, despachamos el mismo día.') +
    sum('swap', '¿Puedo cambiar el talle?', 'Podés cambiar el talle dentro de los 10 días de recibido tu pedido.') +
    sum('card', '¿Cuáles son los medios de pago?', '<span class="k-inst-acc"></span>10% de descuento pagando con transferencia. <a class="k-pay">Ver todos los medios de pago</a>') +
    sum('ruler', '¿Qué talle pido?', (fitLine || '') + ' <a class="k-guia2">Ver la tabla de medidas</a>') +
    sum('two', '¿Cómo funciona el 2x1?', 'Llevás 2 pares y pagás 1. Podés combinarla con cualquier modelo de la categoría 2x1 Verano; el descuento se aplica en el carrito.');
  var sec = document.createElement('div'); sec.className = 'k-secure';
  sec.innerHTML = '<span><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Compra protegida · Datos cifrados</span>';
  trust.parentNode.insertBefore(sec, trust.nextSibling);
  sec.parentNode.insertBefore(acc, sec.nextSibling);
  var faq2 = acc.querySelectorAll('.k-acc-b')[4];
  if (faq2) [].forEach.call(document.querySelectorAll('.lelas-ficha .js-product-promo-container .promotion-detail-scope'), function (pEl) { faq2.appendChild(pEl.cloneNode(true)); });
  var g2 = acc.querySelector('.k-guia2'); if (g2) g2.onclick = function () { var a = document.querySelector('.lx-guia'); if (a) a.click(); };
  acc.querySelector('.k-pay').onclick = function () { var l = document.querySelector('.lelas-info .js-modal-open-private'); if (l) l.click(); };
  trust.querySelector('[data-pay]').onclick = function () { var l = document.querySelector('.lelas-info .js-modal-open-private'); if (l) l.click(); };
  function revHead() {
    var res = document.querySelector('.lx-w-res'); var h = document.querySelector('.lx-w-h');
    if (!res || !h || res.querySelector('.k-rh')) return;
    var sub = h.nextElementSibling;
    var r = document.querySelector('.lx-rating'); var txt = r ? r.textContent : '';
    var avg = (txt.match(/(\d,\d)/) || [])[1] || '4,8', cnt = (txt.match(/([\d.]+)\s*reseñas/) || [])[1];
    if (!cnt) return;
    var box = document.createElement('div'); box.className = 'k-rh';
    var cntR = +cnt.replace(/\./g, ''), big = cntR >= 1000 ? '+' + (Math.floor(cntR / 100) * 100).toLocaleString('es-AR') : cnt;
    box.innerHTML = '<span class="k-pill">' + avg + ' de 5 · ' + cnt + ' reseñas verificadas</span><h3>' + (cntR >= 500 ? 'Amada por <span>' + big + '</span> clientas' : 'Lo que dicen <span>nuestras clientas</span>') + '</h3><div class="k-rs">Que nuestras clientas hablen por nosotras.</div>';
    h.parentNode.insertBefore(box, h); h.classList.add('k-hide'); if (sub && /reseñas/.test(sub.textContent)) sub.classList.add('k-hide');
  }
  // Barra fija abajo (estilo Smud): aparece cuando el botón principal sale de pantalla
  if (!document.querySelector('.k-sticky')) {
    var bar = document.createElement('div'); bar.className = 'k-sticky';
    bar.innerHTML = '<span class="k-st-img"></span><span class="k-st-t"><b></b><span></span></span><button type="button"></button>';
    document.body.appendChild(bar);
    var mainCta = form.querySelector('.js-addtocart');
    var paintBar = function () {
      var two = !!document.querySelector('.k-b.on[data-q="2"]');
      var conf = (SWATCH[slug] || {})[colorSel.value];
      var im = bar.querySelector('.k-st-img'); paintSw(im, colorSel.value, 44); if (!conf && imgByColor[colorSel.value]) im.style.backgroundSize = 'cover';
      bar.querySelector('b').textContent = (document.querySelector('.js-product-name') || {}).textContent.trim() + ' · ' + sizeSel.value;
      var pr = ((document.querySelector('.lelas-ficha .js-price-display') || {}).textContent || '').trim().replace(/,00$/, '');
      bar.querySelector('.k-st-t span').innerHTML = two ? '2 pares por <b style="display:inline;font:inherit;font-weight:700">' + pr + '</b>' : pr;
      bar.querySelector('button').textContent = two ? 'Agregar 2 pares' : 'Agregar al carrito';
    };
    bar.querySelector('button').onclick = function () { mainCta.click(); };
    form.addEventListener('click', function () { setTimeout(paintBar, 60); });
    colorSel.addEventListener('change', paintBar); sizeSel.addEventListener('change', paintBar);
    paintBar();
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      var e = es[0], on = !e.isIntersecting && e.boundingClientRect.top < 0; bar.classList.toggle('show', on);
      // el aviso de «Compró…» de abajo sube para no taparse con la barra
      [].forEach.call(document.querySelectorAll('body *'), function (el) {
        if (el === bar || el.children.length > 12) return; var cs = getComputedStyle(el);
        if (cs.position === 'fixed' && /Compr[oó]/.test(el.textContent) && el.textContent.length < 220 && parseFloat(cs.bottom) < 120) el.style.transform = on ? 'translateY(-' + (bar.offsetHeight + 6) + 'px)' : '';
      });
    }).observe(mainCta);
  }
  // Descripción larga: se muestra el comienzo y se despliega con «Ver más»
  function social() {
    var rat = document.querySelector('.lelas-ficha .lx-rating'); if (!rat || rat.querySelector('.k-avs')) return;
    var cards = [].slice.call(document.querySelectorAll('.lf-card')).slice(0, 3); if (!cards.length) return;
    var avs = document.createElement('span'); avs.className = 'k-avs';
    cards.forEach(function (c) {
      var av = c.querySelector('.lf-av'); if (!av) return;
      var cs = getComputedStyle(av), w = parseFloat(cs.width) || 48;
      var k = 22 / w, holder = document.createElement('span'), cl = av.cloneNode(true);
      cl.style.width = cs.width; cl.style.height = cs.height; cl.style.backgroundSize = cs.backgroundSize; cl.style.backgroundPosition = cs.backgroundPosition; cl.style.backgroundImage = cs.backgroundImage; cl.style.borderRadius = '0'; cl.style.display = 'block'; cl.style.transform = 'scale(' + k + ')';
      holder.appendChild(cl); avs.appendChild(holder);
    });
    rat.appendChild(avs);
  }
  function revCard() {
    if (document.querySelector('.k-rev')) return;
  var revs = [].slice.call(document.querySelectorAll('.lx-w-card')).map(function (c) {
    var ls = c.innerText.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    var q = ls.slice(1).sort(function (a, b) { return b.length - a.length; })[0] || '';
    return { n: ls[0], q: q.replace(/^"|"$/g, '') };
  }).filter(function (r) { return r.n && r.q.length > 20 && r.q.length < 260; });
  var seen = {}; revs = revs.filter(function (r) { if (seen[r.n + r.q]) return false; seen[r.n + r.q] = 1; return true; });
  if (revs.length) {
    var rv = document.createElement('div'); rv.className = 'k-rev';
    ship.parentNode.insertBefore(rv, ship.nextSibling);
    var ri = 0, showRev = function () { var r = revs[ri % revs.length]; ri++; rv.innerHTML = '<p class="k-rev-q">“' + r.q + '”</p><div class="k-rev-m"><span>★★★★★</span>' + r.n + ' · Compra verificada</div>'; };
    showRev(); setInterval(showRev, 5000);
  }
  }
  // La descripción usa League Spartan 900: los títulos pasan a la serif de la ficha
  function descFonts() {
    var d = document.querySelector('.js-product-description'); if (!d || d.dataset.kf) return; d.dataset.kf = 1;
    [].forEach.call(d.querySelectorAll('*'), function (e) {
      var cs = getComputedStyle(e);
      if (/League Spartan/.test(cs.fontFamily)) { e.style.setProperty('font-family', '"Playfair Display",Georgia,serif', 'important'); e.style.setProperty('font-weight', '400', 'important'); e.style.setProperty('letter-spacing', '0', 'important'); }
    });
    var h = document.querySelector('#ns-block-description');
    if (h) [].forEach.call(h.children, function (c) { if (/^\s*Descripci[oó]n\s*$/.test(c.textContent)) { c.style.setProperty('font-family', '"Playfair Display",Georgia,serif', 'important'); c.style.setProperty('font-weight', '400', 'important'); c.style.setProperty('font-size', '30px', 'important'); } });
  }
  function descFold() {
  var desc = document.querySelector('.lelas-ficha .js-product-description, #ns-block-description .js-product-description');
  if (desc && !desc.classList.contains('k-desc') && desc.offsetHeight > 900) {
    desc.classList.add('k-desc');
    var more = document.createElement('button'); more.type = 'button'; more.className = 'k-desc-btn'; more.textContent = 'Leer la descripción completa';
    desc.parentNode.insertBefore(more, desc.nextSibling);
    more.onclick = function () { var o = desc.classList.toggle('open'); more.textContent = o ? 'Ver menos' : 'Leer la descripción completa'; if (!o) desc.scrollIntoView({ block: 'start' }); };
  }
  }
  // El carrito muestra «-% $0,00» en cada línea: se oculta ese renglón vacío
  function cartFix() {
    [].forEach.call(document.querySelectorAll('.js-cart-item-subtotal-compare-price-container'), function (e) { if (/\$\s?0,00/.test(e.textContent)) e.style.display = 'none'; });
  }
  function avgFix() {
    var m = ((document.querySelector('.lx-rating') || {}).textContent || '').match(/\d,\d/); var el = document.querySelector('.k-avg');
    if (m && el) el.textContent = m[0];
  }
  // «¡Solo quedan 36 en stock!» no genera urgencia: el aviso del theme se muestra solo con 5 o menos
  function stockAlert() {
    var a = document.querySelector('.lelas-ficha .js-latest-products-available'); if (!a) return;
    var n = parseInt(((a.querySelector('.js-product-stock') || {}).textContent || '').replace(/\D/g, ''), 10);
    a.classList.toggle('k-hide-stock', !(n > 0 && n <= 5));
  }
  // Cuotas reales tomadas del cuadro de medios de pago del theme
  function cuotas() {
    var m = document.querySelector('.installments-modal, #installments-modal, [class*=installments-modal]'); if (!m) return;
    var best = null, re = /(\d+)\s*cuotas\s*de\s*\$\s*([\d.]+)(?:,\d+)?\s*sin\s*inter[eé]s/g, x;
    while ((x = re.exec(m.textContent.replace(/\s+/g, ' ')))) { if (+x[1] <= 3 && (!best || +x[1] > +best[0])) best = [x[1], x[2]]; }
    if (!best) return;
    var txt = best[0] + ' cuotas sin interés de $' + best[1];
    var pc = document.querySelector('.lelas-ficha .js-price-container');
    var el = document.querySelector('.k-inst'); if (!el && pc) { el = document.createElement('div'); el.className = 'k-inst'; pc.appendChild(el); }
    if (el && el.textContent !== txt) el.textContent = txt;
    var a = document.querySelector('.k-inst-acc'); if (a) a.textContent = txt + ' con tarjeta de crédito. ';
  }
  // Stock: aviso propio, sereno, solo con 5 pares o menos del talle elegido
  function stockLine() {
    var n = stockOf(sizeSel.value, colorSel.value), el = document.querySelector('.k-stock');
    var anchor = document.querySelector('.lelas-ficha .js-latest-products-available'); if (!anchor) return;
    if (!el) { el = document.createElement('div'); el.className = 'k-stock'; anchor.parentNode.insertBefore(el, anchor); }
    el.textContent = n > 0 && n <= 5 ? (n === 1 ? 'Queda 1 par en este talle.' : 'Quedan ' + n + ' pares en este talle.') : '';
    el.style.display = el.textContent ? '' : 'none';
  }
  // Debajo del botón (Smud): pocas líneas de confianza, centradas; el despacho va dentro del botón
  function assure() {
    var act = document.querySelector('.lelas-ficha .product-actions'); if (!act) return;
    var el = document.querySelector('.k-assure');
    if (!el) { el = document.createElement('div'); el.className = 'k-assure'; act.parentNode.insertBefore(el, act.nextSibling); }
    var inst = (document.querySelector('.k-inst') || {}).textContent || '';
    var html = (inst ? '<div class="k-as-1">' + inst + '</div>' : '') +
      '<div><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg>10% de descuento pagando con transferencia</div>' +
      '<div><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/></svg>Cambio de talle dentro de los 10 días</div>' +
      '<div><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Envío gratis desde $150.000 a todo el país</div>';
    if (el.innerHTML !== html) el.innerHTML = html;
    var d = document.querySelector('.lelas-desp-box'), t = d ? d.textContent : '';
    var wrap = document.querySelector('.lelas-ficha .buy-button-container'), sub = document.querySelector('.k-cta-sub');
    if (wrap && !sub) { sub = document.createElement('span'); sub.className = 'k-cta-sub'; wrap.appendChild(sub); }
    if (sub) { var now = new Date(); var txtS = /HOY/i.test(t) ? 'Se despacha hoy ' + now.getDate() + '/' + (now.getMonth() + 1) : ''; sub.textContent = txtS; wrap.classList.toggle('k-has-sub', !!txtS); }
  }
  // Reseñas con foto (estilo Smud «Amado por…»): fotos reales de Revie, 4 y 5 estrellas, con comentario
  var ugcLoading = false;
  function photoRevs() {
    var head = document.querySelector('.lx-w-res .k-rh'); if (!head || document.querySelector('.k-ugc') || ugcLoading) return;
    var id = window.LS && LS.product && LS.product.id; if (!id || !window.fetch) return;
    ugcLoading = true;
    fetch('https://revie-reviewcache.b-cdn.net/tiendanube/5617986/5617986-' + id + '.txt').then(function (r) { return r.json(); }).then(function (j) {
      var list = (j.products || []).filter(function (r) {
        var img = (r.images || []).filter(function (i) { return i.active !== false; })[0];
        return r.stars >= 4 && img && r.comment && r.comment.trim().length >= 15;
      }).slice(0, 12);
      if (list.length < 3) return;
      var esc = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };
      var box = document.createElement('div'); box.className = 'k-ugc';
      box.innerHTML = list.map(function (r) {
        var img = r.images.filter(function (i) { return i.active !== false; })[0].src;
        var c = r.customer || {}, name = (c.firstName || 'Clienta') + (c.lastName ? ' ' + c.lastName.charAt(0) + '.' : '');
        return '<div class="k-ugc-c"><span class="k-ugc-img" style="background-image:url(' + img + ')"></span><div class="k-ugc-b"><div class="k-ugc-n"><b>' + esc(name) + '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1D9BF0"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></b><span>' + '★★★★★'.slice(0, r.stars) + '</span></div><p>"' + esc(r.comment.trim()) + '"</p></div></div>';
      }).join('');
      head.parentNode.insertBefore(box, head.nextSibling);
    }).catch(function () { ugcLoading = false; });
  }
  function late() { photoRevs(); stockAlert(); stockLine(); cuotas(); assure(); tag(); social(); revCard(); revHead(); descFold(); avgFix(); cartFix(); }
  late();
  var lt = 0, li = setInterval(function () { late(); if (++lt > 40) clearInterval(li); }, 1000);
  setInterval(cartFix, 2000);
  }
})();

