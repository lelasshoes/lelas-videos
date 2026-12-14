(function(){if(document.getElementById('lx2-css'))return;var st=document.createElement('style');st.id='lx2-css';st.textContent="\n.k-cta-sub, .k-ship, .lelas-desp-box, .lx2-hide { display: none !important; }\n.k-has-sub .k-cta-sub { display: none !important; }\n.lx2-on #compare_price_display,\n.lx2-on .product-price-row .product-offer-label,\n.lx2-on .lelas-ahorro,\n.lx2-on .lx-offer,\n.lx2-on .js-product-promo-container { display: none !important; }\n.lx2-on .lelas-ficha .js-product-variants { position: static !important; clip: auto !important; height: auto !important; width: auto !important; overflow: visible !important; margin: 0 0 10px !important; }\n.lx2-price { font-size: 14px; color: #555; margin: 2px 0 8px; line-height: 1.4; }\n.lx2-price .lx2-two { margin-top: 3px; font-size: 15px; font-weight: 700; color: #AF0B1E; }\n.lx2-price .lx2-cu { background: #FFF1C9; border-radius: 6px; padding: 1px 6px; white-space: nowrap; }\n.lx2-how { margin: 14px 0 16px; border-radius: 16px; overflow: hidden; border: 1.5px solid #EBCB7A; background: #FFF8E1; color: #522C1F; }\n.lx2-how-h { padding: 12px 14px 4px; text-align: center; }\n.lx2-how-t { font-weight: 800; font-size: 17px; letter-spacing: .4px; }\n.lx2-how-t svg { width: 17px; height: 17px; vertical-align: -2px; }\n.lx2-how-s { font-size: 13.5px; margin-top: 2px; color: #7a5a48; }\n.lx2-steps { display: flex; flex-direction: column; gap: 12px; padding: 12px 16px 14px; }\n.lx2-step { display: flex; gap: 12px; align-items: center; }\n.lx2-n { flex: 0 0 32px; height: 32px; border-radius: 50%; background: #522C1F; color: #FFF8E1; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 800; }\n.lx2-st { font-weight: 800; font-size: 15px; line-height: 1.25; }\n.lx2-sd { font-size: 13px; color: #7a5a48; line-height: 1.35; margin-top: 1px; }\n.lx2-warn { background: #FDF0C2; padding: 10px 14px; font-size: 13.5px; line-height: 1.35; text-align: center; border-top: 1px dashed #EBCB7A; }\n.lx2-guia { margin: 12px 0 14px; border: 1.5px solid #522C1F; border-radius: 12px; overflow: hidden; background: #fff; }\n.lx2-guia-h { background: #522C1F; color: #FDF3CE; padding: 8px 12px; font-weight: 800; font-size: 14px; text-transform: uppercase; }\n.lx2-guia img { display: block; width: 100%; height: auto; }\nhtml body .lelas-ficha .p-trust, html body .p-trust { background: #FFF8E1 !important; color: #522C1F !important; border: 1.5px solid #EBCB7A !important; }\nhtml body .lelas-ficha .p-trust .p-tr-h, html body .lelas-ficha .p-trust .p-tr-score, html body .lelas-ficha .p-trust .p-tr-score big, html body .p-trust .p-tr-h { color: #522C1F !important; }\nhtml body .lelas-ficha .p-trust .p-tr-h b { color: #AF0B1E !important; }\nhtml body .lelas-ficha .p-trust .p-tr-score span { color: #E0A100 !important; }\nhtml body .lelas-ficha .p-trust .p-tr-score small { color: #7a5a48 !important; }\nhtml body .lelas-ficha .p-trust .p-tr-dist { border: 1px solid #EBCB7A !important; }\nhtml body .lelas-ficha .p-trust .p-tr-ig { background: #fff !important; color: #522C1F !important; border: 1px solid #EBCB7A !important; }\nhtml body .lelas-ficha .p-trust .p-ig-t, html body .lelas-ficha .p-trust .p-ig-t span { color: #7a5a48 !important; }\nhtml body .lelas-ficha .p-trust .p-ig-t b { color: #522C1F !important; }\n.lx-ct { font-size: 15px !important; font-weight: 600 !important; color: #2b1a10 !important; -webkit-text-fill-color: #2b1a10 !important; }\n.lx-tp .js-price-container .product-payment-discount-price { display: none !important; }\n.lx-tp #price_display::after { content: ' con tarjeta'; font-size: 14px; font-weight: 400; }\n.lx-gt-on .product-item-price-container, .lx-gt-hide { display: none !important; }\n.lx-gt { margin: 2px 0 4px; }\n.lx-gt-t { font-size: 20px; font-weight: 800; line-height: 1.15; color: #AF081E; }\n.lx-gt-l { font-size: 10.5px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #AF081E; margin-top: 1px; }\n.lx-gt-c { font-size: 12px; color: #6b5d55; margin-top: 3px; }\n";(document.head||document.documentElement).appendChild(st);})();

(function () {
if (window.__lx2) return;
window.__lx2 = true;
function fixDesp(R) {
R = R || document.body; if (!R || !R.querySelectorAll) return;
var NEW = 'El despacho puede demorar hasta 3 días hábiles en fechas regulares, y hasta 10 días hábiles en eventos especiales como Cyber, Black Friday y Navidad.';
var RX = /(hacemos todo lo posible por\s*)?(si compr[aá]s antes del horario de corte,?\s*)?despach\w*\s+(el mismo d[ií]a|en el d[ií]a|hoy|en 24[^.]*|24\s*hs[^.]*)\.?|despacho en 24[^.]*\.?|(tu pedido )?se despacha (hoy|en el d[ií]a|el mismo d[ií]a)[^.]*\.?|el env[ií]o de tus productos podr[ií]an? tardar[^.]*\.(\s*a veces puede tardar[^.]*\.)?/i;
var tw = document.createTreeWalker(R, NodeFilter.SHOW_TEXT, null, false), tn;
while ((tn = tw.nextNode())) { if (/24\s*\/\s*48\s*hs/i.test(tn.textContent) && tn.textContent.length < 80) tn.textContent = tn.textContent.replace(/(despacho en )?24\s*\/\s*48\s*hs\.?\s*(h[aá]biles)?/ig, 'hasta 3 días hábiles'); }
var els = [].slice.call(R.querySelectorAll('p, li, span, div, td, b, strong, summary')); if (R !== document.body && R.matches && R.matches('p, li, span, div, td, b, strong, summary')) els.unshift(R);
for (var i = 0; i < els.length; i++) {
var e = els[i];
if (e.children.length > 6 || /^(SCRIPT|STYLE)$/.test(e.nodeName)) continue;
var tx = e.textContent || '';
if (tx.length > 600 || !RX.test(tx)) continue;
var deeper = false, kids = e.querySelectorAll('*');
for (var k = 0; k < kids.length; k++) { if (RX.test(kids[k].textContent || '')) { deeper = true; break; } }
if (deeper) continue;
e.textContent = tx.replace(new RegExp(RX.source, 'ig'), NEW).replace(/(El despacho puede demorar hasta 3 días hábiles[^]*?Navidad\.)(\s*El despacho puede demorar hasta 3[^]*?Navidad\.)+/g, '$1');
}
}
function fixCuotas(R) {
R = R || document.body; if (!R || !R.querySelectorAll) return;
var w = document.createTreeWalker(R, NodeFilter.SHOW_TEXT, null, false), t, list = [];
while ((t = w.nextNode())) { if (/\b6\b/.test(t.textContent) && /cuota|desde/i.test(t.textContent) && !/^(SCRIPT|STYLE)$/.test(t.parentNode.nodeName)) list.push(t); }
for (var i = 0; i < list.length; i++) {
var s = list[i].textContent;
var n = s.replace(/\s*·?\s*\b6 desde \$\s?[\d.,]+/ig, '')
.replace(/\b6 (cuotas sin inter[eé]s) de \$\s?([\d.]+)(,\d+)?/ig, function (m, c, a) { var p = priceNow(); var v = p ? p / 3 : Number(a.replace(/\./g, '')) * 2; return '3 ' + c + ' de ' + fmt(Math.floor(v)); })
.replace(/\b6 CUOTAS\b/g, '3 CUOTAS').replace(/\b6 cuotas\b/g, '3 cuotas').replace(/\b6 Cuotas\b/g, '3 Cuotas');
if (n !== s) list[i].textContent = n;
}
var rows = document.querySelectorAll('tr.js-payment-provider-installments-row');
for (var j = 0; j < rows.length; j++) { var a = rows[j].querySelector('.js-installment-amount'); if (a && Number(a.textContent.trim()) > 3) rows[j].style.setProperty('display', 'none', 'important'); }
}
function lxNum(el) { if (!el) return 0; var c = Number(el.getAttribute('data-priceraw-without-shipping') || el.getAttribute('data-product-price')); if (c) return c / 100; return Number((el.textContent || '').replace(/,\d{2}\s*$/, '').replace(/[^\d]/g, '')) || 0; }
function lxFmt(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
function fixGrid(R) {
R = R || document.body; if (!R || !R.querySelectorAll) return;
var tds = R.querySelectorAll('.js-payment-discount-price-product');
for (var i = 0; i < tds.length; i++) {
var td = tds[i];
if (td.closest('.js-price-container')) continue;
var it = td.closest('.js-item-product'); if (!it) continue;
var pd = it.querySelector('.js-price-display.product-item-price'); if (!pd) continue;
var tar = lxNum(pd), tr = lxNum(td); if (!tar || !tr || tr >= tar) continue;
var html = '<div class="lx-gt-t">' + lxFmt(tr) + '</div><div class="lx-gt-l">por transferencia</div><div class="lx-gt-c">' + lxFmt(tar) + ' con tarjeta</div>';
var g = it.querySelector('.lx-gt');
if (!g) { g = document.createElement('div'); g.className = 'lx-gt'; var cont = pd.closest('.product-item-price-container') || pd.parentElement; cont.parentNode.insertBefore(g, cont); }
if (g.innerHTML !== html) g.innerHTML = html;
if (td.parentElement) td.parentElement.classList.add('lx-gt-hide');
it.classList.add('lx-gt-on');
}
}
var PROD = /\/productos\//.test(location.pathname), busy = false, roots = [], full = false, qT = 0;
function runAll(R) { busy = true; try { fixCuotas(R); fixDesp(R); fixGrid(R); if (PROD) fixHorma(R); } catch (e) {} busy = false; if (mo) mo.takeRecords(); }
function flush() { qT = 0; var rs = roots, f = full; roots = []; full = false; if (f || rs.length > 25) { runAll(); } else { for (var i = 0; i < rs.length; i++) if (rs[i].isConnected) runAll(rs[i]); } }
var mo = new MutationObserver(function (ms) {
if (busy) return;
for (var i = 0; i < ms.length; i++) {
var m = ms[i], nodes = m.type === 'characterData' ? [m.target] : m.addedNodes;
for (var j = 0; j < nodes.length; j++) {
var p = nodes[j].parentElement; if (!p) continue;
var r = p.parentElement || p;
if (r === document.body || r === document.documentElement) { full = true; continue; }
if (roots.indexOf(r) < 0) roots.push(r);
}
}
if ((full || roots.length) && !qT) qT = setTimeout(flush, 150);
});
mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
runAll(); [400, 1200, 2500, 5000].forEach(function (t) { setTimeout(function () { runAll(); }, t); });
document.addEventListener('DOMContentLoaded', function () { runAll(); });
window.addEventListener('load', function () { runAll(); });
if (!/\/productos\//.test(location.pathname)) return;
function hideDespacho() {
var els = document.querySelectorAll('.nube-box, .js-nubesdk-slot > div, .lelas-info > div');
for (var i = 0; i < els.length; i++) {
var tx = els[i].textContent || '';
if (/se despacha|despachamos/i.test(tx) && tx.length < 160) els[i].classList.add('lx2-hide');
}
}
var dTries = 0;
var dT = setInterval(function () { hideDespacho(); if (++dTries > 40) clearInterval(dT); }, 250);
function fixHorma(R) {
R = R || document.body; if (!R || !R.querySelectorAll) return;
var TXT = 'Para saber tu talle consultá la tabla.';
var bs = R.querySelectorAll('b, strong');
for (var i = 0; i < bs.length; i++) {
var b = bs[i];
if (!/^\s*horma\s+\w+\s*[:.]?\s*$/i.test(b.textContent || '')) continue;
var n = b.nextSibling;
if (n && n.nodeType === 3) n.textContent = n.textContent.replace(/^\s*[^.]*\.?/, '');
b.textContent = TXT;
}
var w = document.createTreeWalker(R, NodeFilter.SHOW_TEXT, null, false), t, list = [];
while ((t = w.nextNode())) { if (/horma\s+\w+\s*[:.]/i.test(t.textContent) && !/^(SCRIPT|STYLE)$/.test(t.parentNode.nodeName)) list.push(t); }
for (var j = 0; j < list.length; j++) list[j].textContent = list[j].textContent.replace(/horma\s+\w+\s*[:.]\s*[^.]*\.?(\s*consult[aá] la gu[ií]a[^.]*\.)?/ig, TXT);
}
var STORE = '5617986';
var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#B4121B" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
function fmt(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
function is2x1() {
var c = document.querySelector('.js-product-promo-container');
return !!c && /2\s*y\s*pag[aá]\s*1/i.test(c.textContent || '');
}
function priceNow() {
var p = document.getElementById('price_display');
var cents = p && Number(p.getAttribute('data-product-price'));
if (cents) return cents / 100;
var txt = p ? p.textContent : '';
var n = Number(txt.replace(/[^\d,]/g, '').replace(',', '.'));
return n || 0;
}
function paintPrice() {
var p = document.getElementById('price_display');
if (!p) return;
var box = document.querySelector('.lx2-price');
if (!box) {
box = document.createElement('div');
box.className = 'lx2-price';
var anchor = p.closest('.product-price-main') || p.parentElement;
anchor.parentNode.insertBefore(box, anchor.nextSibling);
}
var v = priceNow();
if (!v) return;
var tEl = document.querySelector('.js-price-container .js-payment-discount-price-product') || document.querySelector('#single-product .js-payment-discount-price-product');
var tv = lxNum(tEl);
var html;
if (tv && tv < v) {
document.documentElement.classList.add('lx-tp');
html = '<div>Precio por 1 par</div><div class="lx2-two">2 pares por ' + fmt(tv) +
'<br><span class="lx-ct">con transferencia</span> <span class="lx2-cu">(' + fmt(tv / 2) + ' c/u)</span></div>';
} else {
document.documentElement.classList.remove('lx-tp');
html = '<div>Precio por 1 par</div><div class="lx2-two">2 pares por ' + fmt(v) +
' <span class="lx2-cu">(' + fmt(v / 2) + ' c/u)</span></div>';
}
if (box.innerHTML !== html) box.innerHTML = html;
}
function addHow() {
if (document.querySelector('.lx2-how')) return;
var promo = document.querySelector('.js-product-promo-container');
if (!promo) return;
var step = function (n, t, s) {
return '<div class="lx2-step"><div class="lx2-n">' + n + '</div><div><div class="lx2-st">' + t +
'</div><div class="lx2-sd">' + s + '</div></div></div>';
};
var d = document.createElement('div');
d.className = 'lx2-how';
d.innerHTML =
'<div class="lx2-how-h"><div class="lx2-how-t">' + HEART + ' 2x1: LLEVÁS 2, PAGÁS 1 ' + HEART + '</div>' +
'<div class="lx2-how-s">Agregá cada par al carrito por separado</div></div>' +
'<div class="lx2-steps">' +
step(1, 'Agregá un par al carrito', 'Con su talle y color.') +
step(2, 'Agregá otro par al carrito', 'Puede ser otro modelo del 2x1.') +
step(3, 'Pagás solo el más caro', 'El otro par es GRATIS.') +
'</div>' +
'<div class="lx2-warn"><b>El 2x1 se aplica cuando hay 2 pares en el carrito.</b><br>Si agregás 1 solo par, pagás 1 par.</div>';
var vars = document.querySelector('form#product_form .js-product-variants');
var at = vars || promo;
at.parentNode.insertBefore(d, at);
}
function addGuia() {
if (document.querySelector('.lx2-guia') || window.__lx2guia) return;
var id = window.LS && LS.product && LS.product.id;
var vars = document.querySelector('form#product_form .js-product-variants');
if (!id || !vars) return;
window.__lx2guia = true;
fetch('https://wigy.app/api/nube/store/' + STORE + '/widgets?product_id=' + id)
.then(function (r) { return r.json(); })
.then(function (j) {
var w = (j.widgets || []).filter(function (x) { return x.type === 'pestanas_de_informacion'; })[0];
var tabs = (w && w.config && w.config.pestanas) || [];
var tab = tabs.filter(function (t) { return /talle/i.test(t.nombre || ''); })[0];
var m = tab && (tab.contenido || '').match(/src="([^"]+)"/);
if (!m) return;
var name = (document.querySelector('#single-product h1, .js-product-name') || {}).textContent || '';
var g = document.createElement('div');
g.className = 'lx2-guia';
g.innerHTML = '<div class="lx2-guia-h">📏 Guía de talles' + (name ? ' · ' + name.trim() : '') + '</div>' +
'<img src="' + m[1] + '" alt="Guía de talles" loading="lazy">';
var form = document.querySelector('form#product_form');
var btn = form && form.querySelector('.js-addtocart:not(.js-addtocart-placeholder)');
var at = (form && form.querySelector('.product-actions')) || (btn && btn.parentElement) || document.querySelector('form#product_form .js-product-variants');
at.parentNode.insertBefore(g, at.nextSibling);
})
.catch(function () { window.__lx2guia = false; });
}
function hideBundle() {
var kb = document.querySelector('.k-bund');
if (kb) kb.style.setProperty('display', 'none', 'important');
}
function run() {
if (!is2x1()) return false;
document.documentElement.classList.add('lx2-on');
hideBundle();
paintPrice();
addHow();
addGuia();
return true;
}
var tries = 0;
var t = setInterval(function () {
tries++;
if (run() || tries > 40) clearInterval(t);
}, 250);
var obs = new MutationObserver(function () {
if (document.documentElement.classList.contains('lx2-on')) { paintPrice(); hideBundle(); }
});
function watch() {
var p = document.getElementById('price_display');
if (p) obs.observe(p, { attributes: true, childList: true, characterData: true, subtree: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})();

/* 14/12 (dueño): carrito y checkout muestran PRIMERO el total por transferencia, mismo diseño y lugar de Tiendanube. */
(function () {
  if (window.__lxTransf) return; window.__lxTransf = 1;
  var css = document.createElement('style'); css.id = 'lx-transf-css';
  css.textContent = '.lx-tf-hide{display:none!important}' +
    'html.lx-ck-on .summary-container .summary-total:not(.lx-ck-b){display:none!important}' +
    'html.lx-ck-on tr:has(> td > span[test-id=cart-total-price]){display:none!important}' +
    'tr.lx-ck-card td{font-size:13px!important;font-weight:400!important;padding-top:2px!important;color:#666!important}';
  (document.head || document.documentElement).appendChild(css);
  var num = function (t) { return +String(t || '').replace(/[^\d,]/g, '').replace(',', '.'); };
  var fmt = function (n) { return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

  function carrito() {
    [].forEach.call(document.querySelectorAll('.js-cart-total-container'), function (c) {
      var row = c.querySelector('.cart-totals-total:not(.lx-sw-row)'), info = c.querySelector('.js-payment-discount-price-cart-container'),
          tr = c.querySelector('.js-payment-discount-price-cart'), tt = c.querySelector('.js-cart-total'),
          r2 = c.querySelector('.lx-sw-row'), i2 = c.querySelector('.lx-sw-info');
      var tv = tr ? tr.textContent.replace(/\s+/g, ' ').replace('$ ', '$').trim() : '', cv = tt ? tt.textContent.trim() : '';
      if (!row || !info || !/\d/.test(tv) || !/\d/.test(cv) || num(tv) >= num(cv)) {
        if (r2) { r2.parentNode.removeChild(r2); } if (i2) { i2.parentNode.removeChild(i2); }
        if (row) row.classList.remove('lx-tf-hide'); if (info) info.classList.remove('lx-tf-hide'); return;
      }
      if (!r2) {
        r2 = document.createElement('div'); r2.className = 'cart-totals-row cart-totals-total lx-sw-row';
        i2 = document.createElement('div'); i2.className = 'payment-discount-price-cart-container cart-totals-payment-info lx-sw-info';
        row.parentNode.insertBefore(r2, row); row.parentNode.insertBefore(i2, row);
      }
      row.classList.add('lx-tf-hide'); info.classList.add('lx-tf-hide');
      var h1 = '<span>Transferencia:</span><span>' + tv + '</span>', h2 = '<span>O ' + cv + ' con tarjeta</span>';
      if (r2.innerHTML !== h1) r2.innerHTML = h1; if (i2.innerHTML !== h2) i2.innerHTML = h2;
    });
  }

  function limpiarCheckout() {
    document.documentElement.classList.remove('lx-ck-on');
    [].forEach.call(document.querySelectorAll('.lx-ck-b, .lx-ck-total, .lx-ck-card'), function (e) { e.parentNode && e.parentNode.removeChild(e); });
  }
  function checkout() {
    if (!/\/checkout\/v3\/start\//.test(location.pathname)) { limpiarCheckout(); return; }
    var tot = document.querySelector('span[test-id=cart-total-price]'); if (!tot) { limpiarCheckout(); return; }
    var tabla = tot.closest('.summary-details') || tot.closest('.summary') || tot.closest('table'); if (!tabla) return;
    var sub = 0, desc = 0, pago = 0;
    [].forEach.call(tabla.querySelectorAll('tr'), function (r) {
      if (r.classList.contains('lx-ck-total') || r.classList.contains('lx-ck-card')) return;
      var t = r.textContent.replace(/\s+/g, ' ');
      if (/transferencia|medio de pago|descuento por pago/i.test(t)) { pago = 1; return; }
      if (/^\s*Subtotal/i.test(t)) sub = num(t.replace(/^[^$]*/, ''));
      else if (/-\s*\$/.test(t) && !/Total/.test(t)) desc += num(t.replace(/^[^$]*/, ''));
    });
    var v = num(tot.textContent), prod = sub - desc;
    if (pago) { limpiarCheckout(); return; }
    if (!(v > 0 && prod > 0 && prod <= v + 1)) { limpiarCheckout(); return; }
    var tv = fmt(Math.round((v - prod * 0.1) * 100) / 100), cv = fmt(v);
    document.documentElement.classList.add('lx-ck-on');
    [].forEach.call(document.querySelectorAll('.summary-container .summary-total:not(.lx-ck-b)'), function (b) {
      var n = b.nextElementSibling;
      if (!n || !n.classList.contains('lx-ck-b')) { n = document.createElement('span'); n.className = 'summary-total lx-ck-b'; b.parentNode.insertBefore(n, b.nextSibling); }
      if (n.textContent !== tv) n.textContent = tv;
    });
    [].forEach.call(document.querySelectorAll('span[test-id=cart-total-price]'), function (s) {
      var row = s.closest('tr'); if (!row) return;
      var a = row.previousElementSibling;
      if (!a || !a.classList.contains('lx-ck-total')) {
        a = document.createElement('tr'); a.className = 'lx-ck-total';
        a.innerHTML = '<td class="p-top-half table-price">Total con transferencia</td><td class="text-right p-top-half text-semi-bold"><span></span></td>';
        row.parentNode.insertBefore(a, row);
        var b = document.createElement('tr'); b.className = 'lx-ck-card';
        b.innerHTML = '<td class="table-price">O con tarjeta</td><td class="text-right"></td>';
        row.parentNode.insertBefore(b, row);
      }
      var sp = a.querySelector('span'); if (sp.textContent !== tv) sp.textContent = tv;
      var cd = a.nextElementSibling.children[1]; if (cd.textContent !== cv) cd.textContent = cv;
    });
  }

  var t = null;
  function correr() { try { carrito(); } catch (e) {} try { checkout(); } catch (e) {} }
  function arrancar() {
    correr();
    new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) { var n = m[i].target; if (n && n.closest && n.closest('.lx-sw-row,.lx-sw-info,.lx-ck-b,.lx-ck-total,.lx-ck-card')) continue; clearTimeout(t); t = setTimeout(correr, 80); return; }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-component-value', 'data-priceraw-without-shipping'] });
  }
  if (document.body) arrancar(); else document.addEventListener('DOMContentLoaded', arrancar);
})();
