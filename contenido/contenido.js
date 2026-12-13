/* ============================================================
   CONTENIDO DEL SITIO  -  Filomena Artesana
   Aquí están todos los textos que puedes cambiar sin tocar el diseño.
   Reglas para no dañar nada:
   - Cambia solo lo que está entre comillas "así".
   - No borres las comas ni las llaves { } [ ].
   - Si necesitas unas comillas dentro de un texto, usa «estas» o 'estas'.
   Las FOTOS no se ponen aquí: van en las carpetas de /imagenes (ver LEEME.md).
   ============================================================ */

window.CONTENIDO = {

  /* ---------- Datos generales ---------- */
  sitio: {
    nombre: "Filomena Artesana",
    whatsappNumero: "573164813541",          // con código de país, sin + ni espacios
    whatsappVisible: "316 481 3541",
    whatsappMensaje: "¡Hola Filomena Artesana! Quisiera cotizar una torta.",
    instagram: "filomenartesana",
    ciudad: "Cali, Colombia",
    zonaEntrega: "Cali y Jamundí",
    anios: "18 años creando celebraciones",
    anticipacion: "4 días",
    anticipo: "50%"
  },

  /* ---------- Inicio ---------- */
  inicio: {
    frase: "Tortas personalizadas, horneadas una a una con amor.",
    cinta: ["Hecho a mano", "Solo por encargo", "Entrega a domicilio", "18 años creando celebraciones"],
    destacadasTitulo: "Algunas de nuestras tortas",
    saboresTitulo: "Los sabores de la casa",
    saboresTexto: "Seis sabores para elegir. Toca uno para saborearlo con los ojos.",
    comoPedirTitulo: "Cómo pedir tu torta",
    pasos: [
      { titulo: "Escríbenos por WhatsApp", texto: "Cuéntanos la fecha de tu celebración." },
      { titulo: "Cuéntanos tu idea", texto: "Envíanos una foto de referencia, el tamaño y el sabor que quieres." },
      { titulo: "Aparta tu fecha", texto: "Pide con 4 días de anticipación y aparta con el 50% de anticipo. Entregamos en Cali y Jamundí." }
    ],
    cierreTitulo: "¿Tienes una celebración en camino?",
    cierreTexto: "Cuéntanos la fecha y tu idea. Nosotros nos encargamos del resto."
  },

  /* ---------- Tortas ---------- */
  tortas: {
    titulo: "Tortas",
    subtitulo: "hechas una a una",
    texto: "Cada torta se diseña y se hornea por encargo, solo para tu celebración. Mira algunas de las que ya salieron de nuestra cocina."
  },

  /* ---------- Sabores ----------
     Para agregar un sabor, copia un bloque { ... } completo y cambia sus datos.
     motivo: dibujo decorativo. Opciones: "cacao", "naranja", "amapola", "vainilla", "remolino", "uvas"
     fondo: color de la tarjeta.   tinta: color del texto.   */
  sabores: {
    titulo: "Sabores",
    subtitulo: "para saborear con los ojos",
    texto: "Estos son los sabores de la casa. Cada uno se puede combinar con el diseño que imagines.",
    lista: [
      { nombre: "Chocolate", quote: "Intenso, húmedo y sin pedir permiso.", fondo: "#4A2820", tinta: "#FFF7F0", motivo: "cacao" },
      { nombre: "Naranja", quote: "Cáscara, jugo y un poquito de sol.", fondo: "#F7A531", tinta: "#3C231E", motivo: "naranja" },
      { nombre: "Naranja con amapola", quote: "Cítrico, con un crujido discreto.", fondo: "#EF7F22", tinta: "#3C231E", motivo: "amapola" },
      { nombre: "Vainilla", quote: "Suave como un domingo en casa.", fondo: "#F4DFA8", tinta: "#3C231E", motivo: "vainilla" },
      { nombre: "Vainilla con chocolate", quote: "Para quien no quiere escoger.", fondo: "#EBD09A", tinta: "#3C231E", motivo: "remolino" },
      { nombre: "Torta envinada", quote: "Vino, frutas y paciencia.", nota: "La torta negra de siempre.", fondo: "#6E1F3B", tinta: "#FFF7F0", motivo: "uvas" }
    ]
  },

  /* ---------- Tardeo ----------
     estado: "proximamente" o "disponible"
     opcionesBorrador: mientras sea true, las tarjetas muestran la etiqueta «Borrador».
                       Cuando ella defina la idea, cambia los textos y pon false.
     mostrarOpciones: false para esconder las tarjetas por completo. */
  tardeo: {
    estado: "proximamente",
    titulo: "Tardeo",
    subtitulo: "algo dulce para la tarde",
    resumen: "Una forma nueva de disfrutar nuestros postres sin esperar a una celebración, directo a tu puerta.",
    detalle: "Estamos preparando algo especial para las tardes. Muy pronto te contamos.",
    mostrarOpciones: true,
    opcionesTitulo: "Lo que estamos preparando",
    opcionesBorrador: true,
    opciones: [
      { titulo: "Para uno", texto: "Una torta pequeña para ti." },
      { titulo: "Para dos", texto: "Algo dulce para compartir en la tarde." },
      { titulo: "Para la mesa", texto: "Varios antojos en una sola caja." }
    ]
  },

  /* ---------- Nosotros ---------- */
  nosotros: {
    titulo: "Nuestra historia",
    subtitulo: "una receta de familia",
    parrafos: [
      "Filomena Artesana es una repostería de Cali que nació del amor de una familia por reunirse alrededor de un buen postre.",
      "Lleva el nombre de nuestra bisabuela, famosa por las tortas que hacía para la familia. De ella heredamos el amor por la cocina y ese sazón que hace que todo sepa a casa.",
      "Hoy seguimos esa tradición con el mismo cuidado: desde recetas clásicas de casa hasta tortas personalizadas que se convierten en el centro de tu celebración."
    ],
    frase: "Nació en casa y sigue en casa.",
    datos: [
      { titulo: "18 años", texto: "creando celebraciones." },
      { titulo: "Una a una", texto: "cada torta se hace por encargo, solo para ti." },
      { titulo: "Hecho en casa", texto: "sin tienda física y sin producción en serie." },
      { titulo: "A domicilio", texto: "entregamos en Cali y Jamundí." }
    ]
  },

  /* ---------- Reseñas ----------
     Agrega una por una, copiando el bloque { ... } y separándolo con coma.
     texto: lo que dijo la persona (sin comillas, el sitio las pone).
     nombre: cómo quiere aparecer.   detalle: la ocasión, por ejemplo "Torta de 9 años".
     Pide permiso antes de publicar el nombre de una persona.
     Mientras la lista esté vacía, la página muestra espacios de ejemplo. */
  resenas: {
    titulo: "Reseñas",
    subtitulo: "lo que dicen de nosotros",
    texto: "Mensajes de quienes ya celebraron con una torta de Filomena.",
    capturasTitulo: "Directo desde WhatsApp",
    lista: [
      { texto: "Fue el éxito de la reunión y no quedó ni una migaja.", nombre: "Orfa Lasso", detalle: "Torta para tardear" },
      // { texto: "Aquí va lo que dijo la persona.", nombre: "Nombre", detalle: "Torta de 9 años" },
    ]
  }
};
