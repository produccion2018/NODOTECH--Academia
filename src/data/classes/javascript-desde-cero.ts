import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué es JavaScript y dónde se ejecuta": clase({
    description:
      "Escribes tus primeras instrucciones en la consola, las conectas a una página y aprendes a leer un mensaje de error.",
    objectives: [
      "Explicar qué agrega JavaScript a una página",
      "Ejecutar instrucciones en la consola y desde un archivo",
      "Conectar un archivo .js con defer",
      "Leer el tipo, el mensaje y la línea de un error",
    ],
    topics: [
      "JavaScript en el navegador y fuera de él",
      "Consola y console.log",
      "Archivo externo y defer",
      "Lectura de errores",
    ],
    concepts: [
      [
        "JavaScript",
        "Lenguaje de programación que ejecuta el navegador para dar comportamiento a una página.",
      ],
      ["Instrucción", "Orden que el programa ejecuta. Se ejecutan de arriba hacia abajo."],
      ["Consola", "Panel del navegador donde pruebas código y lees mensajes y errores."],
      [
        "defer",
        "Atributo que carga el archivo mientras se lee la página y lo ejecuta cuando el HTML está completo.",
      ],
    ],
    theory: `HTML describe el contenido y CSS su apariencia. Ninguno de los dos puede decidir. JavaScript sí: puede comprobar si una persona es mayor de edad, sumar el total de un carrito o mostrar un mensaje después de un clic.

## Dónde se ejecuta

Todos los navegadores modernos incluyen un motor que entiende JavaScript, así que no instalas nada para empezar. El código corre en el equipo de quien visita la página, no en el servidor. Eso tiene una consecuencia: cualquiera puede leerlo, por lo que nunca debe contener contraseñas.

También existe Node.js, que ejecuta JavaScript fuera del navegador, por ejemplo en un servidor. El lenguaje es el mismo, pero allí no hay página ni botones. Y no lo confundas con Java: el parecido está solo en el nombre.

## Dos formas de probar

La consola (F12, pestaña Consola) sirve para experimentos cortos: escribes una línea y ves el resultado. Para un programa que quieras conservar usas un archivo \`.js\` y lo conectas desde el HTML con \`<script src="app.js" defer></script>\`.

El \`defer\` importa. Sin él, el navegador ejecuta el archivo en cuanto lo encuentra, quizá antes de que existan los botones que el código busca.

## Los errores son información

Un error en rojo no es un regaño. Dice tres cosas: el tipo (\`ReferenceError\`), qué pasó (\`mensage is not defined\`) y dónde (\`app.js:3\`, la línea 3). Lee primero la línea que indica. Cuando un archivo tiene un error que lo detiene, las instrucciones siguientes no se ejecutan, así que corrige siempre el primero de la lista.`,
    example: `<!-- index.html -->
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <title>Mi primer programa</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Abre la consola</h1>
  </body>
</html>

<!-- app.js -->
// Esto es un comentario: el programa lo ignora
console.log("Hola desde app.js");
console.log(8 * 5); // 40`,
    exampleLanguage: "html",
    slidesTitle: "Qué es JavaScript y dónde se ejecuta",
    slides: [
      {
        title: "HTML describe, JavaScript decide",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "HTML", items: ['"Aquí hay un botón"'] },
            { title: "CSS", items: ['"El botón es azul"'] },
            { title: "JavaScript", items: ['"Al presionarlo, calcula el total"'] },
          ],
        },
      },
      {
        title: "¿Dónde corre el código?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Navegador",
              items: [
                "En el equipo del visitante",
                "Puede cambiar la página",
                "Cualquiera puede leerlo",
              ],
            },
            {
              title: "Node.js",
              items: [
                "En un servidor o tu equipo",
                "No hay página",
                "Trabaja con archivos y datos",
              ],
            },
          ],
        },
        note: "JavaScript y Java son lenguajes distintos.",
      },
      {
        title: "Tu primera instrucción",
        code: {
          language: "javascript",
          source: `console.log("Hola, Cartagena");
console.log(8 * 5); // 40`,
        },
        note: "Ábrela con F12, pestaña Consola. Escribe y presiona Enter.",
      },
      {
        title: "Del experimento al archivo",
        points: ["`src` indica el archivo.", "`defer` espera a que el HTML esté completo."],
        code: { language: "html", source: '<script src="app.js" defer></script>' },
      },
      {
        title: "Qué hace defer",
        diagram: {
          kind: "flujo",
          steps: ["Lee el HTML", "Descarga app.js a la vez", "Termina el HTML", "Ejecuta app.js"],
        },
      },
      {
        title: "Un programa va en orden",
        code: {
          language: "javascript",
          source: `console.log("Primero");
console.log("Segundo");
consol.log("Tercero"); // error: falta la e
console.log("Cuarto"); // no se ejecuta`,
        },
      },
      {
        title: "Cómo leer un error",
        code: {
          language: "text",
          source: `ReferenceError: consol is not defined
    at app.js:3

ReferenceError   el tipo
consol...        qué pasó
app.js:3         archivo y línea`,
        },
        note: "Corrige siempre el primer error: los demás pueden ser consecuencia de ese.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "JavaScript da comportamiento a la página.",
          "Consola para probar, archivo para guardar.",
          "El error te dice qué y dónde.",
        ],
      },
    ],
    activity: {
      title: "Rómpelo a propósito",
      instructions: `Crea \`index.html\` y \`app.js\` conectados con \`defer\`. Muestra en la consola tu nombre, tu ciudad y el resultado de una multiplicación.

Luego provoca tres errores distintos, uno a la vez:

- Escribe mal \`console\`.
- Quita una comilla de cierre.
- Cambia el nombre del archivo en \`src\`.

Para cada uno anota el mensaje, la línea que indica y cómo lo corregiste. Esa tabla te servirá todo el curso.`,
    },
    questions: [
      opcion(
        "¿Qué indica `app.js:12` en un mensaje de error?",
        "El archivo y la línea donde ocurrió",
        ["Que hay 12 errores", "Que el archivo pesa 12 KB", "La versión de JavaScript"],
        "Es el primer lugar donde debes mirar.",
      ),
      opcion(
        "¿Para qué sirve defer?",
        "Para ejecutar el archivo cuando el HTML ya está completo",
        [
          "Para repetir el programa",
          "Para ocultar el código al visitante",
          "Para acelerar tu computador",
        ],
        "Así el código encuentra los elementos de la página que necesita.",
      ),
      vf(
        "Es seguro guardar una contraseña en un archivo JavaScript de la página.",
        false,
        "El navegador descarga ese archivo y cualquiera puede leerlo.",
      ),
      opcion(
        "La tercera instrucción de un archivo produce un error. ¿Qué pasa con la cuarta?",
        "No se ejecuta",
        ["Se ejecuta primero", "Se ejecuta dos veces", "Se corrige sola"],
        "Un error no controlado detiene la ejecución de ese archivo.",
      ),
      opcion(
        "¿Qué relación hay entre Java y JavaScript?",
        "Son lenguajes distintos con nombres parecidos",
        [
          "JavaScript es la versión web de Java",
          "Java es la versión nueva",
          "Son dos nombres del mismo lenguaje",
        ],
        "El parecido del nombre es histórico; se usan y se escriben de forma diferente.",
      ),
    ],
    resources: [
      [
        "MDN: ¿qué es JavaScript?",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_is_JavaScript",
      ],
      [
        "MDN: qué salió mal, leer errores",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_went_wrong",
      ],
    ],
  }),

  "Variables con let y const": clase({
    description:
      "Guardas valores con un nombre para reutilizarlos y decides cuáles pueden cambiar.",
    objectives: [
      "Declarar variables con let y const",
      "Elegir nombres que expliquen el contenido",
      "Combinar texto y variables con plantillas",
      "Corregir los errores más comunes al declarar",
    ],
    topics: [
      "Declarar y asignar",
      "let y const",
      "Nombres válidos y claros",
      "Plantillas de texto",
    ],
    concepts: [
      ["Variable", "Nombre asociado a un valor para usarlo más adelante."],
      ["Asignar", "Guardar un valor en una variable con el signo `=`."],
      ["const", "Declaración que impide volver a asignar otro valor al mismo nombre."],
      [
        "Plantilla de texto",
        "Texto entre comillas invertidas que permite insertar valores con `${}`.",
      ],
    ],
    theory: `Un programa necesita recordar cosas: el nombre de la persona, el precio, cuántas clases vio. Una variable guarda ese dato con un nombre. Imagina una etiqueta pegada a una caja: usas la etiqueta sin tener que recordar qué hay adentro.

## Declarar y asignar

\`let clases = 3;\` hace dos cosas: crea el nombre y le asigna un valor. El signo \`=\` no significa "es igual a", sino "guarda lo de la derecha en lo de la izquierda". Por eso \`clases = clases + 1\` tiene sentido: calcula el valor actual más uno y guarda el resultado.

La palabra \`let\` se escribe una sola vez, al crear la variable. Repetirla con el mismo nombre en el mismo bloque da un \`SyntaxError\`.

## ¿let o const?

Con \`const\` no puedes reasignar. Empieza siempre por \`const\` y cambia a \`let\` solo si el valor de verdad va a cambiar. Quien lea tu código sabrá de inmediato qué se mueve y qué no. En código antiguo verás \`var\`; tiene reglas de alcance confusas y hoy no hace falta.

## Buenos nombres

Se usan letras, números, \`_\` y \`$\`, sin espacios y sin empezar por número. La costumbre en JavaScript es camelCase: \`precioTotal\`. Mayúsculas y minúsculas importan: \`precio\` y \`Precio\` son distintas. Más allá de lo válido, busca lo claro: \`d\` no dice nada; \`diasRestantes\` se explica solo.

## Texto con valores

Las comillas invertidas permiten mezclar: \`Hola, \${nombre}\`. Es más legible que ir sumando pedazos con \`+\`, y es difícil olvidar un espacio.`,
    example: `const nombre = "Laura";
const precioClase = 25000;
let clasesTomadas = 3;

clasesTomadas = clasesTomadas + 1;

const total = precioClase * clasesTomadas;

console.log(\`\${nombre} tomó \${clasesTomadas} clases.\`);
// Laura tomó 4 clases.
console.log(\`Total: $\${total}\`);
// Total: $100000`,
    exampleLanguage: "javascript",
    slidesTitle: "Variables con let y const",
    slides: [
      {
        title: "Una etiqueta para un valor",
        code: {
          language: "javascript",
          source: `const ciudad = "Cartagena";
console.log(ciudad); // Cartagena`,
        },
        note: 'Sin comillas usas la variable; con comillas, "ciudad" es solo un texto.',
      },
      {
        title: "El signo = guarda",
        code: {
          language: "javascript",
          source: `let clases = 3;
clases = clases + 1;
console.log(clases); // 4`,
        },
        diagram: {
          kind: "flujo",
          steps: ["Calcula clases + 1", "Obtiene 4", "Guarda 4 en clases"],
        },
      },
      {
        title: "let y const",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "const",
              items: ["No se reasigna", "Úsala por defecto", "Nombre, precio, impuesto"],
            },
            { title: "let", items: ["Puede cambiar", "Contadores", "Totales que se acumulan"] },
          ],
        },
      },
      {
        title: "Qué pasa si reasignas una const",
        code: {
          language: "javascript",
          source: `const total = 5;
total = 6;
// TypeError: Assignment to constant variable.`,
        },
      },
      {
        title: "Nombres",
        diagram: {
          kind: "tabla",
          headers: ["Nombre", "¿Funciona?", "Comentario"],
          rows: [
            ["`precioTotal`", "Sí", "Claro"],
            ["`2precio`", "No", "Empieza por número"],
            ["`precio total`", "No", "Tiene espacio"],
            ["`x`", "Sí", "No explica nada"],
          ],
        },
      },
      {
        title: "Texto con variables",
        code: {
          language: "javascript",
          source: `const nombre = "Laura";
const clases = 4;

"Hola, " + nombre + ". Llevas " + clases; // difícil de leer
\`Hola, \${nombre}. Llevas \${clases}\`;      // claro`,
        },
        note: "Son comillas invertidas, no comillas simples.",
      },
      {
        title: "Errores frecuentes",
        points: [
          "Escribir `let` dos veces para la misma variable.",
          "Usar una variable antes de declararla.",
          "Cambiar una mayúscula: `Nombre` no es `nombre`.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "const por defecto, let si cambia.",
          "= guarda, no compara.",
          "Un buen nombre evita un comentario.",
        ],
      },
    ],
    activity: {
      title: "Tu ficha en variables",
      instructions: `En \`ficha.js\`, declara tu nombre, tu ciudad, el precio de un pasaje y la cantidad de pasajes que usas por semana. Decide \`const\` o \`let\` para cada una.

- Calcula el gasto semanal y el de cuatro semanas.
- Suma dos pasajes a la cantidad semanal y vuelve a calcular.
- Muestra una frase con plantilla de texto antes y después del cambio.

Observa: ¿se actualizó solo el gasto que ya habías calculado? Escribe un comentario con tu explicación.`,
    },
    questions: [
      opcion(
        "¿Qué pasa si ejecutas `const total = 5; total = 6;`?",
        "Se produce un TypeError",
        [
          "total pasa a valer 6",
          "total sigue en 5 y no hay ningún aviso",
          "Se crea una segunda variable",
        ],
        "Una const no acepta una nueva asignación.",
      ),
      opcion(
        "¿Qué muestra `let a = 2; a = a + 3; console.log(a);`?",
        "5",
        ["2", "23", "a + 3"],
        "Se calcula 2 + 3 y el resultado se guarda de nuevo en a.",
      ),
      opcion(
        "¿Cuál es un nombre válido y claro?",
        "diasRestantes",
        ["dias restantes", "3dias", "let"],
        "Los otros tienen un espacio, empiezan por número o son una palabra reservada.",
      ),
      opcion(
        "`const precio = 10; const doble = precio * 2;` Si precio fuera let y luego cambiara a 50, ¿cuánto valdría doble?",
        "20, porque se calculó antes del cambio",
        ["100, porque se actualiza solo", "50", "Daría error"],
        "Una variable guarda el resultado del momento, no la fórmula.",
      ),
      vf(
        "En `Hola, ${nombre}` se necesitan comillas invertidas para que se inserte el valor.",
        true,
        "Con comillas simples o dobles se mostraría el texto ${nombre} tal cual.",
      ),
    ],
    resources: [
      [
        "MDN: almacenar información en variables",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Variables",
      ],
      [
        "MDN: plantillas de texto",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals",
      ],
    ],
  }),

  "Tipos de datos y operadores": clase({
    description:
      "Reconoces con qué clase de dato trabajas y evitas las sorpresas de sumar, comparar y combinar condiciones.",
    objectives: [
      "Identificar los tipos primitivos con typeof",
      "Convertir texto a número y detectar NaN",
      "Comparar con === y !==",
      "Combinar condiciones con &&, || y !",
    ],
    topics: [
      "string, number, boolean, undefined y null",
      "Operadores aritméticos",
      "Conversión de tipos",
      "Comparación y lógica",
    ],
    concepts: [
      ["Tipo de dato", "Clase de valor. Determina qué operaciones tienen sentido."],
      [
        "NaN",
        '"Not a Number": resultado de una operación numérica imposible, como `Number("hola")`.',
      ],
      ["Igualdad estricta (===)", "Compara valor y tipo, sin convertir nada."],
      ["Operador lógico", "Combina valores verdaderos o falsos: `&&` (y), `||` (o), `!` (no)."],
    ],
    theory: `Para una persona, 5 y "5" son casi lo mismo. Para JavaScript no: el primero es un número y el segundo, un texto. Muchos errores de principiantes nacen ahí.

## Los tipos que más usarás

- \`string\`: texto entre comillas.
- \`number\`: enteros y decimales. El decimal se escribe con punto: \`3.5\`.
- \`boolean\`: \`true\` o \`false\`.
- \`undefined\`: la variable existe, pero nadie le dio valor.
- \`null\`: alguien decidió dejarla vacía.

\`typeof valor\` te dice el tipo. Tiene una rareza histórica: \`typeof null\` devuelve \`"object"\`.

## Sumar y concatenar

El \`+\` suma números, pero une textos. Si uno de los dos es texto, une: \`"5" + 2\` da \`"52"\`. En cambio \`"5" - 2\` da \`3\`, porque la resta no existe para textos y JavaScript convierte. Todo lo que viene de un campo de formulario es texto, así que conviértelo primero con \`Number(...)\`. Si la conversión falla, el resultado es \`NaN\`, y lo compruebas con \`Number.isNaN(resultado)\`.

El operador \`%\` da el resto de una división. \`7 % 2\` es 1. Sirve para saber si un número es par: \`n % 2 === 0\`.

## Comparar

Usa \`===\` y \`!==\`, que comparan valor y tipo. \`==\` convierte antes de comparar y acepta cosas como \`0 == ""\`. Con la versión estricta no hay sorpresas.

## Combinar

\`&&\` exige que ambas partes se cumplan. \`||\` acepta con una. \`!\` invierte. \`edad >= 18 && tieneDocumento\` se lee casi como en español.

Un aviso sobre decimales: \`0.1 + 0.2\` da \`0.30000000000000004\`. No es un error tuyo, es la forma en que los computadores guardan decimales. Con dinero, trabaja en pesos enteros.`,
    example: `const textoEdad = "20"; // así llega desde un formulario
const edad = Number(textoEdad);
const tieneDocumento = true;

console.log(textoEdad + 1); // "201"
console.log(edad + 1);      // 21

const puedeEntrar = edad >= 18 && tieneDocumento;
console.log(puedeEntrar);   // true

const asistentes = 7;
console.log(asistentes % 2 === 0); // false: es impar`,
    exampleLanguage: "javascript",
    slidesTitle: "Tipos de datos y operadores",
    slides: [
      {
        title: '5 y "5" no son lo mismo',
        code: {
          language: "javascript",
          source: `typeof 5;     // "number"
typeof "5";   // "string"
typeof true;  // "boolean"`,
        },
      },
      {
        title: "Cinco tipos para empezar",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ejemplo", "Uso"],
          rows: [
            ["string", '`"Ana"`', "Texto"],
            ["number", "`3.5`", "Cantidades"],
            ["boolean", "`true`", "Sí o no"],
            ["undefined", "`let x;`", "Sin valor aún"],
            ["null", "`null`", "Vacío a propósito"],
          ],
        },
      },
      {
        title: "El + tiene dos trabajos",
        code: {
          language: "javascript",
          source: `5 + 2;     // 7
"5" + 2;   // "52"
"5" - 2;   // 3`,
        },
        note: "Si uno de los dos es texto, + une en lugar de sumar.",
      },
      {
        title: "Convierte antes de calcular",
        code: {
          language: "javascript",
          source: `Number("20");    // 20
Number("veinte"); // NaN
Number.isNaN(Number("veinte")); // true`,
        },
        note: "Lo que se escribe en un formulario siempre llega como texto.",
      },
      {
        title: "El resto también sirve",
        code: {
          language: "javascript",
          source: `7 % 2; // 1
8 % 2; // 0  → es par`,
        },
      },
      {
        title: "Compara con tres iguales",
        code: {
          language: "javascript",
          source: `5 === "5"; // false: distinto tipo
5 == "5";  // true: convirtió sin avisar
5 !== 4;   // true`,
        },
      },
      {
        title: "Combinar condiciones",
        diagram: {
          kind: "tabla",
          headers: ["Operador", "Se lee", "Es verdadero si"],
          rows: [
            ["`&&`", "y", "Se cumplen ambas"],
            ["`||`", "o", "Se cumple al menos una"],
            ["`!`", "no", "La condición es falsa"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pregunta el tipo con typeof.",
          "Number() para lo que llega de un formulario.",
          "=== siempre.",
        ],
      },
    ],
    activity: {
      title: "Predice y comprueba",
      instructions: `Antes de ejecutar, escribe en papel el resultado de cada línea:

- \`"3" + 4\`
- \`"3" * 4\`
- \`10 % 4\`
- \`"10" === 10\`
- \`!(5 > 3)\`
- \`true && 4 < 2\`

Compruébalas en la consola. Para cada una que fallaste, escribe la regla que la explica. Después crea un programa que reciba dos precios como texto y muestre la suma correcta.`,
    },
    questions: [
      opcion(
        '¿Cuánto da `"8" + 2`?',
        '"82"',
        ["10", "NaN", "Un error"],
        "Uno de los valores es texto, así que + los une.",
      ),
      opcion(
        "¿Cuál comprueba si n es par?",
        "`n % 2 === 0`",
        ["`n / 2 === 0`", "`n % 2 === 1`", "`n === par`"],
        "Un número es par cuando al dividirlo entre 2 el resto es 0.",
      ),
      opcion(
        '¿Qué devuelve `Number("doce")`?',
        "NaN",
        ["12", '"doce"', "null"],
        "El texto no representa un número, así que la conversión da NaN.",
      ),
      opcion(
        "Para entrar se necesita ser mayor de edad y tener boleta. ¿Qué expresión lo dice?",
        "`edad >= 18 && tieneBoleta`",
        [
          "`edad >= 18 || tieneBoleta`",
          "`edad > 18 && !tieneBoleta`",
          "`edad = 18 && tieneBoleta`",
        ],
        "Deben cumplirse las dos. Con || bastaría una y con > 18 dejarías fuera a quien tiene 18.",
      ),
      vf(
        '`5 === "5"` da true.',
        false,
        "=== compara también el tipo: number y string son distintos.",
      ),
    ],
    resources: [
      [
        "MDN: tipos de datos y estructuras",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Data_structures",
      ],
      [
        "MDN: números y operadores",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Math",
      ],
    ],
  }),

  "Condicionales: if, else y switch": clase({
    description:
      "Haces que tu programa tome caminos distintos según los datos, sin dejar casos olvidados.",
    objectives: [
      "Escribir decisiones con if, else if y else",
      "Ordenar condiciones de la más específica a la más general",
      "Usar switch cuando se compara un mismo valor",
      "Probar los valores límite",
    ],
    topics: [
      "if y else",
      "else if y orden de evaluación",
      "switch y break",
      "Valores que cuentan como falsos",
    ],
    concepts: [
      ["Condicional", "Estructura que ejecuta un bloque solo si se cumple una condición."],
      ["Bloque", "Grupo de instrucciones entre llaves `{ }`."],
      [
        "Valor falsy",
        'Valor que cuenta como falso en una condición: `false`, `0`, `""`, `null`, `undefined` y `NaN`.',
      ],
      ["Caso límite", "Valor justo en el borde de una regla, donde suelen esconderse los errores."],
    ],
    theory: `Un programa sin decisiones hace siempre lo mismo. Con \`if\` compruebas una condición y ejecutas un bloque solo si es verdadera. \`else\` cubre lo contrario.

## Varios caminos

Cuando hay más de dos opciones encadenas \`else if\`. JavaScript evalúa de arriba hacia abajo y se queda con la primera condición verdadera; las demás ni se miran. Por eso el orden importa. Si para una nota preguntas primero \`nota >= 3\` y después \`nota >= 4.5\`, nadie llegará nunca a la segunda, porque un 4.8 ya cumplió la primera.

## Piensa en los bordes

Si la entrada es gratis para menores de 12 años, ¿qué pasa con alguien que tiene 12? La diferencia entre \`<\` y \`<=\` cambia la respuesta. Prueba siempre tres valores: uno por debajo, el exacto y uno por encima. También pregúntate qué ocurre con un dato inesperado, como una edad negativa.

## switch

Cuando comparas un mismo valor contra varias opciones fijas, \`switch\` se lee mejor. Cada \`case\` necesita \`break\`; si lo olvidas, la ejecución continúa en el siguiente caso aunque no coincida. \`default\` funciona como el \`else\` final.

## Valores que cuentan como falsos

En \`if (nombre)\` no hay una comparación, y aun así funciona: un texto vacío cuenta como falso. También \`0\`, \`null\`, \`undefined\` y \`NaN\`. Cuidado con el cero: \`if (cantidad)\` trata al 0 como "no hay dato", aunque sea una respuesta válida. En ese caso compara de forma explícita: \`cantidad !== undefined\`.

Para elegir entre dos valores en una línea existe el operador ternario: \`edad >= 18 ? "Adulto" : "Menor"\`. Úsalo solo cuando quepa cómodo de leer.`,
    example: `const nota = 4.6;
let mensaje;

if (nota < 0 || nota > 5) {
  mensaje = "Nota no válida";
} else if (nota >= 4.5) {
  mensaje = "Excelente";
} else if (nota >= 3) {
  mensaje = "Aprobado";
} else {
  mensaje = "Necesita refuerzo";
}

console.log(mensaje); // Excelente`,
    exampleLanguage: "javascript",
    slidesTitle: "Condicionales: if, else y switch",
    slides: [
      {
        title: "Decidir",
        code: {
          language: "javascript",
          source: `const edad = 15;

if (edad >= 18) {
  console.log("Puede entrar");
} else {
  console.log("Necesita un acompañante");
}`,
        },
      },
      {
        title: "Varios caminos, gana el primero",
        diagram: {
          kind: "flujo",
          steps: ["¿nota >= 4.5? Excelente", "Si no, ¿nota >= 3? Aprobado", "Si no, Refuerzo"],
        },
        note: "Al encontrar una condición verdadera, se ignoran las siguientes.",
      },
      {
        title: "El orden puede ocultar un camino",
        code: {
          language: "javascript",
          source: `// Con nota = 4.8 muestra "Aprobado"
if (nota >= 3) {
  console.log("Aprobado");
} else if (nota >= 4.5) {
  console.log("Excelente"); // nunca se alcanza
}`,
        },
      },
      {
        title: "Prueba los bordes",
        points: ["Regla: menores de 12 entran gratis."],
        diagram: {
          kind: "tabla",
          headers: ["Edad", "`edad < 12`", "Resultado"],
          rows: [
            ["11", "true", "Gratis"],
            ["12", "false", "Paga"],
            ["13", "false", "Paga"],
          ],
        },
      },
      {
        title: "switch para opciones fijas",
        code: {
          language: "javascript",
          source: `switch (turno) {
  case "mañana":
    console.log("9:00");
    break;
  case "noche":
    console.log("19:00");
    break;
  default:
    console.log("Turno desconocido");
}`,
        },
        note: "Sin break, el programa sigue de largo hacia el siguiente caso.",
      },
      {
        title: "Cuentan como falso",
        points: ['`false`, `0`, `""`, `null`, `undefined`, `NaN`.'],
        code: {
          language: "javascript",
          source: `const nombre = "";
if (!nombre) console.log("Escribe tu nombre");`,
        },
        note: "Cuidado: 0 también es falso, aunque sea una cantidad válida.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "De lo más específico a lo más general.",
          "Prueba debajo, en el borde y encima.",
          "switch con break y default.",
        ],
      },
    ],
    activity: {
      title: "Calculadora de pasajes",
      instructions: `Escribe un programa con una variable \`edad\` y otra \`esEstudiante\`. Reglas inventadas para el ejercicio:

- Menores de 5: gratis.
- Mayores de 62: 1500.
- Estudiantes: 2000.
- Los demás: 3000.
- Edad negativa o mayor de 120: "Edad no válida".

Haz una tabla con al menos ocho pruebas que incluya los bordes 4, 5, 62 y 63. ¿Qué debe pagar un estudiante de 70 años? Decide una regla y justifícala en un comentario.`,
    },
    questions: [
      opcion(
        "Con nota = 4.8, ¿qué muestra `if (nota >= 3) {A} else if (nota >= 4.5) {B}`?",
        "A",
        ["B", "A y B", "Nada"],
        "La primera condición verdadera gana y las demás no se evalúan.",
      ),
      opcion(
        "¿Qué ocurre si olvidas break en un case que coincide?",
        "También se ejecuta el siguiente caso",
        ["El programa se cierra", "Se vuelve a empezar", "Se ejecuta solo default"],
        "La ejecución continúa hasta encontrar un break o el final del switch.",
      ),
      opcion(
        "Entran gratis los menores de 12. ¿Qué valor es más importante probar?",
        "12",
        ["5", "30", "100"],
        "Es el borde de la regla: ahí se nota si usaste < o <=.",
      ),
      opcion(
        "¿Cuál de estos valores cuenta como falso?",
        "0",
        ['"false"', '"0"', "-1"],
        'El número 0 es falsy. Los textos no vacíos, incluso "0", y los negativos cuentan como verdaderos.',
      ),
      vf(
        "`if (cantidad)` puede fallar cuando la cantidad es 0.",
        true,
        "El cero cuenta como falso, así que el programa creería que no hay dato.",
      ),
    ],
    resources: [
      [
        "MDN: tomar decisiones con condicionales",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Conditionals",
      ],
      [
        "MDN: switch",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/switch",
      ],
    ],
  }),

  "Bucles: for y while": clase({
    description:
      "Repites instrucciones sin copiarlas y controlas con precisión cuándo se detiene la repetición.",
    objectives: [
      "Leer las tres partes de un for",
      "Elegir entre for y while",
      "Acumular resultados dentro de un bucle",
      "Detectar y evitar bucles infinitos",
    ],
    topics: [
      "Partes de un for",
      "while",
      "Contadores y acumuladores",
      "break, continue y bucles infinitos",
    ],
    concepts: [
      ["Bucle", "Estructura que repite un bloque mientras una condición sea verdadera."],
      ["Iteración", "Cada una de las repeticiones."],
      ["Acumulador", "Variable que va sumando o juntando resultados en cada vuelta."],
      ["Bucle infinito", "Repetición que nunca llega a una condición falsa y bloquea la página."],
    ],
    theory: `Imagina mostrar los números del 1 al 100. Podrías escribir cien líneas, pero un cambio pequeño te obligaría a corregir cien veces. Un bucle lo resuelve en tres.

## Las partes de for

\`for (let i = 1; i <= 5; i++)\` tiene tres piezas separadas por punto y coma:

- El inicio, \`let i = 1\`, ocurre una sola vez.
- La condición, \`i <= 5\`, se comprueba antes de cada vuelta.
- El avance, \`i++\`, suma uno al terminar cada vuelta.

Cuando \`i\` llega a 6, la condición es falsa y el bucle termina. Si dudas, haz una tabla en papel con el valor de \`i\` en cada vuelta: es la mejor forma de encontrar un error.

## for o while

Usa \`for\` cuando sabes cuántas veces repetir. Usa \`while\` cuando depende de algo que cambia: "mientras queden cupos", "mientras el ahorro no llegue a la meta". En \`while\` nadie avanza por ti: dentro del bloque debe haber algo que acerque la condición a falso.

## Acumular

El patrón más frecuente es crear una variable antes del bucle, modificarla en cada vuelta y usarla después. Si la declaras dentro, se reinicia en cada repetición y solo conservas la última.

## El bucle que no termina

Si la condición nunca es falsa, la pestaña se congela. Las causas habituales son olvidar el avance o avanzar en la dirección contraria. Si te pasa, cierra la pestaña y revisa la condición antes de volver a abrir.

\`break\` sale del bucle de inmediato y \`continue\` salta a la siguiente vuelta. Úsalos con moderación: una buena condición suele ser más clara.`,
    example: `// ¿Cuántas semanas necesito para ahorrar 200.000?
const meta = 200000;
const ahorroSemanal = 35000;
let ahorrado = 0;
let semanas = 0;

while (ahorrado < meta) {
  ahorrado = ahorrado + ahorroSemanal;
  semanas++;
  console.log(\`Semana \${semanas}: \${ahorrado}\`);
}

console.log(\`Lo logras en \${semanas} semanas.\`); // 6`,
    exampleLanguage: "javascript",
    slidesTitle: "Bucles: for y while",
    slides: [
      {
        title: "Repetir sin copiar",
        code: {
          language: "javascript",
          source: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// 1 2 3 4 5`,
        },
      },
      {
        title: "Tres partes",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Ejemplo", "Cuándo ocurre"],
          rows: [
            ["Inicio", "`let i = 1`", "Una vez"],
            ["Condición", "`i <= 5`", "Antes de cada vuelta"],
            ["Avance", "`i++`", "Después de cada vuelta"],
          ],
        },
      },
      {
        title: "El ciclo de un for",
        diagram: {
          kind: "flujo",
          steps: ["Inicio", "¿Se cumple?", "Ejecuta el bloque", "Avanza", "Vuelve a preguntar"],
        },
      },
      {
        title: "¿for o while?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "for", items: ["Sé cuántas veces", "10 filas, 7 días"] },
            { title: "while", items: ["Depende de algo que cambia", "Hasta llegar a la meta"] },
          ],
        },
      },
      {
        title: "Acumular un total",
        code: {
          language: "javascript",
          source: `let suma = 0; // antes del bucle
for (let i = 1; i <= 4; i++) {
  suma = suma + i;
}
console.log(suma); // 10`,
        },
        note: "Si suma se declara dentro, empieza en 0 en cada vuelta.",
      },
      {
        title: "Hazlo en papel",
        diagram: {
          kind: "tabla",
          headers: ["Vuelta", "i", "suma"],
          rows: [
            ["1", "1", "1"],
            ["2", "2", "3"],
            ["3", "3", "6"],
            ["4", "4", "10"],
          ],
        },
      },
      {
        title: "El bucle que no termina",
        code: {
          language: "javascript",
          source: `let n = 1;
while (n < 5) {
  console.log(n);
  // falta n++ : n siempre vale 1
}`,
        },
        note: "Antes de ejecutar pregúntate: ¿qué hace que esto se detenga?",
      },
      {
        title: "Lo que te llevas",
        points: [
          "for si conoces la cantidad; while si depende de una condición.",
          "El acumulador nace fuera.",
          "Algo debe acercarte al final.",
        ],
      },
    ],
    activity: {
      title: "Tres bucles útiles",
      instructions: `Resuelve cada uno y acompáñalo de una tabla en papel con las tres primeras vueltas.

- Muestra la tabla de multiplicar del 7, del 1 al 10, con el formato \`7 x 3 = 21\`.
- Suma solo los números pares del 1 al 50. El resultado debe ser 650.
- Una planta mide 12 cm y crece 3 cm por semana. ¿En cuántas semanas supera 40 cm? Usa \`while\`.

Para terminar, escribe un bucle infinito en un comentario, sin ejecutarlo, y explica cómo lo corregirías.`,
    },
    questions: [
      opcion(
        "¿Cuántas veces se ejecuta `for (let i = 0; i < 3; i++)`?",
        "3",
        ["2", "4", "Infinitas"],
        "i vale 0, 1 y 2. Con 3 la condición ya es falsa.",
      ),
      opcion(
        "¿Qué provoca un bucle infinito en un while?",
        "Que nada dentro del bloque acerque la condición a falso",
        ["Usar console.log", "Que la condición empiece siendo falsa", "Usar const fuera del bucle"],
        "Si la condición nunca cambia, el bucle no puede terminar.",
      ),
      opcion(
        "¿Dónde declaras la variable que acumula una suma?",
        "Antes del bucle",
        ["Dentro del bloque", "Después del bucle", "En la condición"],
        "Dentro se reiniciaría en cada vuelta; después no existiría durante el bucle.",
      ),
      opcion(
        "Quieres repetir hasta que se acaben los cupos, sin saber cuántas veces será. ¿Qué usas?",
        "while",
        ["switch", "const", "if"],
        "La repetición depende de una condición que cambia, no de una cantidad conocida.",
      ),
      vf(
        "Si la condición de un while es falsa desde el inicio, su bloque no se ejecuta nunca.",
        true,
        "La condición se comprueba antes de la primera vuelta.",
      ),
    ],
    resources: [
      [
        "MDN: bucles",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Loops",
      ],
      [
        "MDN: bucles e iteración, guía",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Loops_and_iteration",
      ],
    ],
  }),

  "Funciones y parámetros": clase({
    description:
      "Empaquetas instrucciones con un nombre para usarlas cuando quieras, con datos distintos cada vez.",
    objectives: [
      "Definir y llamar una función",
      "Diferenciar parámetro y argumento",
      "Distinguir return de console.log",
      "Dividir un problema en funciones pequeñas",
    ],
    topics: [
      "Declarar y llamar",
      "Parámetros y argumentos",
      "return",
      "Alcance y funciones flecha",
    ],
    concepts: [
      ["Función", "Bloque de código con nombre que se ejecuta cuando lo llamas."],
      ["Parámetro", "Nombre que la función usa para el dato que recibirá."],
      ["Argumento", "Valor concreto que entregas al llamar la función."],
      ["Alcance (scope)", "Zona del programa donde una variable existe."],
    ],
    theory: `Cuando escribes el mismo cálculo por segunda vez, es momento de una función. La defines una vez, le pones nombre y la llamas cada que la necesitas. Si la regla cambia, corriges en un solo lugar.

## Definir no es ejecutar

\`function saludar() { ... }\` solo guarda las instrucciones. No pasa nada hasta que escribes \`saludar()\`. Los paréntesis son la orden de ejecutar.

## Parámetros y argumentos

Los parámetros son los huecos de la función; los argumentos, los valores que pones en ellos. En \`function calcularTotal(precio, cantidad)\`, los parámetros son \`precio\` y \`cantidad\`. En \`calcularTotal(5000, 3)\`, los argumentos son 5000 y 3, y se asignan por orden. Puedes dar un valor por defecto: \`cantidad = 1\`.

## return entrega el resultado

\`console.log\` muestra algo a la persona que programa. \`return\` entrega un valor al programa para seguir usándolo. Una función que solo imprime no se puede reutilizar en otro cálculo: su resultado es \`undefined\`. Además, \`return\` termina la función; lo que escribas después no se ejecuta.

## Alcance

Las variables creadas dentro de una función existen solo ahí. Eso es bueno: puedes usar el nombre \`total\` en dos funciones sin que se estorben. Prefiere recibir datos como parámetros en lugar de leer variables de afuera, así la función depende solo de lo que le entregas y es fácil de probar.

## Funciones flecha

\`const doble = (n) => n * 2;\` es una forma corta. Sin llaves, el resultado se devuelve solo; con llaves necesitas escribir \`return\`. Las usarás mucho con listas y eventos.

Una buena función hace una cosa y su nombre es un verbo: \`calcularTotal\`, \`esMayorDeEdad\`.`,
    example: `function calcularTotal(precio, cantidad = 1) {
  return precio * cantidad;
}

function aplicarDescuento(total, porcentaje) {
  return total - (total * porcentaje) / 100;
}

const subtotal = calcularTotal(12000, 3);       // 36000
const aPagar = aplicarDescuento(subtotal, 10);  // 32400

console.log(\`Debes pagar $\${aPagar}\`);
console.log(calcularTotal(12000)); // 12000: cantidad vale 1`,
    exampleLanguage: "javascript",
    slidesTitle: "Funciones y parámetros",
    slides: [
      {
        title: "Una vez escrita, muchas veces usada",
        code: {
          language: "javascript",
          source: `function saludar(nombre) {
  return \`Hola, \${nombre}\`;
}

saludar("Ana");    // "Hola, Ana"
saludar("Hugo");   // "Hola, Hugo"`,
        },
      },
      {
        title: "Definir y llamar",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Definir",
              items: ["`function saludar() { }`", "Guarda las instrucciones", "No ejecuta nada"],
            },
            { title: "Llamar", items: ["`saludar()`", "Los paréntesis la ejecutan"] },
          ],
        },
      },
      {
        title: "Entra un dato, sale un resultado",
        diagram: {
          kind: "flujo",
          steps: ["Argumentos: 5000 y 3", "calcularTotal", "return: 15000"],
        },
      },
      {
        title: "Parámetro y argumento",
        code: {
          language: "javascript",
          source: `function calcularTotal(precio, cantidad) { // parámetros
  return precio * cantidad;
}

calcularTotal(5000, 3); // argumentos`,
        },
        note: "Se emparejan por orden: el primero con el primero.",
      },
      {
        title: "return no es console.log",
        code: {
          language: "javascript",
          source: `function suma(a, b) {
  console.log(a + b); // lo muestra
}

const r = suma(2, 3); // muestra 5
r * 2;                // NaN: r es undefined`,
        },
        note: "Si quieres seguir usando el resultado, necesitas return.",
      },
      {
        title: "Lo de adentro se queda adentro",
        code: {
          language: "javascript",
          source: `function calcular() {
  const total = 100;
  return total;
}

console.log(total); // ReferenceError`,
        },
      },
      {
        title: "La forma corta",
        code: {
          language: "javascript",
          source: `const doble = (n) => n * 2;

const doble2 = (n) => {
  return n * 2; // con llaves, return es obligatorio
};`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una función, una tarea, un verbo como nombre.",
          "Recibe por parámetros, entrega con return.",
          "Si copiaste y pegaste, quizá era una función.",
        ],
      },
    ],
    activity: {
      title: "Una cuenta de restaurante",
      instructions: `Escribe cuatro funciones pequeñas que usen \`return\`:

- \`calcularSubtotal(precioPlato, personas)\`
- \`calcularPropina(subtotal, porcentaje = 10)\`
- \`calcularTotal(subtotal, propina)\`
- \`dividirCuenta(total, personas)\`. Decide qué devuelve si \`personas\` es 0.

Combínalas para una mesa de 4 personas con platos de 28000. Luego cambia un solo dato y comprueba que todo se actualiza al volver a ejecutar. Ninguna función debe leer variables de afuera.`,
    },
    questions: [
      opcion(
        "¿Qué vale r después de `function f() { console.log(3); } const r = f();`?",
        "undefined",
        ["3", '"3"', "null"],
        "La función muestra 3, pero no lo devuelve. Sin return, el resultado es undefined.",
      ),
      opcion(
        "En `area(4, 5)`, ¿qué son 4 y 5?",
        "Argumentos",
        ["Parámetros", "Variables globales", "Condiciones"],
        "Los argumentos son los valores concretos; los parámetros son los nombres en la definición.",
      ),
      opcion(
        "¿Cuál función flecha devuelve el doble de n?",
        "`(n) => n * 2`",
        ["`(n) => { n * 2 }`", "`n -> n * 2`", "`(n) = n * 2`"],
        "Con llaves haría falta escribir return. Las otras dos no son sintaxis válida.",
      ),
      opcion(
        "¿Qué pasa con una línea escrita después de un return ejecutado?",
        "No se ejecuta",
        ["Se ejecuta primero", "Se ejecuta dos veces", "Reemplaza el resultado"],
        "return entrega el valor y termina la función en ese punto.",
      ),
      vf(
        "Dos funciones pueden tener una variable interna llamada total sin interferir entre sí.",
        true,
        "Cada una vive en el alcance de su propia función.",
      ),
    ],
    resources: [
      [
        "MDN: funciones, bloques reutilizables",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Functions",
      ],
      [
        "MDN: valores de retorno",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Return_values",
      ],
    ],
  }),

  "Arrays y objetos": clase({
    description:
      "Organizas conjuntos de datos: listas de elementos y fichas con propiedades, la base de casi cualquier aplicación.",
    objectives: [
      "Crear, leer y modificar arrays",
      "Describir algo con las propiedades de un objeto",
      "Recorrer una lista de objetos",
      "Transformar listas con map y filter",
    ],
    topics: [
      "Índices y length",
      "push, includes y for...of",
      "Propiedades de un objeto",
      "map, filter y find",
    ],
    concepts: [
      ["Array", "Lista ordenada de valores. El primero está en la posición 0."],
      ["Objeto", "Conjunto de propiedades con nombre que describen una misma cosa."],
      ["Índice", "Número que indica la posición de un elemento en un array."],
      ["Método", 'Función que pertenece a un valor y se llama con un punto: `lista.push("x")`.'],
    ],
    theory: `Con variables sueltas puedes guardar a un estudiante. Con cien necesitas otra forma. Los arrays agrupan elementos en orden; los objetos describen uno con detalle. Casi siempre se usan juntos: una lista de fichas.

## Arrays

\`const frutas = ["mango", "lulo", "guayaba"]\`. Se cuentan desde 0, así que \`frutas[0]\` es "mango" y el último está en \`frutas.length - 1\`. Pedir una posición que no existe no da error: devuelve \`undefined\`.

\`push\` agrega al final e \`includes\` dice si un valor está. Que el array sea \`const\` no impide agregarle elementos: \`const\` prohíbe reemplazar la lista completa, no cambiar su contenido.

Para recorrerlo, \`for (const fruta of frutas)\` es la forma más clara cuando no necesitas la posición.

## Objetos

\`const estudiante = { nombre: "Sofía", edad: 19 }\`. Accedes con punto: \`estudiante.nombre\`. Si el nombre de la propiedad está en una variable, usas corchetes: \`estudiante[campo]\`. Un nombre que no existe devuelve \`undefined\`; un error de tecleo puede pasar inadvertido, así que revisa bien.

¿Array u objeto? Si tienes varios elementos del mismo tipo, un array. Si tienes varios datos de una misma cosa, un objeto.

## Transformar listas

Tres métodos reciben una función y evitan escribir el bucle:

- \`filter\` devuelve una lista nueva con los elementos que cumplen una condición.
- \`map\` devuelve una lista nueva con cada elemento transformado. Tiene la misma cantidad que la original.
- \`find\` devuelve el primer elemento que cumple, o \`undefined\`.

Ninguno modifica la lista original. Puedes encadenarlos: primero filtras y después transformas. Es un estilo que verás todo el tiempo en React.`,
    example: `const estudiantes = [
  { nombre: "Sofía", nota: 4.5 },
  { nombre: "Mateo", nota: 2.8 },
  { nombre: "Luisa", nota: 3.9 },
];

estudiantes.push({ nombre: "Iván", nota: 3.0 });

const aprobados = estudiantes.filter((e) => e.nota >= 3);
const nombres = aprobados.map((e) => e.nombre);

console.log(nombres); // ["Sofía", "Luisa", "Iván"]

let suma = 0;
for (const estudiante of estudiantes) {
  suma += estudiante.nota;
}
console.log(suma / estudiantes.length); // promedio: 3.55`,
    exampleLanguage: "javascript",
    slidesTitle: "Arrays y objetos",
    slides: [
      {
        title: "Lista o ficha",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Array",
              items: ["Varios elementos en orden", '`["mango", "lulo"]`', "Se lee por posición"],
            },
            {
              title: "Objeto",
              items: ["Un elemento con detalles", '`{ nombre: "Sofía" }`', "Se lee por nombre"],
            },
          ],
        },
      },
      {
        title: "Se cuenta desde cero",
        code: {
          language: "javascript",
          source: `const frutas = ["mango", "lulo", "guayaba"];
//               [0]      [1]      [2]
frutas[0];                 // "mango"
frutas[frutas.length - 1]; // "guayaba"
frutas[3];                 // undefined`,
        },
      },
      {
        title: "Cambiar una lista",
        code: {
          language: "javascript",
          source: `const tareas = ["Leer"];
tareas.push("Practicar");
tareas.includes("Leer"); // true
tareas.length;           // 2`,
        },
        note: "const impide reemplazar la lista, no agregarle elementos.",
      },
      {
        title: "Un objeto describe",
        code: {
          language: "javascript",
          source: `const curso = { titulo: "JavaScript", clases: 11 };
curso.titulo;        // "JavaScript"
curso.clases = 12;   // modifica
curso.nivel = "Inicial"; // agrega`,
        },
      },
      {
        title: "Juntos: lista de fichas",
        code: {
          language: "javascript",
          source: `const estudiantes = [
  { nombre: "Sofía", nota: 4.5 },
  { nombre: "Mateo", nota: 2.8 },
];

for (const e of estudiantes) {
  console.log(\`\${e.nombre}: \${e.nota}\`);
}`,
        },
      },
      {
        title: "Tres métodos que ahorran bucles",
        diagram: {
          kind: "tabla",
          headers: ["Método", "Pregunta", "Devuelve"],
          rows: [
            ["`filter`", "¿Cuáles cumplen?", "Una lista igual o más corta"],
            ["`map`", "¿Cómo queda cada uno?", "Una lista del mismo tamaño"],
            ["`find`", "¿Cuál es el primero?", "Un elemento o undefined"],
          ],
        },
      },
      {
        title: "Encadenar",
        code: {
          language: "javascript",
          source: "estudiantes.filter((e) => e.nota >= 3).map((e) => e.nombre);",
        },
        diagram: {
          kind: "flujo",
          steps: [
            "4 estudiantes",
            "filter: nota >= 3",
            "3 estudiantes",
            "map: nombre",
            "3 nombres",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Array para varios, objeto para uno.",
          "La primera posición es 0.",
          "filter elige, map transforma, find encuentra.",
        ],
      },
    ],
    activity: {
      title: "Inventario de una tienda",
      instructions: `Crea un array con al menos seis productos. Cada uno es un objeto con \`nombre\`, \`precio\`, \`cantidad\` y \`categoria\`.

- Muestra los productos agotados con \`filter\`.
- Crea una lista de textos como "Café: $12000" con \`map\`.
- Busca un producto por nombre con \`find\` y muestra un mensaje si no existe.
- Calcula el valor total del inventario, precio por cantidad, con \`for...of\`.

Agrega un producto y comprueba que todos los resultados cambian al ejecutar de nuevo.`,
    },
    questions: [
      opcion(
        'En `["a", "b", "c"]`, ¿qué posición tiene "c"?',
        "2",
        ["3", "1", "-1"],
        "Las posiciones empiezan en 0: a es 0, b es 1 y c es 2.",
      ),
      opcion(
        "Quieres solo los productos con precio menor a 10000. ¿Qué método usas?",
        "filter",
        ["map", "push", "includes"],
        "filter devuelve los elementos que cumplen la condición.",
      ),
      opcion(
        "Una lista tiene 8 elementos y le aplicas map. ¿Cuántos tiene la lista nueva?",
        "8",
        ["Depende de la condición", "1", "7"],
        "map transforma cada elemento, así que la cantidad no cambia.",
      ),
      opcion(
        "¿Qué devuelve `persona.edda` si la propiedad correcta es edad?",
        "undefined",
        ["0", "Un ReferenceError", "La edad"],
        "Leer una propiedad que no existe no da error, por eso los errores de tecleo pasan inadvertidos.",
      ),
      vf(
        "No se puede usar push en un array declarado con const.",
        false,
        "const impide asignar otra lista a ese nombre, pero su contenido sí puede cambiar.",
      ),
    ],
    resources: [
      [
        "MDN: arrays",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Arrays",
      ],
      [
        "MDN: conceptos básicos de objetos",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Object_basics",
      ],
    ],
  }),

  "Seleccionar elementos del DOM": clase({
    description:
      "Conectas tu programa con la página: encuentras elementos, lees su contenido y lo cambias.",
    objectives: [
      "Explicar qué es el DOM",
      "Seleccionar uno o varios elementos con selectores CSS",
      "Cambiar textos, clases y atributos",
      "Crear elementos nuevos de forma segura",
    ],
    topics: [
      "Qué es el DOM",
      "querySelector y querySelectorAll",
      "textContent, classList y atributos",
      "createElement y append",
    ],
    concepts: [
      [
        "DOM",
        "Representación de la página en forma de árbol de objetos que JavaScript puede leer y modificar.",
      ],
      [
        "Selector",
        "Texto que identifica elementos, igual que en CSS: `.tarjeta`, `#total`, `button`.",
      ],
      ["classList", "Lista de clases de un elemento, con métodos para agregar, quitar y alternar."],
      [
        "textContent",
        "Texto de un elemento. Lo que asignas se muestra literal, sin interpretarse como HTML.",
      ],
    ],
    theory: `El navegador lee tu HTML y construye en memoria un árbol de objetos: el DOM. \`document\` es la raíz. Cuando JavaScript cambia ese árbol, la pantalla se actualiza al instante. El archivo HTML original no cambia; por eso al recargar todo vuelve al inicio.

## Encontrar elementos

\`document.querySelector("...")\` recibe un selector de CSS y devuelve el primer elemento que coincide. Si no encuentra ninguno, devuelve \`null\`. El error más frecuente de esta etapa es \`Cannot read properties of null\`: significa que el selector no encontró nada. Revisa el nombre, el punto de la clase o el \`#\` del id, y que tu script tenga \`defer\`.

\`querySelectorAll\` devuelve todos los que coinciden, en una lista que puedes recorrer con \`for...of\`.

Guarda en una constante el elemento que vas a usar varias veces. Es más legible.

## Modificar

- \`elemento.textContent = "Nuevo"\` cambia el texto.
- \`elemento.classList.add("activo")\`, \`remove\` y \`toggle\` manejan clases. Así JavaScript decide el estado y CSS decide cómo se ve.
- \`elemento.hidden = true\` lo oculta.
- \`elemento.setAttribute("href", "...")\` cambia un atributo.

## Crear

\`document.createElement("li")\` crea un elemento que todavía no está en la página. Le pones contenido y lo agregas con \`lista.append(item)\`.

## Una precaución de seguridad

Existe \`innerHTML\`, que interpreta el texto como HTML. Si insertas ahí algo que escribió una persona, podría incluir código que se ejecute en la página. Ese ataque se llama XSS. Para mostrar texto usa siempre \`textContent\`: lo que llegue se verá literal y no se ejecutará.`,
    example: `<h1 id="titulo">Lista de mercado</h1>
<ul id="lista"></ul>
<p id="resumen"></p>

<script>
  const productos = ["Arroz", "Panela", "Café"];
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");

  for (const producto of productos) {
    const item = document.createElement("li");
    item.textContent = producto;
    lista.append(item);
  }

  resumen.textContent = \`Tienes \${productos.length} productos.\`;
</script>`,
    exampleLanguage: "html",
    slidesTitle: "Seleccionar elementos del DOM",
    slides: [
      {
        title: "La página es un árbol",
        code: {
          language: "text",
          source: `document
└── html
    └── body
        ├── h1   "Lista de mercado"
        └── ul
            ├── li   "Arroz"
            └── li   "Café"`,
        },
        note: "Cambias el árbol y la pantalla cambia. El archivo HTML queda igual.",
      },
      {
        title: "Encontrar un elemento",
        code: {
          language: "javascript",
          source: `document.querySelector("#total");    // por id
document.querySelector(".tarjeta");  // por clase
document.querySelector("form button"); // dentro de otro`,
        },
        note: "Devuelve el primero que coincide, o null si no hay ninguno.",
      },
      {
        title: "Encontrar varios",
        code: {
          language: "javascript",
          source: `const items = document.querySelectorAll("li");

for (const item of items) {
  item.classList.add("visto");
}`,
        },
      },
      {
        title: "El error más común",
        points: [
          "El selector no encontró nada.",
          "¿Falta el `#` o el punto?",
          "¿El script tiene `defer`?",
        ],
        code: { language: "text", source: "TypeError: Cannot read properties of null" },
      },
      {
        title: "Cambiar lo que ves",
        diagram: {
          kind: "tabla",
          headers: ["Quiero", "Escribo"],
          rows: [
            ["Cambiar el texto", '`el.textContent = "Listo"`'],
            ["Agregar una clase", '`el.classList.add("activo")`'],
            ["Alternarla", '`el.classList.toggle("activo")`'],
            ["Ocultar", "`el.hidden = true`"],
          ],
        },
      },
      {
        title: "Crear y agregar",
        diagram: {
          kind: "flujo",
          steps: ['createElement("li")', 'textContent = "Café"', "lista.append(li)"],
        },
        note: "Hasta que no haces append, el elemento existe solo en memoria.",
      },
      {
        title: "textContent, no innerHTML",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "`textContent`",
              items: ["Muestra el texto literal", "Seguro con datos de personas"],
            },
            { title: "`innerHTML`", items: ["Interpreta HTML", "Puede ejecutar código ajeno"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "querySelector con selectores de CSS.",
          'null significa "no encontré nada".',
          "JavaScript cambia el estado; CSS, la apariencia.",
        ],
      },
    ],
    activity: {
      title: "Tarjetas desde datos",
      instructions: `Parte de una página con un \`<h1>\`, un \`<p id="resumen">\` y un \`<section id="tarjetas">\` vacío.

- Crea un array con cuatro cursos: \`titulo\`, \`horas\` y \`disponible\`.
- Por cada uno, crea un \`<article>\` con un \`<h2>\` y un \`<p>\`, y agrégalo a la sección.
- Si no está disponible, añade la clase \`agotado\` y dale estilo en CSS.
- Muestra en el resumen cuántos hay disponibles.

Cambia un dato del array y recarga: la página debe actualizarse sin tocar el HTML.`,
    },
    questions: [
      opcion(
        "¿Qué devuelve querySelector si nada coincide?",
        "null",
        ["undefined", "Una lista vacía", "Un texto vacío"],
        'Por eso, al usar el resultado sin comprobar, aparece "Cannot read properties of null".',
      ),
      opcion(
        '¿Cómo seleccionas el elemento `<p id="total">`?',
        '`document.querySelector("#total")`',
        [
          '`document.querySelector("total")`',
          '`document.querySelector(".total")`',
          '`document.querySelector("p.total")`',
        ],
        "# busca por id. El punto busca por clase y sin símbolo se busca una etiqueta.",
      ),
      opcion(
        "Vas a mostrar un comentario escrito por un visitante. ¿Qué usas?",
        "textContent",
        ["innerHTML", "setAttribute", "console.log"],
        "Muestra el texto literal. Con innerHTML, un comentario malicioso podría ejecutar código.",
      ),
      opcion(
        "Creaste un li con createElement, pero no aparece en la página. ¿Qué falta?",
        "Agregarlo con append a un elemento de la página",
        ["Recargar la página", "Declararlo con let", "Ponerle un id"],
        "Un elemento creado vive en memoria hasta que lo insertas en el árbol.",
      ),
      vf(
        "Cambiar el DOM modifica el archivo HTML guardado en el servidor.",
        false,
        "Cambia solo la página abierta. Al recargar se vuelve a construir desde el archivo.",
      ),
    ],
    resources: [
      [
        "MDN: manipular documentos",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/DOM_scripting",
      ],
      [
        "MDN: querySelector",
        "https://developer.mozilla.org/es/docs/Web/API/Document/querySelector",
      ],
    ],
  }),

  "Eventos: clic, teclado y envío": clase({
    description:
      "Haces que la página responda a lo que hace la persona, con cualquier dispositivo.",
    objectives: [
      "Registrar una función con addEventListener",
      "Leer información del objeto evento",
      "Evitar la recarga al enviar un formulario",
      "Atender muchos elementos con un solo escuchador",
    ],
    topics: [
      "addEventListener",
      "Objeto evento",
      "click, input, keydown y submit",
      "Delegación de eventos",
    ],
    concepts: [
      ["Evento", "Aviso de que algo ocurrió: un clic, una tecla, un envío."],
      ["Escuchador (listener)", "Función que se ejecuta cuando ocurre el evento."],
      [
        "preventDefault",
        "Método que cancela lo que el navegador haría por su cuenta, como recargar al enviar.",
      ],
      ["Delegación", "Escuchar en un contenedor los eventos de todos sus hijos."],
    ],
    theory: `Hasta ahora tu código corría una vez al cargar. Con los eventos espera: "cuando pase esto, haz aquello".

## Registrar

\`boton.addEventListener("click", saludar)\` recibe el nombre del evento y la función. Observa que \`saludar\` va sin paréntesis: entregas la función para que se llame después. Con \`saludar()\` la ejecutarías ahí mismo y registrarías su resultado, que suele ser \`undefined\`.

## El objeto evento

El navegador entrega a tu función un objeto con detalles. \`event.target\` es el elemento donde ocurrió, y \`event.key\` es la tecla presionada.

## Eventos frecuentes

- \`click\`: también se activa con Enter o Espacio si el elemento es un \`<button>\`.
- \`input\`: cada vez que cambia el valor de un campo.
- \`keydown\`: al presionar una tecla.
- \`submit\`: al enviar un formulario, sea con el botón o con Enter.

Para formularios escucha \`submit\` en el formulario, no \`click\` en el botón. Si escuchas solo el clic, no controlas el envío que hace alguien con Enter.

Al enviar, el navegador recarga la página por defecto. Si vas a manejar los datos con JavaScript, la primera línea de tu función debe ser \`event.preventDefault()\`.

## Delegación

Supón una lista donde se agregan tareas y cada una tiene su botón de borrar. Los botones nuevos no existían cuando registraste los eventos. En lugar de registrar uno por botón, escucha en la lista: los eventos suben desde el hijo hasta sus contenedores. Con \`event.target.closest("button")\` averiguas si el clic fue en un botón y en cuál. Funciona igual para los elementos que se agreguen mañana.`,
    example: `<form id="formulario">
  <label for="tarea">Nueva tarea</label>
  <input id="tarea" name="tarea">
  <button type="submit">Agregar</button>
</form>
<ul id="lista"></ul>

<script>
  const formulario = document.querySelector("#formulario");
  const campo = document.querySelector("#tarea");
  const lista = document.querySelector("#lista");

  formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    const item = document.createElement("li");
    item.textContent = campo.value + " ";
    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    item.append(borrar);
    lista.append(item);
    formulario.reset();
    campo.focus();
  });

  lista.addEventListener("click", (event) => {
    const boton = event.target.closest("button");
    if (boton) boton.closest("li").remove();
  });
</script>`,
    exampleLanguage: "html",
    slidesTitle: "Eventos: clic, teclado y envío",
    slides: [
      {
        title: "Cuando pase esto, haz aquello",
        code: {
          language: "javascript",
          source: `const boton = document.querySelector("#saludar");

boton.addEventListener("click", () => {
  console.log("¡Hola!");
});`,
        },
      },
      {
        title: "Entregas la función, no el resultado",
        code: {
          language: "javascript",
          source: `boton.addEventListener("click", saludar);   // bien
boton.addEventListener("click", saludar()); // se ejecuta ya`,
        },
      },
      {
        title: "Los eventos que más usarás",
        diagram: {
          kind: "tabla",
          headers: ["Evento", "Ocurre cuando"],
          rows: [
            ["`click`", "Se activa un botón"],
            ["`input`", "Cambia el valor de un campo"],
            ["`keydown`", "Se presiona una tecla"],
            ["`submit`", "Se envía un formulario"],
          ],
        },
      },
      {
        title: "El evento trae información",
        code: {
          language: "javascript",
          source: `campo.addEventListener("keydown", (event) => {
  console.log(event.key);    // "a", "Enter", "Escape"
  console.log(event.target); // el campo
});`,
        },
      },
      {
        title: "Enviar sin recargar",
        code: {
          language: "javascript",
          source: `formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log("Yo me encargo");
});`,
        },
        note: "Escucha submit en el formulario: así también funciona con Enter.",
      },
      {
        title: "El evento sube",
        diagram: {
          kind: "flujo",
          steps: ["Clic en button", "Sube a li", "Sube a ul", "Aquí escuchas"],
        },
      },
      {
        title: "Un escuchador para todos",
        code: {
          language: "javascript",
          source: `lista.addEventListener("click", (event) => {
  const boton = event.target.closest("button");
  if (!boton) return;
  boton.closest("li").remove();
});`,
        },
        note: "Sirve también para elementos agregados después.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "addEventListener con la función sin paréntesis.",
          "submit y preventDefault en formularios.",
          "Delegación para listas que crecen.",
        ],
      },
    ],
    activity: {
      title: "Contador y lista",
      instructions: `Construye dos piezas en la misma página.

- Un contador con botones para sumar, restar y reiniciar. No debe bajar de 0. Usa \`<button>\` y pruébalo solo con el teclado.
- Una lista donde se agregan nombres con un formulario y se borran con un botón por elemento, usando delegación.

Agrega un campo que muestre en vivo, con el evento \`input\`, cuántos caracteres llevas escritos. Al terminar, comprueba que Enter agrega el nombre sin recargar la página.`,
    },
    questions: [
      opcion(
        "¿Por qué la página se recarga al enviar el formulario?",
        "Porque falta event.preventDefault()",
        ["Porque el botón está mal ubicado", "Porque el campo no tiene id", "Porque se usó const"],
        "Recargar es lo que el navegador hace por defecto al enviar.",
      ),
      opcion(
        "¿Cuál registra correctamente la función guardar?",
        '`boton.addEventListener("click", guardar)`',
        [
          '`boton.addEventListener("click", guardar())`',
          '`boton.click = "guardar"`',
          "`addEventListener(boton, guardar)`",
        ],
        "Se entrega la función sin paréntesis para que se llame cuando ocurra el clic.",
      ),
      opcion(
        "¿Por qué escuchar submit y no el clic del botón?",
        "Porque también cubre el envío con la tecla Enter",
        [
          "Porque click no existe en formularios",
          "Porque submit es más rápido",
          "Porque así no hace falta preventDefault",
        ],
        "submit ocurre sin importar cómo se envió el formulario.",
      ),
      opcion(
        "Los botones de tareas agregadas después no responden. ¿Qué técnica lo resuelve?",
        "Delegación: escuchar en la lista contenedora",
        ["Recargar la página", "Usar var", "Cambiar el color del botón"],
        "El contenedor existe desde el inicio y recibe los eventos de todos sus hijos.",
      ),
      vf(
        "event.target indica el elemento donde ocurrió el evento.",
        true,
        "En la delegación se usa justamente para saber en qué hijo se hizo clic.",
      ),
    ],
    resources: [
      [
        "MDN: introducción a los eventos",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Events",
      ],
      [
        "MDN: addEventListener",
        "https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener",
      ],
    ],
  }),

  "Validar un formulario": clase({
    description:
      "Compruebas los datos con JavaScript y muestras mensajes que ayudan a corregir, sin castigar a quien se equivoca.",
    objectives: [
      "Separar las reglas de validación de lo que se muestra",
      "Escribir mensajes de error claros",
      "Mostrar errores junto a cada campo de forma accesible",
      "Validar en el momento adecuado",
    ],
    topics: [
      "Leer y limpiar valores",
      "Funciones de validación",
      "Mensajes de error accesibles",
      "Momento de la validación",
    ],
    concepts: [
      ["trim", "Método que quita los espacios al inicio y al final de un texto."],
      [
        "aria-invalid",
        "Atributo que avisa a los lectores de pantalla que el campo tiene un error.",
      ],
      [
        "novalidate",
        "Atributo del formulario que desactiva los mensajes del navegador para usar los tuyos.",
      ],
      [
        "Función pura",
        "Función que solo depende de lo que recibe y no cambia nada afuera. Es fácil de probar.",
      ],
    ],
    theory: `Los atributos de HTML cubren lo básico. JavaScript permite reglas que HTML no puede expresar, como "las dos contraseñas deben coincidir", y mensajes con tus propias palabras.

## Primero las reglas

Separa el trabajo en dos. Una función recibe los datos y devuelve los errores; otra los muestra. La primera no toca la página, así que puedes probarla en la consola con cualquier caso: \`validar({ nombre: "", edad: "abc" })\`.

Limpia antes de comprobar. Un nombre de tres espacios no está vacío para JavaScript, pero sí para ti: usa \`valor.trim()\`. Y convierte los números con \`Number()\`, recordando que \`Number("")\` es 0, no \`NaN\`. Comprueba primero si el campo está vacío.

## Mensajes que ayudan

Compara "Dato inválido" con "Escribe tu edad en números, por ejemplo 25". El segundo dice qué corregir. Un buen mensaje nombra el problema, propone la solución y no culpa.

## Dónde y cómo mostrarlo

Junto al campo, no en una ventana emergente. Conecta el texto con \`aria-describedby\` y marca el campo con \`aria-invalid="true"\`. No uses solo el color rojo. Al enviar con errores, lleva el foco al primer campo con problema: la persona sabrá dónde empezar.

Conserva siempre lo que ya escribió. Borrar todo un formulario por un error es la forma más rápida de perder a alguien.

## Cuándo validar

Mostrar "correo inválido" cuando la persona va por la segunda letra es molesto. Una buena combinación es validar al enviar y, desde ese momento, actualizar cada campo mientras se corrige.

Y no olvides: el servidor debe validar otra vez. Lo que ocurre en el navegador se puede modificar.`,
    example: `// 1. Reglas: recibe datos, devuelve errores
function validar({ nombre, edad }) {
  const errores = {};
  if (nombre.trim() === "") {
    errores.nombre = "Escribe tu nombre.";
  }
  if (edad.trim() === "") {
    errores.edad = "Escribe tu edad.";
  } else if (Number.isNaN(Number(edad))) {
    errores.edad = "Escribe la edad en números, por ejemplo 25.";
  } else if (Number(edad) < 14) {
    errores.edad = "Debes tener al menos 14 años.";
  }
  return errores;
}

// 2. Pantalla: muestra u oculta cada mensaje
function mostrarError(campo, mensaje = "") {
  document.querySelector(\`#error-\${campo.id}\`).textContent = mensaje;
  campo.setAttribute("aria-invalid", mensaje ? "true" : "false");
}

console.log(validar({ nombre: "  ", edad: "abc" }));
// { nombre: "Escribe tu nombre.", edad: "Escribe la edad en números, por ejemplo 25." }`,
    exampleLanguage: "javascript",
    slidesTitle: "Validar un formulario",
    slides: [
      {
        title: "Lo que HTML no puede comprobar",
        points: [
          "Que dos contraseñas coincidan.",
          "Que la fecha final sea posterior a la inicial.",
          "Un mensaje con tus propias palabras.",
        ],
      },
      {
        title: "Dos trabajos separados",
        diagram: {
          kind: "flujo",
          steps: ["Leer datos", "validar(datos)", "Objeto de errores", "Mostrar en la página"],
        },
        note: "La función validar no toca la página, así que puedes probarla en la consola.",
      },
      {
        title: "Limpia antes de comprobar",
        code: {
          language: "javascript",
          source: `"   ".trim() === "";  // true
Number("");           // 0, no NaN
Number("abc");        // NaN`,
        },
        note: "Comprueba primero si está vacío y después si es un número.",
      },
      {
        title: "Mensajes que ayudan",
        diagram: {
          kind: "tabla",
          headers: ["No ayuda", "Ayuda"],
          rows: [
            ['"Dato inválido"', '"Escribe tu edad en números, por ejemplo 25"'],
            ['"Error en contraseña"', '"Usa al menos 8 caracteres. Llevas 5"'],
            ['"Campo requerido"', '"Escribe tu correo para enviarte la confirmación"'],
          ],
        },
      },
      {
        title: "El error va junto al campo",
        code: {
          language: "html",
          source: `<label for="edad">Edad</label>
<input id="edad" name="edad" aria-describedby="error-edad">
<p id="error-edad" class="error"></p>`,
        },
        note: "aria-describedby hace que el lector de pantalla lea el mensaje al entrar al campo.",
      },
      {
        title: "¿Cuándo avisar?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Demasiado pronto",
              items: ["En la primera letra", "Se siente como un regaño"],
            },
            { title: "Buen momento", items: ["Al enviar", "Luego, mientras corrige"] },
          ],
        },
      },
      {
        title: "Si hay errores",
        points: [
          "No borres lo que la persona escribió.",
          "Lleva el foco al primer campo con problema.",
          "No dependas solo del color rojo.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Reglas en una función, pantalla en otra.",
          "El mensaje dice cómo corregir.",
          "El servidor valida de nuevo.",
        ],
      },
    ],
    activity: {
      title: "Registro con reglas propias",
      instructions: `Crea un formulario con nombre, correo, contraseña y repetir contraseña. Agrega \`novalidate\` para mostrar tus mensajes.

- Escribe \`validar(datos)\` que devuelva un objeto de errores: nombre no vacío, correo con \`@\`, contraseña de al menos 12 caracteres y ambas iguales.
- Prueba la función en la consola con seis casos antes de conectarla.
- Muestra cada error junto a su campo y enfoca el primero.
- Al corregir un campo, su mensaje debe desaparecer.

Pide a alguien que lo llene mal a propósito y anota si entendió cada mensaje.`,
    },
    questions: [
      opcion(
        "Una persona escribe tres espacios como nombre. ¿Qué detecta que está vacío?",
        '`nombre.trim() === ""`',
        ['`nombre === ""`', "`Number(nombre)`", "`nombre.length === 0`"],
        "trim quita los espacios de los extremos; sin él, el texto tiene tres caracteres.",
      ),
      opcion(
        "¿Por qué separar validar de mostrar?",
        "Para poder probar las reglas sin usar la página",
        ["Porque JavaScript lo exige", "Para que el archivo sea más largo", "Para no usar return"],
        "Una función que solo recibe datos y devuelve errores se prueba con una línea en la consola.",
      ),
      opcion(
        "¿Cuál es el mejor mensaje?",
        "Usa al menos 12 caracteres. Llevas 7",
        ["Contraseña inválida", "Error 23", "Te equivocaste otra vez"],
        "Dice la regla y cuánto falta para cumplirla.",
      ),
      opcion(
        '¿Cuánto es `Number("")`?',
        "0",
        ["NaN", "undefined", '""'],
        "Por eso hay que revisar primero si el campo está vacío.",
      ),
      vf(
        "Al fallar la validación conviene llevar el foco al primer campo con error.",
        true,
        "Ubica a la persona donde debe corregir, algo clave para quien usa teclado o lector de pantalla.",
      ),
    ],
    resources: [
      [
        "MDN: validación con JavaScript",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Form_validation",
      ],
      [
        "W3C: mensajes y notificaciones en formularios",
        "https://www.w3.org/WAI/tutorials/forms/notifications/",
      ],
    ],
  }),

  "Guardar datos con localStorage": clase({
    description:
      "Haces que la página recuerde información al recargar y completas la lista de tareas del proyecto.",
    objectives: [
      "Guardar, leer y borrar con localStorage",
      "Convertir listas y objetos a texto con JSON",
      "Manejar el caso de datos vacíos o dañados",
      "Decidir qué información no se debe guardar ahí",
    ],
    topics: [
      "setItem, getItem y removeItem",
      "JSON.stringify y JSON.parse",
      "Estado, dibujo y guardado",
      "Límites y privacidad",
    ],
    concepts: [
      [
        "localStorage",
        "Almacén del navegador que guarda textos por sitio y los conserva al cerrar la pestaña.",
      ],
      ["JSON", "Formato de texto para representar listas y objetos."],
      ["Serializar", "Convertir un valor en texto para guardarlo o enviarlo."],
      ["Estado", "Datos que describen cómo está la aplicación en este momento."],
    ],
    theory: `Las variables desaparecen al recargar la página. \`localStorage\` guarda datos en el navegador de la persona y los conserva aunque cierre todo.

## Cuatro operaciones

- \`localStorage.setItem("tema", "oscuro")\` guarda.
- \`localStorage.getItem("tema")\` lee. Si no existe, devuelve \`null\`.
- \`localStorage.removeItem("tema")\` borra uno.
- \`localStorage.clear()\` borra todo lo del sitio.

## Solo guarda texto

Si guardas un objeto directamente, queda como \`"[object Object]"\` y pierdes los datos. Conviértelo con \`JSON.stringify(valor)\` al guardar y recupéralo con \`JSON.parse(texto)\` al leer.

La primera vez no habrá nada guardado y \`JSON.parse(null)\` da \`null\`. Prepara un valor inicial: \`JSON.parse(texto) ?? []\`. El operador \`??\` usa lo de la derecha cuando lo de la izquierda es \`null\` o \`undefined\`. Y como cualquiera puede editar ese texto, un contenido dañado lanza un error; un \`try...catch\` permite empezar de cero en vez de romper la página.

## Un patrón ordenado

Mantén los datos en un array: ese es tu estado. Cada acción sigue siempre los mismos pasos: cambia el array, guárdalo y vuelve a dibujar la lista a partir de él. No leas la información desde el HTML. Con una sola fuente de verdad, lo que se ve y lo que se guarda no se contradicen.

## Lo que no va ahí

\`localStorage\` pertenece a un navegador en un equipo. No se sincroniza con el celular y se pierde si la persona limpia sus datos. Tampoco es privado: cualquier script de la página puede leerlo. Nunca guardes contraseñas, documentos ni datos de tarjetas. Sirve para preferencias, borradores y ejercicios como este. Para información importante se necesita una base de datos.`,
    example: `const CLAVE = "tareas";

function cargar() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? [];
  } catch {
    return []; // el texto guardado estaba dañado
  }
}

let tareas = cargar();

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(tareas));
}

function agregar(texto) {
  tareas.push({ id: Date.now(), texto, hecha: false });
  guardar();
  dibujar();
}

function dibujar() {
  const lista = document.querySelector("#lista");
  lista.replaceChildren(); // vacía la lista
  for (const tarea of tareas) {
    const item = document.createElement("li");
    item.textContent = tarea.hecha ? \`✓ \${tarea.texto}\` : tarea.texto;
    lista.append(item);
  }
}

dibujar();`,
    exampleLanguage: "javascript",
    slidesTitle: "Guardar datos con localStorage",
    slides: [
      {
        title: "Recordar después de recargar",
        code: {
          language: "javascript",
          source: `localStorage.setItem("tema", "oscuro");
localStorage.getItem("tema");    // "oscuro"
localStorage.removeItem("tema");
localStorage.getItem("tema");    // null`,
        },
        note: "Míralo en F12, pestaña Aplicación o Almacenamiento.",
      },
      {
        title: "Solo guarda texto",
        code: {
          language: "javascript",
          source: `const tareas = ["Leer", "Practicar"];

localStorage.setItem("t", tareas);                 // "Leer,Practicar"
localStorage.setItem("t", JSON.stringify(tareas)); // '["Leer","Practicar"]'`,
        },
      },
      {
        title: "Ida y vuelta",
        diagram: {
          kind: "flujo",
          steps: ["Array", "JSON.stringify", "Texto guardado", "JSON.parse", "Array otra vez"],
        },
      },
      {
        title: "La primera vez no hay nada",
        code: {
          language: "javascript",
          source: `const texto = localStorage.getItem("tareas"); // null
const tareas = JSON.parse(texto) ?? [];       // []`,
        },
        note: "?? usa el valor de la derecha cuando el de la izquierda es null o undefined.",
      },
      {
        title: "Una sola fuente de verdad",
        diagram: {
          kind: "flujo",
          steps: ["La persona actúa", "Cambias el array", "Guardas", "Dibujas de nuevo"],
        },
        note: "La página se dibuja desde los datos. Nunca leas los datos desde la página.",
      },
      {
        title: "¿Qué guardo ahí?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Tema claro u oscuro", "Un borrador", "Tareas de práctica"] },
            { title: "Nunca", items: ["Contraseñas", "Documentos", "Datos de tarjetas"] },
          ],
        },
      },
      {
        title: "Sus límites",
        points: [
          "Vive en un solo navegador de un solo equipo.",
          "Se pierde al limpiar los datos.",
          "Cualquier script de la página puede leerlo.",
        ],
        note: "Para datos importantes se usa una base de datos en un servidor.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "stringify al guardar, parse al leer.",
          "Prepara un valor inicial.",
          "Cambiar, guardar, dibujar: siempre en ese orden.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: lista de tareas que recuerda",
      instructions: `Une lo que aprendiste en el curso.

- Agregar tareas con un formulario. No se aceptan vacías.
- Marcar una tarea como hecha y desmarcarla.
- Borrar una tarea, con delegación de eventos.
- Mostrar cuántas quedan pendientes.
- Conservar todo al recargar.

Casos que debes probar: sin datos guardados, con el texto de \`localStorage\` dañado a mano, con una tarea que contenga \`<b>hola</b>\` (debe verse literal) y usando solo el teclado.`,
    },
    questions: [
      opcion(
        "Guardas un array sin JSON.stringify. ¿Qué problema aparece?",
        "Se convierte en un texto simple y pierde su estructura",
        [
          "El navegador lo rechaza con un error",
          "Se guarda cifrado",
          "Se borra al cambiar de pestaña",
        ],
        "localStorage solo guarda texto. JSON conserva la estructura para recuperarla.",
      ),
      opcion(
        "¿Qué devuelve getItem si la clave no existe?",
        "null",
        ["[]", "undefined", "Un error"],
        "Por eso se prepara un valor inicial con ?? [].",
      ),
      opcion(
        "¿Cuál de estos datos es razonable guardar en localStorage?",
        "La preferencia de tema oscuro",
        ["La contraseña del usuario", "El número de la tarjeta", "El documento de identidad"],
        "Es una preferencia sin riesgo. Los demás son datos sensibles que cualquier script podría leer.",
      ),
      opcion(
        "¿Qué orden conviene seguir al agregar una tarea?",
        "Cambiar el array, guardar y dibujar",
        [
          "Dibujar, leer el HTML y guardar",
          "Guardar, borrar y recargar",
          "Leer el HTML y cambiar el array",
        ],
        "Así los datos son la única fuente y la pantalla siempre los refleja.",
      ),
      vf(
        "Lo que guardas en localStorage en tu computador aparece también en tu celular.",
        false,
        "Cada navegador de cada equipo tiene su propio almacén.",
      ),
    ],
    resources: [
      ["MDN: localStorage", "https://developer.mozilla.org/es/docs/Web/API/Window/localStorage"],
      [
        "MDN: trabajar con JSON",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/JSON",
      ],
    ],
  }),
};

export default content;
