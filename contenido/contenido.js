/* ============================================================
   ============================================================ */

window.CONTENIDO = {

  /* ---------- Datos generales ---------- */
  sitio: {
    nombre: "Filomena Artesana",
    whatsappNumero: "573164813541",          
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
    saboresTexto: "Algunos de nuestros sabores. Toca uno para saborearlo con los ojos.",
    // Cuáles sabores y rellenos se ven en el Inicio (escribe los nombres tal cual están en las listas de abajo).
    saboresInicio: ["Chocolate", "Red Velvet", "Vainilla", "Zanahoria", "Cookies and Cream", "Naranja"],
    rellenosTitulo: "Y rellenos para sorprender por dentro",
    rellenosInicio: ["Arequipe", "Nutella", "Crema de limón", "Frutos rojos"],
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
      { nombre: "Torta envinada", quote: "Vino, frutas y paciencia.", nota: "La torta negra de siempre.", fondo: "#6E1F3B", tinta: "#FFF7F0", motivo: "uvas" },
      { nombre: "Zanahoria", quote: "Húmeda, especiada y con sabor a casa.", fondo: "#D9622B", tinta: "#FFF7F0", motivo: "zanahoria" },
      { nombre: "Red Velvet", quote: "Terciopelo rojo con corazón de crema.", fondo: "#A4162F", tinta: "#FFF7F0", motivo: "corazon" },
      { nombre: "Cookies and Cream", quote: "Galleta, crema y un antojo que no se va.", fondo: "#3A3A42", tinta: "#FFF7F0", motivo: "galleta" },
      { nombre: "Banano", quote: "Maduro, dulce y de los de casa.", fondo: "#F6D84C", tinta: "#3C231E", motivo: "banano" },
      { nombre: "Coco Limón", quote: "Frescura de coco con un guiño de limón.", fondo: "#C9E265", tinta: "#3C231E", motivo: "limon" },
      { nombre: "Vainilla con arándanos", quote: "Vainilla suave con un toque de fruta.", fondo: "#4C58A6", tinta: "#FFF7F0", motivo: "arandanos" }
    ]
  },

  /* ---------- Rellenos (aparecen al final de la página Sabores) ----------
     Para agregar uno: copia una línea, cambia el nombre y los colores.
     "opciones" es opcional: sirve para mostrar variantes dentro de un relleno. */
  rellenos: {
    titulo: "Rellenos",
    subtitulo: "para sorprender por dentro",
    texto: "Escoge el relleno que va entre las capas de tu torta.",
    lista: [
      { nombre: "Arequipe", fondo: "#C98A3C", tinta: "#3C231E" },
      { nombre: "Nutella", fondo: "#5A3320", tinta: "#FFF7F0" },
      { nombre: "Chocolate", fondo: "#3B1F18", tinta: "#FFF7F0" },
      { nombre: "Crema de limón", fondo: "#FBF1C2", tinta: "#3C231E" },
      { nombre: "Limón", fondo: "#F2E04A", tinta: "#3C231E" },
      { nombre: "Frutos rojos", fondo: "#C0305A", tinta: "#FFF7F0", opcionesEtiqueta: "Mermelada de", opciones: ["Fresa", "Mora", "Arándanos"] }
    ],
    mas: "Pregunta por más",
    masTexto: "Podemos tener otros rellenos. Escríbenos y te contamos.",
    mensajeMas: "¡Hola Filomena Artesana! Quisiera saber qué otros rellenos tienen."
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
    mostrarOpciones: false,   // las tarjetas «Borrador» quedan escondidas hasta que ella defina la idea (pon true para mostrarlas)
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
      "Lleva el nombre de nuestra bisabuela, famosa por las recetas que hacía para la familia. De ella heredamos el amor por la cocina y esa sazón que hace que todo sepa a casa.",
      "Hoy seguimos esa tradición con el mismo cuidado: desde postres artesanales hasta tortas personalizadas que se convierten en el centro de tu celebración."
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
  . */
  resenas: {
    titulo: "Reseñas",
    subtitulo: "lo que dicen de nosotros",
    texto: "Mensajes de quienes ya celebraron con una torta de Filomena.",
    // «Directo desde WhatsApp»: las capturas de mensajes están apagadas por ahora.
    // Si luego quieres subir capturas, cambia a true y pon las imágenes en imagenes/resenas/capturas-de-mensajes.
    mostrarCapturas: false,
    capturasTitulo: "Directo desde WhatsApp",
    lista: [
      { texto: "Fue el éxito de la reunión y no quedó ni una migaja.", nombre: "Orfa Lasso", detalle: "Torta para tardear" },
      // { texto: "Aquí va lo que dijo la persona.", nombre: "Nombre", detalle: "Torta de 9 años" },
    ]
  }
};
