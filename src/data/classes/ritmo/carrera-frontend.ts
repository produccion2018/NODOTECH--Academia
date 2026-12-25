import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Navegadores y servidores": {
    uses: [
      ["Una biblioteca", "Tú pides el libro y otra persona lo busca en el depósito."],
      ["Un traductor", "El navegador convierte código en algo que puedes ver."],
      ["Un semáforo de respuestas", "200 salió bien, 404 no existe, 500 falló por dentro."],
    ],
    think: [
      [
        "Un formulario de registro, ¿se envía con GET o con POST?",
        "Con POST. GET pone los datos en la dirección, donde quedan en el historial y en los registros.",
      ],
      [
        "Una imagen no carga y en la pestaña Red aparece en rojo con 404. ¿Qué haces?",
        "Revisa la ruta del archivo. El servidor contestó, pero en ese lugar no hay nada con ese nombre.",
      ],
    ],
  },
  CSS: {
    uses: [
      ["La ropa", "La persona es la misma; cambia cómo se ve."],
      ["Pintar una casa", "Con una sola instrucción cambias todas las paredes."],
      ["Una carta de colores", "Le pones nombre al tono y lo usas en todas partes."],
    ],
    think: [
      [
        "¿De qué color quedan los párrafos?",
        "Azules. Las dos reglas pesan lo mismo, así que gana la última.",
        "p { color: green; }\np { color: blue; }",
      ],
      [
        "Usas el mismo dorado en 30 lugares y hay que cambiarlo. ¿Cómo lo haces una sola vez?",
        "Con una variable, por ejemplo `--marca`. Cambias su valor y se actualizan los 30.",
      ],
    ],
  },
  Selectores: {
    uses: [
      ["Llamar en un salón", "«Todos», «los de azul» o «Laura, la de la última fila»."],
      ["Una dirección completa", "Mientras más exacta, a menos casas aplica."],
      ["Dos órdenes a la vez", "Obedeces la de quien tiene más autoridad."],
    ],
    think: [
      [
        "¿A cuáles enlaces afecta esta regla?",
        "Solo a los que están dentro de un `nav`. Los demás enlaces de la página siguen igual.",
        "nav a {\n  color: white;\n}",
      ],
      [
        "Tu regla con una clase no cambia nada y otra con `id` sí. ¿Por qué?",
        "Porque un `id` pesa más que una clase. En lugar de subir el peso, simplifica la otra regla.",
      ],
    ],
  },
  Flexbox: {
    uses: [
      ["Libros en un estante", "Uno al lado del otro, y decides cómo repartir el espacio."],
      ["Colgar cuadros", "Los alineas por el centro, no por el borde."],
      ["Una fila de carros", "Si no caben, pasan a la siguiente."],
    ],
    think: [
      [
        "¿Cómo quedan los tres botones?",
        "En fila, con el primero y el último en los extremos y el del medio en el centro.",
        ".barra {\n  display: flex;\n  justify-content: space-between;\n}",
      ],
      [
        "Pones `align-items: center` y no se centra de arriba abajo. ¿Qué revisas?",
        "El alto del contenedor. Si mide lo mismo que sus elementos, no hay espacio en el cual centrar.",
      ],
    ],
  },
  Grid: {
    uses: [
      ["Un tablero de ajedrez", "Filas y columnas a la vez."],
      ["El plano de un periódico", "La noticia grande ocupa dos columnas."],
      ["Repartir una torta", "Una parte para ti y dos para la visita: `1fr 2fr`."],
    ],
    think: [
      [
        "El contenedor mide 900 px. ¿Cuánto mide cada columna?",
        "La primera, 300 px, y la segunda, 600 px. Son tres partes: una y dos.",
        ".pagina {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n}",
      ],
      [
        "Necesitas poner tres íconos en una sola línea. ¿Grid o Flexbox?",
        "Flexbox basta, porque trabaja en una dirección. Grid ayuda cuando controlas filas y columnas.",
      ],
    ],
  },
  "Responsive Design": {
    uses: [
      ["El agua", "Toma la forma del vaso donde la pones."],
      ["Una maleta de mano", "Llevas lo importante primero y agregas si hay espacio."],
      ["Un periódico doblado", "Lo lees por partes cuando vas en el bus."],
    ],
    think: [
      [
        "¿De qué ancho en adelante hay dos columnas?",
        "Desde 768 px. En pantallas más angostas queda una sola, que es lo que conviene en el celular.",
        ".lista { display: grid; }\n@media (min-width: 768px) {\n  .lista { grid-template-columns: 1fr 1fr; }\n}",
      ],
      [
        "En el celular la página se ve diminuta, como de escritorio. ¿Qué falta?",
        "La etiqueta `meta` de `viewport`. Sin ella, el celular finge tener una pantalla ancha.",
      ],
    ],
  },
  Bootstrap: {
    uses: [
      ["Un kit de muebles", "Trae las piezas listas y tú decides cómo armarlas."],
      ["Una casa prefabricada", "Rápida, pero parecida a la del vecino."],
      ["Doce porciones", "Las repartes: 6 y 6, o 4, 4 y 4."],
    ],
    think: [
      [
        "¿Cuánto ocupa cada parte en una pantalla mediana?",
        "Un tercio y dos tercios, porque 4 y 8 suman 12. En el celular van una debajo de otra.",
        '<div class="row">\n  <div class="col-md-4">Menú</div>\n  <div class="col-md-8">Texto</div>\n</div>',
      ],
      [
        "Tu sitio se ve igual a otros cien. ¿Qué cambias primero?",
        "Los colores, la letra y los espacios de la marca, desde las variables. No hace falta escribir todo de nuevo.",
      ],
    ],
  },
  Sass: {
    uses: [
      ["Una receta base", "La masa sirve para pan, pizza y empanadas."],
      ["Un libro por capítulos", "Cada tema en su archivo y todos juntos al final."],
      ["Un borrador y su copia en limpio", "Escribes en `.scss`; el navegador recibe `.css`."],
    ],
    think: [
      [
        "¿El navegador puede leer directamente este archivo `.scss`?",
        "No. Primero hay que compilarlo. El navegador recibe el CSS con el color ya escrito.",
        "$marca: #0d7a70;\n\n.boton {\n  background: $marca;\n}",
      ],
      [
        "CSS ya tiene variables y anidamiento. ¿Sigue sirviendo Sass?",
        "A veces: para mixins, funciones y proyectos que ya lo usan. En uno pequeño y nuevo, CSS puede bastar.",
      ],
    ],
  },
  "Modelo de caja": {
    uses: [
      ["Un cuadro con marco", "La foto, el fondo blanco, el marco y la distancia a la pared."],
      ["Un paquete", "El objeto, el relleno que lo protege y la caja."],
      ["Sillas en un salón", "El margen es el pasillo entre una y otra."],
    ],
    think: [
      [
        "¿Cuánto mide de ancho la caja en la pantalla?",
        "250 px: 200 de contenido, 20 de relleno y 5 de borde a cada lado.",
        ".caja {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}",
      ],
      [
        "Quieres separar el texto del borde de su botón. ¿`margin` o `padding`?",
        "`padding`, porque es el espacio de adentro. `margin` separa el botón de lo que tiene al lado.",
      ],
    ],
  },
};

export default rhythms;
