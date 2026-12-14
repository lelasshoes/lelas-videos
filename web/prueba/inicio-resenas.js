/* Lelas - Reseñas elegidas en el inicio (14/12, PRUEBA, sin publicar).
   El carrusel de Revie mostraba primero fotos de pies de cerca. En el inicio se reemplaza por 6 reseñas
   reales elegidas a mano (fotos y textos de Revie, textos tal cual, solo Ceci y Birken Meli). Las fichas no se tocan. */
(function () {
  if (location.pathname !== '/' || window.__lelasResenas) return;
  window.__lelasResenas = 1;
  var M = 'https://media.revie.lat/tn-5617986/ME';
  var R = [
    ['39b29064bcfc0316e41ece5ac98e3cbb', 'Excelente producto, compré el dos por uno de las sandalias tipo franciscanas, son súper cómodas y la calidad hermosa. El envío impecable!! Sin dudas, voy a volver a comprar.', 'Gabriela T.', 'Birken Meli · Beige'],
    ['f3971b290e3cfaf74c50de0fb5860072', 'Me llegaron mis birken Meli, las compré en el 2x1. El envío fue rapidísimo y las amooo! […] Yo soy talle 38, me compré 37/38 y me quedaron justitas justitas.', 'Manuela P.', 'Birken Meli · Marrón'],
    ['69c5c9b3b5bc779c6f9cf4b884c6af5a', 'Es la primera vez que compro y la verdad me encantaron! me compre en el 2x1, las mismas sandalias en distinto color, super cómodas y con muy buena terminación.', 'Celeste R.', 'Ceci · Verde'],
    ['b1bfa831e7ed9f2acf785da30a9e1606', 'La verdad super satisfecha con las sandalias. Me encantaron!!!', 'Itati O.', 'Ceci · Verde'],
    ['d5d2e16f05a5ae715e1c96a1ce447551', 'Muy cómodas y lindas', 'Noelia M.', 'Ceci · Marrón'],
    ['5752b8a93aed82aace0b867d6ccf73a2', 'Muy buen producto, excelente relación precio calidad. Muy recomendable💪🏻', 'Fernanda B.', 'Ceci · Negro']
  ];
  var css = '#lx-res{padding:28px 0 18px;background:#fff;text-align:center}' +
    '#lx-res .hd{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:4px}' +
    '#lx-res .nu{font-size:34px;font-weight:800;color:#1a1a1a;line-height:1}' +
    '#lx-res .es{color:#F5B301;font-size:18px;letter-spacing:1px;text-align:left;line-height:1.1}#lx-res .es small{display:block;color:#666;font-size:12.5px;letter-spacing:0}' +
    '#lx-res .sb{font-size:13px;color:#555;margin:0 0 14px}' +
    '#lx-res .tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 16px 10px;scrollbar-width:none}#lx-res .tr::-webkit-scrollbar{display:none}' +
    '#lx-res .cd{flex:0 0 74%;max-width:280px;scroll-snap-align:center;border:1px solid #eee;border-radius:14px;overflow:hidden;background:#fff;text-align:left;box-shadow:0 2px 10px rgba(0,0,0,.06)}' +
    '#lx-res .cd img{display:block!important;width:100%!important;aspect-ratio:1/1;object-fit:cover}' +
    '#lx-res .tx{padding:10px 12px 12px}#lx-res .tx .s{color:#F5B301;font-size:13px}' +
    '#lx-res .tx p{margin:4px 0 8px;font-size:13.5px;line-height:1.35;color:#1a1a1a}' +
    '#lx-res .tx b{font-size:13px;color:#1a1a1a}#lx-res .tx span{display:block;font-size:12px;color:#777}' +
    '#lx-res .mas{font-size:12px;color:#999;margin-top:4px}';
  function go() {
    var slot = [...document.querySelectorAll('.js-nubesdk-slot')].find(function (e) { return /reseñas/.test((e.innerText || '').slice(0, 80)); });
    if (!slot) return false;
    var st = document.createElement('style'); st.className = 'lx-res-ui'; st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('section'); w.id = 'lx-res';
    w.innerHTML = '<div class="hd"><span class="nu">4,9</span><span class="es">★★★★★<small>5.699 reseñas</small></span></div>' +
      '<p class="sb">Lo que dicen las que ya las tienen</p><div class="tr">' +
      R.map(function (r) {
        return '<div class="cd"><img src="' + M + r[0] + '.jpg" alt="Reseña de ' + r[2] + '" loading="lazy"><div class="tx"><div class="s">★★★★★</div>' +
          '<p>“' + r[1] + '”</p><b>' + r[2] + '</b><span>' + r[3] + '</span></div></div>';
      }).join('') + '</div><div class="mas">Deslizá para ver más →</div>';
    slot.parentNode.insertBefore(w, slot);
    slot.style.display = 'none';
    return true;
  }
  var n = 0, t = setInterval(function () { if (go() || ++n > 60) clearInterval(t); }, 250);
})();
