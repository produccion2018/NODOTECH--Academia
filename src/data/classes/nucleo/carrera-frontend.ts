import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Navegadores y servidores": {
    what: [
      "¿Qué son un navegador y un servidor?",
      "El navegador pide y muestra. El servidor recibe el pedido, lo busca o lo calcula, y responde con un código y un contenido.",
    ],
    how: [
      "¿Cómo se ve esa conversación?",
      "Abre las herramientas con F12",
      "Entra a la pestaña Red y recarga",
      "Mira método, código y tipo de cada petición",
    ],
    why: [
      "¿Por qué conviene saberlo?",
      "Cuando algo no carga, sabes si falló el pedido, la respuesta o la forma de mostrarla, y no buscas el error donde no está.",
    ],
  },
  CSS: {
    what: [
      "¿Qué es CSS?",
      "Es el lenguaje que le dice al navegador cómo se ve cada elemento: color, tamaño, espacio y posición.",
    ],
    how: [
      "¿Cómo se escribe una regla?",
      "Elige a quién con un selector",
      "Abre llaves y escribe `propiedad: valor`",
      "Repite los valores con variables",
    ],
    why: [
      "¿Por qué va separado del HTML?",
      "Porque cambias el aspecto de todo el sitio en un solo archivo, sin tocar el contenido de cada página.",
    ],
  },
  Selectores: {
    what: [
      "¿Qué es un selector?",
      "Es la parte de la regla que indica a qué elementos se les aplica el estilo: por etiqueta, clase, id o relación.",
    ],
    how: [
      "¿Cómo se elige bien?",
      "Dale una clase al elemento",
      "Apunta a la clase, no al id",
      "Usa `:hover` y `:focus` para los estados",
      "Revisa la cascada si no se aplica",
    ],
    why: [
      "¿Por qué importa la especificidad?",
      "Porque decide qué regla gana cuando dos chocan. Con clases simples, tus estilos se pueden cambiar después sin pelear.",
    ],
  },
  Flexbox: {
    what: [
      "¿Qué es Flexbox?",
      "Es una forma de acomodar elementos en una sola dirección, en fila o en columna, y repartir el espacio que sobra.",
    ],
    how: [
      "¿Cómo se usa?",
      "Pon `display: flex` en el contenedor",
      "Elige la dirección",
      "Reparte con `justify-content`",
      "Alinea con `align-items`",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque centrar, separar o empujar botones a un lado se resuelve en dos líneas y se adapta si cambia el contenido.",
    ],
  },
  Grid: {
    what: [
      "¿Qué es CSS Grid?",
      "Es una rejilla de filas y columnas donde ubicas elementos en las dos direcciones a la vez.",
    ],
    how: [
      "¿Cómo se arma una rejilla?",
      "Pon `display: grid` en el contenedor",
      "Define las columnas con `fr`",
      "Separa con `gap`",
      "Usa `auto-fit` y `minmax` para adaptar",
    ],
    why: [
      "¿Por qué no hacerlo todo con Flexbox?",
      "Porque una galería o una página completa necesita que filas y columnas coincidan, y eso es lo que Grid controla.",
    ],
  },
  "Responsive Design": {
    what: [
      "¿Qué es el diseño responsive?",
      "Es construir una sola página que se acomoda al ancho de cada pantalla, del celular al monitor.",
    ],
    how: [
      "¿Cómo se logra?",
      "Declara el `viewport`",
      "Escribe primero la versión de celular",
      "Agrega `@media` cuando el diseño lo pida",
      "Limita las imágenes al 100 %",
    ],
    why: [
      "¿Por qué empezar por el celular?",
      "Porque es el espacio más exigente: si lo importante cabe ahí, ampliar es fácil. Reducir después obliga a recortar.",
    ],
  },
  Bootstrap: {
    what: [
      "¿Qué es Bootstrap?",
      "Es una biblioteca de estilos y componentes ya hechos que usas agregando clases en tu HTML.",
    ],
    how: [
      "¿Cómo se usa?",
      "Enlaza su archivo CSS",
      "Arma `container`, `row` y `col`",
      "Agrega componentes y utilidades",
      "Cambia variables para darle tu marca",
    ],
    why: [
      "¿Por qué usarlo?",
      "Porque entregas algo ordenado en poco tiempo. A cambio aceptas su peso y su aspecto, así que decide según el proyecto.",
    ],
  },
  Sass: {
    what: [
      "¿Qué es Sass?",
      "Es un lenguaje que agrega orden a CSS con archivos parciales, mixins y funciones, y se convierte en CSS normal.",
    ],
    how: [
      "¿Cómo se trabaja con él?",
      "Divide los estilos en parciales",
      "Únelos con `@use`",
      "Crea un mixin para lo que se repite",
      "Compila a un archivo CSS",
    ],
    why: [
      "¿Por qué se usa todavía?",
      "Porque en proyectos grandes evita copiar y pegar estilos. En uno pequeño, el CSS actual suele alcanzar.",
    ],
  },
  "Modelo de caja": {
    what: [
      "¿Qué es el modelo de caja?",
      "Es la regla que dice que todo elemento ocupa contenido, relleno, borde y margen, uno alrededor del otro.",
    ],
    how: [
      "¿Cómo se controla el tamaño?",
      "Pon `box-sizing: border-box`",
      "Usa `padding` para el aire de adentro",
      "Usa `margin` para separar de otros",
      "Mira la caja en el inspector",
    ],
    why: [
      "¿Por qué hay que entenderlo?",
      "Porque casi todo elemento que se sale o no encaja se explica sumando estas cuatro medidas.",
    ],
  },
};

export default cores;
