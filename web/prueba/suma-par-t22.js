
/* Lelas - Carrito: «Sumá tu 3.º par» (v7, 9/12/2026: la bolsa sola se revisa cada medio segundo los primeros 30 s, así se va casi al instante del checkout.
   v6, 8/12/2026: la bolsa de regalo GRATIS no se lleva sin el par extra: si queda sola se saca y si hay varias queda 1, en el carrito y en el checkout.
   v5, 5/12/2026, elegido por el dueño: cajita crema con botón rojo, foto chica con -42%, «+ Bolsa de regalo GRATIS»;
   al sumar agrega también la bolsa gratis id 386014477 y deja elegido el talle del pedido y otro color. La caja y la barra fina las pone el tag «Barra de pares» v15.
   v4, 4/12/2026: sigue a la tarjeta aunque la barra la suba arriba del carrito. v3, 2/12/2026: la tarjeta ya no se rearma al cambiar modelo/color/talle; se actualiza en el lugar).
   Usa los productos no listados «Ceci · par extra» y «Birken Meli · par extra» (fuera del 2x1).
   Aparece con 2, 4, 6… pares en el carrito y sin par extra ya agregado.
   Si quedan menos de 2 pares normales, saca el par extra solo (no se puede comprar suelto).
   También oculta el campo de cupón del carrito. */
(function () {
  if (window.__lelasSumaPar) return;
  window.__lelasSumaPar = true;

  var EXTRAS = [
    { slug: 'ceci-par-extra-ty28n', nombre: 'Ceci' },
    { slug: 'birken-meli-par-extra-ehwvc', nombre: 'Birken Meli' }
  ];
  var MARCA_EXTRA = 'par extra';
  var TOTE = 'Bolsa de REGALO';
  var CL = 'lx-p2';
  var BOLSA = { id: '386014477', foto: 'https://acdn-us.mitiendanube.com/stores/005/617/986/products/bolsa-regalo-lelas-584cc807bf59d054c617962224602165-240-0.webp' };
  var elegido = false;
  var datos = null, cargando = false;
  var sel = { m: 0, color: null, talle: '' };

  function css() {
    if (document.getElementById('lx-p2-css')) return;
    var c =
      '.coupon-input.accordion-item,.js-coupon-form{display:none!important}' +
      '.' + CL + ',.' + CL + ' *{box-sizing:border-box}' +
      '.' + CL + '{border:1px solid #E9E1D9;border-radius:12px;padding:12px;margin:14px 0;background:#fff;font-family:Golos Text,Golos,inherit;color:#111}' +
      '.' + CL + ' .r1{display:flex;gap:11px;align-items:center;margin-bottom:10px}' +
      '.' + CL + ' .ft{position:relative;flex:0 0 64px}' +
      '.' + CL + ' .ft img{width:64px;height:64px;border-radius:9px;object-fit:cover;display:block;background:#f3eee6;border:1px solid #EEE3D6}' +
      '.' + CL + ' .off{position:absolute;top:-6px;left:-6px;background:#522C1F;color:#fff;font-size:10.5px;font-weight:800;border-radius:999px;padding:3px 6px;line-height:1.2}' +
      '.' + CL + ' .off:empty{display:none}' +
      '.' + CL + ' .t{font-size:15px;font-weight:700;margin:0;line-height:1.25;color:#111}' +
      '.' + CL + ' .p{margin:2px 0 0;display:flex;align-items:baseline;gap:7px}' +
      '.' + CL + ' .p b{font-size:19px;font-weight:800;color:#522C1F}' +
      '.' + CL + ' .p s{color:#9a8f88;font-size:13px}' +
      '.' + CL + ' .gift{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:#522C1F;margin:3px 0 0}' +
      '.' + CL + ' .gift img{width:18px;height:18px;border-radius:4px;object-fit:cover;border:0}' +
      '.' + CL + ' .r2{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px;margin:12px 0 8px}' +
      '.' + CL + ' select{height:38px;border:1px solid #E2D6C8;border-radius:8px;background:#fff;font:inherit;font-size:13.5px;color:#111;padding:0 6px;width:100%}' +
      '.' + CL + ' button{width:100%;height:44px;border:0;border-radius:999px;background:#E10600;color:#fff;font:inherit;font-size:15.5px;font-weight:700;cursor:pointer}' +
      '.' + CL + ' button[disabled]{opacity:.6}' +
      '.' + CL + ' .e{font-size:12px;color:#B4121B;margin:6px 0 0;text-align:center}' +
      '.' + CL + ' .e:empty{display:none}';
    var s = document.createElement('style');
    s.id = 'lx-p2-css';
    s.appendChild(document.createTextNode(c));
    document.head.appendChild(s);
  }

  function esTalle(t) { return /^\d{2}\/\d{2}$/.test(String(t || '').trim()); }
  function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function img(u) { return String(u || '').replace(/-1024-1024\.(webp|jpg|jpeg|png)/, '-240-0.$1').replace(/^\/\//, 'https://'); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  function cargar() {
    if (datos || cargando) return;
    cargando = true;
    Promise.all(EXTRAS.map(function (m) {
      return fetch('/productos/' + m.slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var x = h.match(/data-variants="([^"]+)"/);
        if (!x) return null;
        var t = document.createElement('textarea');
        t.innerHTML = x[1];
        var vs = JSON.parse(t.value);
        var colores = [], talles = [], porClave = {};
        vs.forEach(function (v) {
          var a = v.option0, b = v.option1;
          var talle = esTalle(a) ? a : b, color = esTalle(a) ? b : a;
          if (!colores.some(function (c) { return c.n === color; })) colores.push({ n: color, img: v.image_url });
          if (talles.indexOf(talle) < 0) talles.push(talle);
          porClave[color + '|' + talle] = v;
        });
        talles.sort();
        return { id: vs[0].product_id, nombre: m.nombre, precio: vs[0].price_number, antes: vs[0].compare_at_price_number, colores: colores, talles: talles, v: porClave };
      });
    })).then(function (r) {
      datos = r.filter(Boolean);
      if (datos.length) { sel.color = datos[0].colores[0].n; render(true); }
    }).catch(function () { cargando = false; });
  }

  function lineas() {
    var raiz = document.getElementById('modal-cart') || document;
    return Array.prototype.slice.call(raiz.querySelectorAll('.js-cart-item'));
  }
  function cant(it) {
    var q = it.querySelector('input.js-cart-quantity-input, input[type=number]');
    return q ? (+q.value || 1) : 1;
  }
  function estado() {
    var normales = 0, extra = null;
    lineas().forEach(function (it) {
      var tx = it.textContent;
      if (tx.indexOf(TOTE) !== -1) return;
      if (tx.toLowerCase().indexOf(MARCA_EXTRA) !== -1) { extra = it; return; }
      normales += cant(it);
    });
    return { normales: normales, extra: extra };
  }


  /* v6 8/12: la bolsa gratis va solo con el par extra. 48 pedidos del 5 al 8/12 se la llevaron sin el par.
     Mira la lista real del carrito (/comprar/), saca la bolsa gratis si no hay par extra y deja 1 si hay varias. */
  var BOLSA_TX = /gratis con tu 3/i, EXTRA_TX = /par extra|misma caja/i;
  var arreglando = false;
  function arreglarBolsa() {
    if (arreglando) return;
    try { if (Date.now() - (+sessionStorage.getItem('lxBolsaFix') || 0) < 15000) return; } catch (e) {}
    arreglando = true;
    fetch('/comprar/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var doc = new DOMParser().parseFromString(h, 'text/html');
      var its = [].slice.call(doc.querySelectorAll('.js-cart-item[data-item-id]'));
      var extra = its.some(function (it) { return EXTRA_TX.test(it.textContent); });
      var fd = new FormData(), cambia = false;
      its.forEach(function (it) {
        if (!BOLSA_TX.test(it.textContent)) return;
        var q = it.querySelector('input.js-cart-quantity-input, input[type=number]'), c = q ? (+q.value || 1) : 1;
        var quiere = extra ? 1 : 0;
        if (c !== quiere) { fd.append('quantity[' + it.getAttribute('data-item-id') + ']', String(quiere)); cambia = true; }
      });
      if (!cambia) { arreglando = false; return; }
      try { sessionStorage.setItem('lxBolsaFix', String(Date.now())); } catch (e) {}
      return fetch('/cart/update/', { method: 'POST', body: fd, credentials: 'same-origin' }).then(function () { location.reload(); });
    }).catch(function () { arreglando = false; });
  }
  /* ¿hay que arreglar? se mira sin pedir nada al servidor: en el carrito, sus líneas; en el checkout, el resumen */
  function revisarBolsa() {
    if (sumando) return;
    var hay = false, extra = false, varias = false;
    if (/^\/checkout\//.test(location.pathname)) {
      var res = document.getElementById('secondary-column') || document.querySelector('.js-checkout-order-summary');
      if (!res) return;
      var tx = res.textContent.replace(/\s+/g, ' ');
      hay = BOLSA_TX.test(tx); extra = EXTRA_TX.test(tx);
      var m = tx.match(/gratis con tu 3[^×x]*[×x]\s*(\d+)/i); varias = !!(m && +m[1] > 1);
    } else {
      lineas().forEach(function (it) {
        if (EXTRA_TX.test(it.textContent)) extra = true;
        if (BOLSA_TX.test(it.textContent)) { hay = true; if (cant(it) > 1) varias = true; }
      });
    }
    if (hay && (!extra || varias)) arreglarBolsa();
  }

  /* El par extra no se puede comprar suelto: con menos de 2 pares normales se saca. */
  var sacando = false, sumando = false;
  function custodiar(e) {
    if (!e.extra || e.normales >= 2 || sacando) return;
    var quitar = e.extra.querySelector('.js-cart-item-delete, [data-component="line-item.remove"], a[class*="delete"], button[class*="delete"]');
    if (!quitar) quitar = Array.prototype.slice.call(e.extra.querySelectorAll('a,button')).filter(function (b) { return /eliminar/i.test(b.textContent); })[0];
    if (quitar) { sacando = true; quitar.click(); setTimeout(function () { sacando = false; }, 3000); }
  }

  function agregar(btn, card) {
    var m = datos[sel.m];
    var err = card.querySelector('.e');
    if (!sel.talle) { err.textContent = 'Elegí tu talle'; return; }
    var v = m.v[sel.color + '|' + sel.talle];
    if (!v || !v.available) { err.textContent = 'Ese talle no tiene stock en ' + sel.color; return; }
    btn.disabled = true;
    btn.textContent = 'Sumando…';
    sumando = true; setTimeout(function () { sumando = false; }, 8000);
    var form = document.createElement('form');
    form.className = 'js-product-form lx-p2-form';
    form.setAttribute('action', '/comprar/');
    form.setAttribute('method', 'post');
    form.style.display = 'none';
    var h = '<input type="hidden" name="add_to_cart" value="' + m.id + '">' +
      '<input type="hidden" name="variation[0]" value="' + esc(v.option0) + '">' +
      '<input type="hidden" name="variation[1]" value="' + esc(v.option1) + '">' +
      '<input type="hidden" name="quantity" value="1">';
    var orig = document.querySelector('form.js-product-form:not(.lx-p2-form)');
    if (orig) new FormData(orig).forEach(function (val, k) { if (/^extra\[/.test(k)) h += '<input type="hidden" name="' + esc(k) + '" value="' + esc(String(val)).replace(/"/g, '&quot;') + '">'; });
    form.innerHTML = h + '<input type="submit" class="js-addtocart" value="Agregar">';
    document.body.appendChild(form);
    var enCarrito = /^\/comprar\/?$/.test(location.pathname);
    var ajax = !enCarrito && window.LS && typeof LS.addToCartEnhanced === 'function' && typeof window.jQueryNuvem === 'function';
    var plan = function () { form.submit(); };
    /* primero la bolsa de regalo gratis (en silencio), después el par por el camino de siempre, que refresca el carrito con las dos cosas */
    var fb = new FormData(); fb.append('add_to_cart', BOLSA.id); fb.append('quantity', '1');
    var bolsa = fetch('/comprar/', { method: 'POST', body: fb, credentials: 'same-origin' }).catch(function () {});
    bolsa.then(function () {
      if (!ajax) return plan();
      try {
        Promise.resolve(LS.addToCartEnhanced(window.jQueryNuvem(form), undefined, undefined, undefined, undefined, undefined, plan))
          .then(function () { if (form.parentNode) form.parentNode.removeChild(form); btn.disabled = false; render(true); })
          .catch(plan);
      } catch (e) { plan(); }
    });
  }

  function opciones(lista, actual, vacio) {
    return (vacio ? '<option value="">' + vacio + '</option>' : '') + lista.map(function (o) {
      var val = typeof o === 'string' ? o : o.v, txt = typeof o === 'string' ? o : o.t;
      return '<option value="' + esc(val) + '"' + (val === actual ? ' selected' : '') + (o.no ? ' disabled' : '') + '>' + esc(txt) + '</option>';
    }).join('');
  }

  /* La tarjeta se arma una vez; pintar() solo cambia lo que hace falta (así no se cierra el selector,
     no parpadea la foto y la barrita de pares que va adentro no se borra). */
  function armar() {
    var card = document.createElement('div');
    card.className = CL;
    card.innerHTML =
      '<div class="r1"><div class="ft"><img alt=""><span class="off"></span></div><div><p class="t"></p><p class="p"></p>' +
      '<p class="gift"><img alt="" src="' + BOLSA.foto + '">+ Bolsa de regalo GRATIS</p></div></div>' +
      '<div class="r2"><select aria-label="Modelo" data-k="m"></select><select aria-label="Color" data-k="c"></select><select aria-label="Talle" data-k="t"></select>' +
      '</div><button type="button"></button><p class="e"></p>';
    card.addEventListener('change', function (e) {
      var k = e.target.getAttribute('data-k');
      if (!k) return;
      if (k === 'm') { sel.m = +e.target.value; sel.color = datos[sel.m].colores[0].n; sel.talle = ''; }
      if (k === 'c') { sel.color = e.target.value; var v = datos[sel.m].v[sel.color + '|' + sel.talle]; if (!v || !v.available) sel.talle = ''; }
      if (k === 't') sel.talle = e.target.value;
      card.querySelector('.e').textContent = '';
      [].forEach.call(document.querySelectorAll('.' + CL), pintar);
    });
    card.querySelector('button').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      agregar(this, card);
    });
    pintar(card);
    return card;
  }
  function pintar(card) {
    var m = datos[sel.m];
    var c = m.colores.filter(function (x) { return x.n === sel.color; })[0] || m.colores[0];
    var tals = m.talles.map(function (t) {
      var v = m.v[sel.color + '|' + t];
      return { v: t, t: t + (v && v.available ? '' : ' (agotado)'), no: !(v && v.available) };
    });
    var im = card.querySelector('.ft img'), src = img(c.img);
    if (im.getAttribute('src') !== src) im.setAttribute('src', src);
    var off = m.antes > m.precio ? Math.round((1 - m.precio / m.antes) * 100) : 0;
    var tit = 'Sumá tu ' + (estado().normales + 1) + '.º par';
    var pr = '<b>' + plata(m.precio) + '</b>' + (off ? '<s>' + plata(m.antes) + '</s>' : '');
    var t = card.querySelector('.r1 .t'), p = card.querySelector('.r1 .p'), o = card.querySelector('.off'), bt = card.querySelector('button');
    if (t.textContent !== tit) t.textContent = tit;
    if (p._h !== pr) { p.innerHTML = pr; p._h = pr; }
    if (o.textContent !== (off ? '-' + off + '%' : '')) o.textContent = off ? '-' + off + '%' : '';
    if (!bt.disabled && bt.textContent !== '+ Sumar por ' + plata(m.precio)) bt.textContent = '+ Sumar por ' + plata(m.precio);
    var ss = card.querySelectorAll('.r2 select');
    var hs = [opciones(datos.map(function (d, i) { return { v: String(i), t: d.nombre }; }), String(sel.m)),
              opciones(m.colores.map(function (x) { return x.n; }), sel.color),
              opciones(tals, sel.talle, 'Talle')];
    var vals = [String(sel.m), sel.color, sel.talle];
    for (var i = 0; i < 3; i++) {
      if (ss[i]._h !== hs[i]) { ss[i].innerHTML = hs[i]; ss[i]._h = hs[i]; }
      if (ss[i].value !== vals[i]) ss[i].value = vals[i];
    }
  }

  /* deja elegido el modelo y el talle que ya lleva, y un color que todavía no tiene («Ceci (37/38, Negro)») */
  function preElegir() {
    if (elegido || !datos) return;
    elegido = true;
    var mi = -1, talle = '', llevados = [];
    lineas().forEach(function (it) {
      var tx = it.textContent.replace(/\s+/g, ' ');
      if (tx.indexOf(TOTE) !== -1 || tx.toLowerCase().indexOf(MARCA_EXTRA) !== -1) return;
      datos.forEach(function (d, i) {
        if (!(d.nombre === 'Ceci' ? /\bceci\b/i : /meli/i).test(tx)) return;
        if (mi < 0) mi = i;
        if (i !== mi) return;
        var op = (tx.match(/\(([^)]*)\)/) || [])[1] || '';
        op.split(',').forEach(function (x) { x = x.trim(); if (esTalle(x)) { if (!talle) talle = x; } else if (x) llevados.push(x.toLowerCase()); });
      });
    });
    if (mi < 0) return;
    var m = datos[mi]; sel.m = mi;
    var libre = function (c) { var v = m.v[c + '|' + talle]; return !talle || (v && v.available); };
    var cs = m.colores.map(function (c) { return c.n; });
    sel.color = cs.filter(function (c) { return llevados.indexOf(c.toLowerCase()) < 0 && libre(c); })[0] || cs.filter(libre)[0] || cs[0];
    var v = m.v[sel.color + '|' + talle]; sel.talle = (talle && v && v.available) ? talle : '';
  }

  function render(forzar) {
    var e = estado();
    custodiar(e);
    var mostrar = e.normales >= 2 && e.normales % 2 === 0 && !e.extra;
    if (mostrar && !datos) { cargar(); return; }
    var anchors = document.querySelectorAll('.js-cart-total-container');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i], cont = a.parentElement;
      if (!cont) continue;
      var ya = (cont.closest('.modal-body') || cont).querySelector('.' + CL); /* v4 4/12: la barra la sube arriba del carrito */
      if (!mostrar) { if (ya) ya.remove(); continue; }
      if (ya) { if (forzar) pintar(ya); continue; }
      preElegir();
      var nuevo = armar();
      var tote = cont.querySelector('.lelas-tote-upsell');
      if (!tote) {
        var slots = cont.querySelectorAll('.js-nubesdk-slot');
        for (var j = 0; j < slots.length; j++) { if (/tote/i.test(slots[j].textContent) && slots[j].parentElement === cont) { tote = slots[j]; break; } }
      }
      cont.insertBefore(nuevo, tote || a);
    }
  }

  var t = null, ultimo = '';
  function vigilar() {
    if (t) clearTimeout(t);
    t = setTimeout(function () {
      var e = estado(), firma = e.normales + '|' + !!e.extra;
      render(firma !== ultimo);
      ultimo = firma;
      revisarBolsa();
    }, 200);
  }

  function arrancar() {
    css();
    render();
    revisarBolsa();
    var vueltas = 0, rb = setInterval(function () { revisarBolsa(); if (++vueltas >= 60) clearInterval(rb); }, 500);
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { if (ms[i].target.closest && ms[i].target.closest('.' + CL)) return; }
      vigilar();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
