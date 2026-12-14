
(function () {
  var PRODUCTOS = [];                // fichas donde sale (ninguna: solo carrito)
  var PRUEBA = /[\s\S]/;             // en el carrito: cualquier compra
  var TOTE = 'Bolsa de REGALO';
  if (window.__lelasBarraPares) return; window.__lelasBarraPares = 1;

  var slug = (location.pathname.match(/^\/productos\/([^\/]+)\/?$/) || [])[1];
  var enFicha = slug && PRODUCTOS.indexOf(slug) >= 0;

  var M = '#522C1F';
  var css =
    '.lxc{display:none!important}.lxb-ficha .lelas-tote-upsell{display:none!important}' +
    '#modal-cart .cart-summary-free-shipping-bar{display:none!important}' + /* barra de envío gratis de Tiendanube: ya va en la barrita (pedido del dueño 2/12) */
    '.lxb,.lxb *{box-sizing:border-box}' +
    '.lxb{font-family:"Golos Text",Golos,sans-serif;color:#111}' +
    '.lxb-solo{border:1px solid #E9E1D9;border-radius:12px;padding:12px;margin:14px 0;background:#fff}' +
    '.lx-p2 .lxb{border-bottom:1px solid #F0E9E1;padding-bottom:12px;margin-bottom:12px}' +
    '.lxb .msg{font:400 15px/1.3 Poppins,sans-serif;margin:0}.lxb .msg b{font-weight:700}' +
    '.lxb .trk{position:relative;height:6px;background:#EFE7DC;border-radius:6px;margin:14px 6px 0}' +
    '.lxb .f{position:absolute;left:0;top:0;bottom:0;background:' + M + ';border-radius:6px;transition:width .6s ease-out}' +
    '.lxb .dt{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#fff;border:2px solid #D9CDBE}' +
    '.lxb .dt.ok{background:' + M + ';border-color:' + M + '}' +
    '.lxb .lb{position:relative;height:30px;margin:8px 6px 0;font-size:11.5px;line-height:1.25;color:#7A6F68}' +
    '.lxb .lb div{position:absolute;top:0;white-space:nowrap}' +
    '.lxb .lb b{display:block;font-weight:600;color:#111}' +
    '.lxb .lb .ok b{color:' + M + '}' +
    '.lxb .trk{margin-top:22px}.lxb .lb{margin-top:14px}' +
    '.lxb .dt{width:28px;height:28px;margin:-14px 0 0 -14px;display:flex;align-items:center;justify-content:center;font-size:14px;line-height:1}' +
    '.lxb .ah{display:flex;justify-content:space-between;align-items:center;background:#F3FAF5;border-radius:8px;padding:7px 10px;margin-top:10px;font-size:13px}' +
    '.lxb .ah b{color:#2F7A46;font-size:15px;font-weight:700}' +
    '.lxb .ah2{display:flex;justify-content:space-between;padding:4px 10px 0;font-size:12px;color:#AF081E;font-weight:600}.lxb .ah2 b{color:#AF081E;font-weight:700;font-size:13px}' +
    '.lxb .dt.nx{border-color:#AF081E;animation:lxpulso 1.6s ease-out infinite}@keyframes lxpulso{0%{box-shadow:0 0 0 0 rgba(175,8,30,.45)}70%{box-shadow:0 0 0 10px rgba(175,8,30,0)}100%{box-shadow:0 0 0 0 rgba(175,8,30,0)}}' +
    '.lxb .f{animation:lxllena .9s ease-out}@keyframes lxllena{from{width:0}}' +
    '.lxb .ah b,.lxb .ah2 b{display:inline-block;animation:lxsalta .6s ease-out .7s both}@keyframes lxsalta{0%{transform:scale(1)}45%{transform:scale(1.2)}100%{transform:scale(1)}}' +
    '.lxn{border-top:1px solid #F0E9E1;padding-top:12px;margin-top:12px}.lxn .r1{display:flex;gap:10px;align-items:center;margin-bottom:10px}.lxn img{width:48px;height:48px;border-radius:8px;object-fit:cover;flex:0 0 48px;background:#f3eee6}.lxn .t{font:400 15px/1.25 Poppins,sans-serif;margin:0}.lxn .t b{font-weight:700}.lxn .t s{color:#9a8f88;font-size:13px;margin-left:4px}.lxn .s{font-size:12px;color:#7a6f68;margin:2px 0 0}.lxn .s b{font-weight:600}.lxn .rj{color:#AF081E;font-weight:700}.lxn .r2{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:6px;margin-bottom:8px}.lxn select{height:38px;border:1px solid #E9E1D9;border-radius:8px;background:#fff;font:inherit;font-size:13px;color:#111;padding:0 8px;width:100%}.lxn button{width:100%;height:42px;border:0;border-radius:8px;background:#522C1F;color:#fff;font:inherit;font-size:14px;cursor:pointer}.lxn button[disabled]{opacity:.6}.lxn .e{font-size:12px;color:#B4121B;margin:6px 0 0}.lxn .e:empty{display:none}' +
    '.lxb.lxb-upd .f,.lxb.lxb-upd .ah b,.lxb.lxb-upd .ah2 b{animation:none}.lxb.lxb-upd .ah b.pop,.lxb.lxb-upd .ah2 b.pop{animation:lxsalta .6s ease-out .3s both}' +
    '.lxb .f{overflow:hidden}.lxb .f:after{content:"";position:absolute;top:0;bottom:0;left:0;width:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:translateX(-100%);animation:lxcorre 2.8s ease-in-out 1.2s infinite}@keyframes lxcorre{60%,100%{transform:translateX(100%)}}' +
    '.lxn button{position:relative;overflow:hidden;transition:background .3s}.lxn button:after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);transform:skewX(-20deg);animation:lxbrillo 3.5s ease-in-out 2s infinite}@keyframes lxbrillo{0%{left:-60%}35%,100%{left:130%}}.lxn button[disabled]:after{display:none}.lxn button.ok{background:#2F7A46;opacity:1}' +
    '.lxb .dt.nuevo{animation:lxgana .7s cubic-bezier(.3,1.6,.5,1) .5s both}@keyframes lxgana{0%{transform:scale(1)}40%{transform:scale(1.5)}100%{transform:scale(1)}}' +
    '.lxb .msg.cambio{animation:lxentra .45s ease-out both}@keyframes lxentra{from{opacity:0;transform:translateY(6px)}}' +
    '.lxb-solo>.lx-p2{border:0;border-top:1px solid #F0E9E1;border-radius:0;padding:12px 0 0;margin:12px 0 0;background:none}.lxb-solo>.lx-p2,.lxb-solo>.lxn{animation:lxentra .4s ease-out}' +
    '@media (prefers-reduced-motion:reduce){.lxb *,.lxb *:after{animation:none!important}}' +
    '.lxb .lb .nx b{color:#AF081E}' +
    /* v15: cajita de la oferta del par extra */
    '.lxb.lxb-oferta{display:flex;flex-direction:column;background:#FBF6EF;border:1.5px dashed #CBB49A;border-radius:14px;padding:14px 12px 12px;margin:12px 4px 18px}' +
    '.lxb-oferta>.lx-p2{display:contents}' +
    '.lxb-oferta .lx-p2 .r1{order:1;margin-bottom:0}.lxb-oferta>.lxb-in{order:2}.lxb-oferta .lx-p2 .r2{order:3}.lxb-oferta .lx-p2 button{order:4}.lxb-oferta .lx-p2 .e{order:5}' +
    '.lxb-oferta .trk{height:4px;margin:16px 10px 0;background:#EDE4DA}' +
    '.lxb-oferta .f{background:' + M + ';border-radius:4px}.lxb-oferta .f:after{display:none}' +
    '.lxb-oferta .g{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:repeating-linear-gradient(45deg,#C07A4A 0 5px,#EBD3BF 5px 10px);opacity:.7}' +
    '.lxb-oferta .dt{width:10px;height:10px;margin:-5px 0 0 -5px;font-size:0;border:2px solid #D9CDBE;background:#fff}' +
    '.lxb-oferta .dt.ok{background:' + M + ';border-color:' + M + '}' +
    '.lxb-oferta .dt.nx{background:#C07A4A;border-color:#C07A4A;box-shadow:0 0 0 4px rgba(192,122,74,.2);animation:none}' +
    '.lxb-oferta .lb{height:14px;margin:7px 10px 0;font-size:10.5px;font-weight:600;color:#8a7f78}' +
    '.lxb-oferta .lb div{font-size:10.5px}.lxb-oferta .lb b{display:inline;font-weight:600;color:#8a7f78}' +
    '.lxb-oferta .lb .ok b{color:' + M + '}.lxb-oferta .lb .nx b{color:#C07A4A}' +
    '.lxb.lxs{background:#fff;border:0;border-radius:20px;box-shadow:0 8px 26px rgba(60,30,15,.14);padding:58px 14px 14px;margin:64px 4px 18px;position:relative;text-align:center}' +
    '.lxs>.lx-p2,.lxs>.lxn{display:none!important}.lxs>.lxs-ui{order:1}.lxs>.lxb-in{order:2}' +
    '.lxs-ui .st{position:absolute;left:50%;top:-58px;transform:translateX(-50%) rotate(-6deg);width:170px;height:112px;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 8px 12px rgba(0,0,0,.22));transition:transform .25s;pointer-events:none}' +
    '.lxs-ui .st.cambio{transform:translateX(-50%) rotate(-6deg) scale(1.08)}' +
    '.lxs-ui .tt{font:700 17px/1.25 Poppins,sans-serif;color:#2a1d16}.lxs-ui .tt b{color:#b4121b;font-weight:700}.lxs-ui .tt s{font:400 13px \"Golos Text\",sans-serif;color:#9a8f88;margin-left:5px}' +
    '.lxs-ui .sb{font-size:13px;color:#7a6a5c;margin-top:3px}.lxs-ui .sb b{color:#b4121b;font-weight:700;font-size:16px}.lxs-ui .sb s{color:#9a8f88;margin:0 6px 0 4px}' +
    '.lxs-ui .md{display:inline-flex;background:#f4efe6;border-radius:999px;padding:3px;margin:12px 0 0}.lxs-ui .md:empty{display:none}' +
    '.lxs-ui .md button{border:0;background:none;padding:6px 14px;border-radius:999px;font:600 13px \"Golos Text\",sans-serif;color:#7a6a5c;cursor:pointer}.lxs-ui .md button.on{background:#fff;color:#2a1d16;box-shadow:0 1px 3px rgba(0,0,0,.12)}' +
    '.lxs-ui .dots{display:flex;justify-content:center;gap:12px;margin:12px 0 4px}' +
    '.lxs-ui .dot{width:28px;height:28px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #e3d8c6;cursor:pointer;padding:0}.lxs-ui .dot.on{box-shadow:0 0 0 2px #b4121b}' +
    '.lxs-ui .cn{font-size:12.5px;color:#7a6a5c;margin-bottom:10px}' +
    '.lxs-ui .tl{display:flex;gap:8px}.lxs-ui .tl button{flex:1;padding:10px 0;border:1.5px solid #e8dcc6;border-radius:12px;font:600 14px \"Golos Text\",sans-serif;background:#fff;color:#2a1d16;cursor:pointer}' +
    '.lxs-ui .tl button.on{border-color:#b4121b;background:#fbeeee;color:#b4121b}.lxs-ui .tl button:disabled{opacity:.35;text-decoration:line-through;cursor:default}' +
    '.lxs-ui .tl.falta{animation:lxsShake .35s}@keyframes lxsShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '.lxs-ui .er{font-size:12.5px;color:#b4121b;font-weight:600;margin-top:6px}.lxs-ui .er:empty{display:none}' +
    '.lxs-ui .bt{margin-top:12px;width:100%;height:50px;border:0;border-radius:14px;background:#b4121b;color:#fff;font:700 16px Poppins,sans-serif;cursor:pointer}.lxs-ui .bt[disabled]{opacity:.7}.lxs-ui .bt.ok{background:#2F7A46;opacity:1}' +
    '.lxs .trk{margin:18px 10px 0}' +
    '.lxb.lxs{padding:12px;margin:34px 4px 16px;border-radius:16px;text-align:left}' +
    '.lxs>.lxb-in,.lxs-ui .cn{display:none!important}' +
    /* v19: más vendedor: cinta, ahorro en verde, modelo en 2 botones grandes con foto */
    '.lxs-ui .md{display:flex!important;gap:8px;background:none;padding:0;margin:14px 0 0;border-radius:0}' +
    '.lxs-ui .md button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 6px;border:1.5px solid #e8dcc6;border-radius:10px;background:#fff;font:600 13.5px \"Golos Text\",sans-serif;color:#2a1d16;box-shadow:none;text-decoration:none}' +
    '.lxs-ui .md{margin-top:10px!important}.lxs-ui .md button img{width:32px;height:22px;object-fit:contain}.lxs-ui .op{margin-top:10px}.lxs-ui .md button.on{border-color:#b4121b;background:#fbeeee;color:#b4121b;box-shadow:none}' +
    '.lxs-ui .rb{position:absolute;top:-11px;right:12px;background:#b4121b;color:#fff;font:700 11px/1 Poppins,sans-serif;letter-spacing:.3px;padding:6px 10px;border-radius:999px;box-shadow:0 3px 8px rgba(180,18,27,.3)}' +
    '.lxb.lxs{padding-top:20px}.lxs-ui .rb{right:auto!important;left:50%;transform:translateX(-50%);white-space:nowrap;z-index:2}.lxs-ui .st{top:-24px}' +
    '.lxs-ui .bg{position:absolute;left:64px;top:20px;width:32px;height:auto;transform:rotate(10deg);filter:drop-shadow(0 3px 5px rgba(0,0,0,.28));pointer-events:none}.lxs-ui .bg[hidden]{display:none}.lxs-ui .tt{color:#b4121b;font-size:16px}.lxs-ui .ah{display:inline-block;margin-top:4px;background:#e6f4ea;color:#1e6b3a;font:700 12px \"Golos Text\",sans-serif;padding:3px 8px;border-radius:6px}' +
    '.lxs-ui .bt{height:42px;font-size:15px;margin-top:10px;box-shadow:0 4px 12px rgba(180,18,27,.28)}' +
    '.lxs-ui .bg{display:none!important}.lxs-ui .ah{white-space:nowrap;position:relative;line-height:18px!important;font-size:11.5px!important;padding:3px 25px 3px 7px!important}.lxs-ui .bi{position:absolute!important;right:4px;top:50%;display:block!important;height:26px!important;width:auto!important;max-width:none!important;margin:0!important;transform:translateY(-50%) rotate(8deg);filter:drop-shadow(0 1px 2px rgba(0,0,0,.2))}' +
    /* v23: sandalia adentro de la caja, centrada al lado del texto */
    '.lxs-ui .st{top:20px!important;left:6px!important;width:96px!important;height:64px!important;object-position:center center!important;transform:rotate(-6deg)!important}.lxs-ui .st.cambio{transform:rotate(-6deg) scale(1.08)!important}' +
    /* v22: botones más simples */
    '.lxs-ui .md{display:flex!important;gap:0!important;background:#f4efe6!important;border-radius:999px!important;padding:3px!important}' +
    '.lxs-ui .md button{height:32px!important;border:0!important;border-radius:999px!important;background:transparent!important;font-size:13px!important;color:#7a6a5c!important}.lxs-ui .md button img{display:none!important}' +
    '.lxs-ui .md button.on{background:#fff!important;border:0!important;color:#2a1d16!important;box-shadow:0 1px 3px rgba(0,0,0,.14)!important}' +
    '.lxs-ui .dot{width:20px!important;height:20px!important}.lxs-ui .tl button{height:32px!important;border:1px solid #ece2d4!important;border-radius:999px!important;font-size:12.5px!important}.lxs-ui .tl button.on{border-color:#b4121b!important;background:#fff!important;color:#b4121b!important}' +
    '.lxs-ui .bt{box-shadow:none!important}' +
    '.lxs-ui .st{left:4px;top:-30px;transform:rotate(-8deg);width:104px;height:70px;object-position:center bottom}.lxs-ui .st.cambio{transform:rotate(-8deg) scale(1.1)}' +
    '.lxs-ui .tt,.lxs-ui .sb{margin-left:108px}.lxs-ui .tt{font-size:15px;line-height:1.2}.lxs-ui .sb{font-size:12.5px;margin-top:2px;min-height:16px}.lxs-ui .sb b{font-size:14.5px}' +
    '.lxs-ui .op{display:flex;align-items:center;gap:10px;margin-top:14px}' +
    '.lxs-ui .dots{margin:0;gap:7px;flex:0 0 auto}.lxs-ui .dot{width:22px;height:22px}' +
    '.lxs-ui .tl{flex:1;gap:5px}.lxs-ui .tl button{padding:0;height:34px;font-size:13px;border-radius:10px}' +
    '.lxs-ui .er{text-align:center}.lxs-ui .bt{margin-top:10px;height:42px;border-radius:12px;font-size:15px}' +
    /* v16: la tarjeta del par normal también va en la cajita, igual que la del par extra */
    '.lxb-oferta>.lxn{display:contents}.lxb-oferta .lxn .r1{order:1;margin-bottom:0;gap:11px}.lxb-oferta .lxn img{width:64px;height:64px;flex:0 0 64px;border-radius:9px;border:1px solid #EEE3D6}' +
    '.lxb-oferta .lxn .t{font-size:15px;font-weight:700}.lxb-oferta .lxn .r2{order:3;margin:12px 0 8px}.lxb-oferta .lxn select{border-color:#E2D6C8;font-size:13.5px}' +
    '.lxb-oferta .lxn button{order:4;height:44px;border-radius:999px;background:#E10600;font-size:15.5px;font-weight:700}.lxb-oferta .lxn button.ok{background:#2F7A46}.lxb-oferta .lxn .e{order:5;text-align:center}';

  function num(t) { return +String(t || '').replace(/[^\d,]/g, '').split(',')[0] || 0; }
  function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  /* ahorro real del pedido: descuento del 2x1 + lo que ahorra el par extra (precio normal − $39.990). No cuenta los precios tachados de cada producto. */
  function ahorro() {
    var raiz = document.getElementById('modal-cart') || document, a = 0, p1 = 0;
    [].forEach.call(raiz.querySelectorAll('.cart-promotion-number'), function (e) { a += num(e.textContent); });
    [].forEach.call(raiz.querySelectorAll('.js-cart-item'), function (it) {
      var sub = num((it.querySelector('.js-cart-item-subtotal') || {}).textContent);
      if (/par extra/i.test(it.textContent)) a += Math.max(0, num((it.querySelector('.js-cart-item-subtotal-compare-price') || {}).textContent) - sub);
      else if (it.textContent.indexOf(TOTE) === -1) p1 = p1 || sub;
    });
    return { ya: a, p1: p1 };
  }

  function pares() {
    var raiz = document.getElementById('modal-cart') || document;
    var n = 0, nn = 0, prueba = false;
    [].forEach.call(raiz.querySelectorAll('.js-cart-item'), function (it) {
      var tx = it.textContent;
      if (tx.indexOf(TOTE) !== -1) return;
      if (PRUEBA.test(tx)) prueba = true;
      var q = it.querySelector('input.js-cart-quantity-input, input[type=number]');
      var c = q ? (+q.value || 1) : 1;
      n += c; if (!/par extra/i.test(tx)) nn += c;
    });
    return { n: n, nn: nn, prueba: prueba };
  }

  function mensaje(n) {
    if (n === 0) return 'Llevá 2 pares y el 2.º es <b>GRATIS</b>';
    if (n === 1) return 'Sumá 1 par más y es <b>GRATIS</b>';
    if (n === 2) return '¡Ya tenés tu <b>2x1</b>! 🎉';
    if (n === 3) return NN === 3 ? 'Sumá 1 par más y tenés <b>doble 2x1</b>' : 'Te faltan 2 pares para el <b>envío gratis</b>';
    if (n === 4 && NN >= 4) return '¡Tenés <b>doble 2x1</b>! A 1 par del <b>envío gratis</b>';
    if (n === 4) return 'Te falta 1 par para el <b>envío gratis</b>';
    return '¡Tenés <b>envío gratis</b>! 🚚';
  }

  /* posición de cada paso en la barra (deja lugar a las etiquetas) */
  var NN = 0;
  function pos(k) { return { 1: 0, 2: 18, 3: 42, 4: 66, 5: 100 }[k] || 0; }
  /* el doble 2x1 cuenta solo pares normales: el par de $39.990 no entra en el 2x1 */
  function llego(k, n) { return k === 4 ? NN >= 4 : n >= k; }
  function html(n, ah, extra, oferta) {
    if (oferta) {
      /* v15: barra fina, sin mensaje ni «Ya ahorrás»: el precio y el -42% ya están en la tarjeta */
      var NXo = [2, 3, 4, 5].filter(function (k) { return !llego(k, n) && !(k === 4 && (n >= 4 || n > NN)); })[0] || 0;
      var dd = function (k) { return '<div class="dt' + (llego(k, n) ? ' ok' : '') + (k === NXo ? ' nx' : '') + '" style="left:' + pos(k) + '%"></div>'; };
      var ll = function (k, t, al) {
        var st = al === 'r' ? 'right:-10px' : 'left:' + pos(k) + '%;transform:translateX(-50%)';
        return '<div' + (llego(k, n) ? ' class="ok"' : k === NXo ? ' class="nx"' : '') + ' style="' + st + '"><b>' + t + (llego(k, n) ? ' ✓' : '') + '</b></div>';
      };
      return '<div class="trk">' + (NXo ? '<div class="g" style="width:' + pos(NXo) + '%"></div>' : '') +
        '<div class="f" style="width:' + pos(Math.min(n, 5)) + '%"></div>' + dd(2) + dd(3) + dd(4) + dd(5) + '</div>' +
        '<div class="lb">' + ll(2, '2 pares') + ll(3, '3 pares') + ll(4, '4 pares') + ll(5, '5 · envío gratis', 'r') + '</div>';
    }
    var fill = Math.min(100, Math.max(0, pos(Math.min(n, 5))));
    var ICO = { 2: '🎁', 3: '🏷️', 4: '🛍️', 5: '🚚' };
    var NX = [2, 3, 4, 5].filter(function (k) { return !llego(k, n) && !(k === 4 && (n >= 4 || n > NN)); })[0];
    function d(k) { return '<div class="dt' + (llego(k, n) ? ' ok' : '') + (k === NX ? ' nx' : '') + '" style="left:' + pos(k) + '%">' + ICO[k] + '</div>'; }
    var linea = '';
    if (ah.ya > 0) linea += '<div class="ah"><span>Ya ahorrás</span><b>' + plata(ah.ya) + '</b></div>';
    if (extra > 0 && n >= 2) linea += '<div class="ah2"><span>Con el ' + (n + 1) + '.º par ahorrás</span><b>' + plata(ah.ya + extra) + '</b></div>';
    else if (n === 1 && ah.p1 > 0) linea += '<div class="ah"><span>Con el 2.º par ahorrás hasta</span><b>' + plata(ah.p1) + '</b></div>';
    function l(k, t, s, al) {
      var st = al === 'r' ? 'right:0' : 'left:' + pos(k) + '%;transform:translateX(-50%);text-align:center';
      return '<div' + (llego(k, n) ? ' class="ok"' : k === NX ? ' class="nx"' : '') + ' style="' + st + '"><b>' + t + (llego(k, n) ? ' ✓' : '') + '</b>' + s + '</div>';
    }
    return '<p class="msg">' + mensaje(n) + '</p>' +
      '<div class="trk"><div class="f" style="width:' + fill + '%"></div>' + d(2) + d(3) + d(4) + d(5) + '</div>' +
      '<div class="lb">' + l(2, '2 pares', '2x1') + l(3, '3 pares', '3.º a $39.990') + l(4, '4 pares', 'doble 2x1') + l(5, '5 pares', 'envío gratis', 'r') + '</div>' + linea;
  }

  /* ---- Tarjeta «Sumá otro par» (par normal de Ceci o Birken Meli) para cuando no está la del par de $39.990.
     Así la clienta siempre puede seguir sumando desde acá. Usa el mismo formulario de compra que la ficha. ---- */
  var NORM = [{ slug: 'ceci', nombre: 'Ceci' }, { slug: 'birken-meli', nombre: 'Birken Meli' }];
  var datosN = null, cargandoN = false, selN = { m: 0, color: null, talle: '' };
  function esTalle(t) { return /^\d{2}\/\d{2}$/.test(String(t || '').trim()); }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function imgN(u) { return String(u || '').replace(/-1024-1024\.(webp|jpg|jpeg|png)/, '-240-0.$1').replace(/^\/\//, 'https://'); }
  function cargarN() {
    if (datosN || cargandoN) return; cargandoN = true;
    Promise.all(NORM.map(function (m) {
      return fetch('/productos/' + m.slug + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var x = h.match(/data-variants="([^"]+)"/); if (!x) return null;
        var ta = document.createElement('textarea'); ta.innerHTML = x[1];
        var vs = JSON.parse(ta.value), colores = [], talles = [], v = {};
        vs.forEach(function (z) {
          var talle = esTalle(z.option0) ? z.option0 : z.option1, color = esTalle(z.option0) ? z.option1 : z.option0;
          if (!colores.some(function (c) { return c.n === color; })) colores.push({ n: color, img: z.image_url });
          if (talles.indexOf(talle) < 0) talles.push(talle);
          v[color + '|' + talle] = z;
        });
        talles.sort();
        return { id: vs[0].product_id, nombre: m.nombre, precio: vs[0].price_number, colores: colores, talles: talles, v: v };
      });
    })).then(function (r) {
      datosN = r.filter(Boolean);
      if (datosN.length) { selN.color = datosN[0].colores[0].n; [].forEach.call(document.querySelectorAll('.lxb-solo'), function (b) { tarjetaN(b, +b.getAttribute('data-pares')); if (!enFicha) piel(b); }); }
    }).catch(function () { cargandoN = false; });
  }
  function opcN(lista, actual, vacio) {
    return (vacio ? '<option value="">' + vacio + '</option>' : '') + lista.map(function (o) {
      var val = typeof o === 'string' ? o : o.v, txt = typeof o === 'string' ? o : o.t;
      return '<option value="' + esc(val) + '"' + (val === actual ? ' selected' : '') + (o.no ? ' disabled' : '') + '>' + esc(txt) + '</option>';
    }).join('');
  }
  /* La tarjeta se arma una sola vez; al cambiar modelo, color o talle solo se actualiza lo que cambia
     (así no se cierra el selector ni parpadea la foto). */
  function tarjetaN(b, n) {
    var k = b.querySelector(':scope > .lxn');
    if (!(n >= 1) || b.querySelector(':scope > .lx-p2')) { if (k) k.remove(); return; }
    if (!datosN) { cargarN(); return; }
    if (!k) {
      k = document.createElement('div'); k.className = 'lxn';
      k.innerHTML = '<div class="r1"><img alt=""><div><p class="t"></p><p class="s"></p></div></div>' +
        '<div class="r2"><select data-k="m"></select><select data-k="c"></select><select data-k="t"></select></div>' +
        '<button type="button">+ Sumar al carrito</button><p class="e"></p>';
      k.addEventListener('change', function (e) {
        var key = e.target.getAttribute('data-k');
        if (key === 'm') { selN.m = +e.target.value; selN.color = datosN[selN.m].colores[0].n; selN.talle = ''; }
        if (key === 'c') { selN.color = e.target.value; var v = datosN[selN.m].v[selN.color + '|' + selN.talle]; if (!v || !v.available) selN.talle = ''; }
        if (key === 't') selN.talle = e.target.value;
        k.querySelector('.e').textContent = '';
        pintarN(k);
      });
      k.querySelector('button').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); agregarN(this, k); });
      b.appendChild(k);
    }
    k._n = n;
    pintarN(k);
  }
  function poneN(el, prop, val) { if (el[prop] !== val) el[prop] = val; }
  function pintarN(k) {
    var n = k._n, m = datosN[selN.m], c = m.colores.filter(function (x) { return x.n === selN.color; })[0] || m.colores[0];
    /* el 2x1 va entre pares normales: si hay un número impar de pares normales, el que suma completa un 2x1 */
    var gratis = NN % 2 === 1;
    var envio = n + 1 >= 5 ? ' + <b>envío gratis</b>' : '';
    var tit = gratis ? 'Sumá otro par y te sale <b class="rj">GRATIS</b><s>' + plata(m.precio) + '</s>'
                     : 'Sumá otro par por <b>' + plata(m.precio) + '</b>';
    var sub = gratis ? '2x1' + envio + ' · el color que quieras' : 'y el siguiente te sale <b class="rj">GRATIS</b> (2x1)';
    var tals = m.talles.map(function (t) { var v = m.v[selN.color + '|' + t]; return { v: t, t: t + (v && v.available ? '' : ' (agotado)'), no: !(v && v.available) }; });
    var img = k.querySelector('img'), src = imgN(c.img);
    if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    var t = k.querySelector('.t'), s = k.querySelector('.s');
    if (t._h !== tit) { t.innerHTML = tit; t._h = tit; }
    if (s._h !== sub) { s.innerHTML = sub; s._h = sub; }
    var sm = k.querySelector('[data-k="m"]'), sc = k.querySelector('[data-k="c"]'), st = k.querySelector('[data-k="t"]');
    var hm = opcN(datosN.map(function (d, i) { return { v: String(i), t: d.nombre }; }), String(selN.m));
    var hc = opcN(m.colores.map(function (x) { return x.n; }), selN.color);
    var ht = opcN(tals, selN.talle, 'Talle');
    if (sm._h !== hm) { sm.innerHTML = hm; sm._h = hm; }
    if (sc._h !== hc) { sc.innerHTML = hc; sc._h = hc; }
    if (st._h !== ht) { st.innerHTML = ht; st._h = ht; }
    poneN(sm, 'value', String(selN.m)); poneN(sc, 'value', selN.color); poneN(st, 'value', selN.talle);
  }
  function agregarN(btn, k) {
    var m = datosN[selN.m], err = k.querySelector('.e');
    if (!selN.talle) { err.textContent = 'Elegí tu talle'; return; }
    var v = m.v[selN.color + '|' + selN.talle];
    if (!v || !v.available) { err.textContent = 'Ese talle no tiene stock en ' + selN.color; return; }
    btn.disabled = true; btn.textContent = 'Agregando…';
    var form = document.createElement('form');
    form.className = 'js-product-form lxn-form'; form.setAttribute('action', '/comprar/'); form.setAttribute('method', 'post'); form.style.display = 'none';
    form.innerHTML = '<input type="hidden" name="add_to_cart" value="' + m.id + '">' +
      '<input type="hidden" name="variation[0]" value="' + esc(v.option0) + '">' +
      '<input type="hidden" name="variation[1]" value="' + esc(v.option1) + '">' +
      '<input type="hidden" name="quantity" value="1"><input type="submit" class="js-addtocart" value="Agregar">';
    document.body.appendChild(form);
    var enCarrito = /^\/comprar\/?$/.test(location.pathname);
    var ajax = !enCarrito && window.LS && typeof LS.addToCartEnhanced === 'function' && typeof window.jQueryNuvem === 'function';
    var plan = function () { form.submit(); };
    if (!ajax) return plan();
    try {
      Promise.resolve(LS.addToCartEnhanced(window.jQueryNuvem(form), undefined, undefined, undefined, undefined, undefined, plan))
        .then(function () {
          if (form.parentNode) form.parentNode.removeChild(form);
          selN.talle = ''; btn.textContent = '✓ Agregado'; btn.classList.add('ok');
          setTimeout(function () { btn.disabled = false; btn.classList.remove('ok'); btn.textContent = '+ Sumar al carrito'; if (k._n) pintarN(k); }, 1500);
        })
        .catch(plan);
    } catch (e2) { plan(); }
  }

  function poner(lugar, n, p2, antesDe) {
    var b = lugar.querySelector(':scope > .lxb');
    var ah = ahorro(), extra = 0;
    if (p2) { var bb = p2.querySelector('.t b'), ss = p2.querySelector('.t s'); if (bb && ss) extra = Math.max(0, num(ss.textContent) - num(bb.textContent)); }
    var oferta = !enFicha; /* v16: en el carrito siempre la cajita sencilla */
    var firma = n + '|' + NN + '|' + ah.ya + '|' + ah.p1 + '|' + extra + '|' + oferta;
    if (b && b.getAttribute('data-n') === firma) return b;
    var nuevo = !b;
    if (!b) {
      b = document.createElement('div');
      b.className = 'lxb lxb-solo';
      lugar.insertBefore(b, antesDe || lugar.firstChild);
    }
    var dentro = b.querySelector(':scope > .lxb-in');
    if (!dentro) { dentro = document.createElement('div'); dentro.className = 'lxb-in'; b.insertBefore(dentro, b.firstChild); }
    var fv = dentro.querySelector('.f'), antes = fv ? fv.style.width : '', yaAntes = b.getAttribute('data-ya');
    var mv = dentro.querySelector('.msg'), msgAntes = mv ? mv.innerHTML : null;
    var okAntes = [].map.call(dentro.querySelectorAll('.dt.ok'), function (x) { return x.style.left; });
    b.setAttribute('data-n', firma);
    if (!nuevo && fv) b.classList.add('lxb-upd');
    dentro.innerHTML = html(n, ah, extra, oferta);
    b.classList.toggle('lxb-oferta', oferta);
    if (b.classList.contains('lxb-upd')) {
      /* la barra crece desde donde estaba, no desde cero; el ahorro salta solo si cambió */
      var f = dentro.querySelector('.f');
      if (f && antes) { var w = f.style.width; f.style.width = antes; void f.offsetWidth; f.style.width = w; }
      if (yaAntes !== String(ah.ya)) [].forEach.call(dentro.querySelectorAll('.ah b,.ah2 b'), function (x) { x.classList.add('pop'); });
      /* el premio recién ganado rebota y el mensaje nuevo entra suave */
      [].forEach.call(dentro.querySelectorAll('.dt.ok'), function (x) { if (okAntes.indexOf(x.style.left) < 0) x.classList.add('nuevo'); });
      var mn = dentro.querySelector('.msg'); if (mn && msgAntes !== null && mn.innerHTML !== msgAntes) mn.classList.add('cambio');
    }
    b.setAttribute('data-ya', ah.ya);
    return b;
  }
  /* abajo de la barrita va la tarjeta del par de $39.990 (si el otro tag la puso) o, si no, la del par normal */

  /* ---- v17: piel estilo cartel de compra sobre la tarjeta que haya (par de $39.990 o par normal) ---- */
  var BOLSA = window.__lxBolsaSrc || 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-videos@7ca98bc7f3f60e01a7646e53e764d73719cd8969/web/stickers/bolsa-regalo.webp';
  var ST = 'https://cdn.jsdelivr.net/gh/lelasshoes/lelas-videos@0950be03cd1fa75fd169209746d586f58c3cd790/web/stickers/';
  var PAL = {
    ceci: { negro: ['#1d1b1a', 'ceci-negro'], marron: ['#5b3a26', 'ceci-marron'], beige: ['#d6bf98', 'ceci-beige'], verde: ['#8d9a72', 'ceci-verde'] },
    meli: { negro: ['#1d1b1a', 'meli-negro'], marron: ['#5b3a26', 'meli-chocolate'], beige: ['#d9c3a3', 'meli-beige'], verde: ['#6b6f4a', 'meli-verde'] }
  };
  function claveC(t) {
    var x = String(t || '').toLowerCase();
    if (/^negr/.test(x)) return 'negro';
    if (/^(marr|choco|suela)/.test(x)) return 'marron';
    if (/^(beig|arena|nude)/.test(x)) return 'beige';
    if (/^(verd|oliva)/.test(x)) return 'verde';
    return null;
  }
  function selK(card, k) { return card.querySelector('select[data-k="' + k + '"]'); }
  function cambiarSel(sel, v) {
    if (!sel || sel.value === v) return;
    sel.value = v;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function ponerH(el, h) { if (el._h !== h) { el.innerHTML = h; el._h = h; } }
  function pintarS(sk) {
    var card = sk._card; if (!card) return;
    var sm = selK(card, 'm'), sc = selK(card, 'c'), st = selK(card, 't');
    if (!sm || !sc || !st || !sc.options.length) return;
    var mod = sm.options[sm.selectedIndex] ? sm.options[sm.selectedIndex].text : '';
    var prod = /ceci/i.test(mod) ? 'ceci' : 'meli';
    /* v18: solo un link chico para cambiar al otro modelo */
    var hm = sm.options.length > 1 ? [].map.call(sm.options, function (o) {
      var k = /ceci/i.test(o.text) ? 'ceci' : 'meli';
      return '<button type="button" data-m="' + esc(o.value) + '"' + (o.value === sm.value ? ' class="on"' : '') + '><img src="' + ST + PAL[k].negro[1] + '.webp" alt="">' + esc(o.text) + '</button>';
    }).join('') : '';
    ponerH(sk.querySelector('.md'), hm);
    var hc = [].map.call(sc.options, function (o) {
      var c = PAL[prod][claveC(o.value)] || ['#ccc'];
      return '<button type="button" class="dot' + (o.value === sc.value ? ' on' : '') + '" data-c="' + esc(o.value) + '" aria-label="' + esc(o.value) + '" title="' + esc(o.value) + '" style="background:' + c[0] + '"></button>';
    }).join('');
    ponerH(sk.querySelector('.dots'), hc);
    ponerH(sk.querySelector('.cn'), 'Color: ' + esc(sc.value));
    var ht = [].filter.call(st.options, function (o) { return o.value; }).map(function (o) {
      return '<button type="button" data-t="' + esc(o.value) + '"' + (o.value === st.value ? ' class="on"' : '') + (o.disabled ? ' disabled' : '') + '>' + esc(o.value) + '</button>';
    }).join('');
    ponerH(sk.querySelector('.tl'), ht);
    var c = PAL[prod][claveC(sc.value)];
    var img = sk.querySelector('.st'), src = c ? ST + c[1] + '.webp' : '';
    if (src && img.getAttribute('src') !== src) {
      var habia = !!img.getAttribute('src');
      img.setAttribute('src', src);
      if (habia) { img.classList.add('cambio'); setTimeout(function () { img.classList.remove('cambio'); }, 250); }
    }
    var t = card.querySelector('.t'), p = card.querySelector('.p'), s2 = card.querySelector('.s'), g = card.querySelector('.gift');
    /* v18: título corto y el precio abajo («Sumá otro par» / «Te sale GRATIS $66.656») */
    var tth = t ? t.innerHTML : '', sbh = '';
    if (p) sbh = p.innerHTML;
    else {
      var mm = tth.match(/^(.*?)\s+(y te sale|por)\s+([\s\S]*)$/);
      if (mm) {
        tth = mm[1]; sbh = (mm[2] === 'y te sale' ? 'Te sale ' : '') + mm[3];
        /* «Sumá otro par por $66.656»: sumar el gancho «y el siguiente te sale GRATIS» */
        if (mm[2] === 'por' && s2) sbh += ' <span style="white-space:nowrap">' + s2.innerHTML.replace(/\s*\(2x1\)\s*$/, '') + '</span>';
      } else sbh = s2 ? s2.innerHTML : '';
    }
    /* v19: título con el beneficio + ahorro en pesos */
    var num = function (x) { return +String(x).replace(/[^\d]/g, ''); };
    var plata = function (n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var pr = (p ? p.textContent : '').match(/\$\s?[\d.]+/g) || [];
    var ahh = '', modo = p ? 'extra' : (/^Te sale/.test(sbh) ? 'gratis' : 'por');
    if (modo === 'extra' && pr.length > 1) {
      var a1 = num(pr[0]), a0 = num(pr[1]);
      if (a0 > a1) { tth = '¡Tu 3.º par con ' + Math.round((a0 - a1) / a0 * 100) + '% OFF!'; ahh = 'Ahorrás ' + plata(a0 - a1) + (g ? ' + bolsa GRATIS' : ''); }
    var bolsa = modo === 'extra' && g;
    } else if (modo === 'gratis') {
      var g0 = (sbh.replace(/<[^>]+>/g, ' ').match(/\$\s?[\d.]+/) || [])[0];
      tth = '¡Sumá otro par GRATIS!'; sbh = ''; ahh = '2x1' + (g0 ? ' · ahorrás ' + plata(num(g0)) : '');
    } else if (modo === 'por') {
      tth = '¡Armá otro 2x1!';
    }
    ponerH(sk.querySelector('.tt'), tth);
    ponerH(sk.querySelector('.sb'), sbh + (ahh ? (sbh ? '<br>' : '') + '<span class="ah">' + ahh + (bolsa ? '<img class="bi" src="' + BOLSA + '" alt="">' : '') + '</span>' : ''));
    var bgi = sk.querySelector('.bg'); if (bgi) { if (bolsa) bgi.removeAttribute('hidden'); else bgi.setAttribute('hidden', ''); }
    var ob = card.querySelector('button'), bt = sk.querySelector('.bt');
    if (ob) {
      var txt = ob.disabled || ob.classList.contains('ok') ? ob.textContent : (p ? ob.textContent.replace(/^\+\s*Sumar por/, 'Sí, sumar 3.º par ·') : (modo === 'gratis' ? 'Sí, sumar par GRATIS' : 'Sí, sumar al carrito'));
      if (bt.textContent !== txt) bt.textContent = txt;
      bt.disabled = ob.disabled && !ob.classList.contains('ok');
      bt.classList.toggle('ok', ob.classList.contains('ok'));
    }
    var e = card.querySelector('.e'), er = sk.querySelector('.er'), et = e ? e.textContent : '';
    if (er.textContent !== et) {
      er.textContent = et;
      if (et) { var tl = sk.querySelector('.tl'); tl.classList.remove('falta'); void tl.offsetWidth; tl.classList.add('falta'); }
    }
  }
  function piel(b) {
    var card = b.querySelector(':scope > .lx-p2') || b.querySelector(':scope > .lxn');
    var sk = b.querySelector(':scope > .lxs-ui');
    if (!card) { if (sk) sk.remove(); b.classList.remove('lxs'); return; }
    b.classList.add('lxs');
    if (!sk) {
      sk = document.createElement('div'); sk.className = 'lxs-ui';
      sk.innerHTML = '<div class="rb">🎁 OFERTA DEL CARRITO</div><img class="st" alt=""><img class="bg" hidden alt="" src="' + BOLSA + '"><div class="tt"></div><div class="sb"></div><div class="md"></div><div class="cn"></div><div class="op"><div class="dots"></div><div class="tl"></div></div><div class="er"></div><button type="button" class="bt"></button>';
      sk.addEventListener('click', function (ev) {
        var x = ev.target.closest('button'); if (!x || !sk._card) return;
        ev.preventDefault(); ev.stopPropagation();
        var cd = sk._card;
        if (x.hasAttribute('data-m')) cambiarSel(selK(cd, 'm'), x.getAttribute('data-m'));
        else if (x.hasAttribute('data-c')) cambiarSel(selK(cd, 'c'), x.getAttribute('data-c'));
        else if (x.hasAttribute('data-t')) cambiarSel(selK(cd, 't'), x.getAttribute('data-t'));
        else if (x.classList.contains('bt')) { var ob = cd.querySelector('button'); if (ob && !ob.disabled) ob.click(); }
        pintarS(sk);
      });
      b.insertBefore(sk, b.firstChild);
    }
    if (sk._card !== card) {
      if (sk._mo) sk._mo.disconnect();
      sk._card = card;
      sk._mo = new MutationObserver(function () { requestAnimationFrame(function () { pintarS(sk); }); });
      sk._mo.observe(card, { subtree: true, childList: true, characterData: true, attributes: true });
    }
    pintarS(sk);
  }

  function acomodar(b, n, p2) {
    b.setAttribute('data-pares', n);
    if (p2 && p2.parentNode !== b) b.appendChild(p2);
    if (n >= 1 && !datosN) cargarN();
    tarjetaN(b, n);
    if (!enFicha) piel(b);
  }

  function render() {
    var e = pares(); NN = e.nn;
    /* ficha */
    if (enFicha) {
      var ancla = document.querySelector('.lx2-how') || document.querySelector('form.js-product-form');
      if (ancla && ancla.parentNode) {
        var w = document.querySelector('.lxb-ficha');
        if (!w) {
          /* el ancla oculta hace que el tag del carrito ponga acá su «Sumá otro par por $39.990» (con 2, 4… pares) */
          w = document.createElement('div'); w.className = 'lxb-ficha';
          w.innerHTML = '<div class="js-cart-total-container" style="display:none!important"></div>';
          if (ancla.classList.contains('lx2-how')) ancla.parentNode.insertBefore(w, ancla.nextSibling);
          else ancla.parentNode.insertBefore(w, ancla);
        }
        var lx2 = document.querySelector('.lx2-how');
        if (lx2 && w.previousElementSibling !== lx2) lx2.parentNode.insertBefore(w, lx2.nextSibling);
        var fp2 = w.querySelector('.lx-p2');
        acomodar(poner(w, e.n, fp2), e.n, fp2);
      }
    }
    /* carrito */
    var conts = document.querySelectorAll('.js-cart-total-container');
    for (var i = 0; i < conts.length; i++) {
      var cont = conts[i].parentElement; if (!cont || cont.classList.contains('lxb-ficha')) continue;
      /* v14 (4/12, pedido del dueño): el bloque va arriba, justo debajo de los productos del carrito */
      var zona = cont.closest('.modal-body'), lista = zona && zona.querySelector(':scope > .js-ajax-cart-list');
      if (!lista) zona = cont;
      var p2 = zona.querySelector('.lx-p2');
      var sola = zona.querySelector(':scope > .lxb');
      if (!(e.n >= 1 && e.prueba)) { if (sola) { if (p2 && p2.parentNode === sola) cont.insertBefore(p2, conts[i]); sola.remove(); } continue; }
      var bq = poner(zona, e.n, p2, lista ? lista.nextSibling : (cont.querySelector('.lelas-tote-upsell') || conts[i]));
      if (lista && bq.previousElementSibling !== lista) zona.insertBefore(bq, lista.nextSibling);
      acomodar(bq, e.n, p2);
    }
  }

  var t = null;
  function vigilar() { if (t) clearTimeout(t); t = setTimeout(render, 250); }
  function arrancar() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    render();
    new MutationObserver(function (ms) {
      /* si aparece o se va la tarjeta del par de $39.990, se acomoda en el acto (sin parpadeo); lo demás, con pausa */
      var p2 = false, otro = false;
      for (var i = 0; i < ms.length; i++) {
        var nodos = [].slice.call(ms[i].addedNodes).concat([].slice.call(ms[i].removedNodes));
        if (nodos.some(function (x) { return x.classList && x.classList.contains('lx-p2'); })) p2 = true;
        else { var tg = ms[i].target; if (!(tg.closest && tg.closest('.lxb'))) otro = true; }
      }
      if (p2) render(); else if (otro) vigilar();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
