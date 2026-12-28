(() => {
  'use strict';
  // INSPECTOR: solo activo con ?dep=1 (nunca se muestra al público)
  if (new URLSearchParams(location.search).get('dep') !== '1') return;
  if (!window.ovElems || !window.ovElems.length) { addEventListener('load', () => location.reload(), { once: true }); return; }

  const TOTAL = 197;
  const el = (tag, id) => { const e = document.createElement(tag); if (id) e.id = id; return e; };

  // ---- Panel de elementos (lista con rangos; clic brinca al inicio del tramo)
  const panel = el('div', 'ovPanel');
  panel.innerHTML = '<b>ELEMENTOS · modo inspector</b>';
  const lista = el('ul');
  const lis = [];
  for (const it of window.ovElems) {
    const li = el('li');
    li.innerHTML = `${it.nombre} <span>${it.desde}–${it.hasta}</span>`;
    li.addEventListener('click', () => ir(it.desde + 1));
    lista.append(li);
    lis.push(li);
  }
  panel.append(lista);
  document.body.append(panel);

  // ---- Línea de tiempo
  const insp = el('div', 'ovInspect');
  const pista = el('div', ''); pista.className = 'pista';
  const ruler = el('div', ''); ruler.className = 'ruler';
  for (const t of [0, 25, 50, 75, 100, 125, 150, 175, 196]) {
    const s = el('span'); s.textContent = t; s.style.left = (t / (TOTAL - 1) * 100) + '%';
    ruler.append(s);
  }
  const cursor = el('div', ''); cursor.className = 'cursor';
  const curNum = el('b'); curNum.textContent = '0';
  cursor.append(curNum);
  pista.append(cursor);
  // segmentos por elemento
  const segs = [];
  for (const it of window.ovElems) {
    const seg = el('div', ''); seg.className = 'seg';
    const ancho = (it.hasta - it.desde + 1) / (TOTAL - 1) * 100;
    seg.style.left = (it.desde / (TOTAL - 1) * 100) + '%';
    seg.style.width = ancho + '%';
    const c = color(it.nombre);
    seg.style.background = c; seg.style.color = c;
    if (ancho > 7) seg.innerHTML = `<span>${it.nombre.split(' ')[0]}</span>`;
    pista.append(seg);
    segs.push({ seg, it });
  }
  insp.append(pista, ruler);
  document.body.append(insp);

  function color(nombre) {
    if (nombre.startsWith('TITULAR')) return '#B6FF00';
    if (nombre.startsWith('GLASS 1')) return '#00E5FF';
    if (nombre.startsWith('GLASS 2')) return '#FF2BD6';
    if (nombre.startsWith('TARJETA CLARA')) return '#F5F1E8';
    if (nombre.startsWith('MACBOOK')) return '#4FC3F7';
    if (nombre.startsWith('VENTANA WINDOWS')) return '#78C8FF';
    if (nombre.startsWith('CELULAR ANDROID')) return '#C4F542';
    if (nombre.startsWith('IPHONE')) return '#9AA7FF';
    return '#FFB020';
  }

  // ---- Etiqueta con flecha roja sobre el elemento activo
  const label = el('div', 'ovLabel');
  label.style.display = 'none';
  document.body.append(label);

  function ir(paso) {
    const stage = document.getElementById('stage');
    const total = stage.offsetHeight - innerHeight;
    scrollTo(0, ((paso + 0.5) / TOTAL) * total);
  }
  // clic en la pista: brincar al paso
  pista.addEventListener('click', e => {
    if (e.target.closest('.cursor')) return;
    const r = pista.getBoundingClientRect();
    ir(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (TOTAL - 1)));
  });
  pista.style.cursor = 'pointer';

  let ultAct = null;
  function refrescar() {
    const stage = document.getElementById('stage');
    const total = stage.offsetHeight - innerHeight;
    const pct = Math.min(1, Math.max(0, scrollY / (total || 1)));
    const paso = Math.min(TOTAL - 1, Math.floor(pct * TOTAL));
    curNum.textContent = paso + ' · ' + (document.getElementById('horig') ? document.getElementById('horig').textContent : '?');
    cursor.style.left = (paso / (TOTAL - 1) * 100) + '%';
    // panel: marcar activo
    let activo = null;
    window.ovElems.forEach((it, i) => {
      const on = paso >= it.desde && paso <= it.hasta;
      lis[i].classList.toggle('act', on);
      segs[i].seg.classList.toggle('act', on);
      if (on) activo = it;
    });
    // etiqueta con flecha
    if (activo && activo.el && activo.el.classList.contains('on')) {
      const r = activo.el.getBoundingClientRect();
      label.innerHTML = `${activo.nombre}<small>paso ${activo.desde}–${activo.hasta} · ahora ${paso}</small>`;
      label.style.display = 'block';
      const lw = Math.min(320, r.width);
      label.style.width = 'auto';
      const lx = Math.min(Math.max(8, r.left + r.width / 2 - lw / 2), innerWidth - lw - 8);
      const ly = r.top - 46;
      if (ly < 44) { // si no cabe arriba, poner debajo
        label.classList.add('arriba');
        label.style.left = lx + 'px';
        label.style.top = (r.bottom + 10) + 'px';
      } else {
        label.classList.remove('arriba');
        label.style.left = lx + 'px';
        label.style.top = ly + 'px';
      }
      ultAct = activo;
    } else {
      label.style.display = 'none';
      if (ultAct) { // si estamos en gap, recordar el último con nota
        // no mostrar etiqueta en gap (limpio)
      }
    }
  }

  addEventListener('scroll', refrescar, { passive: true });
  addEventListener('resize', refrescar);
  if (window.ovStep) { const prev = window.ovStep; window.ovStep = p => { prev(p); refrescar(); }; }
  refrescar();
})();
