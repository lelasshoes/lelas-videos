/* Lelas · inicio: franja de confianza + guía de talles + preguntas frecuentes (prueba 14/12)
   Datos: términos de la web (cambios 10 días, envío del cambio a cargo de la clienta),
   guía de talles de las fichas (cm), barra de anuncios (3 cuotas, 10% transferencia). */
(function () {
  if (window.__lelasExtras) return; window.__lelasExtras = 1;
  if (!document.body.classList.contains('template-home')) return;

  var R = '#A40A0C', G = '#F4C64E';
  var css = ''
    + '#lx-conf,#lx-talle,#lx-faq{font-family:Poppins,sans-serif;color:#1a1a1a;box-sizing:border-box}'
    + '#lx-conf *,#lx-talle *,#lx-faq *{box-sizing:border-box}'
    /* franja */
    + '#lx-conf{background:#fff;border-bottom:1px solid #eee;padding:14px 12px}'
    + '#lx-conf .g{display:grid;grid-template-columns:1fr 1fr;gap:12px 8px;max-width:1100px;margin:0 auto}'
    + '#lx-conf .i{display:flex;align-items:center;gap:8px;font-size:12.5px;line-height:1.25;font-weight:500}'
    + '#lx-conf .i svg{flex:0 0 26px;width:26px;height:26px}'
    + '#lx-conf .i b{display:block;font-weight:700;color:' + R + '}'
    /* talles */
    + '#lx-talle{background:#fff;padding:34px 16px}'
    + '#lx-talle .w{max-width:640px;margin:0 auto;text-align:center}'
    + '#lx-talle h3{font-size:26px;font-weight:700;margin:0 0 6px;line-height:1.15}'
    + '#lx-talle h3 b{color:' + R + '}'
    + '#lx-talle .s{font-size:14px;color:#555;margin:0 0 18px}'
    + '#lx-talle table{width:100%;border-collapse:separate;border-spacing:0;background:#F4F4F4;border-radius:16px;overflow:hidden;font-size:14px}'
    + '#lx-talle th{background:' + R + ';color:#fff;font-weight:600;padding:12px 6px;font-size:13px}'
    + '#lx-talle th small{display:block;font-weight:400;font-size:11px;opacity:.9}'
    + '#lx-talle td{padding:12px 6px;border-top:1px solid #e6e6e6}'
    + '#lx-talle td:first-child{font-weight:700}'
    + '#lx-talle .tip{display:flex;gap:10px;align-items:flex-start;text-align:left;font-size:13px;color:#333;margin-top:14px;background:#FFF8E6;border-radius:12px;padding:12px 14px}'
    + '#lx-talle .tip svg{flex:0 0 22px}'
    /* preguntas */
    + '#lx-faq{background:#fff;padding:30px 16px 8px}'
    + '#lx-faq .w{max-width:720px;margin:0 auto}'
    + '#lx-faq h3{font-size:26px;font-weight:700;text-align:center;margin:0 0 18px}'
    + '#lx-faq h3 b{color:' + R + '}'
    + '#lx-faq details{background:#F4F4F4;border-radius:14px;margin-bottom:10px;padding:0 16px}'
    + '#lx-faq summary{list-style:none;cursor:pointer;padding:16px 0;font-weight:600;font-size:15px;display:flex;justify-content:space-between;align-items:center;gap:10px}'
    + '#lx-faq summary::-webkit-details-marker{display:none}'
    + '#lx-faq summary:after{content:"+";font-size:22px;font-weight:400;color:' + R + ';line-height:1}'
    + '#lx-faq details[open] summary:after{content:"–"}'
    + '#lx-faq details p{margin:0;padding:0 0 16px;font-size:14px;line-height:1.5;color:#444}'
    + '#lx-faq a{color:' + R + ';font-weight:600}'
    + '@media (min-width:768px){#lx-conf .g{grid-template-columns:repeat(4,1fr)}#lx-conf .i{justify-content:center;font-size:13.5px}#lx-talle h3,#lx-faq h3{font-size:30px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function ic(p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="' + R + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; }
  var conf = document.createElement('section'); conf.id = 'lx-conf';
  conf.innerHTML = '<div class="g">'
    + '<div class="i">' + ic('<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/>') + '<span><b>3 cuotas</b>sin interés</span></div>'
    + '<div class="i">' + ic('<path d="M20 12.5 12.5 20a2 2 0 0 1-2.8 0L4 14.3V4h10.3L20 9.7a2 2 0 0 1 0 2.8Z"/><circle cx="8.5" cy="8.5" r="1.3"/>') + '<span><b>10% OFF</b>por transferencia</span></div>'
    + '<div class="i">' + ic('<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/>') + '<span><b>Envíos</b>a todo el país</span></div>'
    + '<div class="i">' + ic('<path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/>') + '<span><b>Cambios</b>hasta 10 días</span></div>'
    + '</div>';

  var talle = document.createElement('section'); talle.id = 'lx-talle';
  talle.innerHTML = '<div class="w"><h3>¿Qué talle <b>soy?</b></h3>'
    + '<p class="s">Largo de la plantilla en centímetros</p>'
    + '<table><tr><th>Talle</th><th>Ceci<small>horma grande</small></th><th>Birken Meli<small>horma normal</small></th></tr>'
    + '<tr><td>35/36</td><td>23,5 cm</td><td>23 cm</td></tr>'
    + '<tr><td>37/38</td><td>24,5 cm</td><td>24 cm</td></tr>'
    + '<tr><td>39/40</td><td>25,5 cm</td><td>25 cm</td></tr></table>'
    + '<div class="tip">' + ic('<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4"/>') + '<span>Medí tu pie del talón a la punta del dedo más largo y compará con la tabla. Las tiras son regulables.</span></div></div>';

  var faq = document.createElement('section'); faq.id = 'lx-faq';
  var Q = [
    ['¿Cómo funciona el 2x1?', 'Llevás 2 pares por $59 mil y podés combinar modelos y colores como quieras.'],
    ['¿Cómo elijo mi talle?', 'Medí tu pie del talón a la punta del dedo más largo y compará con la guía de talles. Ceci tiene horma grande y Birken Meli horma normal. Las tiras son regulables.'],
    ['¿Hacen envíos a todo el país?', 'Sí, enviamos a todo el país. Cuando tu pedido sale, te llega un mail con el seguimiento.'],
    ['¿Puedo cambiar el talle?', 'Sí. Tenés 10 días corridos desde que recibís tu compra para cambiar talle, color o modelo, sin uso y con su caja. El envío del cambio queda a cargo de la compradora. Escribinos por Instagram a <a href="https://instagram.com/lelasshoesok" target="_blank" rel="noopener">@lelasshoesok</a>.']
  ];
  faq.innerHTML = '<div class="w"><h3>Preguntas <b>frecuentes</b></h3>' + Q.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') + '</div>';

  var hecho = { c: 0, t: 0, f: 0 };
  function poner() {
    if (!hecho.c) {
      var h = [...document.querySelectorAll('h1,h2')].find(function (e) { return /2\s*pares/i.test(e.textContent); });
      var sec = h && (h.closest('[id^="ns-section"]') || h.closest('section'));
      if (sec) { sec.parentNode.insertBefore(conf, sec.nextSibling); hecho.c = 1; }
    }
    if (!hecho.t) {
      var res = document.querySelector('#lx-res');
      if (res) { res.parentNode.insertBefore(talle, res.nextSibling); hecho.t = 1; }
    }
    if (!hecho.f) {
      var nl = document.querySelector('#ns-section-newsletter');
      if (nl) { nl.parentNode.insertBefore(faq, nl); hecho.f = 1; }
    }
    return hecho.c && hecho.t && hecho.f;
  }
  var k = 0, t = setInterval(function () { if (poner() || ++k > 160) clearInterval(t); }, 250);
})();
