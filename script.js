
/* =========================================
   CHUNK CLUB - JAVASCRIPT
========================================= */


/* =========================================
   INFORMACIÓN DE LAS SEIS COOKIES
========================================= */

const cookies = {

  clasica: {
    nombre: "CLASSIC CHUNK",
    foto: "classic chunk.jpg",

    descripcion:
      "Una cookie de vainilla suave y dorada, " +
      "cargada de grandes trozos de chocolate " +
      "y terminada con un toque de sal marina.",

    ingredientes: [
      "vainilla.jpg",
      "choconegro.jpg",
      "chocolateblanco.jpg",
      "saldemar.jpg"
    ]
  },


  oreo: {
    nombre: "OREO CHUNK",
    foto: "OREO CHUNK.jpg",

    descripcion:
      "Una cookie de vainilla, cargada con " +
      "trozos de Oreo y chocolate blanco y " +
      "de leche, terminada con un toque " +
      "de sal marina.",

    ingredientes: [
      "oreo.jpg",
      "vainilla.jpg",
      "chocolateblanco.jpg",
      "chocoleche.jpg"
    ]
  },


  red: {
    nombre: "RED VELVET",
    foto: "RED VELVET.jpg",

    descripcion:
      "Una suave cookie Red Velvet de cacao, " +
      "con trozos de chocolate blanco y " +
      "un irresistible corazón cremoso.",

    ingredientes: [
      "cacao.jpg",
      "chocolateblanco.jpg",
      "vainilla.jpg",
      "saldemar.jpg"
    ]
  },


  manjar: {
    nombre: "MANJAR CHUNK",
    foto: "manjar.jpg",

    descripcion:
      "Una cookie dorada y suave por dentro, " +
      "con un corazón de manjar y un " +
      "irresistible toque de caramelo.",

    ingredientes: [
      "CARAMELO.jpg",
      "vainilla.jpg",
      "NUECES.jpg",
      "saldemar.jpg"
    ]
  },


  proteina: {
    nombre: "PROTE CHUNK",
    foto: "PROTE.jpg",

    descripcion:
      "Galleta artesanal de cacao, con " +
      "abundante chocolate semiamargo, " +
      "un cremoso corazón de mantequilla " +
      "de maní y un toque final de nueces, " +
      "canela y sal marina.",

    ingredientes: [
      "mantequilla de mani.jpg",
      "choconegro.jpg",
      "NUECES.jpg",
      "CANELA.jpg"
    ]
  },


  vegana: {
    nombre: "VEGAN CHUNK",
    foto: "VEGANA.jpg",

    descripcion:
      "Galleta artesanal de vainilla, " +
      "canela y plátano, cargada de grandes " +
      "trozos de chocolate semiamargo y " +
      "terminada con un toque de sal marina.",

    ingredientes: [
      "vainilla.jpg",
      "CANELA.jpg",
      "choconegro.jpg",
      "saldemar.jpg"
    ]
  }

};


/* =========================================
   ELEMENTOS DEL MENÚ HAMBURGUESA
========================================= */

const boton = document.getElementById("boton-menu");

const menu = document.getElementById("menu-movil");


/* =========================================
   CERRAR MENÚ HAMBURGUESA
========================================= */

function cerrarMenu() {

  if (!menu || !boton) {
    return;
  }

  menu.classList.remove("abierto");

  boton.setAttribute(
    "aria-expanded",
    "false"
  );

  boton.setAttribute(
    "aria-label",
    "Abrir menú"
  );

}


/* =========================================
   ABRIR Y CERRAR MENÚ AL HACER CLIC
========================================= */

if (boton && menu) {

  boton.addEventListener("click", function () {

    const abierto = menu.classList.toggle("abierto");

    boton.setAttribute(
      "aria-expanded",
      String(abierto)
    );

    boton.setAttribute(
      "aria-label",
      abierto ? "Cerrar menú" : "Abrir menú"
    );

  });


  /* CERRAR MENÚ AL ELEGIR UNA SECCIÓN */

  menu.querySelectorAll("a").forEach(function (enlace) {

    enlace.addEventListener("click", cerrarMenu);

  });

}


/* =========================================
   CERRAR MENÚ AL AGRANDAR LA VENTANA
========================================= */

window.addEventListener("resize", function () {

  if (window.innerWidth > 700) {
    cerrarMenu();
  }

});


/* =========================================
   CERRAR MENÚ CON TECLA ESCAPE
========================================= */

window.addEventListener("keydown", function (evento) {

  if (evento.key === "Escape") {
    cerrarMenu();
  }

});


/* =========================================
   RUTA DE LAS IMÁGENES
========================================= */

function rutaImagen(nombre) {

  return "images/" + encodeURIComponent(nombre);

}


/* =========================================
   MOSTRAR LA FICHA DE UNA COOKIE
========================================= */

function mostrarCookie(id) {

  const cookie = cookies[id];

  if (!cookie) {
    return false;
  }


  /* NOMBRE DE LA COOKIE */

  const nombre = document.getElementById(
    "detalle-nombre"
  );

  if (nombre) {
    nombre.textContent = cookie.nombre;
  }


  /* FOTOGRAFÍA PRINCIPAL */

  const foto = document.getElementById(
    "detalle-foto"
  );

  if (foto) {

    foto.src = rutaImagen(cookie.foto);

    foto.alt = "Fotografía de " + cookie.nombre;

  }


  /* DESCRIPCIÓN */

  const descripcion = document.getElementById(
    "detalle-descripcion"
  );

  if (descripcion) {
    descripcion.textContent = cookie.descripcion;
  }


  /* FOTOGRAFÍAS DE INGREDIENTES */

  const contenedor = document.getElementById(
    "detalle-ingredientes"
  );

  if (contenedor) {

    contenedor.replaceChildren();

    cookie.ingredientes.forEach(function (archivo) {

      const imagen = document.createElement("img");

      imagen.src = rutaImagen(archivo);

      imagen.alt = archivo
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]/g, " ");

      imagen.loading = "lazy";

      contenedor.appendChild(imagen);

    });

  }

  return true;

}


/* =========================================
   NAVEGACIÓN ENTRE LAS PÁGINAS
========================================= */

function navegar() {

  let ruta;

  try {

    ruta = decodeURIComponent(
      window.location.hash.substring(1) || "inicio"
    );

  } catch (error) {

    ruta = "inicio";

  }


  const partes = ruta.split("/");

  const pagina = partes[0];

  const id = partes[1];

  let destino = "inicio";


  /* PÁGINAS PRINCIPALES */

  const paginasValidas = [
    "inicio",
    "nosotros",
    "packs",
    "contacto"
  ];


  /* COMPROBAR LA PÁGINA SOLICITADA */

  if (paginasValidas.includes(pagina)) {

    destino = pagina;

  }


  /* FICHAS INDIVIDUALES DE COOKIES */

  else if (pagina === "cookie" && cookies[id]) {

    const fichaCorrecta = mostrarCookie(id);

    if (fichaCorrecta) {
      destino = "detalle";
    }

  }


  /* MOSTRAR SOLAMENTE LA PÁGINA ELEGIDA */

  document.querySelectorAll(".pantalla").forEach(
    function (pantalla) {

      pantalla.classList.toggle(
        "activa",
        pantalla.id === destino
      );

    }
  );


  /* CERRAR EL MENÚ HAMBURGUESA */

  cerrarMenu();


  /* VOLVER AL PRINCIPIO */

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });


  /* ACTUALIZAR EL TÍTULO DEL NAVEGADOR */

  let titulo = "Cookies";


  if (destino === "nosotros") {

    titulo = "Nosotros";

  } else if (destino === "packs") {

    titulo = "Nuestros Packs";

  } else if (destino === "contacto") {

    titulo = "Contacto";

  } else if (destino === "detalle" && cookies[id]) {

    titulo = cookies[id].nombre;

  }


  document.title = titulo + " | CHUNK CLUB";


  /* CONTROLAR EL VIDEO SEGÚN LA PÁGINA */

  controlarVideo(destino);

}


/* =========================================
   DETECTAR CAMBIOS DE PÁGINA
========================================= */

window.addEventListener(
  "hashchange",
  navegar
);


/* =========================================
   VIDEO DE INICIO
========================================= */

const video = document.getElementById("video-inicio");


/* CONFIGURACIÓN DEL VIDEO */

if (video) {

  video.muted = true;

  video.defaultMuted = true;

  video.playsInline = true;

  video.loop = true;

}


/* REPRODUCIR SOLAMENTE EN INICIO */

function controlarVideo(pagina) {

  if (!video) {
    return;
  }

  if (pagina === "inicio") {

    const reproduccion = video.play();

    if (
      reproduccion &&
      typeof reproduccion.catch === "function"
    ) {

      reproduccion.catch(function () {

        /* Si el navegador bloquea la reproducción,
           se mantiene visible la imagen de portada. */

      });

    }

  } else {

    video.pause();

  }

}


/* =========================================
   MOSTRAR LA PÁGINA AL CARGAR
========================================= */

navegar();
