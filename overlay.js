(() => {
const WHATSAPP = '525669738485';            // El Ojitos: 52 + 10 dígitos (wa.me)
const TOTAL = 197;
const promo = Date.now() <= new Date('2026-12-31T23:59:59-06:00').getTime();
const NOMBRES = ['TITULAR', 'GLASS 1 (presentación)', 'GLASS 2 (promo)', 'TARJETA CLARA (ideas)', 'MACBOOK (código)', 'VENTANA WINDOWS (taquería)', 'CELULAR ANDROID (mensajes)', ...(promo ? ['IPHONE (paquetes)'] : []), 'TARJETA FORMULARIO (WhatsApp)'];

const mac = (t, h) => `<div class="mac"><div class="bar"><span class="dots"></span>${t}</div><div class="body">${h}</div></div>`;
const win = (t, h) => `<div class="win"><div class="bar">${t}<span class="ctl">—▢✕</span></div><div class="body">${h}</div></div>`;
const plan = (n, p, d, s) => `<div class="plan" style="--w:${s / 8 * 100}%"><b><span>${n}</span><span>${p}</span></b><small>${d}</small><i></i></div>`;

// [desde, hasta, clases, html]  (paso 0–196)
const items = [
 [0, 15, 'top', '<h2>Tu negocio tiene algo muy suyo. Vamos a enseñarlo.</h2>'],
 [19, 35, 'glass big', 'Diseño páginas web para negocios de Tizayuca y la zona.'],
 [39, 55, 'glass big', promo ? 'Empieza 2027 vendiendo en línea. Paquetes desde $1,900 MXN.' : '¿Tu negocio ya tiene su página? Hagamos la tuya.'],
 [60, 84, 'clara big', 'Las ideas llegan sueltas. Mi trabajo es darles forma.'],
 [90, 114, '', mac('tu-negocio.js', '<pre data-type="const tuNegocio = {\n  esencia: \'lo que te hace distinto\',\n  diseño: \'hecho a tu medida\',\n  como: \'como tú lo pides\'\n};"></pre>')],
 [118, 134, '', win('Antes de diseñar', '<p class="big">Una taquería no se ve igual que un consultorio. Tu página tampoco.</p>')],
 [137, 150, '', '<div class="android"><p>Así te pueden escribir tus clientes</p><div class="noti"><b>WhatsApp</b><br>Hola, ¿me pasan su ubicación?</div><div class="noti"><b>WhatsApp</b><br>Vi su página, ¿hoy abren?</div><span class="nota">Mensajes de ejemplo</span></div>'],
 ...(promo ? [[154, 175, '', '<div class="iphone"><p class="big">Elige tu paquete</p>' +
   plan('Esencial', '$1,900', '1 página larga: servicios, galería, ubicación, WhatsApp + QR', 1) +
   plan('Pro', '$2,500', 'Hasta 5 secciones + SEO local básico', 5) +
   plan('Premium', '$3,500', 'Hasta 8 secciones: catálogo, testimonios, FAQ', 8) +
   '<span class="nota">MXN. Dominio y hospedaje del primer año incluidos. Entrega en 3 a 10 días. La barra indica secciones.</span></div>']] : []),
 [179, 196, 'clara', `<p class="big">Cuéntame de tu negocio</p><input id="ovN" placeholder="Nombre del negocio" aria-label="Nombre del negocio"><input id="ovG" placeholder="¿A qué se dedica?" aria-label="Giro"><button class="btn" data-wa>Escríbeme por WhatsApp</button>${promo ? '<span class="nota">Apartas con el 50%. La promo cierra el 31 de diciembre, cupo limitado.</span>' : ''}`]
];

const ov = document.createElement('div');
ov.id = 'ov';
ov.innerHTML = items.map(([, , c, h]) => `<div class="it ${c}">${h}</div>`).join('') +
  (promo ? '<span class="pill">Promo hasta el 31 dic</span>' : '');
document.body.append(ov);
const els = [...ov.querySelectorAll('.it')];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

function type(el) {
  const txt = el.dataset.type;
  clearInterval(el.t);
  if (quieto) return void (el.textContent = txt);
  let i = 0;
  el.t = setInterval(() => {
    el.textContent = txt.slice(0, ++i);
    if (i >= txt.length) clearInterval(el.t);
  }, 28);
}

function show(paso) {
  items.forEach(([a, b], k) => {
    const on = paso >= a && paso <= b, el = els[k];
    if (on === el.classList.contains('on')) return;
    el.classList.toggle('on', on);
    if (on) el.querySelectorAll('[data-type]').forEach(type);
  });
}
window.ovStep = show; // gancho para sincronizar con el scroll del portafolio
window.ovElems = els.map((el, i) => ({ el, desde: items[i][0], hasta: items[i][1], nombre: NOMBRES[i] || ('ELEMENTO ' + (i + 1)) }));

ov.addEventListener('click', e => {
  if (!e.target.closest('[data-wa]')) return;
  const n = ov.querySelector('#ovN').value.trim(), g = ov.querySelector('#ovG').value.trim();
  const msg = `Hola, quiero una página para mi negocio. ${n && 'Se llama ' + n + '. '}${g && 'Giro: ' + g + '.'}`;
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
});

let pend = false;
function onScroll() {
  if (pend) return;
  pend = true;
  requestAnimationFrame(() => {
    pend = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    show(Math.round(Math.min(1, Math.max(0, scrollY / (max || 1))) * (TOTAL - 1)));
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();
})();
