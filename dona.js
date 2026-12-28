// Donación en tres pasos: elegir banco, pagar en su app, enviar el comprobante por WhatsApp.
window.pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
(() => {
  const WA = '573017210255', IG = 'fundacionmascoty';
  // nombre, número, logo, qué hacer en la app, a nombre de quién está (según su Instagram), enlace directo
  const BANCOS = [
    ['Nequi', '301 721 0255', 'nequi', 'Abre Nequi y envía al número que copiaste.', 'Daniela Useche'],
    ['Bre-B', '0087866752', 'breb', 'Abre la app de tu banco, entra a Bre-B y pega la llave.', ''],
    ['DaviPlata', '301 721 0255', 'daviplata', 'Abre DaviPlata y pasa plata al número que copiaste.', 'Daniela Useche'],
    ['Bancolombia, ahorros', '554 0000 8643', 'bancolombia', 'Abre Mi Bancolombia y transfiere a esta cuenta de ahorros.', 'la Fundación Mascoty'],
    ['PayPal', 'MascotyBarranquilla', 'paypal', 'Haz tu aporte en la página de PayPal.', '', 'https://paypal.me/MascotyBarranquilla']];
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const filas = () => BANCOS.map(([n, v, l, , t, u], i) => `<button class="banco" data-b="${i}"><img src="img/bancos/${l}.webp" alt="" width="52" height="52"><span>${n}<b>${v.replace('yB', 'y<wbr>B')}</b>${t ? `<small>A nombre de ${t}</small>` : ''}</span><i>${u ? 'Abrir' : 'Copiar'}</i></button>`).join('');
  const copia = async (t, d) => { try { await navigator.clipboard.writeText(t); return true; } catch { const x = document.createElement('textarea'); x.value = t; (d || document.body).append(x); x.select(); const ok = document.execCommand('copy'); x.remove(); return ok; } };
  let A = {}, d;
  // si el celular recarga la página al volver del banco, la donación sigue donde iba
  const guarda = () => { try { A.paso > 1 && A.paso < 4 ? sessionStorage.setItem('mascoty', JSON.stringify(A)) : sessionStorage.removeItem('mascoty'); } catch {} };
  const abre = () => { if (!d) { d = document.createElement('dialog'); d.className = 'aporte'; document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => { A.paso = 0; guarda(); }); } if (!d.open) d.showModal(); };
  const elige = async i => { const [, v, , , , u] = BANCOS[i]; A.banco = i; if (u) { window.open(u, '_blank', 'noopener'); A.ok = true; } else A.ok = await copia(v.replace(/\s/g, ''), d); A.paso = 2; pinta(); };
  const mensaje = () => wa(`Hola, acabo de donar${A.valor ? ' ' + pesos(A.valor) : ''} a la Fundación Mascoty${A.banco != null ? ' por ' + BANCOS[A.banco][0].split(',')[0] : ''}. Aquí va mi comprobante.${A.cert ? '\nQuiero mi certificado de donación.' : ''}`);
  const pinta = () => {
    abre(); guarda();
    const b = BANCOS[A.banco], p = A.paso;
    const cab = `<button class="x" aria-label="Cerrar">×</button>` + (p < 4 ? `<ol class="pasos" aria-label="Paso ${p} de 3">${['Banco', 'Pago', 'Comprobante'].map((t, i) => `<li${i + 1 <= p ? ' class="ya"' : ''}>${t}</li>`).join('')}</ol>` : '');
    if (p === 1) d.innerHTML = cab + `<h2 tabindex="-1">¿Desde dónde quieres donar?</h2><p>${A.valor ? `Tu donación: <b>${pesos(A.valor)}</b>` : 'Dona el valor que quieras.'}</p><div class="bancos">${filas()}</div><p class="cer">Compara las cuentas con <a target="_blank" rel="noopener" href="https://www.instagram.com/${IG}/">@${IG}</a> o <a target="_blank" rel="noopener" href="${wa('Hola, antes de donar quiero confirmar la cuenta')}">pregúntanos</a>.</p>`;
    if (p === 2) d.innerHTML = cab + `<h2 tabindex="-1">${b[5] ? 'Termina en PayPal' : A.ok ? 'Número copiado' : 'Copia este número'}</h2><div class="num"><img src="img/bancos/${b[2]}.webp" alt="" width="52" height="52"><span>${b[0]}<b>${b[1]}</b>${b[4] ? `<small>A nombre de ${b[4]}</small>` : ''}</span>${b[5] ? `<a target="_blank" rel="noopener" href="${b[5]}">Abrir</a>` : ''}</div><p>${b[3]} Envía <b>${A.valor ? pesos(A.valor) : 'el valor que quieras'}</b> y vuelve aquí con tu&nbsp;comprobante.</p><button class="btn" data-ir="3">Ya doné</button><button class="atras" data-ir="1">Elegir otro banco</button>`;
    if (p === 3) d.innerHTML = cab + `<h2 tabindex="-1">Envía tu comprobante</h2><p>Así la fundación confirma que tu donación&nbsp;llegó.</p><label class="cert"><input type="checkbox"${A.cert ? ' checked' : ''}>Quiero certificado de donación</label><a class="btn" target="_blank" rel="noopener" href="${mensaje()}">Enviar comprobante a WhatsApp</a><p class="cer">Adjunta la foto en el&nbsp;chat.</p>`;
    if (p === 4) d.innerHTML = cab + `<img class="hecho" src="img/ref/r10.webp" alt=""><h2 tabindex="-1">Gracias por hacer la&nbsp;diferencia</h2><p>No olvides adjuntar la foto del comprobante en el&nbsp;chat.</p><a class="btn" target="_blank" rel="noopener" href="${mensaje()}">Abrir WhatsApp otra vez</a><button class="atras" data-cierra>Listo</button>`;
    d.setAttribute('aria-label', d.querySelector('h2').textContent);
    d.querySelector('.x').onclick = () => d.close();
    const c = d.querySelector('[data-cierra]'); if (c) c.onclick = () => d.close();
    d.querySelectorAll('[data-b]').forEach(x => x.onclick = () => elige(+x.dataset.b));
    d.querySelectorAll('[data-ir]').forEach(x => x.onclick = () => { A.paso = +x.dataset.ir; pinta(); });
    if (p === 3) { const a = d.querySelector('a.btn'); d.querySelector('.cert input').onchange = e => { A.cert = e.target.checked; a.href = mensaje(); guarda(); }; a.onclick = () => setTimeout(() => { A.paso = 4; pinta(); }, 60); }
    d.scrollTop = 0; d.querySelector('h2').focus({ preventScroll: true });
  };
  window.aporta = (o = {}) => { A = { paso: 1, ...o }; pinta(); };
  window.ponBancos = el => { el.innerHTML = filas(); el.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { A = {}; elige(+x.dataset.b); }); };
  try { const g = JSON.parse(sessionStorage.getItem('mascoty')); if (g) { A = g; pinta(); } } catch {}
})();
