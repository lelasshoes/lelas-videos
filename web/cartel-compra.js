/* Lelas · Cartel de compra (14/12)
   Al tocar el botón fijo «Agregar al carrito» (barra de Wigy) en Ceci y Birken Meli se abre
   un cartel en el medio: sticker de la sandalia (cambia con el color), color, talle y botón
   rojo que agrega de verdad (usa el formulario real de la ficha: misma promo 2x1 y carrito).
   En otras fichas sigue bajando a la compra como antes. ES5 a propósito. */
(function () {
  if (window.__lxCartel) return;
  window.__lxCartel = true;

  var ST = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-videos@0950be03cd1fa75fd169209746d586f58c3cd790/web/stickers/';
  var COLORES = {
    ceci: { negro: ['#1d1b1a', 'ceci-negro'], marron: ['#5b3a26', 'ceci-marron'], beige: ['#d6bf98', 'ceci-beige'], verde: ['#8d9a72', 'ceci-verde'] },
    meli: { negro: ['#1d1b1a', 'meli-negro'], marron: ['#5b3a26', 'meli-chocolate'], beige: ['#d9c3a3', 'meli-beige'], verde: ['#6b6f4a', 'meli-verde'] }
  };
  var ORDEN = ['negro', 'marron', 'beige', 'verde'];

  var ga = function (ev, p) {
    try { if (typeof window.gtagTN === 'function') { p = p || {}; p.send_to = 'G-CRFBLZVKWG'; window.gtagTN('event', ev, p); } } catch (x) {}
  };
  var norm = function (s) {
    return String(s || '').toLowerCase().replace(/[áàä]/g, 'a').replace(/[éèë]/g, 'e').replace(/[íìï]/g, 'i').replace(/[óòö]/g, 'o').replace(/[úùü]/g, 'u').replace(/\s+/g, ' ').trim();
  };
  var claveColor = function (s) {
    var n = norm(s);
    if (n.indexOf('negr') === 0) return 'negro';
    if (n.indexOf('marr') === 0 || n.indexOf('choco') === 0 || n.indexOf('suela') === 0) return 'marron';
    if (n.indexOf('beig') === 0 || n.indexOf('arena') === 0 || n.indexOf('nude') === 0) return 'beige';
    if (n.indexOf('verd') === 0 || n.indexOf('oliva') === 0) return 'verde';
    return null;
  };
  var esTalle = function (v) { return /^\d{2}(\s*\/\s*\d{2})?$/.test(String(v).trim()); };

  var vis = function (s) {
    var e = document.querySelector(s);
    return e && e.getBoundingClientRect().height > 0 ? e : null;
  };

  /* ---------- Plan B: bajar a la compra (fichas sin cartel) ---------- */
  var tapa = function () {
    var max = 0;
    var els = document.querySelectorAll('header, .js-head-main, .head-main, [class*="lx-timer"], [id*="timer"]');
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      var p = getComputedStyle(els[i]).position;
      if ((p === 'fixed' || p === 'sticky') && r.top <= 5 && r.bottom > max && r.bottom < 300) max = r.bottom;
    }
    return (max || 140) + 16;
  };
  var bajar = function () {
    var d = vis('.product-content.lelas-ficha .breadcrumbs') || vis('.product-content.lelas-ficha .k-tag') || vis('.product-content.lelas-ficha') || vis('#product_form');
    if (!d) return false;
    var y = d.getBoundingClientRect().top + window.pageYOffset - tapa();
    var a = vis('#product_form .product-actions');
    if (a) {
      var yb = a.getBoundingClientRect().bottom + window.pageYOffset - window.innerHeight + 24;
      if (yb > y) y = yb;
    }
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    return true;
  };

  /* ---------- Datos de la ficha ---------- */
  var datos = function () {
    var f = document.getElementById('product_form');
    if (!f) return null;
    var nombre = (document.querySelector('h1') || {}).textContent || '';
    var n = norm(nombre);
    var prod = n.indexOf('ceci') > -1 ? 'ceci' : (n.indexOf('meli') > -1 ? 'meli' : null);
    if (!prod) return null;
    var sels = f.querySelectorAll('select.js-variation-option');
    var selColor = null, selTalle = null, idxColor = -1, idxTalle = -1;
    for (var i = 0; i < sels.length; i++) {
      var m = /variation\[(\d)\]/.exec(sels[i].name || '');
      if (!m || !sels[i].options.length) continue;
      if (esTalle(sels[i].options[0].value)) { selTalle = sels[i]; idxTalle = +m[1]; }
      else { selColor = sels[i]; idxColor = +m[1]; }
    }
    if (!selColor || !selTalle) return null;
    var vs = [];
    try { vs = JSON.parse(document.querySelector('[data-variants]').getAttribute('data-variants')) || []; } catch (x) { return null; }
    var colores = [];
    for (var j = 0; j < selColor.options.length; j++) {
      var v = selColor.options[j].value, k = claveColor(v);
      if (k && COLORES[prod][k]) colores.push({ valor: v, clave: k });
    }
    colores.sort(function (a, b) { return ORDEN.indexOf(a.clave) - ORDEN.indexOf(b.clave); });
    var talles = [];
    for (var t = 0; t < selTalle.options.length; t++) talles.push(selTalle.options[t].value);
    if (!colores.length || !talles.length) return null;
    var hay = function (color, talle) {
      for (var q = 0; q < vs.length; q++) {
        var o = vs[q];
        if (o['option' + idxColor] === color && o['option' + idxTalle] === talle) return o.available !== false && o.stock !== 0;
      }
      return false;
    };
    return { f: f, prod: prod, nombre: nombre.trim(), selColor: selColor, selTalle: selTalle, colores: colores, talles: talles, hay: hay };
  };

  /* ---------- Estilos ---------- */
  var css = '' +
    '.lxc-velo{position:fixed;inset:0;z-index:2147483000;background:rgba(30,15,8,.28);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);opacity:0;transition:opacity .2s}' +
    '.lxc-velo.on{opacity:1}' +
    '.lxc-card{position:fixed;left:50%;top:54%;z-index:2147483001;transform:translate(-50%,-50%);width:calc(100% - 48px);max-width:340px;background:#fff;border-radius:22px;padding:70px 18px 18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:"Golos Text",sans-serif;color:#2a1d16;box-sizing:border-box;animation:lxcPop .35s cubic-bezier(.2,1.4,.4,1)}' +
    '.lxc-card *{box-sizing:border-box}' +
    '@keyframes lxcPop{from{transform:translate(-50%,-46%) scale(.9);opacity:0}}' +
    '.lxc-st{position:absolute;left:50%;top:-62px;transform:translateX(-50%) rotate(-6deg);width:190px;height:125px;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 10px 14px rgba(0,0,0,.25));transition:transform .25s;pointer-events:none}' +
    '.lxc-st.cambio{transform:translateX(-50%) rotate(-6deg) scale(1.08)}' +
    '.lxc-x{position:absolute;right:10px;top:10px;width:30px;height:30px;border:0;border-radius:50%;background:#f4efe6;color:#666;font-size:15px;line-height:30px;padding:0;cursor:pointer}' +
    '.lxc-card h3{font-family:Poppins,sans-serif;font-weight:700;font-size:19px;margin:0;color:#2a1d16}' +
    '.lxc-pre{color:#b4121b;font-weight:600;font-size:14px;margin-top:2px}' +
    '.lxc-dots{display:flex;justify-content:center;gap:12px;margin:16px 0 4px}' +
    '.lxc-dot{width:30px;height:30px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #e3d8c6;cursor:pointer;padding:0}' +
    '.lxc-dot.on{box-shadow:0 0 0 2px #b4121b}' +
    '.lxc-col{font-size:13px;color:#7a6a5c;margin-bottom:12px;min-height:16px}' +
    '.lxc-t{display:flex;gap:8px}' +
    '.lxc-t button{flex:1;padding:11px 0;border:1.5px solid #e8dcc6;border-radius:12px;font-weight:600;font-size:15px;background:#fff;color:#2a1d16;font-family:inherit;cursor:pointer}' +
    '.lxc-t button.on{border-color:#b4121b;background:#fbeeee;color:#b4121b}' +
    '.lxc-t button:disabled{opacity:.35;text-decoration:line-through;cursor:default}' +
    '.lxc-t.falta{animation:lxcShake .35s}' +
    '@keyframes lxcShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '.lxc-aviso{font-size:13px;color:#b4121b;font-weight:600;min-height:18px;margin-top:6px}' +
    '.lxc-btn{margin-top:4px;width:100%;height:52px;border:0;border-radius:14px;background:#b4121b;color:#fff;font-family:Poppins,sans-serif;font-weight:700;font-size:17px;cursor:pointer}' +
    '.lxc-btn[disabled]{opacity:.7}';

  var abierto = null;

  var cerrar = function (motivo) {
    if (!abierto) return;
    var a = abierto; abierto = null;
    document.documentElement.style.overflow = a.ov;
    a.velo.classList.remove('on');
    a.card.style.transition = 'opacity .15s';
    a.card.style.opacity = '0';
    setTimeout(function () { a.velo.remove(); a.card.remove(); }, 200);
    if (motivo) ga('lelas_cartel_cerrar', { motivo: motivo });
  };

  var abrir = function (d) {
    if (!document.getElementById('lxc-css')) {
      var s = document.createElement('style'); s.id = 'lxc-css'; s.textContent = css; document.head.appendChild(s);
    }
    var velo = document.createElement('div'); velo.className = 'lxc-velo';
    var card = document.createElement('div'); card.className = 'lxc-card';
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-label', 'Elegí color y talle');

    var colorAct = null;
    for (var i = 0; i < d.colores.length; i++) if (d.colores[i].valor === d.selColor.value) colorAct = d.colores[i];
    if (!colorAct) colorAct = d.colores[0];
    var talleAct = null;

    var img = document.createElement('img'); img.className = 'lxc-st'; img.alt = '';
    var x = document.createElement('button'); x.className = 'lxc-x'; x.type = 'button'; x.setAttribute('aria-label', 'Cerrar'); x.textContent = '✕';
    var h = document.createElement('h3'); h.textContent = d.nombre;
    var pre = document.createElement('div'); pre.className = 'lxc-pre'; pre.textContent = '2 pares por $59.990';
    var dots = document.createElement('div'); dots.className = 'lxc-dots';
    var col = document.createElement('div'); col.className = 'lxc-col';
    var tw = document.createElement('div'); tw.className = 'lxc-t';
    var aviso = document.createElement('div'); aviso.className = 'lxc-aviso';
    var btn = document.createElement('button'); btn.className = 'lxc-btn'; btn.type = 'button'; btn.textContent = 'Agregar al carrito';

    var pintarTalles = function () {
      var bs = tw.children;
      for (var q = 0; q < bs.length; q++) {
        var ok = d.hay(colorAct.valor, bs[q].getAttribute('data-v'));
        bs[q].disabled = !ok;
        if (!ok && talleAct === bs[q].getAttribute('data-v')) talleAct = null;
        bs[q].classList.toggle('on', talleAct === bs[q].getAttribute('data-v'));
      }
    };
    var ponerColor = function (c, anim) {
      colorAct = c;
      img.src = ST + COLORES[d.prod][c.clave][1] + '.webp';
      col.textContent = 'Color: ' + c.valor;
      var ds = dots.children;
      for (var q = 0; q < ds.length; q++) ds[q].classList.toggle('on', ds[q].getAttribute('data-v') === c.valor);
      if (anim) { img.classList.add('cambio'); setTimeout(function () { img.classList.remove('cambio'); }, 250); }
      pintarTalles();
    };

    d.colores.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'lxc-dot';
      b.style.background = COLORES[d.prod][c.clave][0];
      b.setAttribute('data-v', c.valor); b.setAttribute('aria-label', c.valor); b.title = c.valor;
      b.onclick = function () { ponerColor(c, true); aviso.textContent = ''; };
      dots.appendChild(b);
    });
    d.talles.forEach(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.setAttribute('data-v', t);
      b.onclick = function () { talleAct = t; aviso.textContent = ''; pintarTalles(); };
      tw.appendChild(b);
    });

    btn.onclick = function () {
      if (!talleAct) {
        aviso.textContent = 'Elegí tu talle';
        tw.classList.remove('falta'); void tw.offsetWidth; tw.classList.add('falta');
        return;
      }
      var real = d.f.querySelector('input.js-addtocart, .js-addtocart');
      if (!real) { cerrar(); bajar(); return; }
      var cambiar = function (sel, v) {
        if (sel.value === v) return;
        sel.value = v;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        if (window.jQuery) try { window.jQuery(sel).trigger('change'); } catch (x) {}
      };
      cambiar(d.selColor, colorAct.valor);
      cambiar(d.selTalle, talleAct);
      btn.disabled = true; btn.textContent = 'Agregando…';
      ga('lelas_cartel_agregar', { producto: d.prod, color: colorAct.valor, talle: talleAct });
      var cuenta = function () {
        var w = document.querySelector('.js-cart-widget-amount');
        return w ? parseInt(w.textContent, 10) || 0 : -1;
      };
      var antes = cuenta();
      setTimeout(function () {
        real.click();
        // Apenas entra al carrito: cierra el cartel y abre el carrito (ahí se ve el 2x1 ya descontado),
        // en vez del aviso de la tienda que muestra el precio de lista de 1 par.
        var vueltas = 0;
        var mirar = setInterval(function () {
          vueltas++;
          var ya = antes >= 0 && cuenta() > antes;
          if (!ya && vueltas < 40) return;
          clearInterval(mirar);
          cerrar();
          if (!ya) return;
          var avisos = document.querySelectorAll('.js-notification-cart');
          for (var q = 0; q < avisos.length; q++) avisos[q].style.visibility = 'hidden';
          setTimeout(function () { for (var q = 0; q < avisos.length; q++) avisos[q].style.visibility = ''; }, 8000);
          var bc = document.querySelector('.js-modal-open-private[data-target="#modal-cart"], [data-target="#modal-cart"]');
          if (bc) setTimeout(function () { bc.click(); }, 250);
        }, 150);
      }, 150);
    };

    x.onclick = function () { cerrar('x'); };
    velo.onclick = function () { cerrar('afuera'); };

    card.appendChild(img); card.appendChild(x); card.appendChild(h); card.appendChild(pre);
    card.appendChild(dots); card.appendChild(col); card.appendChild(tw); card.appendChild(aviso); card.appendChild(btn);
    document.body.appendChild(velo); document.body.appendChild(card);
    var ov = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    abierto = { velo: velo, card: card, ov: ov };
    ponerColor(colorAct, false);
    requestAnimationFrame(function () { velo.classList.add('on'); });
    // Precarga los otros stickers para que el cambio de color sea instantáneo
    d.colores.forEach(function (c) { var p = new Image(); p.src = ST + COLORES[d.prod][c.clave][1] + '.webp'; });
    ga('lelas_cartel_abrir', { producto: d.prod });
  };

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar('esc'); });

  window.addEventListener('click', function (e) {
    var t = e.target;
    var b = t && t.closest ? t.closest('[class*="wigy-barra-de-accion"] button, [class*="wigy-barra-de-accion"] .nube-button') : null;
    if (!b) return;
    var d = datos();
    if (d) {
      e.preventDefault(); e.stopImmediatePropagation();
      abrir(d);
      return;
    }
    if (bajar()) {
      e.preventDefault(); e.stopImmediatePropagation();
      ga('lelas_sticky_a_compra');
    }
  }, true);

  window.__lxCartelAbrir = function () { var d = datos(); if (d) abrir(d); return !!d; };
})();
