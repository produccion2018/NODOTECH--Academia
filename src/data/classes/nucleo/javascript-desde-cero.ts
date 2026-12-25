import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué es JavaScript y dónde se ejecuta": {
    what: [
      "¿Qué es JavaScript?",
      "Es el lenguaje de programación que ejecuta el navegador para que una página responda a lo que haces.",
    ],
    how: [
      "¿Cómo se ejecuta?",
      "Abre la consola con F12",
      "Escribe una instrucción y presiona Enter",
      "Pásala a un archivo `.js`",
      "Conéctalo con `defer`",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque HTML describe y CSS da aspecto, pero ninguno decide. JavaScript calcula, comprueba y cambia la página.",
    ],
  },
  "Variables con let y const": {
    what: [
      "¿Qué es una variable?",
      "Es un nombre que le pones a un dato para guardarlo y usarlo después.",
    ],
    how: [
      "¿Cómo se crea?",
      "Escribe `const` o `let`",
      "Ponle un nombre que diga qué guarda",
      "Asigna el valor con `=`",
      "Úsala por su nombre",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque el dato se escribe una vez y se usa muchas. Si cambia el precio, lo corriges en un solo lugar.",
    ],
  },
  "Tipos de datos y operadores": {
    what: [
      "¿Qué es un tipo de dato?",
      "Es la clase de valor que guardas: texto, número, verdadero o falso. Decide qué puedes hacer con él.",
    ],
    how: [
      "¿Cómo se trabaja con tipos?",
      "Mira el tipo con `typeof`",
      "Convierte con `Number` o `String`",
      "Compara con `===`",
      "Revisa si sale `NaN`",
    ],
    why: [
      "¿Por qué importa?",
      'Porque `"5" + 1` da `"51"`. El programa no se equivoca: sumó un texto, y tú esperabas un número.',
    ],
  },
  "Condicionales: if, else y switch": {
    what: [
      "¿Qué es un condicional?",
      "Es una pregunta que el programa responde con sí o no para decidir qué hacer.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Escribe la condición en el `if`",
      "Pon lo que pasa si se cumple",
      "Usa `else` para lo contrario",
      "Ordena de lo más exigente a lo menos",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque un programa útil no hace siempre lo mismo: cobra envío o no según el total.",
    ],
  },
  "Bucles: for y while": {
    what: [
      "¿Qué es un bucle?",
      "Es una instrucción que repite un bloque mientras se cumpla una condición.",
    ],
    how: [
      "¿Cómo se escribe un for?",
      "Dale un inicio al contador",
      "Pon la condición para seguir",
      "Indica cuánto avanza",
      "Escribe lo que se repite",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque mostrar cien productos no puede ser cien líneas copiadas. Escribes una y el programa la repite.",
    ],
  },
  "Funciones y parámetros": {
    what: [
      "¿Qué es una función?",
      "Es un bloque de código con nombre que haces una vez y ejecutas cuando lo necesitas.",
    ],
    how: [
      "¿Cómo se crea?",
      "Ponle un verbo de nombre",
      "Declara sus parámetros",
      "Devuelve el resultado con `return`",
      "Llámala con paréntesis",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque si el cálculo del descuento vive en un solo lugar, corregirlo una vez lo corrige en todos.",
    ],
  },
  "Arrays y objetos": {
    what: [
      "¿Qué son un array y un objeto?",
      "Un array es una lista en orden. Un objeto es una ficha con datos que tienen nombre.",
    ],
    how: [
      "¿Cómo se usan?",
      "Crea la lista con `[ ]` y la ficha con `{ }`",
      "Lee por posición o por nombre",
      "Agrega con `push`",
      "Recorre con `for...of`",
    ],
    why: [
      "¿Por qué se usan juntos?",
      "Porque así son los datos reales: una lista de productos donde cada producto tiene nombre y precio.",
    ],
  },
  "Seleccionar elementos del DOM": {
    what: [
      "¿Qué es el DOM?",
      "Es la página convertida en objetos que JavaScript puede leer y cambiar.",
    ],
    how: [
      "¿Cómo se cambia un elemento?",
      "Búscalo con `querySelector`",
      "Guárdalo en una constante",
      "Cambia su texto o su clase",
      "Comprueba que no sea `null`",
    ],
    why: [
      "¿Por qué hace falta?",
      "Porque es el puente: sin él tu programa calcula, pero nadie ve el resultado en la pantalla.",
    ],
  },
  "Eventos: clic, teclado y envío": {
    what: [
      "¿Qué es un evento?",
      "Es algo que pasa en la página, como un clic o una tecla, y que tu código puede escuchar.",
    ],
    how: [
      "¿Cómo se escucha?",
      "Selecciona el elemento",
      "Llama a `addEventListener`",
      "Indica el evento y la función",
      "Usa el objeto evento si lo necesitas",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque el programa no sabe cuándo va a actuar la persona. Se queda atento y responde en ese momento.",
    ],
  },
  "Validar un formulario": {
    what: [
      "¿Qué es validar un formulario?",
      "Es revisar lo que escribió la persona antes de enviarlo y explicarle qué corregir.",
    ],
    how: [
      "¿Cómo se hace?",
      "Escucha el `submit`",
      "Limpia con `trim`",
      "Comprueba cada campo",
      "Muestra el mensaje junto al campo",
    ],
    why: [
      "¿Por qué se hace también en el servidor?",
      "Porque lo que corre en el navegador se puede saltar. Aquí ayudas a la persona; allá proteges los datos.",
    ],
  },
  "Guardar datos con localStorage": {
    what: [
      "¿Qué es localStorage?",
      "Es un espacio del navegador donde guardas textos que siguen ahí al cerrar la pestaña.",
    ],
    how: [
      "¿Cómo se guarda una lista?",
      "Conviértela con `JSON.stringify`",
      "Guárdala con `setItem`",
      "Léela con `getItem` y `JSON.parse`",
      "Prevé que no haya nada",
    ],
    why: [
      "¿Por qué no guardar todo ahí?",
      "Porque queda en un solo equipo y cualquier código de la página puede leerlo. Nunca claves ni documentos.",
    ],
  },
  "Null, undefined, BigInt y Symbol": {
    what: [
      "¿Qué son null y undefined?",
      "`undefined` es un valor que nadie asignó. `null` es un vacío que tú pusiste a propósito.",
    ],
    how: [
      "¿Cómo se distinguen?",
      "Compara con `===`",
      "Usa `??` para un valor por defecto",
      'Recuerda que `typeof null` da `"object"`',
      "Usa BigInt solo con enteros enormes",
    ],
    why: [
      "¿Por qué conocerlos?",
      "Porque el error más común, leer una propiedad de `undefined`, casi siempre avisa que faltó un dato.",
    ],
  },
  "Operadores de asignación, lógicos y ternario": {
    what: [
      "¿Qué es un operador?",
      "Es un símbolo que hace algo con valores: asignar, sumar, combinar condiciones o elegir.",
    ],
    how: [
      "¿Cómo se usan los cortos?",
      "Acumula con `+=`",
      "Combina con `&&` y con dos barras",
      "Elige con `? :`",
      "Da un valor por defecto con `??`",
    ],
    why: [
      "¿Por qué no abusar del ternario?",
      "Porque ahorra líneas cuando hay dos opciones. Con tres, el siguiente que lo lea no lo entiende.",
    ],
  },
  "Ciclos do...while, anidados, break y continue": {
    what: [
      "¿Qué es do...while?",
      "Es un ciclo que primero hace y después pregunta, así que se ejecuta al menos una vez.",
    ],
    how: [
      "¿Cómo se controla un ciclo?",
      "Elige el que corresponde al caso",
      "Sal con `break`",
      "Salta una vuelta con `continue`",
      "Cuenta las vueltas si anidas",
    ],
    why: [
      "¿Por qué cuidar los anidados?",
      "Porque se multiplican: cien por cien son diez mil vueltas, y la página puede congelarse.",
    ],
  },
  "Alcance, hoisting y formas de escribir una función": {
    what: [
      "¿Qué es el alcance?",
      "Es la zona del código donde una variable existe y se puede usar.",
    ],
    how: [
      "¿Cómo se maneja?",
      "Declara lo más adentro posible",
      "Usa `const` y `let`, no `var`",
      "Declara antes de usar",
      "Elige función flecha para lo corto",
    ],
    why: [
      "¿Por qué no declarar todo afuera?",
      "Porque cualquier parte podría cambiar el valor y no sabrías quién fue.",
    ],
  },
  "Métodos de arrays: agregar, buscar y transformar": {
    what: [
      "¿Qué hacen los métodos de un array?",
      "Buscan, filtran, transforman o resumen una lista sin que escribas el ciclo.",
    ],
    how: [
      "¿Cómo se elige uno?",
      "`find` trae uno",
      "`filter` trae los que cumplen",
      "`map` transforma cada uno",
      "`reduce` los junta en un resultado",
    ],
    why: [
      "¿Por qué preferirlos?",
      "Porque el nombre dice la intención. Al leer `filter` ya sabes qué hace, sin seguir el ciclo.",
    ],
  },
  "Objetos por dentro: métodos, anidados y desestructuración": {
    what: [
      "¿Qué puede guardar un objeto?",
      "Datos, funciones y otros objetos. Una función dentro de un objeto se llama método.",
    ],
    how: [
      "¿Cómo se trabaja con él?",
      "Lee con punto o corchetes",
      "Usa `this` dentro del método",
      "Saca datos con desestructuración",
      "Copia con `...` antes de cambiar",
    ],
    why: [
      "¿Por qué copiar antes de cambiar?",
      "Porque dos nombres pueden apuntar al mismo objeto, y cambiar uno cambia el otro sin avisar.",
    ],
  },
  "Métodos de texto y de números": {
    what: [
      "¿Qué son los métodos de texto y número?",
      "Son acciones que ya trae cada valor: limpiar, cortar, buscar, redondear o dar formato.",
    ],
    how: [
      "¿Cómo se usan?",
      "Limpia con `trim`",
      "Busca con `includes`",
      "Redondea con `Math.round`",
      "Muestra con `toLocaleString`",
    ],
    why: [
      "¿Por qué guardar el resultado?",
      "Porque el texto original no cambia. Si no guardas lo que devuelve el método, no pasó nada.",
    ],
  },
  "JSON, errores con try/catch y depuración": {
    what: [
      "¿Qué es una excepción?",
      "Es un error que detiene el programa, a menos que lo atrapes y decidas qué hacer.",
    ],
    how: [
      "¿Cómo se maneja?",
      "Pon lo riesgoso en `try`",
      "Responde en `catch`",
      "Lanza los tuyos con `throw`",
      "Detén el código con un punto de interrupción",
    ],
    why: [
      "¿Por qué no atraparlo todo?",
      "Porque un `catch` vacío esconde la falla: el programa sigue, pero mal, y no te enteras.",
    ],
  },
  "Clases: moldes para crear objetos": {
    what: [
      "¿Qué es una clase?",
      "Es un molde para crear objetos que comparten la misma forma y los mismos métodos.",
    ],
    how: [
      "¿Cómo se crea?",
      "Escribe `class` y un nombre con mayúscula",
      "Recibe los datos en `constructor`",
      "Agrega métodos",
      "Crea objetos con `new`",
    ],
    why: [
      "¿Por qué no usarla siempre?",
      "Porque para un objeto suelto sobra. Sirve cuando vas a crear muchos iguales que hacen lo mismo.",
    ],
  },
  "Promesas, async/await y fetch": {
    what: [
      "¿Qué es una promesa?",
      "Es un valor que todavía no llega: puede cumplirse con un resultado o fallar con un error.",
    ],
    how: [
      "¿Cómo se espera?",
      "Marca la función con `async`",
      "Espera con `await`",
      "Revisa `respuesta.ok`",
      "Atrapa la falla con `try` y `catch`",
    ],
    why: [
      "¿Por qué no esperar detenido?",
      "Porque la página quedaría congelada mientras llegan los datos. Así sigue respondiendo.",
    ],
  },
  "Módulos: repartir el código en archivos": {
    what: [
      "¿Qué es un módulo?",
      "Es un archivo que comparte solo lo que decide exportar y pide lo que necesita de otros.",
    ],
    how: [
      "¿Cómo se usa?",
      "Exporta con `export`",
      "Trae con `import`",
      'Carga el principal con `type="module"`',
      "Abre la página desde un servidor local",
    ],
    why: [
      "¿Por qué repartir el código?",
      "Porque en un archivo de mil líneas todo se mezcla. Con módulos sabes dónde buscar cada cosa.",
    ],
  },
  "Crear, cambiar y quitar elementos del DOM": {
    what: [
      "¿Qué es un nodo?",
      "Es cada pieza de la página en el DOM. Puedes crearla, cambiarla, moverla o quitarla.",
    ],
    how: [
      "¿Cómo se agrega uno?",
      "Créalo con `createElement`",
      "Ponle texto con `textContent`",
      "Insértalo con `append`",
      "Quítalo con `remove`",
    ],
    why: [
      "¿Por qué usar textContent?",
      "Porque escribe el texto tal cual. Con `innerHTML`, lo que escribió un usuario podría ejecutarse.",
    ],
  },
};

export default cores;
