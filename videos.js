// Videos: quietos en pantalla se mueven solos y en silencio (pedacitos); al hacer clic se ve el completo con sonido.
(() => {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const todos = [...document.querySelectorAll('.vid')];
  const ojo = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video');
    if (e.isIntersecting) { if (!v.src) v.src = `v/${e.target.dataset.v}-gif.mp4`; e.target.dataset.a = 1; if (!document.querySelector('dialog[open]')) v.play().catch(() => {}); }
    else { delete e.target.dataset.a; v.pause(); } }), { rootMargin: '120px' });
  todos.forEach(b => { const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: `v/${b.dataset.v}.webp` }); v.setAttribute('aria-hidden', 'true'); b.prepend(v);
    if (!quieto && !('foto' in b.dataset)) ojo.observe(b); if (b.tagName === 'BUTTON') b.addEventListener('click', () => abre(b)); });
  document.querySelectorAll('[data-abre]').forEach(b => b.addEventListener('click', () => abre(b)));
  const abre = b => { const { v: g, full, abre: a, n, t, l, u } = b.dataset, v = full || g;
    const d = document.createElement('dialog'); d.className = 'cine'; d.setAttribute('aria-label', 'Video de ' + n);
    d.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="par"><video src="v/${v || a}.mp4" poster="v/${v || a}.webp" controls autoplay playsinline></video><div class="inf"><h2>${n}</h2><p>${t}</p>${u ? `<a class="btn" target="_blank" rel="noopener" href="${u}">${l}</a>` : ''}</div></div>`;
    document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.querySelector('.x').onclick = () => d.close();
    d.addEventListener('close', () => { d.querySelector('video').pause(); d.remove(); if (!quieto) todos.forEach(x => x.dataset.a && x.querySelector('video').play().catch(() => {})); });
    todos.forEach(x => x.querySelector('video').pause()); d.showModal(); };
})();
