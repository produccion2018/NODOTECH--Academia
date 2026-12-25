import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué pasa cuando abres una página": {
    uses: [
      ["Pedir en un restaurante", "Tú pides, la cocina prepara y el mesero te trae el plato."],
      ["Buscar una casa", "La dirección te dice la ciudad, la calle y la puerta."],
      ["Un pedido perdido", "Si la dirección no existe, el mensajero vuelve con un aviso."],
    ],
    think: [
      [
        "Abres el sitio de un amigo y dice «No se puede encontrar el servidor». ¿Culpas a su HTML?",
        "No. El navegador ni siquiera llegó a pedir la página. Revisa la dirección escrita, tu conexión y el dominio.",
      ],
      [
        "¿Cuál parte cambia si pasas de la página de inicio a la de contacto en el mismo sitio?",
        "La ruta, que es lo que va después del dominio. El protocolo y el dominio siguen iguales.",
      ],
    ],
  },
  "Herramientas: editor de código y navegador": {
    uses: [
      ["Un taller", "Cada herramienta tiene su lugar y la encuentras rápido."],
      ["Una receta escrita", "La cambias en el papel y la pruebas en la estufa."],
      ["Una lupa de relojero", "El inspector te deja ver las piezas por dentro."],
    ],
    think: [
      [
        "Cambiaste el texto en el editor, pero la página sigue igual. ¿Qué revisas?",
        "Que guardaste el archivo y recargaste la página. Después, que el navegador tenga abierto ese archivo y no una copia.",
      ],
      [
        "Cambias un color desde el inspector y al recargar se pierde. ¿Por qué?",
        "Porque el inspector cambia solo lo que se ve en ese momento. Para que quede, escríbelo en tu archivo.",
      ],
    ],
  },
  "Estructura mínima de un documento HTML": {
    uses: [
      ["Una carta", "Tiene un sobre con los datos y una hoja con el mensaje."],
      ["Cajas dentro de cajas", "La que abres de última es la que cierras primero."],
      ["La ficha de un libro", "El título de la pestaña ayuda a encontrarlo."],
    ],
    think: [
      [
        "¿Cuál de estas dos partes ve la persona dentro de la página?",
        "El texto del `h1`, porque está en el `body`. El `title` está en el `head` y aparece en la pestaña.",
        "<head>\n  <title>Panadería Luz</title>\n</head>\n<body>\n  <h1>Pan caliente todo el día</h1>\n</body>",
      ],
      [
        "¿Qué está mal cerrado aquí?",
        "El orden. `strong` se abrió de último, así que se cierra primero: `<p><strong>Hola</strong></p>`.",
        "<p><strong>Hola</p></strong>",
      ],
    ],
  },
  "Títulos, párrafos y énfasis": {
    uses: [
      ["Un periódico", "Lees los títulos y decides qué noticia abrir."],
      ["Un índice", "Los temas grandes contienen a los pequeños."],
      ["Una etiqueta de advertencia", "Lo importante se marca para que nadie lo pase por alto."],
    ],
    think: [
      [
        "Quieres un texto más grande, pero no es un título. ¿Usas `h2`?",
        "No. El tamaño se cambia con CSS. `h2` le dice al navegador que ahí empieza una sección.",
      ],
      [
        "Una página tiene `h1`, después `h4`. ¿Qué problema ves?",
        "Se saltó dos niveles. Quien escucha la página con un lector de pantalla puede creer que se perdió contenido.",
      ],
    ],
  },
  "Enlaces e imágenes con texto alternativo": {
    uses: [
      ["Una señal en la vía", "Dice adónde llegas antes de tomar ese camino."],
      ["Describir una foto por teléfono", "Cuentas lo que importa, no cada detalle."],
      ["Un mapa del barrio", "«A dos cuadras» depende de dónde estás parado."],
    ],
    think: [
      [
        "La imagen no aparece. ¿Qué puede estar mal en esta línea?",
        "La ruta. Mira si la carpeta y el archivo se llaman igual, con las mismas mayúsculas y la misma extensión.",
        '<img src="fotos/Pan.JPG" alt="Pan de maíz recién horneado">',
      ],
      [
        "¿Qué enlace ayuda más: «Haz clic aquí» o «Descarga el menú en PDF»?",
        "El segundo. Se entiende solo, incluso si alguien salta de enlace en enlace sin leer lo demás.",
      ],
    ],
  },
  "Listas y tablas": {
    uses: [
      ["La lista del mercado", "El orden no importa: va con viñetas."],
      ["Una receta", "Los pasos van en orden: necesitan números."],
      ["Los horarios del bus", "Se cruzan una ruta y una hora: es una tabla."],
    ],
    think: [
      [
        "Quieres poner el menú y las fotos una al lado de la otra. ¿Usas una tabla?",
        "No. Una tabla es para datos con filas y columnas. Para acomodar partes de la página se usa CSS.",
      ],
      [
        "¿Qué número muestra el segundo elemento?",
        "Muestra el 2. `ol` numera solo, así que puedes agregar o quitar pasos sin corregir los demás.",
        "<ol>\n  <li>Mezcla</li>\n  <li>Hornea</li>\n</ol>",
      ],
    ],
  },
  "Etiquetas semánticas: header, main, section, footer": {
    uses: [
      ["Una casa", "Sabes para qué es cada cuarto por su nombre."],
      ["Un supermercado", "Los letreros te llevan al pasillo sin recorrerlo todo."],
      ["Cajas de mudanza", "«Cocina» en la tapa dice más que «Caja 4»."],
    ],
    think: [
      [
        "¿Dónde pondrías el teléfono y la dirección del local, que salen en todas las páginas?",
        "En el `footer`. Acompaña al sitio completo, así que no va dentro del contenido principal.",
      ],
      [
        "Necesitas agrupar dos botones solo para moverlos juntos. ¿`section` o `div`?",
        "`div`. No es un tema nuevo ni lleva título: solo hace falta una caja para el diseño.",
      ],
    ],
  },
  "Campos de formulario y etiquetas": {
    uses: [
      ["Un formulario en papel", "El nombre del dato está escrito junto a la línea."],
      ["Elegir el tamaño del café", "Solo uno: pequeño, mediano o grande."],
      ["Escoger ingredientes", "Puedes marcar varios a la vez."],
    ],
    think: [
      [
        "Tocas «Correo» y el cursor no va al campo. ¿Qué falta?",
        "Falta unirlos: el `for` de la etiqueta debe ser igual al `id` del campo.",
        '<label>Correo</label>\n<input type="email" id="correo" name="correo">',
      ],
      [
        "El formulario se envió, pero el teléfono no llegó. ¿Qué atributo revisas?",
        "`name`. Sin él, el navegador no envía ese dato, aunque la persona lo haya escrito.",
      ],
    ],
  },
  "Validación nativa del navegador": {
    uses: [
      ["Una taquilla", "Te piden el dato que falta antes de darte el boleto."],
      ["Un molde", "Si la pieza no tiene la forma, no entra."],
      ["Una báscula con límite", "Avisa cuando te pasas del peso permitido."],
    ],
    think: [
      [
        "¿Qué valores acepta este campo?",
        "Del 1 al 10, y no puede quedar vacío. Con 0, con 11 o sin nada, el navegador no deja enviar.",
        '<input type="number" name="entradas" min="1" max="10" required>',
      ],
      [
        "Si el navegador ya valida, ¿el servidor puede confiar en lo que recibe?",
        "No. Alguien puede saltarse el formulario. La validación del navegador ayuda a la persona; la del servidor protege los datos.",
      ],
    ],
  },
  "Revisión de accesibilidad con el teclado": {
    uses: [
      ["Un control sin pilas", "Si el mouse se daña, el teclado debe alcanzar."],
      ["Una rampa", "Sirve a quien usa silla de ruedas y a quien lleva un coche."],
      ["Una linterna", "El foco visible muestra dónde estás parado."],
    ],
    think: [
      [
        "Pulsas Tab y no sabes en qué parte de la página estás. ¿Qué falta?",
        "Que el foco se vea. No quites el borde que pone el navegador, a menos que lo cambies por otro igual de claro.",
      ],
      [
        "¿Por qué este «botón» no funciona con el teclado?",
        "Porque un `div` no recibe foco ni responde a Enter. Con `button` lo tienes resuelto sin escribir más código.",
        '<div onclick="comprar()">Comprar</div>',
      ],
    ],
  },
};

export default rhythms;
