/* Lelas - Reseñas elegidas en el inicio (14/12, PRUEBA, sin publicar).
   El carrusel de Revie mostraba primero fotos de pies de cerca. En el inicio se reemplaza por 6 reseñas
   reales elegidas a mano (fotos y textos de Revie, textos tal cual, solo Ceci y Birken Meli). Las fichas no se tocan. */
(function () {
  if (location.pathname !== '/' || window.__lelasResenas) return;
  window.__lelasResenas = 1;
  var M = 'https://media.revie.lat/tn-5617986/ME';
  var R = [
    ['69c5c9b3b5bc779c6f9cf4b884c6af5a', 'Es la primera vez que compro y la verdad me encantaron! me compre en el 2x1, las mismas sandalias en distinto color, super cómodas y con muy buena terminación.', 'Celeste R.', 'Ceci'],
    ['b1bfa831e7ed9f2acf785da30a9e1606', 'La verdad super satisfecha con las sandalias. Me encantaron!!!', 'Itati O.', 'Ceci'],
    ['f3971b290e3cfaf74c50de0fb5860072', 'Me llegaron mis birken Meli, las compré en el 2x1. El envío fue rapidísimo y las amooo! […] Yo soy talle 38, me compré 37/38 y me quedaron justitas justitas.', 'Manuela P.', 'Birken Meli'],
    ['39b29064bcfc0316e41ece5ac98e3cbb', 'Excelente producto, compré el dos por uno de las sandalias tipo franciscanas, son súper cómodas y la calidad hermosa. El envío impecable!! Sin dudas, voy a volver a comprar.', 'Gabriela T.', 'Birken Meli'],
    ['d5d2e16f05a5ae715e1c96a1ce447551', 'Muy cómodas y lindas', 'Noelia M.', 'Ceci'],
    ['5752b8a93aed82aace0b867d6ccf73a2', 'Muy buen producto, excelente relación precio calidad. Muy recomendable💪🏻', 'Fernanda B.', 'Ceci']
  ];
  var EST = window.__lxEstRes || 'smud';
  var st5 = '<i class="es">★★★★★</i>';
  var base = '#lx-res{padding:34px 0 24px;text-align:center;font-family:Poppins,system-ui,sans-serif;background:#fff}' +
    '#lx-res .ki{display:inline-block;font-size:11.5px;font-weight:600;color:#fff;background:#1a1a1a;padding:5px 12px;border-radius:99px}#lx-res .ki .es{color:#F5B301}' +
    '#lx-res h3{margin:10px 0 16px!important;font-size:24px!important;line-height:1.15!important;font-weight:700!important;color:#1a1a1a!important}#lx-res h3 b{color:#A40A0C}' +
    '#lx-res i.es{font-style:normal;color:#F5B301;letter-spacing:1px}' +
    '#lx-res .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 18px 12px;scrollbar-width:none}#lx-res .tr::-webkit-scrollbar{display:none}' +
    '#lx-res img{display:block!important;max-width:none!important}';
  var CSS = {
    smud: '#lx-res{background:#fff;padding:40px 0 30px;font-family:Poppins,sans-serif}' +
      '#lx-res .ki{background:#A40A0C;color:#fff;font-size:12.5px;font-weight:500;padding:6px 14px;border-radius:99px}#lx-res .ki .es{color:#F4C64E;letter-spacing:0}' +
      '#lx-res h3{margin:12px 0 22px!important;font-size:29px!important;line-height:1.15!important;font-weight:700!important;letter-spacing:-.02em;color:#1a1a1a!important}#lx-res h3 b{display:block;color:#A40A0C;font-weight:700}' +
      '#lx-res .tr{gap:15px;padding:0 17px 6px}' +
      '#lx-res .cd{flex:0 0 69%;scroll-snap-align:start;scroll-margin-left:17px;background:#F1ECE3;border-radius:16px;overflow:hidden;text-align:left;background:#F4F4F4!important}' +
      '#lx-res .cd img{width:100%!important;height:200px!important;object-fit:cover}' +
      '#lx-res .tx{padding:18px 20px 22px}#lx-res .nm{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:15px;color:#1a1a1a}' +
      '#lx-res .nm .es{color:#F4C64E;font-size:13px;letter-spacing:0}' +
      '#lx-res .vf{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:500;letter-spacing:.03em;color:#A40A0C;margin:12px 0 12px}' +
      '#lx-res .vf:before{content:"";width:15px;height:15px;flex:0 0 15px;background:url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath fill=%22%23A40A0C%22 d=%22M12 1l2.6 2.1 3.3-.4.9 3.2 3 1.5-1 3.2 1 3.2-3 1.5-.9 3.2-3.3-.4L12 23l-2.6-2.1-3.3.4-.9-3.2-3-1.5 1-3.2-1-3.2 3-1.5.9-3.2 3.3.4z%22/%3E%3Cpath fill=%22none%22 stroke=%22%23fff%22 stroke-width=%222.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M7.8 12.2l2.9 2.9 5.5-5.6%22/%3E%3C/svg%3E") center/contain no-repeat}' +
      '#lx-res .tx p{margin:0;font-size:13.5px;line-height:1.65;color:#5a5a5a}' +
      '@media (min-width:768px){#lx-res .tr{justify-content:safe center;max-width:1240px;margin:0 auto}#lx-res .cd{flex:0 0 300px}#lx-res .cd img{height:260px!important}}',
    foto: '#lx-res{background:#F9F8F1}#lx-res .cd{flex:0 0 76%;scroll-snap-align:center;background:#fff;border-radius:18px;overflow:hidden;text-align:left;box-shadow:0 4px 14px rgba(0,0,0,.06)}' +
      '#lx-res .cd img{width:100%!important;aspect-ratio:1/1;object-fit:cover}#lx-res .tx{padding:12px 14px 16px}' +
      '#lx-res .nm{display:flex;justify-content:space-between;font-weight:700;font-size:14px;color:#1a1a1a}#lx-res .vf{font-size:11px;font-weight:600;color:#2e7d32;margin:4px 0 6px;letter-spacing:.03em}' +
      '#lx-res .tx p{margin:0;font-size:13px;line-height:1.45;color:#555}',
    texto: '#lx-res{background:#F9F8F1}#lx-res .cd{flex:0 0 78%;scroll-snap-align:center;background:#fff;border:1px solid #e9e4d8;padding:18px 18px 16px;text-align:left;display:flex;flex-direction:column}' +
      '#lx-res .cd .t{font-family:Georgia,serif;font-size:19px;font-weight:700;color:#1a1a1a;margin:8px 0 6px}#lx-res .cd p{margin:0 0 14px;font-size:13.5px;line-height:1.5;color:#444;flex:1}' +
      '#lx-res .cd .nm{border-top:1px solid #eee;padding-top:10px;font-size:12.5px;color:#777}',
    destacada: '#lx-res .po{position:relative;height:250px;margin:0 18px 18px}#lx-res .po img{position:absolute;width:56%!important;aspect-ratio:4/5;object-fit:cover;border:7px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.18)}' +
      '#lx-res .po img:nth-child(1){left:0;top:10px;transform:rotate(-5deg)}#lx-res .po img:nth-child(2){right:0;top:0;transform:rotate(4deg)}' +
      '#lx-res .po .se{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) rotate(-8deg);z-index:2;background:#A40A0C;color:#fff;font-weight:800;font-size:11px;line-height:1.1;width:62px;height:62px;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;box-shadow:0 3px 8px rgba(0,0,0,.25)}' +
      '#lx-res .q{padding:0 22px;text-align:left}#lx-res .q .t{font-size:22px;font-weight:700;color:#1a1a1a;margin:6px 0 8px}#lx-res .q p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#444}#lx-res .q .nm{font-size:12.5px;color:#777}',
    grilla: '#lx-res .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:0 14px}#lx-res .gr img{width:100%!important;aspect-ratio:1/1;object-fit:cover;border-radius:6px}' +
      '#lx-res .gq{margin:14px 22px 0;font-size:14px;line-height:1.45;color:#333}#lx-res .gq .nm{display:block;font-size:12px;color:#777;margin-top:4px}',
    tira: '#lx-res{padding:20px 0 18px;background:#F9F8F1}#lx-res h3{font-size:18px!important;margin:8px 0 12px!important}' +
      '#lx-res .cd{flex:0 0 auto;max-width:78%;scroll-snap-align:start;background:#fff;border-radius:99px;padding:8px 16px 8px 8px;display:flex;align-items:center;gap:10px;text-align:left;box-shadow:0 2px 8px rgba(0,0,0,.06)}' +
      '#lx-res .cd img{width:44px!important;height:44px!important;border-radius:50%;object-fit:cover}#lx-res .cd p{margin:0;font-size:12.5px;line-height:1.3;color:#333}#lx-res .cd p b{display:block;font-size:11.5px;color:#888;font-weight:500}'
  };
  var css = base + (CSS[EST] || CSS.foto);
  function go() {
    var prod = document.querySelector('[data-store="home-products-new"]');
    if (!prod) return false;
    var st = document.createElement('style'); st.className = 'lx-res-ui'; st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('section'); w.id = 'lx-res';
    var cab = '<span class="ki">' + st5 + ' 4,9 de 5 · 5.699 reseñas</span>';
    var corto = function (t, n) { return t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t; };
    var cuerpo = '';
    if (EST === 'texto') {
      var tit = ['Súper cómodas', 'Llegaron rapidísimo', 'Muy buena terminación', 'Me encantaron', 'Cómodas y lindas', 'Precio y calidad'];
      cuerpo = '<h3>Lo que dicen <b>ellas</b></h3><div class="tr">' + R.map(function (r, i) {
        return '<div class="cd">' + st5 + '<div class="t">' + tit[i] + '</div><p>“' + r[1] + '”</p><div class="nm">' + r[2] + ' · ' + r[3] + '</div></div>'; }).join('') + '</div>';
    } else if (EST === 'destacada') {
      var r0 = R[0];
      cuerpo = '<h3>Ellas ya las <b>tienen</b></h3><div class="po"><img src="' + M + R[0][0] + '.jpg" alt=""><img src="' + M + R[1][0] + '.jpg" alt=""><span class="se">+5.000<br>reseñas</span></div>' +
        '<div class="q">' + st5 + '<div class="t">Súper cómodas</div><p>“' + r0[1] + '”</p><div class="nm">' + r0[2] + ' · ' + r0[3] + '</div></div>';
    } else if (EST === 'grilla') {
      cuerpo = '<h3>Ellas ya las <b>tienen</b></h3><div class="gr">' + R.map(function (r) { return '<img src="' + M + r[0] + '.jpg" alt="Foto de ' + r[2] + '">'; }).join('') + '</div>' +
        '<p class="gq">' + st5 + '<br>“' + R[2][1] + '”<span class="nm">' + R[2][2] + ' · ' + R[2][3] + '</span></p>';
    } else if (EST === 'tira') {
      cuerpo = '<h3>Ellas ya las <b>tienen</b></h3><div class="tr">' + R.map(function (r) {
        return '<div class="cd"><img src="' + M + r[0] + '.jpg" alt=""><p>' + st5 + ' “' + corto(r[1], 46) + '”<b>' + r[2] + '</b></p></div>'; }).join('') + '</div>';
    } else if (EST === 'smud') {
      cab = '<span class="ki">' + st5 + ' 4,9/5 basado en +5.699 reseñas</span>';
      cuerpo = '<h3>Ustedes son <b>nuestro marketing</b></h3><div class="tr">' + R.map(function (r) {
        return '<div class="cd"><img src="' + M + r[0] + '.jpg" alt="Reseña de ' + r[2] + '"><div class="tx"><div class="nm"><span>' + r[2] + '</span>' + st5 + '</div>' +
          '<div class="vf">COMPRA VERIFICADA</div><p>' + r[1] + '</p></div></div>'; }).join('') + '</div>';
    } else {
      cuerpo = '<h3>Ellas ya las <b>tienen</b></h3><div class="tr">' + R.map(function (r) {
        return '<div class="cd"><img src="' + M + r[0] + '.jpg" alt="Reseña de ' + r[2] + '"><div class="tx"><div class="nm"><span>' + r[2] + '</span>' + st5 + '</div>' +
          '<div class="vf">✓ ' + r[3].toUpperCase() + '</div><p>' + r[1] + '</p></div></div>'; }).join('') + '</div>';
    }
    w.innerHTML = cab + cuerpo;
    /* orden del dueño: productos → famosos → reseñas */
    var fam = document.querySelector('.lf');
    var ancla = (fam && (prod.compareDocumentPosition(fam) & 4)) ? fam : prod;
    ancla.parentNode.insertBefore(w, ancla.nextSibling);
    /* el widget de Revie del pie se esconde cuando aparece (tarda en cargar) */
    var k = 0, h = setInterval(function () {
      var slot = [...document.querySelectorAll('.js-nubesdk-slot')].find(function (e) { return /reseñas/.test((e.innerText || '').slice(0, 80)); });
      if (slot) { slot.style.display = 'none'; clearInterval(h); } else if (++k > 240) clearInterval(h);
    }, 250);
    return true;
  }
  var n = 0, t = setInterval(function () { if (go() || ++n > 160) clearInterval(t); }, 250);
})();
