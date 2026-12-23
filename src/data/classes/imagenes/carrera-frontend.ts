// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-frontend.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Navegadores y servidores": {
    src: "/material/carrera-frontend/navegadores-y-servidores.svg",
    title: "La pregunta y la respuesta",
    note: "El primer número del código orienta: 2 salió bien, 4 fue el pedido, 5 fue el servidor.",
    alt: "Código comentado, Una conversación HTTP. GET /cursos HTTP/1.1: Método y dirección. Host: ejemplo.co: Cabecera: a qué sitio. Accept: text/html. HTTP/1.1 200 OK: Código de estado. Content-Type: text/html: Qué tipo de contenido llega. <h1>Cursos</h1>: El motor de renderizado lo dibuja",
  },
  CSS: {
    src: "/material/carrera-frontend/css.svg",
    title: "Las partes de una regla",
    note: "rem depende del tamaño de letra que eligió la persona: respeta su preferencia.",
    alt: "Código comentado, estilos.css. .tarjeta {: Selector: a quién. padding: 1rem;: Espacio por dentro. border: 1px solid #ccc;: Propiedad: valor. margin: 0 0 2rem;: Espacio por fuera. color: #222;: Lo heredan los textos de adentro. }",
  },
  Selectores: {
    src: "/material/carrera-frontend/selectores.svg",
    title: "Gana el más específico",
    note: "Si terminas usando !important, casi siempre hay un selector demasiado fuerte antes.",
    alt: 'Código comentado, ¿De qué color queda el botón? <button id="pagar" class="boton">Pagar</button>. button { color: black; }: 0,0,1: una etiqueta. .boton { color: blue; }: 0,1,0: una clase. .boton:hover { color: teal; }: 0,2,0: clase y pseudoclase. #pagar { color: red; }: 1,0,0: gana, queda rojo',
  },
  Flexbox: {
    src: "/material/carrera-frontend/flexbox.svg",
    title: "Dos ejes que cambian de lugar",
    note: "justify-content trabaja sobre el eje principal y align-items sobre el transversal.",
    alt: "Dos versiones lado a lado, flex-direction: row, flex-direction: column. Logo, Cursos, Entrar. Eje principal: de izquierda a derecha →. Eje transversal: de arriba abajo ↓. Logo. Cursos. Entrar. Eje principal: de arriba abajo ↓. Eje transversal: de izquierda a derecha →",
  },
  Grid: {
    src: "/material/carrera-frontend/grid.svg",
    title: "Filas y columnas a la vez",
    note: "fr reparte el espacio que sobra: 2fr recibe el doble que 1fr.",
    alt: "Hoja de cálculo, .galeria, grid-template-columns: 1fr 2fr 1fr. 1fr, 2fr (el doble de ancho que las otras), 1fr. menú, contenido, avisos. menú, contenido, avisos. Una pista es una fila o una columna completa. minmax(12rem, 1fr) evita que una columna quede demasiado angosta.",
  },
  "Responsive Design": {
    src: "/material/carrera-frontend/responsive-design.svg",
    title: "Primero el celular, después lo demás",
    note: "Los puntos de quiebre se ponen donde el diseño se rompe, no según una marca de celular.",
    alt: "Dos versiones lado a lado, Celular (base), Desde 48rem. Cursos. Tarjeta 1. Tarjeta 2. Una columna, sin media query. Cursos. Inicio, Cursos, Entrar. Tarjeta 1 · Tarjeta 2 · Tarjeta 3. @media (min-width: 48rem)",
  },
  Bootstrap: {
    src: "/material/carrera-frontend/bootstrap.svg",
    title: "Las doce columnas",
    note: "Cada fila suma doce. col-md-4 significa: cuatro de doce desde pantallas medianas.",
    alt: 'Hoja de cálculo, <div class="row"> con doce columnas. Clase, Celular, Desde md, Caben por fila. col-12, 12 de 12, 12 de 12, 1. col-12 col-md-6, 12 de 12, 6 de 12, 2. col-12 col-md-4, 12 de 12, 4 de 12, 3. Sin una clase más grande, el tamaño del celular se mantiene hacia arriba.',
  },
  Sass: {
    src: "/material/carrera-frontend/sass.svg",
    title: "De varios parciales a un solo CSS",
    note: "El navegador no entiende Sass: solo recibe el CSS compilado.",
    alt: "Esquema de conexiones. _colores.scss lleva a main.scss (@use). _botones.scss lleva a main.scss (@use). main.scss lleva a main.css (compilar)",
  },
  "Modelo de caja": {
    src: "/material/carrera-frontend/modelo-de-caja.svg",
    title: "Las cuatro cajas de un elemento",
    note: "Con box-sizing: border-box, el ancho que escribes incluye relleno y borde.",
    alt: "Cajas una dentro de otra. margin: Separa de los vecinos. No tiene color. border: El contorno. padding: Aire por dentro. Lleva el color de fondo. contenido: El texto o la imagen",
  },
};

export default imagenes;
