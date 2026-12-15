/* Íconos de repostería para el fondo del Inicio (reemplazan a los sprinkles).
   Son siluetas simples, de un solo color, que flotan muy suave y con poca opacidad.
   Para cambiar cuáles salen y dónde, edita la lista POSICIONES al final. */
(function () {
  // círculo completo (para huecos: chispas de chocolate, etc.)
  const o = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;

  const DIBUJOS = {
    batidor: `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><ellipse cx="32" cy="19" rx="14" ry="17"/><ellipse cx="32" cy="19" rx="6.5" ry="17"/><path d="M32 2v34"/></g><rect x="26" y="35" width="12" height="7" rx="2.5"/><rect x="28" y="40" width="8" height="21" rx="4"/>`,
    rodillo: `<path fill-rule="evenodd" d="M19 22h26a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V26a4 4 0 0 1 4-4z M21.5 27h21a1.5 1.5 0 0 1 0 3h-21a1.5 1.5 0 0 1 0-3z"/><rect x="2" y="29" width="11" height="6" rx="3"/><rect x="51" y="29" width="11" height="6" rx="3"/>`,
    cupcake: `<path fill-rule="evenodd" d="M14 38h36l-4.4 19.2A3.6 3.6 0 0 1 42 60H22a3.6 3.6 0 0 1-3.6-2.8z M23.5 42h2l.7 14h-2z M31 42h2v14h-2z M38.5 42h2l-.7 14h-2z"/><ellipse cx="32" cy="31.5" rx="19" ry="6"/><ellipse cx="32" cy="23.5" rx="14" ry="6"/><ellipse cx="32" cy="16" rx="9" ry="5.5"/><circle cx="32" cy="8.5" r="4.6"/>`,
    manga: `<path fill-rule="evenodd" d="M10 9c8-4 36-4 44 0L37.5 54h-11z M32 37c-6-4.6-8.6-8.2-8.6-11.4a4.6 4.6 0 0 1 8.6-2.2 4.6 4.6 0 0 1 8.6 2.2c0 3.2-2.6 6.8-8.6 11.4z"/><path d="M26.5 55.5h11l1.5 3-2.2 3.5h-9.6L25 58.5z"/>`,
    cerezas: `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M19 38C21 24 27 14 36 7"/><path d="M43 41C42 28 40 16 36 7"/></g><circle cx="19" cy="46" r="10"/><circle cx="43" cy="49" r="10"/><path d="M36 7c5-5 14-4 18 1-5 4-14 4-18-1z"/>`,
    cuchara: `<ellipse cx="32" cy="15" rx="10" ry="13"/><rect x="29.2" y="25" width="5.6" height="36" rx="2.8"/>`,
    galleta: `<path fill-rule="evenodd" d="M32 6a26 26 0 1 0 26 26c-4.5 1-8.6-1.6-9.4-6-4.5.4-8-3-7.7-7.4C36.4 18 32.6 14 32 6z ${o(22, 22, 3.4)} ${o(36, 37, 3.4)} ${o(22, 42, 3)} ${o(45, 47, 2.6)} ${o(30, 29, 2.4)}"/>`,
    batidoraPie: `<rect x="10" y="6" width="42" height="16" rx="7"/><rect x="40" y="14" width="12" height="42" rx="4"/><rect x="6" y="54" width="48" height="6" rx="3"/><rect x="21" y="22" width="3.2" height="9" rx="1.6"/><path fill-rule="evenodd" d="M10 34h26c0 12-5.5 20-13 20s-13-8-13-20z M23 49.5c-4.4-3.4-6.2-6-6.2-8.2a3.2 3.2 0 0 1 6.2-1.4 3.2 3.2 0 0 1 6.2 1.4c0 2.2-1.8 4.8-6.2 8.2z"/>`,
    batidoraMano: `<path fill-rule="evenodd" d="M14 22h28a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8v-6a8 8 0 0 1 8-8z M28 40c-5-3.8-7-6.6-7-9a3.6 3.6 0 0 1 7-1.6 3.6 3.6 0 0 1 7 1.6c0 2.4-2 5.2-7 9z"/><path d="M16 22v-7a7 7 0 0 1 7-7h10a7 7 0 0 1 7 7v7h-5v-7a2 2 0 0 0-2-2H23a2 2 0 0 0-2 2v7z"/><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M19 44v5M37 44v5"/><ellipse cx="19" cy="56" rx="5" ry="6.5"/><ellipse cx="37" cy="56" rx="5" ry="6.5"/></g>`,
    corazon: `<path d="M32 56C8 38 10 16 24 14c4-.6 7 1.8 8 5 1-3.2 4-5.6 8-5 14 2 16 24-8 42z"/>`
  };

  // [dibujo, x %, y %, tamaño px, giro °, color, opacidad, celular]
  // "celular" = [x %, y %, tamaño px] para pantallas pequeñas; si falta, ese ícono no sale en celular.
  // En celular los íconos van en los costados de la foto y alrededor del logo, chiquitos y suaves.
  // Opacidades bajitas a propósito: se ven como una marca de agua, sin competir con el logo.
  const POSICIONES = [
    ['batidor', 5, 12, 56, -16, '--rosa', .30, [3, 8, 34]],
    ['cupcake', 14, 58, 58, 8, '--marron', .22, [2, 51, 42]],
    ['rodillo', 21, 30, 72, -32, '--rosa-medio', .90, [84, 9, 46]],
    ['galleta', 8, 80, 50, 14, '--rosa', .26, [4, 66, 36]],
    ['manga', 88, 9, 58, 24, '--marron', .22, [85, 66, 38]],
    ['batidoraPie', 73, 42, 64, 0, '--rosa', .30, [85, 34, 42]],
    ['cerezas', 92, 62, 50, 12, '--rosa-medio', .90, [86, 52, 38]],
    ['cuchara', 84, 84, 62, -28, '--marron', .22, [10, 91, 38]],
    ['corazon', 29, 8, 34, -10, '--rosa-medio', .90],
    ['corazon', 70, 7, 32, 16, '--rosa', .26],
    ['cerezas', 27, 86, 44, -14, '--rosa', .26],
    ['batidor', 68, 90, 48, 20, '--rosa-medio', .90],
    ['batidoraMano', 27, 52, 56, -12, '--marron', .22, [3, 33, 40]]
  ];

  window.iconosHero = () => POSICIONES.map(([d, x, y, w, r, c, op, m], i) => {
    // cada ícono flota y se balancea a su propio ritmo, para que no se muevan todos a la vez
    const flota = (6.5 + (i * 1.3) % 3.5).toFixed(1);
    const balancea = (8 + (i * 1.7) % 4).toFixed(1);
    const v = (0.6 + (i * 0.37) % 1).toFixed(2);
    const movil = m ? ` data-m style="--xm:${m[0]}%;--ym:${m[1]}%;--wm:${m[2]}px;` : ' style="';
    return `<span class="icono"${movil}--x:${x}%;--y:${y}%;--w:${w}px;--r:${r}deg;--c:var(${c});--o:${op};--v:${v};--i:${i};--flota:${flota}s;--balanceo:${balancea}s">` +
      `<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" focusable="false">${DIBUJOS[d]}</svg></span>`;
  }).join('');
})();
