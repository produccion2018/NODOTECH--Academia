import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué pasa cuando abres una página": {
    what: [
      "¿Qué pasa cuando abres una página?",
      "Tu navegador le pide archivos a un servidor, los recibe y los convierte en lo que ves.",
    ],
    how: [
      "¿Cómo ocurre?",
      "Escribes la dirección",
      "El navegador pide el HTML",
      "El servidor responde",
      "El navegador pide lo demás y dibuja",
    ],
    why: [
      "¿Por qué empezar por aquí?",
      "Porque todo lo que vas a escribir en el curso viaja por ese camino.",
    ],
  },
  "Herramientas: editor de código y navegador": {
    what: [
      "¿Qué es un editor de código?",
      "Es un programa para escribir código: colorea las partes, ayuda a completar y marca errores.",
    ],
    how: [
      "¿Cómo se prepara?",
      "Instala Visual Studio Code",
      "Crea una carpeta para el proyecto",
      "Crea `index.html` adentro",
      "Guarda y recarga el navegador",
    ],
    why: [
      "¿Por qué no usar Word?",
      "Porque Word agrega formato invisible, y el navegador necesita texto puro.",
    ],
  },
  "Estructura mínima de un documento HTML": {
    what: [
      "¿Qué es HTML?",
      "Es el lenguaje que marca cada parte de una página con etiquetas, para que el navegador sepa qué es.",
    ],
    how: [
      "¿Cómo se escribe un documento?",
      "Empieza con `<!DOCTYPE html>`",
      "Abre `html` con su idioma",
      "Pon los datos en `head`",
      "Pon lo visible en `body`",
    ],
    why: [
      "¿Por qué siempre la misma estructura?",
      "Porque con ella el navegador entiende el idioma, las tildes y el tamaño de la pantalla.",
    ],
  },
  "Títulos, párrafos y énfasis": {
    what: [
      "¿Qué hace un título en HTML?",
      "Dice de qué trata lo que sigue. Va de `h1` a `h6`, como los niveles de un índice.",
    ],
    how: [
      "¿Cómo se ordena un texto?",
      "Usa un solo `h1`",
      "Baja de nivel sin saltarte",
      "Pon cada idea en un `p`",
      "Resalta lo importante con `strong`",
    ],
    why: [
      "¿Por qué no elegirlo por tamaño?",
      "Porque quien usa un lector de pantalla salta de título en título. El tamaño se cambia con CSS.",
    ],
  },
  "Enlaces e imágenes con texto alternativo": {
    what: [
      "¿Qué es un enlace?",
      "Es una etiqueta `a` que lleva a otra página, a otro archivo o a otra parte de la misma.",
    ],
    how: [
      "¿Cómo se agregan enlaces e imágenes?",
      "Escribe el destino en `href`",
      "Usa un texto que diga adónde va",
      "Pon la imagen con `src`",
      "Descríbela en `alt`",
    ],
    why: [
      "¿Por qué escribir el alt?",
      "Porque es lo que oye quien no ve la imagen, y lo que aparece si no carga.",
    ],
  },
  "Listas y tablas": {
    what: [
      "¿Lista o tabla?",
      "Una lista enumera cosas. Una tabla cruza datos en filas y columnas.",
    ],
    how: [
      "¿Cómo se escriben?",
      "Usa `ul` si el orden no importa",
      "Usa `ol` si importa",
      "Arma la tabla con `tr`, `th` y `td`",
      "Indica el `scope` de cada título",
    ],
    why: [
      "¿Por qué no usar tablas para diseñar?",
      "Porque un lector de pantalla las lee celda por celda, y en el celular no se acomodan.",
    ],
  },
  "Etiquetas semánticas: header, main, section, footer": {
    what: [
      "¿Qué es una etiqueta semántica?",
      "Es la que dice qué papel cumple su contenido: `header`, `nav`, `main` o `footer`.",
    ],
    how: [
      "¿Cómo se elige?",
      "Pregunta qué es, no cómo se ve",
      "Usa un solo `main`",
      "Usa `article` si se entiende solo",
      "Deja `div` para agrupar",
    ],
    why: [
      "¿Por qué no usar solo div?",
      "Porque se vería igual, pero nadie más que tú sabría qué es cada parte.",
    ],
  },
  "Campos de formulario y etiquetas": {
    what: [
      "¿Qué es un formulario?",
      "Es el conjunto de campos con los que una persona te envía información.",
    ],
    how: [
      "¿Cómo se hace un campo?",
      "Escribe su `label`",
      "Une `for` con el `id` del campo",
      "Elige el `type` correcto",
      "Ponle `name` para que se envíe",
    ],
    why: [
      "¿Por qué elegir bien el type?",
      'Porque con `type="tel"` o `email` el celular abre el teclado adecuado, y se escribe con menos errores.',
    ],
  },
  "Validación nativa del navegador": {
    what: [
      "¿Qué es la validación nativa?",
      "Es la revisión que hace el navegador por sí solo cuando agregas atributos como `required`.",
    ],
    how: [
      "¿Cómo se usa?",
      "Marca lo obligatorio con `required`",
      "Limita con `min`, `max` o `maxlength`",
      "Explica el formato esperado",
      "Prueba enviando mal a propósito",
    ],
    why: [
      "¿Por qué no es suficiente?",
      "Porque se puede quitar desde el inspector. Ayuda a la persona, pero el servidor debe revisar otra vez.",
    ],
  },
  "Revisión de accesibilidad con el teclado": {
    what: [
      "¿Qué es navegar con el teclado?",
      "Es recorrer la página con Tab, Enter y las flechas, sin tocar el ratón.",
    ],
    how: [
      "¿Cómo se revisa?",
      "Suelta el ratón",
      "Avanza con Tab",
      "Mira si siempre sabes dónde estás",
      "Activa todo con Enter o espacio",
    ],
    why: [
      "¿Por qué hacer esta prueba?",
      "Porque hay personas que solo pueden usar el teclado, y en dos minutos descubres si las dejaste afuera.",
    ],
  },
};

export default cores;
