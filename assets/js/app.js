/* ============================================================
   FILOMENA ARTESANA  -  lógica del sitio
   Este archivo arma las páginas con los textos de contenido/contenido.js
   y las fotos listadas en data/imagenes.js. Normalmente no hace falta tocarlo.
   ============================================================ */
(() => {
  'use strict';

  const C = window.CONTENIDO || {};
  const S = C.sitio || {};
  const IMG = window.IMAGENES || {};
  const pagina = document.body.dataset.pagina || 'inicio';
  const reduce = false; // animaciones siempre activas, también en celular

  /* ---------- Utilidades ---------- */
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ruta = (r) => r.split('/').map(encodeURIComponent).join('/');
  const mayus = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const limpiar = (t) => mayus(t.replace(/[-_]+/g, ' ').trim());
  const leyenda = (r) => limpiar(r.split('/').pop().replace(/\.[^.]+$/, '').replace(/^\d{2,3}[-_.\s]+/, ''));
  const slugify = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const wa = (msg) => `https://wa.me/${S.whatsappNumero}?text=${encodeURIComponent(msg || S.whatsappMensaje || '')}`;
  const fotos = (clave) => IMG[clave] || [];
  const subcarpetas = (base) =>
    Object.keys(IMG)
      .filter((k) => k.startsWith(base + '/') && !k.slice(base.length + 1).includes('/'))
      .map((k) => ({ slug: k.slice(base.length + 1), titulo: limpiar(k.slice(base.length + 1)), fotos: IMG[k] }));

  /* ---------- Íconos ---------- */
  const ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  const ICONO_IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>';
  const ICONO_CAMARA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1.3-2h6l1.3 2h1.2A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.6"/></svg>';
  const ICONO_PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  const ICONO_SIG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const ICONO_CERRAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

  /* ---------- Fotos y espacios "Foto aquí" ---------- */
  const placeholder = (carpeta, etiqueta = 'Foto aquí') =>
    `<div class="foto-aqui" role="img" aria-label="${esc(etiqueta)}: pendiente de subir">${ICONO_CAMARA}<strong>${esc(etiqueta)}</strong><small>${esc(carpeta)}</small></div>`;
  const imgTag = (r, alt, carpeta, prioridad = false) =>
    `<img src="${ruta(r)}" alt="${esc(alt)}" data-carpeta="${esc(carpeta)}" decoding="async" ${prioridad ? 'fetchpriority="high"' : 'loading="lazy"'}>`;

  /* ---------- Tardeo: tarjeta "Próximamente" con una batidora batiendo ----------
     Sale en lugar de la foto de Tardeo mientras tardeo.estado sea "proximamente" y no haya fotos en imagenes/tardeo.
     En cuanto subas una foto, la foto reemplaza a la tarjeta. */
  const BATIDORA_SVG = `<svg class="bm" viewBox="0 0 320 290" aria-hidden="true" focusable="false">
    <g class="bm__sombra"><ellipse cx="160" cy="282" rx="112" ry="7"/></g>
    <rect class="bm-c" x="204" y="62" width="44" height="208" rx="16"/>
    <rect class="bm-c" x="62" y="262" width="196" height="18" rx="9"/>
    <path class="bm-k" d="M226 158c-9-7-12-12-12-16a5.5 5.5 0 0 1 12-2.6 5.5 5.5 0 0 1 12 2.6c0 4-3 9-12 16z"/>
    <ellipse class="bm-masa" cx="130" cy="178" rx="56" ry="11"/>
    <g class="bm__batidor">
      <rect class="bm-eje" x="126" y="108" width="8" height="30" rx="4"/>
      <ellipse class="bm-alambre bm-v1" cx="130" cy="156" rx="18" ry="28"/>
      <ellipse class="bm-alambre bm-v2" cx="130" cy="156" rx="18" ry="28"/>
      <path class="bm-alambre" d="M130 134v44"/>
    </g>
    <path class="bm-masa" d="M74 178a56 11 0 0 0 112 0z"/>
    <ellipse class="bm-remolino" cx="130" cy="180" rx="38" ry="6"/>
    <path class="bm-bowl" d="M74 178a56 11 0 0 0 112 0c0 50-22 84-56 84s-56-34-56-84z"/>
    <g class="bm__cabeza">
      <rect class="bm-c" x="62" y="40" width="186" height="72" rx="34"/>
      <circle class="bm-k" cx="92" cy="76" r="8"/>
    </g>
    <circle class="bm-gota g1" cx="108" cy="170" r="4.5"/>
    <circle class="bm-gota g2" cx="150" cy="172" r="3.5"/>
    <circle class="bm-gota g3" cx="128" cy="170" r="3"/>
    <circle class="bm-gota g4" cx="166" cy="168" r="4"/>
    <path class="bm-cora c1" d="M0 6c-5-3.6-6.6-6.4-6.6-8.6a3 3 0 0 1 6.6-1.2 3 3 0 0 1 6.6 1.2c0 2.2-1.6 5-6.6 8.6z"/>
    <path class="bm-cora c2" d="M0 6c-5-3.6-6.6-6.4-6.6-8.6a3 3 0 0 1 6.6-1.2 3 3 0 0 1 6.6 1.2c0 2.2-1.6 5-6.6 8.6z"/>
  </svg>`;
  const PROXIMAMENTE = `<div class="proximamente" role="img" aria-label="Tardeo, próximamente: algo se está cocinando">${BATIDORA_SVG}<p class="proximamente__script">algo se está cocinando</p></div>`;
  const tardeoVisual = (foto, estado, prioridad = false) =>
    foto ? imgTag(foto, 'Tardeo de ' + S.nombre, 'imagenes/tardeo', prioridad)
      : estado === 'proximamente' ? PROXIMAMENTE : placeholder('imagenes/tardeo');

  // Fondo automático: el cuadro de cada torta toma el tono de rosa del fondo de SU foto,
  // así no se ve un recuadro de otro color. Si la foto es transparente o su fondo no es liso,
  // se queda el rosa de siempre (--fondo-torta).
  function fondoDeFoto(img) {
    const caja = img.closest('.torta__lienzo, .visor__lienzo');
    if (!caja || !img.naturalWidth) return;
    try {
      const W = 48, H = 60;
      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, 0, 0, W, H);
      const px = [];
      const toma = (x, y) => { const d = g.getImageData(x, y, 3, 3).data; for (let k = 0; k < d.length; k += 4) px.push([d[k], d[k + 1], d[k + 2], d[k + 3]]); };
      [[0, 0], [W - 3, 0], [0, H - 3], [W - 3, H - 3], [W / 2 | 0, 0], [0, H / 2 | 0], [W - 3, H / 2 | 0]].forEach(([x, y]) => toma(x, y));
      if (px.some((q) => q[3] < 250)) { caja.style.background = ''; return; }
      const med = (i) => px.map((q) => q[i]).sort((a, b) => a - b)[px.length >> 1];
      const color = [med(0), med(1), med(2)];
      const lejos = px.some((q) => Math.abs(q[0] - color[0]) + Math.abs(q[1] - color[1]) + Math.abs(q[2] - color[2]) > 45);
      caja.style.background = lejos ? '' : `rgb(${color.join(',')})`;
    } catch (e) { /* si el navegador no deja leer la foto, se usa el rosa de siempre */ }
  }
  document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') fondoDeFoto(e.target); }, true);
  const fondosYaCargados = () => document.querySelectorAll('.torta__lienzo > img').forEach((im) => { if (im.complete) fondoDeFoto(im); });

  // Si una foto no carga, se muestra el espacio "Foto aquí" en su lugar.
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && t.dataset.carpeta) {
      const tmp = document.createElement('div');
      tmp.innerHTML = placeholder(t.dataset.carpeta);
      t.replaceWith(tmp.firstElementChild);
    }
  }, true);

  /* ---------- Estructura común: cabecera, menú, pie ---------- */
  const NAV = [
    ['index.html', 'Inicio', 'inicio'],
    ['tortas.html', 'Tortas', 'tortas'],
    ['sabores.html', 'Sabores', 'sabores'],
    ['tardeo.html', 'Tardeo', 'tardeo'],
    ['nosotros.html', 'Nosotros', 'nosotros'],
    ['resenas.html', 'Reseñas', 'resenas']
  ];
  const actual = (id) => (id === pagina ? ' aria-current="page"' : '');

  document.body.insertAdjacentHTML('afterbegin', `
    <a class="saltar" href="#principal">Saltar al contenido</a>
    <header class="cabecera" id="cabecera">
      <div class="contenedor cabecera__barra">
        <a class="cabecera__logo" href="index.html" aria-label="${esc(S.nombre)}, ir al inicio">
          <img src="assets/img/logo-filomena.png" alt="${esc(S.nombre)}" width="928" height="438">
        </a>
        <nav class="menu" aria-label="Principal">
          ${NAV.map(([href, texto, id]) => `<a class="menu__enlace" href="${href}"${actual(id)}>${texto}</a>`).join('')}
        </nav>
        <a class="boton boton--mini cabecera__wa" href="${wa()}" target="_blank" rel="noopener">${ICONO_WA}<span>Escríbenos</span></a>
        <button class="hamburguesa" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu-movil"><span></span><span></span><span></span></button>
      </div>
      <div class="progreso" aria-hidden="true"><div class="progreso__linea"></div><img class="progreso__rodillo" src="assets/img/rodillo.png" alt=""></div>
    </header>
    <nav class="menu-movil" id="menu-movil" aria-label="Menú móvil">
      ${NAV.map(([href, texto, id], i) => `<a class="menu-movil__enlace" style="--i:${i}" href="${href}"${actual(id)}>${texto}</a>`).join('')}
      <a class="boton boton--crema menu-movil__wa" href="${wa()}" target="_blank" rel="noopener">${ICONO_WA}<span>Escríbenos por WhatsApp</span></a>
    </nav>
  `);

  const pie = () => `
    <section class="cierre sobre-oscuro" aria-labelledby="cierre-t">
      <div class="contenedor">
        <h2 id="cierre-t">${esc((C.inicio || {}).cierreTitulo)}</h2>
        <p>${esc((C.inicio || {}).cierreTexto)}</p>
        <a class="boton boton--crema" href="${wa()}" target="_blank" rel="noopener">${ICONO_WA}<span>Escríbenos por WhatsApp</span></a>
      </div>
    </section>
    <footer class="pie sobre-oscuro">
      <div class="contenedor pie__grid">
        <div class="pie__marca">
          <span class="pie__placa"><img src="assets/img/logo-filomena.png" alt="${esc(S.nombre)}" width="928" height="438" loading="lazy"></span>
          <p>Repostería artesanal de Cali. Tortas por encargo, entregadas a domicilio en ${esc(S.zonaEntrega)}.</p>
        </div>
        <nav class="pie__nav" aria-label="Pie de página">
          <h2>Explora</h2>
          <ul class="pie__lista">${NAV.map(([href, texto]) => `<li><a href="${href}">${texto}</a></li>`).join('')}</ul>
        </nav>
        <div>
          <h2>Escríbenos</h2>
          <ul class="pie__lista">
            <li><a href="${wa()}" target="_blank" rel="noopener">${ICONO_WA}${esc(S.whatsappVisible)}</a></li>
            <li><a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">${ICONO_IG}@${esc(S.instagram)}</a></li>
          </ul>
        </div>
      </div>
      <div class="contenedor"><p class="pie__legal">© ${new Date().getFullYear()} ${esc(S.nombre)}. ${esc(S.ciudad)}.</p></div>
    </footer>
    <a class="boton wa-flotante" href="${wa()}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${ICONO_WA}<span>WhatsApp</span></a>
  `;

  /* ---------- Dibujos de los sabores ---------- */
  const MOTIVOS = {
    cacao: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
      <g transform="rotate(-25 70 80)"><ellipse cx="70" cy="80" rx="54" ry="33" fill="#7A4535"/><path d="M20 82C50 62 92 100 120 78" fill="none" stroke="#4A2820" stroke-width="5" stroke-linecap="round"/></g>
      <g transform="rotate(22 132 142)"><ellipse cx="132" cy="142" rx="54" ry="33" fill="#9A5C48"/><path d="M82 144C112 124 152 160 182 138" fill="none" stroke="#6B3A2E" stroke-width="5" stroke-linecap="round"/></g>
      <circle cx="165" cy="44" r="11" fill="#7A4535"/><circle cx="32" cy="160" r="8" fill="#9A5C48"/></svg>`,
    naranja: () => {
      let g = '';
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        g += `<line x1="100" y1="100" x2="${(100 + 78 * Math.cos(a)).toFixed(1)}" y2="${(100 + 78 * Math.sin(a)).toFixed(1)}" stroke="#FFF1D6" stroke-width="5" stroke-linecap="round"/>`;
      }
      return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#FFF1D6"/><circle cx="100" cy="100" r="86" fill="#FFB347"/><circle cx="100" cy="100" r="76" fill="#FFC978"/>${g}<circle cx="100" cy="100" r="7" fill="#FFF1D6"/></svg>`;
    },
    vainilla: () => {
      let p = '';
      for (let k = 0; k < 5; k++) p += `<ellipse cx="100" cy="54" rx="22" ry="44" fill="#FFFBF2" transform="rotate(${k * 72} 100 100)"/>`;
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${p}<circle cx="100" cy="100" r="12" fill="#E9C46A"/><path d="M14 196C60 150 112 176 188 118" fill="none" stroke="#5A3320" stroke-width="10" stroke-linecap="round"/></svg>`;
    },
    remolino: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M-10 70C30 -10 70 130 110 60S190 10 215 70" fill="none" stroke="#5A3320" stroke-width="26" stroke-linecap="round"/>
      <path d="M-10 128C30 62 80 160 120 112S190 76 215 126" fill="none" stroke="#7A4535" stroke-width="14" stroke-linecap="round"/>
      <circle cx="40" cy="170" r="9" fill="#5A3320"/><circle cx="150" cy="176" r="6" fill="#7A4535"/></svg>`,
    uvas: () => {
      const bolas = [[100, 70], [70, 98], [130, 98], [48, 128], [100, 128], [152, 128], [74, 158], [126, 158], [100, 186]];
      const b = bolas.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="21" fill="#B0446E"/><circle cx="${x - 7}" cy="${y - 7}" r="5" fill="#FFFFFF" opacity=".35"/>`).join('');
      return `<svg viewBox="0 0 200 220" aria-hidden="true"><path d="M100 50C100 28 118 14 144 18" fill="none" stroke="#9AA05A" stroke-width="6" stroke-linecap="round"/><ellipse cx="136" cy="30" rx="24" ry="12" transform="rotate(-24 136 30)" fill="#8E9A4D"/>${b}</svg>`;
    }
  };
  Object.assign(MOTIVOS, {
    zanahoria: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
      <g transform="rotate(38 100 100)"><path d="M100 22C130 30 140 70 126 118C116 150 106 176 100 190C94 176 84 150 74 118C60 70 70 30 100 22Z" fill="#F0701F"/>
      <path d="M82 70H104M78 96H108M86 124H104" stroke="#C4500F" stroke-width="5" stroke-linecap="round"/>
      <path d="M100 24C86 6 70 2 62 8C76 12 88 20 100 24ZM100 24C100 4 104 -4 114 -6C112 8 106 18 100 24ZM100 24C116 8 134 6 142 12C128 14 112 20 100 24Z" fill="#6E9A3C"/></g></svg>`,
    corazon: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M100 176C40 132 18 98 30 66C42 36 84 36 100 66C116 36 158 36 170 66C182 98 160 132 100 176Z" fill="#E43D5B"/>
      <path d="M52 64C60 52 78 52 88 64" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".45"/>
      <path d="M44 70C70 92 130 92 156 70" fill="none" stroke="#FFF7F0" stroke-width="9" stroke-linecap="round"/>
      <circle cx="70" cy="96" r="6" fill="#FFF7F0"/><circle cx="104" cy="104" r="5" fill="#FFF7F0"/><circle cx="136" cy="94" r="6" fill="#FFF7F0"/></svg>`,
    galleta: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
      <g transform="rotate(-14 100 100)"><circle cx="100" cy="100" r="78" fill="#2A2A30"/><circle cx="100" cy="100" r="62" fill="none" stroke="#4B4B55" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>
      <path d="M70 82C84 68 116 68 130 82M66 108C84 96 118 96 134 108M74 132C88 122 112 122 126 132" fill="none" stroke="#4B4B55" stroke-width="5" stroke-linecap="round"/></g>
      <path d="M118 36C150 30 186 52 182 92C180 112 168 120 160 120L132 80Z" fill="#FFFBF2"/>
      <circle cx="40" cy="168" r="9" fill="#2A2A30"/><circle cx="64" cy="184" r="6" fill="#FFFBF2"/><circle cx="168" cy="164" r="7" fill="#2A2A30"/></svg>`,
    banano: () => `<svg viewBox="0 0 200 200" aria-hidden="true">
      <path d="M44 40C48 112 96 166 168 148C176 146 176 136 168 134C112 128 80 92 74 38C72 30 44 30 44 40Z" fill="#FFD93D"/>
      <path d="M62 44C68 104 104 146 160 142" fill="none" stroke="#E9B824" stroke-width="6" stroke-linecap="round"/>
      <path d="M44 40C42 28 50 22 60 24L74 38" fill="#7A5A2B"/><path d="M168 134L178 146" stroke="#5A3320" stroke-width="9" stroke-linecap="round"/>
      <circle cx="150" cy="52" r="8" fill="#FFF1A8"/><circle cx="178" cy="84" r="5" fill="#FFF1A8"/></svg>`,
    limon: () => {
      let g = '';
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        g += `<line x1="100" y1="100" x2="${(100 + 70 * Math.cos(a)).toFixed(1)}" y2="${(100 + 70 * Math.sin(a)).toFixed(1)}" stroke="#F2F7C8" stroke-width="5" stroke-linecap="round"/>`;
      }
      return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#5E9E2E"/><circle cx="100" cy="100" r="84" fill="#F2F7C8"/><circle cx="100" cy="100" r="72" fill="#C9E265"/>${g}<circle cx="100" cy="100" r="9" fill="#F2F7C8"/>
        <path d="M150 150C170 160 186 176 190 196C170 190 150 176 142 158Z" fill="#FFFFFF" opacity=".92"/><path d="M26 160C40 170 48 184 48 198C36 194 24 182 20 168Z" fill="#FFFFFF" opacity=".92"/></svg>`;
    },
    arandanos: () => {
      const bolas = [[64, 70], [136, 60], [100, 116], [48, 148], [150, 136]];
      const b = bolas.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="#3B4A9C"/><circle cx="${x - 9}" cy="${y - 10}" r="7" fill="#FFFFFF" opacity=".3"/><path d="M${x - 8} ${y + 2}L${x} ${y - 6}L${x + 8} ${y + 2}M${x - 5} ${y + 9}L${x} ${y + 3}L${x + 5} ${y + 9}" fill="none" stroke="#2A346F" stroke-width="3" stroke-linecap="round"/>`).join('');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${b}</svg>`;
    },
    gota: () => `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 14C132 64 164 98 164 130A64 64 0 0 1 36 130C36 98 68 64 100 14Z" fill="#FFFFFF" opacity=".24"/><path d="M70 130A32 32 0 0 0 96 162" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".45"/></svg>`
  });
  MOTIVOS.amapola = MOTIVOS.naranja;

  function puntosAmapola() {
    let semilla = 7;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    let d = '';
    for (let i = 0; i < 46; i++) {
      const rx = 2 + azar() * 3.2;
      d += `<ellipse cx="${(azar() * 300).toFixed(1)}" cy="${(azar() * 170).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * 0.85).toFixed(1)}" fill="#2D2540" opacity=".85"/>`;
    }
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}</svg>`;
  }

  const tarjetaRelleno = (r, i) => `
    <article class="relleno" data-observa style="--i:${i};--fondo:${esc(r.fondo)};--tinta:${esc(r.tinta)}">
      <div class="relleno__gota" aria-hidden="true">${MOTIVOS.gota()}</div>
      <h3 class="relleno__nombre">${esc(r.nombre)}</h3>
      ${r.opciones && r.opcionesEtiqueta ? `<p class="relleno__etiqueta">${esc(r.opcionesEtiqueta)}</p>` : ''}
      ${r.opciones ? `<ul class="relleno__opciones">${r.opciones.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
    </article>`;

  const tarjetaSabor = (s) => `
    <article class="sabor" data-observa id="${slugify(s.nombre)}" style="--fondo:${esc(s.fondo)};--tinta:${esc(s.tinta)}">
      ${s.motivo === 'amapola' ? `<div class="sabor__puntos" aria-hidden="true">${puntosAmapola()}</div>` : ''}
      ${MOTIVOS[s.motivo] ? `<div class="sabor__motivo" aria-hidden="true">${MOTIVOS[s.motivo]()}</div>` : ''}
      <div class="sabor__texto">
        <h2 class="sabor__nombre">${esc(s.nombre)}</h2>
        <p class="sabor__quote">“${esc(s.quote)}”</p>
        ${s.nota ? `<p class="sabor__nota">${esc(s.nota)}</p>` : ''}
      </div>
    </article>`;

  /* ---------- Tarjetas de torta y visor ---------- */
  const GRUPOS = {};
  const tarjetaTorta = (it, i, grupo) => it.vacio
    ? `<div class="torta torta--vacia revelar" style="--i:${i % 6}"><span class="torta__lienzo">${placeholder(it.carpeta)}</span></div>`
    : `<button class="torta revelar" type="button" style="--i:${i % 6}" data-grupo="${grupo}" data-i="${i}" aria-label="Ver torta${it.leyenda ? ': ' + esc(it.leyenda) : ''}">
         <span class="torta__lienzo">${imgTag(it.src, it.leyenda || 'Torta de Filomena Artesana', it.carpeta)}</span>
         ${it.leyenda ? `<span class="torta__nombre">${esc(it.leyenda)}</span>` : ''}
       </button>`;

  const aItems = (lista, carpeta) => lista.map((f) => ({ src: f, leyenda: leyenda(f), carpeta }));

  let visor = null;
  const visorEstado = { lista: [], i: 0 };

  function crearVisor() {
    visor = document.createElement('dialog');
    visor.className = 'visor';
    visor.setAttribute('aria-label', 'Foto de la torta');
    visor.innerHTML = `
      <div class="visor__caja">
        <button class="visor__cerrar" type="button" aria-label="Cerrar">${ICONO_CERRAR}</button>
        <div class="visor__lienzo"><img alt=""></div>
        <div class="visor__info">
          <p class="visor__titulo"></p>
          <p class="visor__texto">Cada torta se diseña y se hornea por encargo.</p>
          <a class="boton visor__wa" target="_blank" rel="noopener">${ICONO_WA}<span>Quiero una torta así</span></a>
          <div class="visor__nav">
            <button class="redondo visor__prev" type="button" aria-label="Torta anterior">${ICONO_PREV}</button>
            <button class="redondo visor__sig" type="button" aria-label="Torta siguiente">${ICONO_SIG}</button>
          </div>
        </div>
      </div>`;
    document.body.append(visor);

    visor.querySelector('.visor__cerrar').addEventListener('click', cerrarVisor);
    visor.querySelector('.visor__prev').addEventListener('click', () => moverVisor(-1));
    visor.querySelector('.visor__sig').addEventListener('click', () => moverVisor(1));
    visor.addEventListener('click', (e) => { if (e.target === visor) cerrarVisor(); });
    visor.addEventListener('cancel', (e) => { e.preventDefault(); cerrarVisor(); });
    visor.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') moverVisor(-1);
      if (e.key === 'ArrowRight') moverVisor(1);
    });
  }

  function mostrarVisor(animar) {
    const it = visorEstado.lista[visorEstado.i];
    const img = visor.querySelector('.visor__lienzo img');
    img.src = ruta(it.src);
    img.alt = it.leyenda || 'Torta de Filomena Artesana';
    visor.querySelector('.visor__titulo').textContent = it.leyenda || 'Una torta de la casa';
    visor.querySelector('.visor__wa').href = wa(it.leyenda
      ? `¡Hola Filomena Artesana! Vi la torta «${it.leyenda}» y quisiera cotizar una parecida.`
      : S.whatsappMensaje);
    visor.querySelector('.visor__nav').style.display = visorEstado.lista.length > 1 ? '' : 'none';
    if (animar && !reduce) {
      img.animate([{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
  }

  function abrirVisor(lista, i) {
    if (!visor) crearVisor();
    visorEstado.lista = lista;
    visorEstado.i = i;
    mostrarVisor(false);
    if (!visor.open) visor.showModal();
  }
  function moverVisor(d) {
    const n = visorEstado.lista.length;
    visorEstado.i = (visorEstado.i + d + n) % n;
    mostrarVisor(true);
  }
  function cerrarVisor() {
    if (!visor || !visor.open) return;
    if (reduce) { visor.close(); return; }
    visor.classList.add('cerrando');
    visor.addEventListener('animationend', function fin(e) {
      if (e.target !== visor) return;
      visor.removeEventListener('animationend', fin);
      visor.close();
      visor.classList.remove('cerrando');
    });
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button.torta[data-grupo]');
    if (!b) return;
    const lista = GRUPOS[b.dataset.grupo];
    if (lista) abrirVisor(lista, Number(b.dataset.i));
  });

  /* ---------- Páginas ---------- */
  const cabezaPagina = (T) => `
    <header class="contenedor cabeza-pagina">
      <h1 class="titulo-pagina">${esc(T.titulo)}</h1>
      <p class="subtitulo-script">${esc(T.subtitulo)}</p>
      <span class="rodillo-linea" aria-hidden="true"></span>
      <p class="cabeza-pagina__texto">${esc(T.texto)}</p>
    </header>`;

  function paginaInicio() {
    const I = C.inicio || {};
    const ella = fotos('foto-de-ella')[0];
    const lista = fotos('inicio/tortas-destacadas');
    const todosSabores = (C.sabores || {}).lista || [];
    const sabores = (I.saboresInicio || []).length
      ? I.saboresInicio.map((n) => todosSabores.find((x) => x.nombre === n)).filter(Boolean)
      : todosSabores.slice(0, 6);
    const todosRellenos = (C.rellenos || {}).lista || [];
    const rellenosIni = (I.rellenosInicio || []).map((n) => todosRellenos.find((x) => x.nombre === n)).filter(Boolean);
    const tard = C.tardeo || {};
    const tardeoFoto = fotos('tardeo')[0];
    const grupo = (I.cinta || []).map((t) => `<span class="cinta__item">${esc(t)}</span><img class="cinta__rodillo" src="assets/img/rodillo.png" alt="">`).join('');
    const destacadas = lista.length
      ? (GRUPOS.destacadas = aItems(lista, 'imagenes/inicio/tortas-destacadas'), GRUPOS.destacadas.map((it, i) => tarjetaTorta(it, i, 'destacadas')).join(''))
      : Array.from({ length: 6 }, (_, i) => tarjetaTorta({ vacio: true, carpeta: 'imagenes/inicio/tortas-destacadas' }, i)).join('');

    return `
      <section class="hero" aria-label="Presentación">
        <div class="hero__iconos" aria-hidden="true">${window.iconosHero ? window.iconosHero() : ''}</div>
        <h1 class="sr-only">${esc(S.nombre)}. ${esc(I.frase)}</h1>
        <img class="hero__logo" src="assets/img/logo-filomena.png" alt="${esc(S.nombre)}" width="928" height="438">
        <div class="hero__marco">${ella ? imgTag(ella, 'La dueña de ' + S.nombre, 'imagenes/foto-de-ella', true) : placeholder('imagenes/foto-de-ella')}</div>
        <p class="hero__frase">${esc(I.frase)}</p>
        <div class="hero__acciones">
          <a class="boton" href="tortas.html">Ver tortas</a>
          <a class="boton boton--claro" href="${wa()}" target="_blank" rel="noopener">${ICONO_WA}<span>Escríbenos</span></a>
        </div>
      </section>

      <div class="cinta-envoltura" aria-hidden="true"><div class="cinta"><div class="cinta__pista">
        <div class="cinta__grupo">${grupo}${grupo}</div><div class="cinta__grupo">${grupo}${grupo}</div>
      </div></div></div>

      <section class="seccion" aria-labelledby="dest-t">
        <div class="contenedor encabezado-seccion">
          <h2 class="titulo-seccion" id="dest-t">${esc(I.destacadasTitulo)}</h2>
          <div class="acciones-seccion">
            <button class="redondo" type="button" data-tira="-1" aria-label="Anteriores">${ICONO_PREV}</button>
            <button class="redondo" type="button" data-tira="1" aria-label="Siguientes">${ICONO_SIG}</button>
            <a class="boton boton--claro boton--mini" href="tortas.html">Ver todas las tortas</a>
          </div>
        </div>
        <div class="tira" id="tira">${destacadas}</div>
      </section>

      <section class="seccion seccion--rosa" aria-labelledby="sab-t">
        <div class="contenedor">
          <div class="encabezado-seccion">
            <div><h2 class="titulo-seccion" id="sab-t">${esc(I.saboresTitulo)}</h2><p class="texto-seccion">${esc(I.saboresTexto)}</p></div>
            <a class="boton boton--claro boton--mini" href="sabores.html">Ver todos los sabores</a>
          </div>
          <div class="rejilla-pastillas">
            ${sabores.map((s, i) => `<a class="pastilla" data-observa style="--i:${i};--fondo:${esc(s.fondo)};--tinta:${esc(s.tinta)}" href="sabores.html#${slugify(s.nombre)}">${s.motivo === 'amapola' ? `<span class="sabor__puntos" aria-hidden="true">${puntosAmapola()}</span>` : ''}${MOTIVOS[s.motivo] ? `<span class="pastilla__motivo" aria-hidden="true">${MOTIVOS[s.motivo]()}</span>` : ''}<span class="pastilla__nombre">${esc(s.nombre)}</span></a>`).join('')}
          </div>
          ${rellenosIni.length ? `
          <div class="mini-rellenos">
            <p class="mini-rellenos__titulo">${esc(I.rellenosTitulo || 'Rellenos')}</p>
            <div class="mini-rellenos__fila">
              ${rellenosIni.map((r, i) => `<a class="mini-relleno" data-observa style="--i:${i};--fondo:${esc(r.fondo)};--tinta:${esc(r.tinta)}" href="sabores.html#rellenos">${esc(r.nombre)}</a>`).join('')}
              <a class="mini-relleno mini-relleno--mas" data-observa style="--i:${rellenosIni.length}" href="sabores.html#rellenos">y más</a>
            </div>
          </div>` : ''}
        </div>
      </section>

      <section class="seccion seccion--compacta" aria-label="Tardeo">
        <div class="contenedor">
          <div class="bloque-tardeo sobre-oscuro">
            <div>
              ${tard.estado === 'proximamente' ? '<span class="etiqueta">Próximamente</span>' : ''}
              <h2>${esc(tard.titulo)}</h2>
              <p class="subtitulo-script">${esc(tard.subtitulo)}</p>
              <p class="resumen">${esc(tard.resumen)}</p>
              <a class="boton boton--crema" href="tardeo.html">Conocer Tardeo</a>
            </div>
            <div class="bloque-tardeo__foto">${tardeoVisual(tardeoFoto, tard.estado)}</div>
          </div>
        </div>
      </section>

      <section class="seccion" aria-labelledby="pedir-t">
        <div class="contenedor">
          <div class="encabezado-seccion"><h2 class="titulo-seccion" id="pedir-t">${esc(I.comoPedirTitulo)}</h2></div>
          <ol class="pasos">
            ${(I.pasos || []).map((p) => `<li class="paso"><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></li>`).join('')}
          </ol>
        </div>
      </section>`;
  }

  function paginaTortas() {
    return `${cabezaPagina(C.tortas || {})}
      <section class="contenedor seccion--compacta" style="padding-bottom:clamp(56px,9vw,112px)" aria-label="Galería de tortas">
        <div class="filtros" id="filtros" role="group" aria-label="Filtrar por tipo de torta"></div>
        <div class="rejilla-tortas" id="rejilla" aria-live="polite"></div>
      </section>`;
  }

  function iniciarTortas() {
    const conFotos = subcarpetas('tortas').filter((g) => g.fotos.length);
    const vacio = conFotos.length === 0;
    const cats = vacio
      ? ['infantiles', 'juveniles', 'adultos', 'eventos-especiales'].map((s) => ({ slug: s, titulo: limpiar(s), fotos: [] }))
      : conFotos;
    const filtros = document.getElementById('filtros');
    const rejilla = document.getElementById('rejilla');
    let activa = decodeURIComponent(location.hash.slice(1));
    if (activa !== 'todas' && !cats.some((c) => c.slug === activa)) activa = 'todas';

    function itemsDe(slug) {
      if (vacio) {
        const lista = slug === 'todas' ? cats : cats.filter((c) => c.slug === slug);
        const por = slug === 'todas' ? 2 : 4;
        return lista.flatMap((c) => Array.from({ length: por }, () => ({ vacio: true, carpeta: `imagenes/tortas/${c.slug}` })));
      }
      const colas = (slug === 'todas' ? cats : cats.filter((c) => c.slug === slug))
        .map((c) => aItems(c.fotos, `imagenes/tortas/${c.slug}`));
      const salida = [];
      for (let i = 0; ; i++) {
        let hay = false;
        colas.forEach((q) => { if (q[i]) { salida.push(q[i]); hay = true; } });
        if (!hay) break;
      }
      return salida;
    }

    function pintar() {
      const items = itemsDe(activa);
      GRUPOS.tortas = vacio ? [] : items;
      rejilla.innerHTML = items.map((it, i) => tarjetaTorta(it, i, 'tortas')).join('');
      observar(rejilla);
    }

    function pintarFiltros() {
      if (cats.length < 2) { filtros.hidden = true; return; }
      const botones = [{ slug: 'todas', titulo: 'Todas' }, ...cats];
      filtros.innerHTML = botones.map((c) => `<button class="chip" type="button" data-cat="${esc(c.slug)}" aria-pressed="${c.slug === activa}">${esc(c.titulo)}</button>`).join('');
    }

    filtros.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b || b.dataset.cat === activa) return;
      activa = b.dataset.cat;
      history.replaceState(null, '', activa === 'todas' ? location.pathname : '#' + activa);
      filtros.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
      if (reduce) { pintar(); return; }
      rejilla.classList.add('saliendo');
      setTimeout(() => { pintar(); rejilla.classList.remove('saliendo'); }, 170);
    });

    pintarFiltros();
    pintar();
  }

  function paginaRellenos(R) {
    if (!R.lista || !R.lista.length) return '';
    return `
      <section class="rellenos" id="rellenos" aria-labelledby="rellenos-titulo">
        <div class="contenedor">
          <div class="rellenos__cabeza">
            <h2 class="titulo-seccion" id="rellenos-titulo">${esc(R.titulo)}</h2>
            <p class="subtitulo-script">${esc(R.subtitulo)}</p>
            <p class="rellenos__texto">${esc(R.texto)}</p>
          </div>
          <div class="rejilla-rellenos">
            ${R.lista.map(tarjetaRelleno).join('')}
            <a class="relleno relleno--mas" data-observa style="--i:${R.lista.length}" href="${wa(R.mensajeMas || '')}" target="_blank" rel="noopener">
              <span class="relleno__nombre">${esc(R.mas || 'Pregunta por más')}</span>
              <span class="relleno__pista">${esc(R.masTexto || '')}</span>
            </a>
          </div>
        </div>
      </section>`;
  }

  function paginaSabores() {
    const S2 = C.sabores || {};
    return `${cabezaPagina(S2)}
      <section class="contenedor seccion--compacta" style="padding-bottom:clamp(56px,9vw,112px)" aria-label="Lista de sabores">
        <div class="rejilla-sabores">${(S2.lista || []).map(tarjetaSabor).join('')}</div>
      </section>
      ${paginaRellenos(C.rellenos || {})}`;
  }

  function paginaTardeo() {
    const T = C.tardeo || {};
    const fs = fotos('tardeo');
    const resto = fs.slice(1);
    const items = aItems(resto, 'imagenes/tardeo');
    GRUPOS.tardeo = items;
    const galeria = fs.length === 0
      ? Array.from({ length: 3 }, (_, i) => tarjetaTorta({ vacio: true, carpeta: 'imagenes/tardeo' }, i)).join('')
      : items.map((it, i) => tarjetaTorta(it, i, 'tardeo')).join('');
    return `
      <section class="tardeo-hero sobre-oscuro" aria-label="Tardeo">
        <div class="contenedor tardeo-hero__grid">
          <div>
            ${T.estado === 'proximamente' ? '<span class="etiqueta">Próximamente</span>' : ''}
            <h1 class="titulo-pagina">${esc(T.titulo)}</h1>
            <p class="subtitulo-script">${esc(T.subtitulo)}</p>
            <p class="tardeo-hero__resumen">${esc(T.resumen)}</p>
            <p class="tardeo-hero__detalle">${esc(T.detalle)}</p>
            <p style="margin-top:28px"><a class="boton boton--crema" href="${wa('¡Hola Filomena Artesana! Quisiera saber más sobre Tardeo.')}" target="_blank" rel="noopener">${ICONO_WA}<span>Pregúntanos por WhatsApp</span></a></p>
          </div>
          <div class="plato">${tardeoVisual(fs[0], T.estado, true)}</div>
        </div>
      </section>
      ${T.mostrarOpciones ? `
      <section class="seccion" aria-labelledby="op-t">
        <div class="contenedor">
          <div class="encabezado-seccion"><h2 class="titulo-seccion" id="op-t">${esc(T.opcionesTitulo || 'Lo que estamos preparando')}</h2></div>
          <div class="rejilla-opciones">
            ${(T.opciones || []).map((o) => `<article class="opcion">${T.opcionesBorrador ? '<span class="opcion__borrador">Borrador</span>' : ''}<h3>${esc(o.titulo)}</h3><p>${esc(o.texto)}</p></article>`).join('')}
          </div>
        </div>
      </section>` : ''}
      ${fs.length > 1 || (fs.length === 0 && T.estado !== 'proximamente') ? `
      <section class="seccion ${T.mostrarOpciones ? 'seccion--rosa' : ''}" aria-label="Fotos de Tardeo">
        <div class="contenedor galeria">${galeria}</div>
      </section>` : ''}`;
  }

  function paginaNosotros() {
    const N = C.nosotros || {};
    const ella = fotos('foto-de-ella')[0];
    return `
      <section class="seccion" aria-label="Nuestra historia">
        <div class="contenedor historia">
          <div class="historia__marco">${ella ? imgTag(ella, 'La dueña de ' + S.nombre, 'imagenes/foto-de-ella', true) : placeholder('imagenes/foto-de-ella')}</div>
          <div class="historia__texto">
            <div>
              <h1 class="titulo-pagina">${esc(N.titulo)}</h1>
              <p class="subtitulo-script">${esc(N.subtitulo)}</p>
              <span class="rodillo-linea" aria-hidden="true"></span>
            </div>
            ${(N.parrafos || []).map((p) => `<p class="historia__parrafo">${esc(p)}</p>`).join('')}
          </div>
        </div>
      </section>
      <section class="frase-grande sobre-oscuro" aria-label="Frase"><div class="contenedor"><p>${esc(N.frase)}</p></div></section>
      <section class="seccion" aria-label="En pocas palabras">
        <div class="contenedor datos">
          ${(N.datos || []).map((d) => `<article class="dato"><h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p></article>`).join('')}
        </div>
      </section>`;
  }

  function paginaResenas() {
    const R = C.resenas || {};
    const lista = R.lista || [];
    const capturas = fotos('resenas/capturas-de-mensajes');
    // Solo se muestran las reseñas reales (sin cuadros de ejemplo). Con 1 o 2 reseñas se centran.
    const citas = lista.map((r) => `<figure class="cita"><blockquote class="cita__texto">${esc(r.texto)}</blockquote><figcaption><p class="cita__autor">${esc(r.nombre)}</p>${r.detalle ? `<p class="cita__detalle">${esc(r.detalle)}</p>` : ''}</figcaption></figure>`).join('');
    const caps = capturas.length
      ? capturas.map((f) => `<div class="captura revelar" style="--i:${capturas.indexOf(f) % 6}">${imgTag(f, 'Captura de un mensaje de un cliente', 'imagenes/resenas/capturas-de-mensajes')}</div>`).join('')
      : Array.from({ length: 4 }, (_, i) => `<div class="captura revelar" style="--i:${i}">${placeholder('imagenes/resenas/capturas-de-mensajes', 'Captura aquí')}</div>`).join('');
    return `${cabezaPagina(R)}
      ${lista.length ? `<section class="contenedor seccion--compacta" aria-label="Reseñas">
        <div class="citas ${lista.length < 3 ? 'citas--pocas' : ''}">${citas}</div>
      </section>` : ''}
      ${/* «Directo desde WhatsApp»: apagado por ahora. Para mostrarlo, pon mostrarCapturas: true en contenido/contenido.js */ R.mostrarCapturas ? `
      <section class="seccion" aria-labelledby="cap-t">
        <div class="contenedor">
          <div class="encabezado-seccion"><h2 class="titulo-seccion" id="cap-t">${esc(R.capturasTitulo)}</h2></div>
          <div class="capturas">${caps}</div>
        </div>
      </section>` : ''}`;
  }

  const PAGINAS = {
    inicio: paginaInicio, tortas: paginaTortas, sabores: paginaSabores,
    tardeo: paginaTardeo, nosotros: paginaNosotros, resenas: paginaResenas
  };

  /* ---------- Aparecer al hacer scroll ---------- */
  let io = null;
  function observar(raiz = document) {
    const objetivos = raiz.querySelectorAll('.revelar:not(.visible), [data-observa]:not(.visible)');
    if (reduce || !('IntersectionObserver' in window)) {
      objetivos.forEach((el) => el.classList.add('visible'));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    }
    objetivos.forEach((el) => io.observe(el));
  }

  /* ---------- Arranque ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const principal = document.getElementById('principal');
    principal.innerHTML = (PAGINAS[pagina] || paginaInicio)();
    document.body.insertAdjacentHTML('beforeend', pie());

    if (pagina === 'tortas') iniciarTortas();
    observar();

    // Flechas de la tira del inicio
    const tira = document.getElementById('tira');
    document.querySelectorAll('[data-tira]').forEach((b) => b.addEventListener('click', () => {
      tira.scrollBy({ left: Number(b.dataset.tira) * tira.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
    }));

    // Ir al sabor indicado en la dirección (sabores.html#vainilla)
    if (pagina === 'sabores' && location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 250);
    }

    // Menú móvil
    const boton = document.querySelector('.hamburguesa');
    const alternar = (abrir) => {
      document.body.classList.toggle('menu-abierto', abrir);
      boton.setAttribute('aria-expanded', String(abrir));
      boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    };
    boton.addEventListener('click', () => alternar(!document.body.classList.contains('menu-abierto')));
    document.querySelectorAll('.menu-movil a').forEach((a) => a.addEventListener('click', () => alternar(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') alternar(false); });
    window.matchMedia('(min-width: 1001px)').addEventListener('change', (m) => { if (m.matches) alternar(false); });

    fondosYaCargados();
    window.addEventListener('load', fondosYaCargados);

    // Scroll: barra de avance, sombra de la cabecera y movimiento suave de los íconos del fondo
    const cab = document.getElementById('cabecera');
    const hero = document.querySelector('.hero');
    let pendiente = false;
    const alScroll = () => {
      pendiente = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      cab.style.setProperty('--progreso', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      cab.classList.toggle('cabecera--scroll', y > 8);
      if (pagina === 'inicio') {
        document.body.classList.toggle('pasado-hero', y > window.innerHeight * 0.4);
        if (hero && !reduce && y < window.innerHeight * 1.2) hero.style.setProperty('--py', `${(-y * 0.1).toFixed(1)}px`);
      }
    };
    const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(alScroll); } };
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    alScroll();
  });
})();
