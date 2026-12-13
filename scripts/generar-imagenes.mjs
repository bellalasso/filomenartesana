// Lee la carpeta /imagenes y escribe data/imagenes.js con la lista de fotos de cada carpeta.
// Así el sitio sabe qué fotos mostrar sin que tengas que editar código.
//
// Uso local (opcional):   node scripts/generar-imagenes.mjs
// En GitHub corre solo cada vez que subes cambios (ver .github/workflows/publicar.yml).

import { readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const CARPETA = join(RAIZ, 'imagenes');
const SALIDA = join(RAIZ, 'data', 'imagenes.js');

const FORMATOS_OK = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const FORMATOS_NO = new Set(['.heic', '.heif', '.tif', '.tiff', '.bmp', '.raw', '.dng']);

const ordenar = (a, b) => a.localeCompare(b, 'es', { numeric: true, sensitivity: 'base' });

const mapa = {};
const avisos = [];

function recorrer(dir) {
  const rel = relative(CARPETA, dir).split('\\').join('/');
  const fotos = [];

  for (const nombre of readdirSync(dir).sort(ordenar)) {
    // Lo que empieza con "." o "_" se ignora (útil para esconder una foto sin borrarla).
    if (nombre.startsWith('.') || nombre.startsWith('_')) continue;

    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) {
      recorrer(ruta);
      continue;
    }

    const ext = extname(nombre).toLowerCase();
    if (FORMATOS_OK.has(ext)) {
      fotos.push(`imagenes/${rel ? rel + '/' : ''}${nombre}`);
    } else if (FORMATOS_NO.has(ext)) {
      avisos.push(`  - ${rel}/${nombre}: los navegadores no abren ${ext}. Conviértela a JPG, PNG o WebP.`);
    }
  }

  if (rel) mapa[rel] = fotos;
}

recorrer(CARPETA);

const claves = Object.keys(mapa).sort(ordenar);
const ordenado = Object.fromEntries(claves.map((k) => [k, mapa[k]]));

const texto =
  '// Archivo generado automáticamente por scripts/generar-imagenes.mjs. No lo edites a mano.\n' +
  `window.IMAGENES = ${JSON.stringify(ordenado, null, 2)};\n`;

mkdirSync(dirname(SALIDA), { recursive: true });
writeFileSync(SALIDA, texto);

const total = claves.reduce((n, k) => n + ordenado[k].length, 0);
console.log(`Listo: ${total} foto(s) en ${claves.length} carpeta(s) -> data/imagenes.js`);
for (const k of claves) {
  if (ordenado[k].length) console.log(`  ${k}: ${ordenado[k].length}`);
}
if (avisos.length) {
  console.log('\nAtención, estas fotos no se van a mostrar:');
  console.log(avisos.join('\n'));
}
