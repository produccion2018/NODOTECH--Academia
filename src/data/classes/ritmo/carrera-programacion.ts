import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  Algoritmos: {
    uses: [
      ["Preparar café", "Si pones el agua antes que la jarra, se riega."],
      ["Las indicaciones para llegar", "Un paso ambiguo y terminas en otro barrio."],
      ["Buscar en un diccionario", "Lo abres por la mitad, no hoja por hoja."],
    ],
    think: [
      [
        "«Agrega sal al gusto». ¿Un computador puede seguir ese paso?",
        "No. Le falta la cantidad exacta. Un algoritmo no deja nada para adivinar.",
      ],
      [
        "¿Qué resultado da este algoritmo con 4, 9 y 7?",
        "Da 9. Empieza con 4, lo cambia por 9 y, como 7 no es mayor, se queda con 9.",
        "mayor = primer número\npor cada número de la lista\n  si número > mayor\n    mayor = número\nmostrar mayor",
      ],
    ],
  },
  Constantes: {
    uses: [
      ["Los días de la semana", "Son siete hoy y serán siete mañana."],
      ["Una cartelera", "El tablero sigue fijo aunque cambien los avisos."],
      ["Un letrero en una llave", "«Bodega» dice más que «llave 4»."],
    ],
    think: [
      [
        "¿Esta línea da error?",
        "No. La lista sigue siendo la misma; cambia lo que tiene dentro. Lo que no puedes es asignarle otra lista.",
        'const colores = ["rojo"];\ncolores.push("azul");',
      ],
      [
        "Encuentras `total * 0.19` en cinco archivos. ¿Qué haces?",
        "Ponle nombre una sola vez: `const IVA = 0.19`. Se entiende y, si cambia, lo corriges en un lugar.",
      ],
    ],
  },
  Operadores: {
    uses: [
      ["Repartir caramelos", "Lo que sobra después de repartir es el resto: `%`."],
      ["Una balanza", "Compara dos lados y responde sí o no."],
      ["Plan de reserva", "Si no hay jugo, tomo agua: `??`."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra 14. Primero multiplica 3 por 4 y después suma 2, como en matemáticas.",
        "console.log(2 + 3 * 4);",
      ],
      [
        "Con 0 puntos, tu programa dice «Sin datos». ¿Por qué?",
        "Por usar `",
        "|`, que trata el 0 como si no hubiera nada. Con `??` el 0 se respeta.",
      ],
    ],
  },
  Objetos: {
    uses: [
      ["Un carné", "Foto, nombre y código en una sola tarjeta."],
      ["Una fotocopia", "Rayas la copia y el original queda limpio."],
      ["Muñecas rusas", "Dentro de una hay otra más pequeña."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra undefined. El objeto no tiene esa propiedad, y JavaScript no lo trata como un error.",
        'const gato = { nombre: "Milo", edad: 3 };\nconsole.log(gato.color);',
      ],
      [
        "¿Cuántas propiedades quedan en `copia`?",
        "Dos: nombre y edad. Los tres puntos copian lo que había y después se agrega la edad.",
        'const gato = { nombre: "Milo" };\nconst copia = { ...gato, edad: 3 };',
      ],
    ],
  },
  "Resolución de problemas": {
    uses: [
      ["Un rompecabezas", "Empiezas por los bordes, no por la pieza más rara."],
      ["Un nudo", "Si halas con fuerza se aprieta; mejor lo miras con calma."],
      ["Explicarle al perro", "Al contar el problema en voz alta encuentras el error."],
    ],
    think: [
      [
        "Llevas una hora con el mismo error. ¿Qué intentas?",
        "Haz el caso más pequeño que falla. Si con dos datos también falla, ya tienes mucho menos que revisar.",
      ],
      [
        "«No me funciona, ¿me ayudas?». ¿Qué le falta a ese mensaje?",
        "Qué querías lograr, qué hiciste, qué esperabas y qué salió. A veces, al escribirlo, encuentras la respuesta.",
      ],
    ],
  },
  "Manipulación de elementos": {
    uses: [
      ["Un tablero de aeropuerto", "Cambia el renglón de un vuelo, no todo el tablero."],
      ["Fichas en un corcho", "Las pones, las mueves y las quitas."],
      ["Empacar una sola vez", "Llevas todo en un viaje, no una media a la vez."],
    ],
    think: [
      [
        "¿Qué clase queda en la tarjeta si ya tenía `abierta`?",
        "Ninguna de esas: `toggle` la quita si está y la pone si no está.",
        'tarjeta.classList.toggle("abierta");',
      ],
      [
        "Agregas mil elementos uno por uno y la página se traba. ¿Qué cambias?",
        "Prepáralos juntos y agrégalos en una sola operación. El navegador dibuja una vez en lugar de mil.",
      ],
    ],
  },
  "Formularios en JavaScript": {
    uses: [
      ["Una ventanilla", "Recibe, revisa y te dice si quedó bien."],
      ["Una encuesta", "Todas las respuestas viajan en una misma hoja."],
      ["El botón del ascensor", "Tocarlo cinco veces no lo hace llegar antes."],
    ],
    think: [
      [
        "¿Qué tipo de dato recibes en `edad`?",
        "Un texto, aunque el campo sea numérico. Conviértelo con `Number` antes de compararlo o sumarlo.",
        'const datos = new FormData(formulario);\nconst edad = datos.get("edad");',
      ],
      [
        "La persona toca «Enviar» dos veces y llegan dos pedidos. ¿Cómo lo evitas?",
        "Desactiva el botón mientras se envía y muestra que está en proceso. El servidor también debe revisar repetidos.",
      ],
    ],
  },
  JSON: {
    uses: [
      ["Un formulario universal", "Dos programas distintos leen los mismos campos."],
      ["Una maleta al vacío", "Guardas la ropa plana y al llegar la vuelves a abrir."],
      ["Un telegrama", "Lleva datos, no acciones."],
    ],
    think: [
      [
        "¿Qué está mal en este JSON?",
        "La última coma. JSON no permite una coma después del último dato, aunque JavaScript sí.",
        '{\n  "nombre": "Ana",\n  "edad": 30,\n}',
      ],
      [
        "Un objeto tiene un método `saludar`. ¿Aparece después de `JSON.stringify`?",
        "No. JSON guarda datos, no funciones. Al convertirlo, el método desaparece sin avisar.",
      ],
    ],
  },
  Fetch: {
    uses: [
      ["Un domicilio", "Pides, esperas y revisas que llegó lo correcto."],
      ["Una carta certificada", "GET pregunta; POST entrega algo."],
      ["Colgar una llamada", "Si nadie responde, no te quedas esperando para siempre."],
    ],
    think: [
      [
        "¿Qué falta para usar los datos que respondió el servidor?",
        "`await` en `respuesta.json()`. Sin él tienes una promesa, no los datos.",
        'const respuesta = await fetch("/api/clases");\nconst clases = respuesta.json();\nconsole.log(clases.length);',
      ],
      [
        "Buscas mientras escribes y aparece el resultado de una palabra anterior. ¿Por qué?",
        "Una respuesta vieja llegó tarde. Cancela la petición anterior con `AbortController` antes de hacer otra.",
      ],
    ],
  },
  APIs: {
    uses: [
      ["El menú de un restaurante", "Dice qué puedes pedir y cómo se pide."],
      ["Un carné de socio", "La clave muestra quién hace la petición."],
      ["Un tique por hora", "Solo puedes pedir cierta cantidad de veces."],
    ],
    think: [
      [
        "La API responde con 20 resultados y dice que hay 200. ¿Se perdieron?",
        "No. Los entrega por páginas. Mira en la documentación cómo pedir la siguiente.",
      ],
      [
        "Una API responde 429. ¿Repites la petición de inmediato?",
        "No. Significa que hiciste demasiadas. Espera el tiempo que indique y reduce el ritmo.",
      ],
    ],
  },
  "TypeScript: tipos que avisan antes": {
    uses: [
      ["Enchufes distintos", "Si no encaja, te das cuenta antes de encender."],
      ["Un formulario con casillas", "En la fecha no puedes escribir un nombre."],
      ["El corrector del celular", "Subraya el error mientras escribes."],
    ],
    think: [
      [
        "¿Cuándo aparece este error: al escribir o al ejecutar?",
        "Al escribir. El editor avisa que esperaba un número y recibió un texto.",
        'function doble(n: number) {\n  return n * 2;\n}\ndoble("cinco");',
      ],
      [
        "Los datos llegan de una API y les pusiste un tipo. ¿TypeScript los revisa al llegar?",
        "No. Los tipos desaparecen al ejecutar. Lo que viene de afuera se comprueba con código.",
      ],
    ],
  },
};

export default rhythms;
