/**
 * Fotografías de las portadas. Vienen de Flickr, a través del conjunto Open Images, con licencia
 * Creative Commons Atribución 2.0 (https://creativecommons.org/licenses/by/2.0/). Están recortadas y
 * con el color ajustado. La licencia exige nombrar a quien la tomó: cada portada muestra su crédito.
 */
export type Photo = { src: string; alt: string; author: string; source: string };

export const photos: Record<string, Photo> = {
  escritorio: {
    src: "/fotos/escritorio.jpg",
    alt: "Un escritorio de noche con dos computadores y una lámpara encendida",
    author: "Burgermac",
    source: "https://www.flickr.com/photos/burgermac/2887437661",
  },
  teclado: {
    src: "/fotos/teclado.jpg",
    alt: "Teclado de computador iluminado en azul",
    author: "Leon Brocard",
    source: "https://www.flickr.com/photos/acme/2158077575",
  },
  teclas: {
    src: "/fotos/teclas.jpg",
    alt: "Teclado negro de computador visto desde arriba",
    author: "Ion Todirel",
    source: "https://www.flickr.com/photos/iontodirel/4386765086/",
  },
  terminal: {
    src: "/fotos/terminal.jpg",
    alt: "Computador portátil con una ventana de texto llena de instrucciones",
    author: "mr.rcollins",
    source: "https://www.flickr.com/photos/mr_rcollins/6990021012",
  },
  pantalla: {
    src: "/fotos/pantalla.jpg",
    alt: "Monitor con un documento abierto sobre un escritorio",
    author: "Quentin Meulepas",
    source: "https://www.flickr.com/photos/kwintin/3433411113",
  },
  puesto: {
    src: "/fotos/puesto.jpg",
    alt: "Puesto de trabajo con varias pantallas y teclados",
    author: "Timothy Vollmer",
    source: "https://www.flickr.com/photos/sixteenmilesofstring/2756799158",
  },
  servidores: {
    src: "/fotos/servidores.jpg",
    alt: "Armarios con servidores en un cuarto de equipos",
    author: "PhillyCAM",
    source: "https://www.flickr.com/photos/phillycam/15261378534",
  },
  cables: {
    src: "/fotos/cables.jpg",
    alt: "Cables de red y de conexión enrollados",
    author: "Dom Pates",
    source: "https://www.flickr.com/photos/globalismpictures/3781655017",
  },
  router: {
    src: "/fotos/router.jpg",
    alt: "Luces encendidas de un router doméstico",
    author: "Alan_D",
    source: "https://www.flickr.com/photos/adspackman/962171437",
  },
  placa: {
    src: "/fotos/placa.jpg",
    alt: "Componentes de una placa electrónica",
    author: "Tyler Yeo",
    source: "https://www.flickr.com/photos/tylermyeo/5201095738",
  },
  chip: {
    src: "/fotos/chip.jpg",
    alt: "Circuito integrado sobre una placa verde",
    author: "Thomas Bresson",
    source: "https://www.flickr.com/photos/computerhotline/8366232715/",
  },
  prototipo: {
    src: "/fotos/prototipo.jpg",
    alt: "Computador conectado a un circuito de pruebas",
    author: "opyh",
    source: "https://www.flickr.com/photos/opyh/5327365935",
  },
  publico: {
    src: "/fotos/publico.jpg",
    alt: "Personas en movimiento por un centro comercial",
    author: "David Flores",
    source: "https://www.flickr.com/photos/magdav/2750182758",
  },
  mercado: {
    src: "/fotos/mercado.jpg",
    alt: "Puesto de mercado con verduras y sus precios",
    author: "chee.hong",
    source: "https://www.flickr.com/photos/chleong/10945659334",
  },
  periodico: {
    src: "/fotos/periodico.jpg",
    alt: "Primera página de un periódico antiguo",
    author: "Mosman Library",
    source: "https://www.flickr.com/photos/mosmanlibrary/6811811440",
  },
  microfono: {
    src: "/fotos/microfono.jpg",
    alt: "Micrófono sobre un fondo claro",
    author: "Douglas Heriot",
    source: "https://www.flickr.com/photos/dhdesign/3634470399",
  },
  radio: {
    src: "/fotos/radio.jpg",
    alt: "Micrófono antiguo sobre un fondo rojo",
    author: "mario",
    source: "https://www.flickr.com/photos/64738468@N00/8126543148",
  },
  video: {
    src: "/fotos/video.jpg",
    alt: "Cámara de video con micrófono sobre un trípode",
    author: "Phil Campbell",
    source: "https://www.flickr.com/photos/clanlife/247353541",
  },
  videocamara: {
    src: "/fotos/videocamara.jpg",
    alt: "Cámara de video profesional vista de lado",
    author: "Remko van Dokkum",
    source: "https://www.flickr.com/photos/remkovandokkum/184689859",
  },
  lente: {
    src: "/fotos/lente.jpg",
    alt: "Lente de una cámara fotográfica",
    author: "WEi WEi",
    source: "https://www.flickr.com/photos/ulift/11451392713",
  },
  celular: {
    src: "/fotos/celular.jpg",
    alt: "Teléfono celular apoyado sobre un teclado",
    author: "Enrique Dans",
    source: "https://www.flickr.com/photos/edans/8261427175",
  },
  "celular-web": {
    src: "/fotos/celular-web.jpg",
    alt: "Página web abierta en un teléfono",
    author: "Charm2010",
    source: "https://www.flickr.com/photos/46326024@N06/4254007709",
  },
  aplicaciones: {
    src: "/fotos/aplicaciones.jpg",
    alt: "Teléfono con los íconos de sus aplicaciones",
    author: "kouji OOTA",
    source: "https://www.flickr.com/photos/k_oota/19626315371",
  },
  cerraduras: {
    src: "/fotos/cerraduras.jpg",
    alt: "Candados abiertos que muestran su mecanismo interior",
    author: "Robbie Sproule",
    source: "https://www.flickr.com/photos/robbie1/19155420584",
  },
  candado: {
    src: "/fotos/candado.jpg",
    alt: "Candado cerrado en una puerta de madera",
    author: "Lin Mei",
    source: "https://www.flickr.com/photos/leomei/3084053170/",
  },
  cadena: {
    src: "/fotos/cadena.jpg",
    alt: "Varios candados unidos en una cadena",
    author: "Clarence Leung",
    source: "https://www.flickr.com/photos/clarle/11899012923",
  },
  calculadora: {
    src: "/fotos/calculadora.jpg",
    alt: "Teclas de una calculadora",
    author: "Horia Varlan",
    source: "https://www.flickr.com/photos/horiavarlan/4273218725",
  },
  cuentas: {
    src: "/fotos/cuentas.jpg",
    alt: "Cuaderno con cifras escritas a mano y un bolígrafo",
    author: "Morag Riddell",
    source: "https://www.flickr.com/photos/morag_riddell/8445664613",
  },
  calendario: {
    src: "/fotos/calendario.jpg",
    alt: "Tablero con un calendario de actividades",
    author: "Matthew Langham",
    source: "https://www.flickr.com/photos/silent-penguin/232394",
  },
  pizarra: {
    src: "/fotos/pizarra.jpg",
    alt: "Tablero blanco con listas y esquemas de trabajo",
    author: "Tristan Ferne",
    source: "https://www.flickr.com/photos/tristanf/2235115812",
  },
  "linea-tiempo": {
    src: "/fotos/linea-tiempo.jpg",
    alt: "Tablero con una línea de tiempo dibujada a mano",
    author: "Juhan Sonin",
    source: "https://www.flickr.com/photos/juhansonin/3098197694",
  },
  lapices: {
    src: "/fotos/lapices.jpg",
    alt: "Lápices de colores sobre un dibujo",
    author: "Geoff Penaluna",
    source: "https://www.flickr.com/photos/36199303@N04/3797338897",
  },
  lapiz: {
    src: "/fotos/lapiz.jpg",
    alt: "Punta de un lápiz verde vista de cerca",
    author: "Barney Moss",
    source: "https://www.flickr.com/photos/barneymoss/13972551511",
  },
  colores: {
    src: "/fotos/colores.jpg",
    alt: "Fila de crayones de colores",
    author: "chrismetcalfTV",
    source: "https://www.flickr.com/photos/laffy4k/404319562",
  },
  plano: {
    src: "/fotos/plano.jpg",
    alt: "Plano de un edificio por pisos",
    author: "robertosotoarranz",
    source: "https://www.flickr.com/photos/39864009@N05/8020997872",
  },
  fachada: {
    src: "/fotos/fachada.jpg",
    alt: "Dibujo técnico de la fachada de un edificio",
    author: "Henry de Saussure Copeland",
    source: "https://www.flickr.com/photos/hdescopeland/4923392735",
  },
  robot: {
    src: "/fotos/robot.jpg",
    alt: "Robot humanoide con ojos iluminados",
    author: "Sasha Taylor",
    source: "https://www.flickr.com/photos/sashataylor/16954604932",
  },
  archivo: {
    src: "/fotos/archivo.jpg",
    alt: "Cajón de un archivador lleno de fichas",
    author: "University of Illinois Library",
    source: "https://www.flickr.com/photos/illinoislibrary/8421496424",
  },
  biblioteca: {
    src: "/fotos/biblioteca.jpg",
    alt: "Pasillo de una librería con secciones por letra",
    author: "Iván Santiesteban",
    source: "https://www.flickr.com/photos/cambalache/2526638388",
  },
  aula: {
    src: "/fotos/aula.jpg",
    alt: "Salón de clases vacío con mesas de madera",
    author: "Stefan Schubert",
    source: "https://www.flickr.com/photos/baltasar89/17188305132",
  },
  "maquina-escribir": {
    src: "/fotos/maquina-escribir.jpg",
    alt: "Máquina de escribir antigua sobre una mesa roja",
    author: "Ben Sutherland",
    source: "https://www.flickr.com/photos/bensutherland/3630669188",
  },
  postes: {
    src: "/fotos/postes.jpg",
    alt: "Poste con cables y una señal de calle",
    author: "Eugene Kim",
    source: "https://www.flickr.com/photos/eekim/5147484077",
  },
  fibra: {
    src: "/fotos/fibra.jpg",
    alt: "Cable abierto que muestra decenas de hilos de colores",
    author: "Paul Williamson",
    source: "https://www.flickr.com/photos/mustbeart/6622321103",
  },
  memoria: {
    src: "/fotos/memoria.jpg",
    alt: "Módulos de memoria de computador",
    author: "Peter Smith",
    source: "https://www.flickr.com/photos/purpaboo/5699155246",
  },
  respaldo: {
    src: "/fotos/respaldo.jpg",
    alt: "Memorias USB y cables sobre una mesa",
    author: "Daniel Oines",
    source: "https://www.flickr.com/photos/dno1967b/19699674348",
  },
  mapa: {
    src: "/fotos/mapa.jpg",
    alt: "Pantalla de un navegador con un mapa y una ruta",
    author: "Seamus Walsh",
    source: "https://www.flickr.com/photos/seamus_walsh/3218259385",
  },
  globo: {
    src: "/fotos/globo.jpg",
    alt: "Globo terráqueo en una sala de estudio",
    author: "University of Illinois Library",
    source: "https://www.flickr.com/photos/illinoislibrary/14654383392",
  },
  cafe: {
    src: "/fotos/cafe.jpg",
    alt: "Taza de café junto a un computador",
    author: "Atsushi Tadokoro",
    source: "https://www.flickr.com/photos/tadokoro/10465735545",
  },
  monitor: {
    src: "/fotos/monitor.jpg",
    alt: "Escritorio oscuro con un monitor grande encendido",
    author: "Simbe90",
    source: "https://www.flickr.com/photos/simbe/3389795020",
  },
};

export const photoCredit = (photo: Photo) =>
  `Foto: ${photo.author} / Flickr, CC BY 2.0, modificada`;
