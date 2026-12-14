/* Lelas - Reseñas elegidas en el inicio (14/12, PRUEBA, sin publicar).
   El carrusel de Revie mostraba primero fotos de pies de cerca. En el inicio se reemplaza por 6 reseñas
   reales elegidas a mano (fotos y textos de Revie, textos tal cual, solo Ceci y Birken Meli). Las fichas no se tocan. */
(function () {
  if (location.pathname !== '/' || window.__lelasResenas) return;
  window.__lelasResenas = 1;
  var M = 'https://media.revie.lat/tn-5617986/ME';
  var R = [
    ['39b29064bcfc0316e41ece5ac98e3cbb', 'Excelente producto, compré el dos por uno de las sandalias tipo franciscanas, son súper cómodas y la calidad hermosa. El envío impecable!! Sin dudas, voy a volver a comprar.', 'Gabriela T.', 'Birken Meli'],
    ['f3971b290e3cfaf74c50de0fb5860072', 'Me llegaron mis birken Meli, las compré en el 2x1. El envío fue rapidísimo y las amooo! […] Yo soy talle 38, me compré 37/38 y me quedaron justitas justitas.', 'Manuela P.', 'Birken Meli'],
    ['69c5c9b3b5bc779c6f9cf4b884c6af5a', 'Es la primera vez que compro y la verdad me encantaron! me compre en el 2x1, las mismas sandalias en distinto color, super cómodas y con muy buena terminación.', 'Celeste R.', 'Ceci'],
    ['b1bfa831e7ed9f2acf785da30a9e1606', 'La verdad super satisfecha con las sandalias. Me encantaron!!!', 'Itati O.', 'Ceci'],
    ['d5d2e16f05a5ae715e1c96a1ce447551', 'Muy cómodas y lindas', 'Noelia M.', 'Ceci'],
    ['5752b8a93aed82aace0b867d6ccf73a2', 'Muy buen producto, excelente relación precio calidad. Muy recomendable💪🏻', 'Fernanda B.', 'Ceci']
  ];
  var EST = window.__lxEstRes || 'A';
  var base = '#lx-res{padding:34px 0 22px;text-align:center;font-family:Poppins,system-ui,sans-serif}' +
    '#lx-res .ki{font-size:11px;font-weight:700;letter-spacing:.14em;color:#A40A0C}' +
    '#lx-res h3{margin:6px 0 4px!important;font-size:24px!important;line-height:1.15!important;font-weight:700!important;color:#1a1a1a!important}' +
    '#lx-res .rt{font-size:13px;color:#555;margin:0 0 16px}#lx-res .rt i{font-style:normal;color:#F5B301;letter-spacing:1px}' +
    '#lx-res .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 18px 14px;scrollbar-width:none}#lx-res .tr::-webkit-scrollbar{display:none}' +
    '#lx-res .cd{flex:0 0 72%;max-width:270px;scroll-snap-align:center;text-align:left;position:relative}' +
    '#lx-res .cd img{display:block!important;width:100%!important;object-fit:cover}' +
    '#lx-res .dots{display:flex;justify-content:center;gap:6px;margin-top:2px}#lx-res .dots span{width:6px;height:6px;border-radius:9px;background:#d9d4c7;transition:all .25s}#lx-res .dots span.on{width:18px;background:#A40A0C}';
  var A = '#lx-res{background:#F9F8F1}' +
    '#lx-res .cd{background:#fff;border-radius:18px;padding:10px;box-shadow:0 6px 18px rgba(60,40,20,.08)}' +
    '#lx-res .cd img{aspect-ratio:4/5;border-radius:12px}' +
    '#lx-res .ch{position:absolute;top:18px;left:18px;background:rgba(255,255,255,.92);color:#1a1a1a;font-size:11px;font-weight:700;padding:4px 9px;border-radius:99px}' +
    '#lx-res .tx{padding:10px 4px 4px}#lx-res .tx .q{font-family:Georgia,serif;font-size:34px;line-height:.6;color:#A40A0C;height:14px}' +
    '#lx-res .tx p{margin:4px 0 10px;font-size:13.5px;line-height:1.4;color:#2a2a2a}' +
    '#lx-res .tx .nm{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:700;color:#1a1a1a}#lx-res .tx .nm i{font-style:normal;color:#F5B301;font-weight:400;letter-spacing:1px}';
  var B = '#lx-res{background:#fff}' +
    '#lx-res .cd{border-radius:20px;overflow:hidden;aspect-ratio:3/4;box-shadow:0 8px 22px rgba(0,0,0,.16)}' +
    '#lx-res .cd img{position:absolute;inset:0;height:100%!important}' +
    '#lx-res .cd:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 38%,rgba(0,0,0,.78) 100%)}' +
    '#lx-res .ch{position:absolute;z-index:2;top:12px;left:12px;background:#A40A0C;color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:99px}' +
    '#lx-res .tx{position:absolute;z-index:2;left:0;right:0;bottom:0;padding:14px 14px 15px;color:#fff}#lx-res .tx .q{display:none}' +
    '#lx-res .tx p{margin:0 0 8px;font-size:13.5px;line-height:1.35;font-weight:600;color:#fff;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}' +
    '#lx-res .tx .nm{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:700}#lx-res .tx .nm i{font-style:normal;color:#F5B301;letter-spacing:1px}';
  var css = base + (EST === 'B' ? B : A);
  function go() {
    var slot = [...document.querySelectorAll('.js-nubesdk-slot')].find(function (e) { return /reseñas/.test((e.innerText || '').slice(0, 80)); });
    if (!slot) return false;
    var st = document.createElement('style'); st.className = 'lx-res-ui'; st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('section'); w.id = 'lx-res';
    w.innerHTML = '<div class="ki">RESEÑAS REALES</div><h3>Ellas ya las tienen</h3>' +
      '<p class="rt"><i>★★★★★</i> 4,9 de 5 · 5.699 reseñas</p><div class="tr">' +
      R.map(function (r) {
        return '<div class="cd"><img src="' + M + r[0] + '.jpg" alt="Reseña de ' + r[2] + '" loading="lazy"><span class="ch">' + r[3] + '</span>' +
          '<div class="tx"><div class="q">“</div><p>' + r[1] + '</p><div class="nm"><span>' + r[2] + '</span><i>★★★★★</i></div></div></div>';
      }).join('') + '</div><div class="dots">' + R.map(function (_, i) { return '<span' + (i ? '' : ' class="on"') + '></span>'; }).join('') + '</div>';
    var tr = w.querySelector('.tr'), ds = w.querySelectorAll('.dots span');
    tr.addEventListener('scroll', function () {
      var k = Math.round(tr.scrollLeft / (tr.scrollWidth - tr.clientWidth) * (ds.length - 1)) || 0;
      ds.forEach(function (d, i) { d.className = i === k ? 'on' : ''; });
    }, { passive: true });
    slot.parentNode.insertBefore(w, slot);
    slot.style.display = 'none';
    return true;
  }
  var n = 0, t = setInterval(function () { if (go() || ++n > 60) clearInterval(t); }, 250);
})();
