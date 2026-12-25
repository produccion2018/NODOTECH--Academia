import type { ClassCores } from "../complete";

const cores: ClassCores = {
  Algoritmos: {
    what: [
      "¿Qué es un algoritmo?",
      "Es una lista de pasos claros y ordenados que resuelve un problema y termina.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Define qué entra",
      "Escribe los pasos en pseudocódigo",
      "Define qué sale",
      "Pruébalo a mano con un caso",
    ],
    why: [
      "¿Por qué pensar antes de programar?",
      "Porque un paso mal pensado sigue mal en cualquier lenguaje. En papel corregirlo cuesta un minuto.",
    ],
  },
  Constantes: {
    what: [
      "¿Qué es una constante?",
      "Es un nombre que no se puede volver a asignar después de darle su valor.",
    ],
    how: [
      "¿Cómo se usa?",
      "Empieza siempre con `const`",
      "Cambia a `let` solo si se reasigna",
      "Dale nombre a los números sueltos",
      "Congela con `Object.freeze` si hace falta",
    ],
    why: [
      "¿Por qué usarla por defecto?",
      "Porque quien lee sabe que ese valor no va a cambiar más abajo, y busca errores en menos lugares.",
    ],
  },
  Operadores: {
    what: [
      "¿Qué hace un operador?",
      "Toma uno o más valores y produce otro: un número, un verdadero o falso, o uno de los dos.",
    ],
    how: [
      "¿Cómo se combinan?",
      "Calcula primero",
      "Compara con `===`",
      "Une condiciones con `&&`",
      "Usa paréntesis para que se lea bien",
    ],
    why: [
      "¿Por qué usar paréntesis?",
      "Porque la máquina conoce el orden de memoria, pero las personas no. Evitan un error difícil de ver.",
    ],
  },
  Objetos: {
    what: [
      "¿Qué es un objeto?",
      "Es una ficha que reúne en un solo nombre los datos y acciones de una misma cosa.",
    ],
    how: [
      "¿Cómo se usa?",
      "Escribe pares `nombre: valor`",
      "Lee con punto",
      "Agrega métodos",
      "Usa `?.` si algo puede faltar",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque `turno.placa` se entiende solo, y pasas una ficha completa en vez de ocho variables sueltas.",
    ],
  },
  "Resolución de problemas": {
    what: [
      "¿Qué es resolver un problema?",
      "Es entenderlo, partirlo en uno más pequeño y comprobar cada parte antes de seguir.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Explícalo con tus palabras",
      "Resuelve la versión más simple",
      "Agrega una dificultad por vez",
      "Si falla, reduce el caso",
    ],
    why: [
      "¿Por qué no escribirlo todo de una vez?",
      "Porque con cien líneas sin probar hay cien sospechosos. Con cinco, sabes dónde está el error.",
    ],
  },
  "Manipulación de elementos": {
    what: [
      "¿Qué es manipular un elemento?",
      "Es cambiar desde el código lo que la página ya muestra: su texto, su clase o su lugar.",
    ],
    how: [
      "¿Cómo se hace?",
      "Selecciónalo",
      "Cambia texto con `textContent`",
      "Cambia el aspecto con `classList`",
      "Inserta los nuevos de una sola vez",
    ],
    why: [
      "¿Por qué cambiar clases y no estilos?",
      "Porque el aspecto se queda en CSS. JavaScript solo dice en qué estado está el elemento.",
    ],
  },
  "Formularios en JavaScript": {
    what: [
      "¿Qué pasa al enviar un formulario?",
      "El navegador dispara `submit`, junta los campos y recarga la página, salvo que tú lo evites.",
    ],
    how: [
      "¿Cómo se maneja?",
      "Escucha `submit` en el formulario",
      "Llama a `preventDefault()`",
      "Lee los campos con `FormData`",
      "Muestra enviando, listo o error",
    ],
    why: [
      "¿Por qué no escuchar el clic del botón?",
      "Porque también se envía con Enter. `submit` cubre las dos formas y respeta la validación.",
    ],
  },
  JSON: {
    what: [
      "¿Qué es JSON?",
      "Es un formato de texto para guardar e intercambiar datos entre programas.",
    ],
    how: [
      "¿Cómo se usa?",
      "Convierte a texto con `JSON.stringify`",
      "Vuelve a datos con `JSON.parse`",
      "Usa comillas dobles",
      "Atrapa el error si viene mal",
    ],
    why: [
      "¿Por qué convertir?",
      "Porque por la red y en un archivo solo viaja texto. El objeto existe únicamente dentro de tu programa.",
    ],
  },
  Fetch: {
    what: [
      "¿Qué es fetch?",
      "Es la función del navegador para pedir o enviar datos a un servidor sin recargar la página.",
    ],
    how: [
      "¿Cómo se usa?",
      "Espera la respuesta con `await`",
      "Revisa `response.ok`",
      "Lee los datos con `json()`",
      "Muestra qué pasó si falla",
    ],
    why: [
      "¿Por qué revisar ok?",
      "Porque para fetch un 404 no es una falla: la respuesta llegó. Tú debes decidir que ese código es un error.",
    ],
  },
  APIs: {
    what: [
      "¿Qué es una API?",
      "Es el conjunto de reglas con las que un programa le pide datos a otro.",
    ],
    how: [
      "¿Cómo se usa una nueva?",
      "Lee qué dirección y método pide",
      "Consigue la clave",
      "Prueba un pedido simple",
      "Respeta límites y páginas",
    ],
    why: [
      "¿Por qué leer la documentación?",
      "Porque ahí está qué enviar, qué recibes y cuánto puedes pedir. Adivinar tarda más.",
    ],
  },
  "TypeScript: tipos que avisan antes": {
    what: [
      "¿Qué es TypeScript?",
      "Es JavaScript con tipos: dices qué clase de dato esperas y te avisa si no coincide.",
    ],
    how: [
      "¿Cómo se usa?",
      "Describe tus datos con `type`",
      "Marca los opcionales con `?`",
      "Deja que infiera lo obvio",
      "Corrige antes de ejecutar",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque el error aparece mientras escribes y no cuando un usuario presiona el botón.",
    ],
  },
};

export default cores;
