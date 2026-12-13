# Filomena Artesana: sitio web

Sitio estático (HTML, CSS y JavaScript) para mostrar la marca y las tortas. No tiene pedidos ni precios: el contacto es por WhatsApp.

## Dónde va cada foto

Las fotos se ponen en carpetas con nombres explícitos. El sitio las lee solo: no hay que tocar código.

```
imagenes/
├── foto-de-ella/                  ← UNA foto de ella. Sale en Inicio y en Nosotros.
├── inicio/
│   └── tortas-destacadas/         ← 3 a 6 tortas para la tira del Inicio
├── tortas/
│   ├── infantiles/                ← página Tortas, filtro «Infantiles»
│   ├── juveniles/
│   ├── adultos/
│   └── eventos-especiales/
├── tardeo/                        ← fotos de Tardeo (la primera sale grande)
└── resenas/
    └── capturas-de-mensajes/      ← capturas de WhatsApp de clientes
```

Cada carpeta tiene un `LEEME.txt` que dice qué va ahí.

**Reglas de las fotos**

- **El nombre del archivo es el título** que se ve en la foto: `lucas-9-años.png` se muestra como «Lucas 9 años».
- **Para ordenar**, ponle números al inicio con dos dígitos: `01-lucas.png`, `02-mia.png`.
- **Para esconder una foto sin borrarla**, ponle un guion bajo al inicio: `_lucas.png`.
- **Para crear una categoría nueva**, crea una carpeta dentro de `imagenes/tortas/` (por ejemplo `navidad`). En la página Tortas aparece sola con ese nombre.
- **Para cambiar la foto de ella**, borra la anterior de `foto-de-ella` y sube la nueva.
- **Formatos:** JPG, PNG, WebP. Las fotos de iPhone en HEIC no funcionan: conviértelas a JPG.
- **Tamaño recomendado:** vertical (proporción 4:5), unos 1000 px de ancho y menos de 500 KB cada una, para que la página cargue rápido.
- Mientras una carpeta esté vacía, el sitio muestra espacios con «Foto aquí» y el nombre de la carpeta.

**El fondo liso de las tortas**

Lo ideal es que las fotos de tortas sean **recortes con fondo transparente** (PNG o WebP). El sitio les pone el mismo fondo rosado a todas, y así quedan uniformes.
Para cambiar ese color, edita `--fondo-torta` al inicio de `assets/css/estilos.css`.

Si prefieres fotos que ya traen su fondo incluido, en ese mismo archivo cambia `--foto-ajuste` a `cover` y `--foto-margen` a `0%`.

## Dónde cambiar los textos

Todo está en **`contenido/contenido.js`**: WhatsApp, frases, sabores y sus quotes, la historia, Tardeo y las reseñas. Cambia solo lo que está entre comillas y no borres comas ni llaves. El archivo tiene comentarios que explican cada parte.

- **Reseñas:** agrega cada una dentro de `lista`, copiando el ejemplo que está comentado. Pide permiso antes de publicar el nombre de una persona. Si usas capturas de WhatsApp, tapa números de teléfono y apellidos.
- **Tardeo:** las tres tarjetas son un borrador y muestran la etiqueta «Borrador». Cuando ella defina la idea, cambia los textos y pon `opcionesBorrador: false`. Si prefieres no mostrarlas, pon `mostrarOpciones: false`.

## Cómo publicarlo con GitHub (primera vez)

1. Crea un repositorio nuevo en GitHub. En cuentas gratis debe ser **público** para usar GitHub Pages.
2. Sube **todo** el contenido de esta carpeta, incluida la carpeta oculta `.github`.
   - En Mac, `Cmd + Shift + .` muestra las carpetas ocultas.
   - Si la subida por la web no acepta `.github`, usa **Add file → Create new file**, escribe `.github/workflows/publicar.yml` como nombre y pega el contenido de ese archivo.
3. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
4. En la pestaña **Actions** verás «Publicar sitio» corriendo. Cuando se ponga verde (1 a 2 minutos), la dirección de la página aparece en Settings → Pages.

## Cada vez que cambies algo

Sube las fotos a su carpeta (**Add file → Upload files**) o edita `contenido.js`, y guarda con **Commit**. En 1 o 2 minutos el sitio se actualiza solo. En cada publicación, GitHub lee las carpetas de `imagenes/` y arma la lista de fotos.

## Verlo en tu computador (opcional)

- **Sin fotos:** abre `index.html` con doble clic.
- **Con fotos:** con Node instalado, corre `node scripts/generar-imagenes.mjs` y abre `index.html`. Ese comando es el mismo que corre GitHub al publicar.

## Colores, letras y animaciones

- **Colores:** al inicio de `assets/css/estilos.css`. Son los del logo: rosa `#EE2B7A`, marrón `#913B2A` y crema `#FFF7F0`.
- **Letras:** Lilita One (títulos), Montserrat (texto) y Yellowtail (frases escritas a mano). Están incluidas en `assets/fonts`, con licencia libre.
- **Animaciones:** respetan la opción «reducir movimiento» del celular o del computador.

## Antes de publicar

- [ ] Foto de ella en `imagenes/foto-de-ella/`
- [ ] Fotos de tortas en sus carpetas, con el mismo tipo de fondo
- [ ] Ella revisa las quotes de los sabores
- [ ] Definir Tardeo y quitar la etiqueta «Borrador»
- [ ] Reseñas reales, con permiso de quien las escribió
- [ ] Confirmar los datos: WhatsApp, «Cali y Jamundí», «4 días de anticipación» y «50% de anticipo»
