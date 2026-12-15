/* Lelas · inicio: preguntas frecuentes antes del mail (prueba 14/12)
   Preguntas elegidas con lo que más preguntan las clientas por DM (revisión del bot 14/12:
   275 charlas, ~170 «dónde está mi pedido», talle, cambios, pago, combinar en el 2x1).
   Respuestas: términos de la web (cambios 10 días), guía de talles de las fichas (cm),
   barra de anuncios (3 cuotas, 10% transferencia). Sin plazos de entrega. */
(function () {
  if (window.__lelasExtras) return; window.__lelasExtras = 1;
  if (!document.body.classList.contains('template-home')) return;

  var R = '#A40A0C';
  var css = ''
    + '#lx-faq{font-family:Poppins,sans-serif;color:#1a1a1a;box-sizing:border-box;background:#fff;padding:30px 16px 8px}'
    + '#lx-faq *{box-sizing:border-box}'
    + '#lx-faq .w{max-width:720px;margin:0 auto}'
    + '#lx-faq h3{font-size:26px;font-weight:700;text-align:center;margin:0 0 18px}'
    + '#lx-faq h3 b{color:' + R + '}'
    + '#lx-faq details{background:#F4F4F4;border-radius:14px;margin-bottom:10px;padding:0 16px}'
    + '#lx-faq summary{list-style:none;cursor:pointer;padding:16px 0;font-weight:600;font-size:15px;display:flex;justify-content:space-between;align-items:center;gap:10px}'
    + '#lx-faq summary::-webkit-details-marker{display:none}'
    + '#lx-faq summary:after{content:"+";font-size:22px;font-weight:400;color:' + R + ';line-height:1}'
    + '#lx-faq details[open] summary:after{content:"–"}'
    + '#lx-faq .r{padding:0 0 16px;font-size:14px;line-height:1.5;color:#444}'
    + '#lx-faq .r p{margin:0 0 8px}#lx-faq .r p:last-child{margin:0}'
    + '#lx-faq table{width:100%;border-collapse:collapse;background:#fff;border-radius:10px;overflow:hidden;font-size:13px;margin:4px 0 10px;text-align:center}'
    + '#lx-faq th{background:' + R + ';color:#fff;font-weight:600;padding:8px 4px}'
    + '#lx-faq th small{display:block;font-weight:400;font-size:10.5px;opacity:.9}'
    + '#lx-faq td{padding:8px 4px;border-top:1px solid #eee}#lx-faq td:first-child{font-weight:700}'
    + '#lx-faq a{color:' + R + ';font-weight:600}'
    + '@media (min-width:768px){#lx-faq h3{font-size:30px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var IG = '<a href="https://instagram.com/lelasshoesok" target="_blank" rel="noopener">@lelasshoesok</a>';
  var Q = [
    ['¿Qué talle pido?',
      '<p>Medí tu pie del talón a la punta del dedo más largo y compará con el largo de la plantilla:</p>'
      + '<table><tr><th>Talle</th><th>Ceci<small>horma grande</small></th><th>Birken Meli<small>horma normal</small></th></tr>'
      + '<tr><td>35/36</td><td>23,5 cm</td><td>23 cm</td></tr>'
      + '<tr><td>37/38</td><td>24,5 cm</td><td>24 cm</td></tr>'
      + '<tr><td>39/40</td><td>25,5 cm</td><td>25 cm</td></tr></table>'
      + '<p>Las tiras son regulables.</p>'],
    ['¿Puedo combinar modelos y colores en el 2x1?',
      '<p>Sí. Llevás 2 pares por $59 mil y los combinás como quieras: dos modelos distintos, dos colores o dos talles.</p>'],
    ['¿Cuándo me llega y cómo sigo mi pedido?',
      '<p>Preparamos los pedidos por orden de compra. Cuando sale, te llega un mail de Correo Argentino con el código de seguimiento.</p>'
      + '<p>Si lo necesitás para una fecha, escribinos por Instagram a ' + IG + ' antes de comprar.</p>'],
    ['¿Cuánto sale el envío?',
      '<p>Enviamos a todo el país. El costo lo ves en el carrito poniendo tu código postal, antes de pagar.</p>'],
    ['¿Cómo puedo pagar?',
      '<p>Con tarjeta en 3 cuotas sin interés, o por transferencia con 10% OFF.</p>'],
    ['¿Puedo cambiar el talle?',
      '<p>Sí. Tenés 10 días corridos desde que recibís tu compra para cambiar talle, color o modelo, sin uso y con su caja. El envío del cambio queda a cargo de la compradora.</p>'
      + '<p>Escribinos por Instagram a ' + IG + ' con tu número de pedido.</p>']
  ];
  var faq = document.createElement('section'); faq.id = 'lx-faq';
  faq.innerHTML = '<div class="w"><h3>Preguntas <b>frecuentes</b></h3>'
    + Q.map(function (q) { return '<details><summary>' + q[0] + '</summary><div class="r">' + q[1] + '</div></details>'; }).join('') + '</div>';

  var k = 0, t = setInterval(function () {
    var nl = document.querySelector('#ns-section-newsletter');
    if (nl) { nl.parentNode.insertBefore(faq, nl); clearInterval(t); } else if (++k > 160) clearInterval(t);
  }, 250);
})();
