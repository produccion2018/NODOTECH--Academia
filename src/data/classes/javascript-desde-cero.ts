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
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions",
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
        "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting",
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
  "Null, undefined, BigInt y Symbol": clase({
    description:
      "Distingues la ausencia de un valor, guardas enteros enormes y conviertes entre tipos sin sorpresas.",
    objectives: [
      "Diferenciar null de undefined",
      "Elegir entre Number y BigInt",
      "Convertir valores de forma explícita",
    ],
    topics: ["null y undefined", "BigInt", "Symbol", "Conversión de tipos y typeof"],
    concepts: [
      ["undefined", "Valor de una variable declarada a la que todavía no se le asignó nada."],
      ["null", 'Valor que se asigna a propósito para decir "aquí no hay nada".'],
      ["BigInt", "Tipo para enteros más grandes de lo que Number representa con exactitud."],
      ["Symbol", "Valor único que suele usarse como nombre de propiedad que no choca con otro."],
    ],
    theory: `Preguntas a alguien su segundo apellido. Si no contestó, no sabes nada: eso es \`undefined\`. Si dijo "no tengo", hay una respuesta y es vacía: eso es \`null\`. JavaScript pone el primero solo; el segundo lo escribes tú.

## Preguntar por el tipo

\`typeof\` responde con un texto: \`"string"\`, \`"number"\`, \`"boolean"\`, \`"undefined"\`, \`"bigint"\`, \`"symbol"\`, \`"function"\` u \`"object"\`. Tiene un error histórico que nunca se corrigió: \`typeof null\` devuelve \`"object"\`. Para buscar un nulo compara con \`=== null\`.

## Enteros enormes

\`Number\` es exacto hasta 9 007 199 254 740 991. Más allá, dos números distintos pueden verse iguales. Si trabajas con identificadores muy largos, agrega una \`n\`: \`9007199254740993n\` es un **BigInt**. No se puede sumar un BigInt con un Number sin convertir antes.

## Valores únicos

\`Symbol("id")\` crea algo que no es igual a ningún otro, aunque la descripción se repita. Al comienzo casi no lo escribirás, pero lo encontrarás en librerías.

## Convertir

Lo que llega de un formulario es texto. \`"2" + 1\` da \`"21"\`, porque \`+\` también une textos; \`"2" * 1\` da \`2\`. No dependas de esas conversiones automáticas: usa \`Number(texto)\`, \`String(valor)\` y \`Boolean(valor)\`. Si el texto no es un número, obtienes \`NaN\`, y se detecta con \`Number.isNaN\`.

Son falsos: \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`, \`0n\` y \`false\`. Todo lo demás es verdadero, incluso \`"0"\` y una lista vacía.`,
    example: `let segundoApellido; // nadie lo llenó
const mascota = null; // respondió: no tengo

console.log(segundoApellido, mascota); // undefined null
console.log(typeof segundoApellido, typeof mascota); // undefined object

// Number pierde exactitud; BigInt no
console.log(9007199254740992 === 9007199254740993); // true, y no debería
console.log(9007199254740992n === 9007199254740993n); // false

// Dos símbolos nunca son iguales
console.log(Symbol("id") === Symbol("id")); // false

// Un dato que llega como texto
const escrito = "25";
console.log(escrito + 1); // "251"
console.log(Number(escrito) + 1); // 26

const edad = Number("veinte");
console.log(Number.isNaN(edad)); // true: hay que pedir el dato otra vez`,
    exampleLanguage: "javascript",
    slidesTitle: "Los tipos que casi nadie explica",
    slides: [
      {
        title: "¿No contestó o dijo que no?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "undefined", items: ["Nadie llenó el dato", "Lo pone JavaScript"] },
            { title: "null", items: ['La respuesta es "nada"', "Lo escribes tú"] },
          ],
        },
      },
      {
        title: "¿Qué responde typeof?",
        diagram: {
          kind: "tabla",
          headers: ["Valor", "typeof"],
          rows: [
            ['"Ana"', "string"],
            ["25", "number"],
            ["25n", "bigint"],
            ["true", "boolean"],
            ["null", "object (error histórico)"],
          ],
        },
      },
      {
        title: "El límite de Number",
        code: {
          language: "javascript",
          source: `9007199254740992 === 9007199254740993;
// true: ya no distingue

9007199254740992n === 9007199254740993n;
// false: BigInt sí`,
        },
      },
      {
        title: "Cuando + une en vez de sumar",
        diagram: { kind: "flujo", steps: ['"2" + 1', '"21"', 'Number("2") + 1', "3"] },
      },
      {
        title: "Convertir a propósito",
        diagram: {
          kind: "tabla",
          headers: ["Necesito", "Escribo"],
          rows: [
            ["Un número", "Number(texto)"],
            ["Un texto", "String(valor)"],
            ["Verdadero o falso", "Boolean(valor)"],
          ],
        },
      },
      {
        title: "¿Verdadero o falso?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Falsos", items: ["0", '""', "null", "undefined", "NaN"] },
            { title: "Verdaderos", items: ['"0"', "[]", "{}", "-1"] },
          ],
        },
      },
      {
        title: "Para quedarte con lo importante",
        points: [
          "undefined aparece solo; null se decide.",
          "Convierte antes de calcular.",
          "Verifica NaN después de convertir.",
        ],
      },
    ],
    activity: {
      title: "El formulario que suma mal",
      instructions: `Una tienda recibe cantidad y precio como texto y muestra \`"3" + "4500"\`.

- Predice en papel el resultado de ocho expresiones, entre ellas \`"5" - 2\`, \`"5" + 2\`, \`null + 1\` y \`undefined + 1\`.
- Compruébalas en la consola y explica las dos que te sorprendieron.
- Escribe la conversión correcta y el total.
- Si un dato no es número, muestra un mensaje en lugar de \`NaN\`.`,
    },
    questions: [
      opcion(
        "Declaras `let ciudad;` y no asignas nada. ¿Qué contiene?",
        "undefined",
        ["null", "0", "Un texto vacío"],
        "JavaScript pone undefined hasta que asignes un valor.",
      ),
      opcion(
        "¿Qué devuelve `typeof null`?",
        '"object"',
        ['"null"', '"undefined"', '"string"'],
        "Es un error antiguo que se conserva por compatibilidad.",
      ),
      opcion(
        '¿Cuál resultado da `"10" + 5`?',
        '"105"',
        ["15", "NaN", "Un error"],
        "Con un texto, el signo + une.",
      ),
      opcion(
        "¿Cómo compruebas que una conversión falló?",
        "Con Number.isNaN(valor)",
        ["Con valor === NaN", "Con typeof valor", "Con valor == null"],
        "NaN no es igual ni a sí mismo, por eso se usa la función.",
      ),
      vf(
        "Una lista vacía cuenta como falsa en una condición.",
        false,
        "Las listas y los objetos son verdaderos aunque estén vacíos.",
      ),
    ],
    resources: [
      [
        "MDN: estructuras de datos de JavaScript",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Data_structures",
      ],
    ],
  }),

  "Operadores de asignación, lógicos y ternario": clase({
    description:
      "Combinas condiciones, actualizas valores y escoges entre dos resultados sin perder claridad.",
    objectives: [
      "Usar los operadores de asignación y de incremento",
      "Combinar condiciones con lógica",
      "Decidir cuándo conviene un ternario",
    ],
    topics: [
      "Asignación compuesta",
      "Incremento y decremento",
      "Operadores lógicos",
      "Ternario y valor por defecto",
    ],
    concepts: [
      ["Asignación compuesta", "Forma corta de operar y guardar en la misma variable, como `+=`."],
      ["Incremento", "Sumar uno a una variable con `++`."],
      ["Operador ternario", "Expresión que elige entre dos valores según una condición."],
      [
        "Fusión de nulos",
        "Operador `??` que usa un reemplazo solo si el valor es null o undefined.",
      ],
    ],
    theory: `Un cajero no dice "el nuevo total es el total anterior más este producto". Dice "súmele". Los operadores cortos son eso: la misma cuenta con menos palabras.

## Actualizar

\`total += 4500\` equivale a \`total = total + 4500\`. Existen también \`-=\`, \`*=\`, \`/=\` y \`%=\`. Para sumar o restar uno: \`contador++\` y \`contador--\`. Escríbelos en su propia línea; mezclados dentro de otra cuenta confunden, porque \`x++\` entrega el valor viejo y \`++x\` el nuevo.

## Comparar bien

\`===\` compara valor y tipo. \`==\` convierte antes, y por eso \`0 == ""\` resulta verdadero. Usa siempre \`===\` y \`!==\`.

## Unir condiciones

- \`&&\`: todas deben cumplirse.
- \`||\`: basta una.
- \`!\`: lo contrario.

JavaScript se detiene en cuanto conoce la respuesta. En \`usuario && usuario.nombre\`, si no hay usuario, ni siquiera intenta leer el nombre. Con paréntesis dejas claro el orden: \`(esSocio || tieneCupon) && total > 20000\`.

## Escoger entre dos valores

\`const envio = total >= 80000 ? 0 : 9000\`. Se lee: "¿el total alcanza? Entonces cero; si no, nueve mil". Sirve para elegir un **valor**. Si hay que hacer varias cosas o anidar un ternario dentro de otro, un \`if\` se entiende mejor.

## Un valor por defecto

\`cantidad || 1\` reemplaza también el cero, y cero puede ser una respuesta válida. \`cantidad ?? 1\` reemplaza solo \`null\` y \`undefined\`. Esa diferencia ha dañado más de un inventario.`,
    example: `let total = 0;
total += 32000; // camiseta
total += 45000; // zapatos
let productos = 0;
productos++;
productos++;

const esSocio = true;
const tieneCupon = false;

// Lógicos: paréntesis para que se lea sin dudar
const aplicaDescuento = (esSocio || tieneCupon) && total > 50000;
if (aplicaDescuento) total *= 0.9;

// Ternario: elige un valor
const envio = total >= 80000 ? 0 : 9000;
console.log(productos, total, envio); // 2 69300 9000

// || y ?? no son iguales
const disponibles = 0;
console.log(disponibles || 10); // 10: borró un cero válido
console.log(disponibles ?? 10); // 0: lo respeta`,
    exampleLanguage: "javascript",
    slidesTitle: "Decidir y calcular en una línea",
    slides: [
      {
        title: '"Súmele"',
        code: {
          language: "javascript",
          source: `total = total + 4500; // completo
total += 4500; // corto
visitas++; // sumar uno`,
        },
      },
      {
        title: "¿== o ===?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "==", items: ["Convierte antes de comparar", '0 == "" es verdadero'] },
            { title: "===", items: ["Compara valor y tipo", '0 === "" es falso'] },
          ],
        },
      },
      {
        title: "Tres operadores lógicos",
        diagram: {
          kind: "tabla",
          headers: ["A", "B", "A && B", "A || B"],
          rows: [
            ["sí", "sí", "sí", "sí"],
            ["sí", "no", "no", "sí"],
            ["no", "no", "no", "no"],
          ],
        },
      },
      {
        title: "Se detiene apenas sabe",
        diagram: {
          kind: "flujo",
          steps: ["usuario && usuario.nombre", "No hay usuario", "No sigue leyendo", "Sin error"],
        },
      },
      {
        title: "Leer un ternario",
        diagram: { kind: "flujo", steps: ["¿total >= 80000?", "Sí: 0", "No: 9000"] },
      },
      {
        title: "El cero que desapareció",
        code: {
          language: "javascript",
          source: `const stock = 0;
stock || 10; // 10
stock ?? 10; // 0`,
        },
      },
      {
        title: "Tres reglas para no enredarte",
        points: [
          "Siempre ===.",
          "Paréntesis si mezclas && y ||.",
          "Ternario para un valor, if para acciones.",
        ],
      },
    ],
    activity: {
      title: "Reglas de una taquilla",
      instructions: `Un teatro de Pasto cobra $30.000. Menores de 12 pagan la mitad, los miércoles hay 20 % de descuento y con carné de socio la silla numerada es gratis; si no, cuesta $5.000.

- Escribe cada regla como una condición con nombre propio.
- Calcula el total con asignación compuesta.
- Usa un ternario para la silla y explica por qué ahí sí conviene.
- Prueba cinco personas distintas, incluida una de 12 años exactos.`,
    },
    questions: [
      opcion(
        "`let n = 8; n -= 3;` ¿Cuánto vale n?",
        "5",
        ["-3", "11", "83"],
        "Resta tres y guarda el resultado.",
      ),
      opcion(
        "Una regla exige ser socio y gastar más de 50.000. ¿Qué operador une las condiciones?",
        "&&",
        ["||", "!", "??"],
        "Las dos deben cumplirse.",
      ),
      opcion(
        '`const etiqueta = nota >= 3 ? "Aprobó" : "Repite";` con nota 3. ¿Qué guarda?',
        '"Aprobó"',
        ['"Repite"', "true", "3"],
        "Tres es mayor o igual que tres.",
      ),
      opcion(
        "El inventario puede ser 0. ¿Qué expresión respeta ese cero?",
        "inventario ?? 10",
        ["inventario || 10", "!inventario", "inventario && 10"],
        "?? solo reemplaza null y undefined.",
      ),
      vf(
        "Con `a && b`, si a es falso, JavaScript no evalúa b.",
        true,
        "Ya sabe que el resultado es falso.",
      ),
    ],
    resources: [
      [
        "MDN: expresiones y operadores",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_operators",
      ],
    ],
  }),

  "Ciclos do...while, anidados, break y continue": clase({
    description:
      "Escoges el ciclo que corresponde, lo detienes a tiempo y recorres filas y columnas.",
    objectives: [
      "Diferenciar while y do...while",
      "Controlar un ciclo con break y continue",
      "Escribir ciclos anidados",
    ],
    topics: ["do...while", "break y continue", "Contadores y acumuladores", "Ciclos anidados"],
    concepts: [
      ["do...while", "Ciclo que ejecuta una vez y después pregunta si debe repetir."],
      ["Contador", "Variable que lleva cuántas veces ocurrió algo."],
      ["Acumulador", "Variable que va reuniendo un resultado, como una suma."],
      ["Ciclo anidado", "Ciclo que está dentro de otro."],
    ],
    theory: `Un cajero automático te pide la clave y **después** decide si vuelve a preguntar. Nadie revisa la clave antes de pedirla. Ese orden, primero hacer y luego comprobar, es \`do...while\`.

## ¿Cuál uso?

- \`for\`: sabes cuántas veces o tienes un contador.
- \`while\`: repites mientras algo sea cierto, quizá ninguna vez.
- \`do...while\`: al menos una vez, siempre.
- \`for...of\`: recorres los elementos de una lista.

## Contar y acumular

Son dos variables que nacen **antes** del ciclo. El contador suma uno; el acumulador suma el valor. Si las creas adentro, empiezan de cero en cada vuelta y pierdes todo.

## Salir o saltar

\`break\` termina el ciclo completo: encontraste lo que buscabas, no hace falta seguir. \`continue\` abandona solo esa vuelta y pasa a la siguiente: este dato no sirve, dame otro. Úsalos con moderación; tres \`break\` en un ciclo son difíciles de seguir.

## Uno dentro de otro

Para recorrer una tabla necesitas filas y columnas. Por cada fila, el ciclo interno da **todas** sus vueltas. Seis filas por cuatro columnas son 24 repeticiones; mil por mil, un millón. Por eso conviene pensar antes de anidar un tercero.

## El ciclo que no termina

Si la condición nunca cambia, la pestaña se congela. Antes de ejecutar, señala con el dedo la línea que acerca el ciclo a su final. Si no la encuentras, no lo ejecutes todavía.`,
    example: `// do...while: pide al menos una vez (respuestas simuladas)
const intentos = ["0000", "1234", "8642"];
let i = 0;
let clave;
do {
  clave = intentos[i];
  i++;
} while (clave !== "8642" && i < 3);
console.log(\`Intentos usados: \${i}\`); // 3

// continue salta, break termina
const ventas = [12000, -1, 30000, 0, 25000];
let contador = 0;
let acumulado = 0;
for (const venta of ventas) {
  if (venta < 0) continue; // dato dañado
  if (venta === 0) break; // marca de cierre de caja
  contador++;
  acumulado += venta;
}
console.log(contador, acumulado); // 2 42000

// Anidado: sillas de una sala
for (let fila = 1; fila <= 2; fila++) {
  let linea = "";
  for (let silla = 1; silla <= 4; silla++) linea += \`F\${fila}-\${silla} \`;
  console.log(linea.trim());
}
// F1-1 F1-2 F1-3 F1-4
// F2-1 F2-2 F2-3 F2-4`,
    exampleLanguage: "javascript",
    slidesTitle: "Repetir con control",
    slides: [
      {
        title: "Primero hacer, después preguntar",
        diagram: {
          kind: "flujo",
          steps: ["Pide la clave", "¿Es correcta?", "No: vuelve a pedir", "Sí: continúa"],
        },
      },
      {
        title: "¿Cuál ciclo?",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Ciclo"],
          rows: [
            ["Diez veces exactas", "for"],
            ["Mientras haya fila", "while"],
            ["Al menos una vez", "do...while"],
            ["Cada elemento de una lista", "for...of"],
          ],
        },
      },
      {
        title: "Nacen afuera",
        code: {
          language: "javascript",
          source: `let suma = 0; // antes del ciclo
for (const n of [4, 6]) {
  suma += n;
}
console.log(suma); // 10`,
        },
      },
      {
        title: "¿Saltar o salir?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "continue", items: ["Ignora esta vuelta", "Sigue con la próxima"] },
            { title: "break", items: ["Termina el ciclo", "Sigue debajo"] },
          ],
        },
      },
      {
        title: "Filas y columnas",
        diagram: { kind: "flujo", steps: ["Fila 1", "Sillas 1 a 4", "Fila 2", "Sillas 1 a 4"] },
      },
      {
        title: "Cómo crecen las vueltas",
        diagram: {
          kind: "barras",
          items: [
            { label: "6 × 4", value: 24 },
            { label: "10 × 10", value: 100 },
            { label: "20 × 20", value: 400 },
          ],
          unit: "vueltas",
        },
      },
      {
        title: "Antes de ejecutar un ciclo",
        points: [
          "¿Dónde nace la variable?",
          "¿Qué línea lo acerca al final?",
          "¿Cuántas vueltas dará?",
        ],
      },
    ],
    activity: {
      title: "El plano de la sala",
      instructions: `Un cine comunitario tiene 5 filas de 8 sillas. Las filas 1 y 2 son preferenciales y la silla 8 de la fila 5 está dañada.

- Imprime el plano con \`P\` para preferencial, \`N\` para normal y \`X\` para la dañada.
- Usa contador para las disponibles y acumulador para lo que se recaudaría a $15.000 y $9.000.
- Agrega un \`do...while\` que simule pedir un número de fila hasta que sea válido.
- Escribe cuántas vueltas da el ciclo interno en total y compruébalo.`,
    },
    questions: [
      opcion(
        "Un programa debe pedir un dato al menos una vez. ¿Qué ciclo lo garantiza?",
        "do...while",
        ["while", "for", "for...of"],
        "Ejecuta el bloque antes de comprobar la condición.",
      ),
      opcion(
        "¿Qué hace `continue`?",
        "Pasa a la siguiente vuelta",
        ["Termina el programa", "Termina el ciclo", "Reinicia el contador"],
        "Solo abandona la vuelta actual.",
      ),
      opcion(
        "Un ciclo de 3 filas contiene otro de 5 columnas. ¿Cuántas veces corre el interno?",
        "15",
        ["8", "5", "3"],
        "Da cinco vueltas por cada una de las tres filas.",
      ),
      opcion(
        "Creas `let suma = 0` dentro del ciclo. ¿Qué pasa?",
        "Vuelve a cero en cada vuelta",
        ["Suma más rápido", "Da error siempre", "Guarda el total correcto"],
        "Debe nacer antes para conservar el acumulado.",
      ),
      vf(
        "Si la condición de un while nunca cambia, la página puede congelarse.",
        true,
        "Es un ciclo infinito.",
      ),
    ],
    resources: [
      [
        "MDN: bucles e iteración",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Loops_and_iteration",
      ],
    ],
  }),

  "Alcance, hoisting y formas de escribir una función": clase({
    description:
      "Sabes desde qué parte del programa se ve cada nombre y eliges entre declaración, expresión y flecha.",
    objectives: [
      "Explicar alcance de bloque, función y global",
      "Predecir qué ocurre con el hoisting",
      "Escribir la misma función de tres formas",
    ],
    topics: ["Scope", "Hoisting", "Declaración y expresión", "Arrow functions"],
    concepts: [
      ["Alcance (scope)", "Zona del programa donde un nombre se puede usar."],
      [
        "Hoisting",
        "Comportamiento por el que las declaraciones se registran antes de ejecutar el código.",
      ],
      ["Expresión de función", "Función guardada en una variable."],
      ["Función flecha", "Forma corta de escribir una función con `=>`."],
    ],
    theory: `En tu casa todos saben quién es "la abuela". En la calle, ese nombre no le sirve a nadie. Los nombres de un programa también tienen barrio: eso es el **alcance**.

## Tres zonas

- **Global**: se ve desde todas partes. Úsalo poco, porque cualquiera lo cambia.
- **De función**: lo creado adentro no sale.
- **De bloque**: \`let\` y \`const\` viven entre las llaves \`{ }\` donde nacieron.

Desde adentro se puede mirar hacia afuera, pero no al revés. Si dos variables se llaman igual, gana la más cercana; a eso se le dice ocultar, y suele ser fuente de confusión. \`var\` ignora los bloques: por eso se evita.

## Hoisting

Antes de ejecutar, JavaScript registra las declaraciones. Consecuencias:

- Una función declarada con \`function\` se puede llamar antes de la línea donde aparece.
- Con \`var\`, el nombre existe pero vale \`undefined\`.
- Con \`let\` y \`const\`, usarla antes produce un error. Es una ayuda: te avisa.

## Tres formas

**Declaración**: \`function sumar(a, b) { return a + b; }\`. **Expresión**: \`const sumar = function (a, b) {...}\`. **Flecha**: \`const sumar = (a, b) => a + b\`. Con una sola expresión, la flecha devuelve el resultado sin escribir \`return\`; si abres llaves, debes escribirlo.

Una diferencia importante: la flecha no tiene su propio \`this\`. Para funciones cortas que pasas a otras es perfecta; para métodos de un objeto, usa la forma tradicional.

Elige una forma por proyecto y sé constante.`,
    example: `console.log(saludar("Ana")); // funciona: la declaración ya está registrada

function saludar(nombre) {
  const mensaje = \`Hola, \${nombre}\`; // solo existe aquí
  return mensaje;
}

// Bloque: el descuento de adentro no toca al de afuera
const descuento = 0;
if (true) {
  const descuento = 0.2;
  console.log(descuento); // 0.2
}
console.log(descuento); // 0

// La misma función, tres formas
function iva1(precio) {
  return precio * 0.19;
}
const iva2 = function (precio) {
  return precio * 0.19;
};
const iva3 = (precio) => precio * 0.19;
console.log(iva1(1000), iva2(1000), iva3(1000)); // 190 190 190

try {
  console.log(ciudad);
  const ciudad = "Tunja";
} catch (error) {
  console.log(error.name); // ReferenceError
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Dónde vive una variable",
    slides: [
      {
        title: '"La abuela" no significa lo mismo en la calle',
        diagram: {
          kind: "flujo",
          steps: ["Global", "Función", "Bloque", "De adentro se ve afuera, no al revés"],
        },
      },
      {
        title: "¿Quién ve a quién?",
        diagram: {
          kind: "tabla",
          headers: ["Creada en", "Se ve en"],
          rows: [
            ["Fuera de todo", "Todo el archivo"],
            ["Una función", "Esa función"],
            ["Un bloque con let", "Ese bloque"],
          ],
        },
      },
      {
        title: "Usar antes de declarar",
        diagram: {
          kind: "tabla",
          headers: ["Con", "Resultado"],
          rows: [
            ["function", "Funciona"],
            ["var", "undefined"],
            ["let o const", "Error que te avisa"],
          ],
        },
      },
      {
        title: "Tres formas, un resultado",
        code: {
          language: "javascript",
          source: `function doble(n) {
  return n * 2;
}
const doble2 = function (n) {
  return n * 2;
};
const doble3 = (n) => n * 2;`,
        },
      },
      {
        title: "¿Dónde quedó el return?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin llaves", items: ["(n) => n * 2", "Devuelve solo"] },
            { title: "Con llaves", items: ["(n) => { return n * 2 }", "Hay que escribirlo"] },
          ],
        },
      },
      {
        title: "Cuándo usar flecha",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Función corta que pasas a otra"] },
            { title: "Mejor no", items: ["Método que usa this"] },
          ],
        },
      },
      {
        title: "Tres hábitos que evitan errores",
        points: [
          "Crea la variable lo más cerca posible de su uso.",
          "No repitas nombres en zonas anidadas.",
          "Declara antes de usar, aunque a veces funcione sin hacerlo.",
        ],
      },
    ],
    activity: {
      title: "Detective de nombres",
      instructions: `Escribe un programa de 25 líneas para calcular el valor de un domicilio, con dos funciones y un bloque \`if\`.

- Antes de ejecutar, dibuja un recuadro por cada zona y anota qué nombres viven ahí.
- Provoca un error usando una variable fuera de su zona y copia el mensaje.
- Llama una función antes de declararla y repite con una flecha; explica la diferencia.
- Reescribe las dos funciones en las otras dos formas.`,
    },
    questions: [
      opcion(
        "`if (ok) { let nota = 5; } console.log(nota);` ¿Qué sucede?",
        "Un error: nota no existe fuera del bloque",
        ["Muestra 5", "Muestra undefined", "Muestra ok"],
        "let vive entre las llaves donde nació.",
      ),
      opcion(
        "¿Qué función puedes llamar antes de la línea donde aparece?",
        "La declarada con function",
        ["Una flecha en const", "Una expresión en let", "Ninguna"],
        "Su declaración completa se registra primero.",
      ),
      opcion(
        "¿Qué devuelve `const triple = (n) => { n * 3 };` al llamar `triple(2)`?",
        "undefined",
        ["6", "23", "Un error"],
        "Con llaves falta escribir return.",
      ),
      opcion(
        "¿Por qué conviene tener pocas variables globales?",
        "Cualquier parte del programa puede cambiarlas",
        [
          "Porque ocupan más pantalla",
          "Porque no aceptan texto",
          "Porque son más lentas de escribir",
        ],
        "Es difícil saber quién modificó el valor.",
      ),
      vf(
        "Una función puede leer variables creadas dentro de otra función vecina.",
        false,
        "Cada una tiene su propia zona; solo se mira hacia afuera.",
      ),
    ],
    resources: [
      [
        "MDN: guía de funciones",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Functions",
      ],
    ],
  }),

  "Métodos de arrays: agregar, buscar y transformar": clase({
    description:
      "Agregas, quitas, buscas y transformas listas con el método que dice exactamente lo que haces.",
    objectives: [
      "Modificar una lista por sus extremos",
      "Buscar y filtrar elementos",
      "Transformar y resumir con map y reduce",
    ],
    topics: ["push, pop, shift y unshift", "includes y find", "filter y map", "forEach y reduce"],
    concepts: [
      ["map", "Método que crea una lista nueva con cada elemento transformado."],
      ["filter", "Método que crea una lista nueva con los elementos que cumplen una condición."],
      ["find", "Método que devuelve el primer elemento que cumple una condición."],
      ["reduce", "Método que recorre una lista y la convierte en un solo resultado."],
    ],
    theory: `Imagina la fila de una panadería. Alguien llega al final, atienden al primero, buscas a quien pidió almojábanas y sumas lo vendido. Cada acción tiene su método.

## Los extremos

- \`push\` agrega al final; \`pop\` quita el último y lo entrega.
- \`unshift\` agrega al comienzo; \`shift\` quita el primero.

Los cuatro **modifican** la lista original. Una fila de turnos usa \`push\` y \`shift\`.

## Buscar

\`includes("pan")\` responde sí o no. \`find\` entrega el primer elemento que cumple, o \`undefined\` si no hay: compruébalo antes de usarlo. \`filter\` entrega **todos** los que cumplen, en una lista nueva que puede quedar vacía.

## Transformar

\`map\` devuelve una lista del mismo tamaño con cada elemento cambiado: de productos a nombres, de precios a precios con IVA. \`forEach\` solo recorre y no devuelve nada; sirve para mostrar en pantalla.

## Resumir

\`reduce\` reúne todo en un valor. Recibe una función con el acumulado y el elemento, y un valor inicial. \`ventas.reduce((total, v) => total + v, 0)\`. No olvides ese cero: sin él, una lista vacía produce un error.

## Encadenar

Como \`filter\` y \`map\` devuelven listas, se conectan: filtra los activos, toma su precio, suma. Lee de arriba abajo como una receta. Si la cadena pasa de tres pasos, guarda los intermedios en variables con nombre.

Pregunta siempre: ¿este método **cambia** la lista o me da una nueva? Muchos errores nacen ahí.`,
    example: `const turnos = ["Rosa", "Iván"];
turnos.push("Luz"); // llega al final
turnos.unshift("Don Abel"); // prioridad
const atendido = turnos.shift(); // sale el primero
const seFue = turnos.pop(); // se cansó el último
console.log(atendido, seFue, turnos); // Don Abel Luz [ 'Rosa', 'Iván' ]

const pedidos = [
  { pan: "almojábana", precio: 2500, cantidad: 4, pago: true },
  { pan: "pandebono", precio: 2000, cantidad: 6, pago: false },
  { pan: "buñuelo", precio: 1500, cantidad: 10, pago: true },
];

console.log(turnos.includes("Rosa")); // true
console.log(pedidos.find((p) => p.pan === "pandebono").cantidad); // 6
console.log(pedidos.find((p) => p.pan === "croissant")); // undefined

const recaudado = pedidos
  .filter((p) => p.pago)
  .map((p) => p.precio * p.cantidad)
  .reduce((total, valor) => total + valor, 0);
console.log(recaudado); // 25000

pedidos.forEach((p) => console.log(\`\${p.cantidad} × \${p.pan}\`));`,
    exampleLanguage: "javascript",
    slidesTitle: "Una lista, muchas herramientas",
    slides: [
      {
        title: "La fila de la panadería",
        diagram: {
          kind: "tabla",
          headers: ["Acción", "Método"],
          rows: [
            ["Llega al final", "push"],
            ["Se va el último", "pop"],
            ["Entra de primero", "unshift"],
            ["Atienden al primero", "shift"],
          ],
        },
      },
      {
        title: "¿Uno, todos o sí/no?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "includes", items: ["true o false"] },
            { title: "find", items: ["El primero o undefined"] },
            { title: "filter", items: ["Una lista, quizá vacía"] },
          ],
        },
      },
      {
        title: "map cambia cada elemento",
        diagram: { kind: "flujo", steps: ["[1000, 2000]", "map: × 1,19", "[1190, 2380]"] },
      },
      {
        title: "reduce reúne",
        code: {
          language: "javascript",
          source: `[4, 6, 5].reduce((total, n) => total + n, 0);
// 0+4=4 → 4+6=10 → 10+5=15`,
        },
      },
      {
        title: "Una cadena que se lee como receta",
        diagram: {
          kind: "flujo",
          steps: ["Pedidos", "filter: pagados", "map: valor", "reduce: total"],
        },
      },
      {
        title: "¿Cambia la original?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí la cambia", items: ["push", "pop", "shift", "unshift"] },
            { title: "Entrega algo nuevo", items: ["map", "filter", "find", "reduce"] },
          ],
        },
      },
      {
        title: "Escoge por lo que necesitas",
        points: [
          "Una lista transformada: map.",
          "Algunos elementos: filter.",
          "Un solo resultado: reduce.",
          "Solo mostrar: forEach.",
        ],
      },
    ],
    activity: {
      title: "La biblioteca del barrio",
      instructions: `Crea una lista de ocho libros con título, autor, páginas y si está prestado.

- Agrega uno al final y retira el primero; muestra la lista después de cada cambio.
- Encuentra un libro por título y resuelve qué mostrar si no existe.
- Obtén los títulos disponibles en una sola cadena.
- Calcula el total y el promedio de páginas con \`reduce\`.
- Escribe una de esas respuestas también con \`for...of\` y compara cuál se lee mejor.`,
    },
    questions: [
      opcion(
        "¿Qué método quita el primer elemento y lo devuelve?",
        "shift",
        ["pop", "push", "unshift"],
        "pop hace lo mismo con el último.",
      ),
      opcion(
        "Necesitas los nombres de una lista de personas. ¿Qué usas?",
        "map",
        ["filter", "includes", "pop"],
        "Crea una lista nueva con el nombre de cada una.",
      ),
      opcion(
        "`[3, 8, 12].find((n) => n > 5)` devuelve…",
        "8",
        ["[8, 12]", "true", "12"],
        "Entrega solo el primero que cumple.",
      ),
      opcion(
        "¿Para qué sirve el 0 final en `reduce((t, n) => t + n, 0)`?",
        "Es el valor con que empieza el acumulado",
        ["Es la posición final", "Limita la lista", "Redondea"],
        "Además evita un error cuando la lista está vacía.",
      ),
      vf("`filter` no modifica la lista original.", true, "Devuelve una lista nueva."),
    ],
    resources: [
      [
        "MDN: arrays",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Arrays",
      ],
    ],
  }),

  "Objetos por dentro: métodos, anidados y desestructuración": clase({
    description:
      "Modificas propiedades, agregas métodos, entras a objetos anidados y extraes datos con desestructuración.",
    objectives: [
      "Leer y cambiar propiedades",
      "Escribir un método con this",
      "Copiar y desestructurar sin dañar el original",
    ],
    topics: ["Propiedades", "Métodos y this", "Objetos anidados", "Desestructuración y copia"],
    concepts: [
      ["Propiedad", "Dato con nombre dentro de un objeto."],
      ["Método", "Función guardada como propiedad de un objeto."],
      ["Desestructuración", "Forma de sacar propiedades a variables en una sola línea."],
      ["Referencia", "Dirección que apunta al mismo objeto; copiarla no crea otro."],
    ],
    theory: `Una ficha médica no es una lista de números sueltos: tiene nombre, edad, alergias y un contacto con su propio teléfono. Un **objeto** guarda todo eso junto y con etiqueta.

## Leer y cambiar

\`paciente.nombre\` cuando conoces el nombre; \`paciente["fecha ingreso"]\` si tiene espacios o está en una variable. Asignar a una propiedad que no existe la crea, y un error de escritura también: \`paciente.nombe = "Ana"\` no avisa. \`delete paciente.nota\` la elimina. Con \`const\` no puedes reemplazar el objeto, pero sí cambiar lo que tiene adentro.

## Métodos

Una función dentro del objeto es un **método**. Allí \`this\` se refiere al objeto que lo llamó. Escríbelo con la forma \`saludar() {}\`, no con flecha.

## Objetos dentro de objetos

\`paciente.contacto.telefono\` funciona si existe \`contacto\`. Si no, el programa se detiene. El encadenamiento opcional \`paciente.contacto?.telefono\` devuelve \`undefined\` en lugar de fallar. Con listas de objetos, combina: \`pacientes[0].contacto?.nombre\`.

## Desestructurar

\`const { nombre, edad } = paciente\` crea dos variables. Puedes cambiar el nombre, \`{ nombre: titular }\`, y poner un valor por defecto, \`{ ciudad = "Sin dato" }\`. También funciona en los parámetros de una función.

## Copiar

\`const copia = paciente\` no copia: son dos nombres para el mismo objeto. \`{ ...paciente }\` crea otro, pero los objetos internos siguen compartidos. Para una copia completa de datos simples usa \`structuredClone(paciente)\`.`,
    example: `const paciente = {
  nombre: "Lucía",
  edad: 34,
  contacto: { nombre: "Raúl", telefono: "300 000 0000" },
  resumen() {
    return \`\${this.nombre}, \${this.edad} años\`;
  },
};

paciente.edad = 35; // modificar
paciente.alergias = ["penicilina"]; // agregar
console.log(paciente.resumen()); // Lucía, 35 años
console.log(paciente.seguro?.numero); // undefined, sin error

// Desestructurar con otro nombre y valor por defecto
const {
  nombre: titular,
  ciudad = "Sin dato",
  contacto: { telefono },
} = paciente;
console.log(titular, ciudad, telefono); // Lucía Sin dato 300 000 0000

// Copia superficial y copia completa
const datos = { nombre: "Eva", contacto: { nombre: "Pía" } };
const superficial = { ...datos };
superficial.contacto.nombre = "Otro";
console.log(datos.contacto.nombre); // Otro: el interior era compartido

const completa = structuredClone(datos);
completa.contacto.nombre = "Teo";
console.log(datos.contacto.nombre); // Otro: ahora no cambió`,
    exampleLanguage: "javascript",
    slidesTitle: "Datos que saben describirse",
    slides: [
      {
        title: "Una ficha con etiquetas",
        code: {
          language: "javascript",
          source: `const ficha = {
  nombre: "Lucía",
  edad: 34,
  contacto: { nombre: "Raúl" },
};`,
        },
      },
      {
        title: "Punto o corchetes",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Escribo"],
          rows: [
            ["Conozco el nombre", "ficha.edad"],
            ["Está en una variable", "ficha[campo]"],
            ["Tiene espacios", 'ficha["fecha ingreso"]'],
          ],
        },
      },
      {
        title: "this es quien llamó",
        diagram: {
          kind: "flujo",
          steps: ["paciente.resumen()", "this = paciente", "this.nombre", '"Lucía"'],
        },
      },
      {
        title: "Entrar sin caerse",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "ficha.seguro.numero", items: ["Error si no hay seguro"] },
            { title: "ficha.seguro?.numero", items: ["undefined, el programa sigue"] },
          ],
        },
      },
      {
        title: "Sacar solo lo que necesitas",
        code: { language: "javascript", source: 'const { nombre, ciudad = "Sin dato" } = ficha;' },
      },
      {
        title: "¿Copia de verdad?",
        diagram: {
          kind: "tabla",
          headers: ["Escribo", "Resultado"],
          rows: [
            ["b = a", "El mismo objeto"],
            ["{ ...a }", "Otro, con interior compartido"],
            ["structuredClone(a)", "Copia completa"],
          ],
        },
      },
      {
        title: "Recuerda sobre objetos",
        points: [
          "const protege el nombre, no el contenido.",
          "?. cuando algo puede faltar.",
          "Pregunta si copiaste o compartiste.",
        ],
      },
    ],
    activity: {
      title: "Ficha de una mascota",
      instructions: `Crea un objeto para una veterinaria con datos, dueño anidado, lista de vacunas y dos métodos.

- Un método devuelve el resumen; otro agrega una vacuna y avisa si ya existía.
- Desestructura nombre, teléfono del dueño y un campo ausente con valor por defecto.
- Demuestra con código la diferencia entre asignar, copiar con \`...\` y \`structuredClone\`.
- Haz una lista de tres mascotas y muestra las que no tienen vacunas.`,
    },
    questions: [
      opcion(
        "`const a = { x: 1 }; const b = a; b.x = 9;` ¿Cuánto vale a.x?",
        "9",
        ["1", "undefined", "Un error"],
        "a y b apuntan al mismo objeto.",
      ),
      opcion(
        "¿Qué hace `cliente.direccion?.barrio` si no hay dirección?",
        "Devuelve undefined",
        ["Detiene el programa", "Crea la dirección", "Devuelve un texto vacío"],
        "El encadenamiento opcional evita el error.",
      ),
      opcion(
        "¿Cómo extraes `correo` de un objeto `usuario`?",
        "const { correo } = usuario",
        ["const [correo] = usuario", "const correo = {usuario}", "usuario = correo"],
        "Las llaves toman la propiedad con ese nombre.",
      ),
      opcion(
        "Dentro de un método, ¿a qué se refiere `this`?",
        "Al objeto que llamó el método",
        ["Al archivo", "Al último objeto creado", "A la consola"],
        "Por eso puede leer las propiedades de ese objeto.",
      ),
      vf(
        "Con const no se puede cambiar ninguna propiedad del objeto.",
        false,
        "Solo impide reasignar la variable.",
      ),
    ],
    resources: [
      [
        "MDN: trabajando con objetos",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Working_with_objects",
      ],
    ],
  }),

  "Métodos de texto y de números": clase({
    description:
      "Limpias lo que escriben las personas, buscas dentro de un texto y muestras números y precios con formato colombiano.",
    objectives: [
      "Limpiar y comparar textos",
      "Extraer partes de un texto",
      "Redondear y dar formato a números",
    ],
    topics: ["Limpieza", "Búsqueda y corte", "Redondeo", "Formato local"],
    concepts: [
      ["Método de texto", "Función que un string ofrece para consultar o producir otro texto."],
      ["Inmutable", "Que no se modifica; los métodos de texto siempre devuelven uno nuevo."],
      ["Redondeo", "Ajuste de un número a la cantidad de decimales deseada."],
      ["Formato local", "Manera de escribir números y fechas según el país."],
    ],
    theory: `Alguien escribe su ciudad: \`"  bucaramanga "\`. Otra persona: \`"BUCARAMANGA"\`. Para el programa son tres ciudades distintas. Limpiar texto es la mitad del trabajo con personas.

## Los textos no cambian

\`nombre.toUpperCase()\` no modifica \`nombre\`: entrega otro. Hay que guardarlo.

- \`trim()\` quita espacios de los extremos.
- \`toLowerCase()\` y \`toUpperCase()\` igualan mayúsculas.
- \`replaceAll(".", "")\` cambia todas las apariciones.
- \`split(",")\` corta y da una lista; \`join(" ")\` la une.

## Buscar y extraer

\`length\` cuenta caracteres. \`includes\`, \`startsWith\` y \`endsWith\` responden sí o no. \`indexOf\` da la posición o \`-1\`. \`slice(0, 3)\` toma desde la 0 hasta antes de la 3; \`slice(-4)\`, los últimos cuatro. La primera posición es 0.

## Números

\`Math.round\` redondea al entero más cercano, \`Math.floor\` hacia abajo, \`Math.ceil\` hacia arriba. \`toFixed(2)\` muestra dos decimales, pero devuelve **texto**. \`parseInt("45 kg", 10)\` rescata el 45; \`Number("45 kg")\` da \`NaN\`.

Un aviso famoso: \`0.1 + 0.2\` no da exactamente \`0.3\`, por la forma en que se guardan los decimales. Con dinero, trabaja en pesos enteros o en centavos.

## Mostrar

No armes el formato a mano. \`Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" })\` pone puntos y signo. Guarda el número limpio y dale formato solo al mostrarlo: un precio con puntos ya no se puede sumar.`,
    example: `const escrito = "  maría  FERNANDA rojas ";
const nombre = escrito
  .trim()
  .toLowerCase()
  .split(/\\s+/) // uno o más espacios
  .map((p) => p[0].toUpperCase() + p.slice(1))
  .join(" ");
console.log(nombre); // María Fernanda Rojas

const correo = "ana@prueba.example";
console.log(correo.includes("@"), correo.indexOf("@")); // true 3
console.log(correo.slice(correo.indexOf("@") + 1)); // prueba.example

// Un precio que llega con puntos
const precio = Number("48.500".replaceAll(".", ""));
console.log(precio + 1500); // 50000

console.log(0.1 + 0.2 === 0.3); // false
console.log((19.876).toFixed(1), typeof (19.876).toFixed(1)); // 19.9 string
console.log(Math.ceil(23 / 5)); // 5 cajas para 23 productos

const pesos = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});
console.log(pesos.format(precio)); // $ 48.500`,
    exampleLanguage: "javascript",
    slidesTitle: "Limpiar, buscar y dar formato",
    slides: [
      {
        title: "Tres personas, una ciudad",
        diagram: {
          kind: "flujo",
          steps: ['"  bucaramanga "', "trim", "toLowerCase", '"bucaramanga"'],
        },
      },
      {
        title: "El texto original no cambia",
        code: {
          language: "javascript",
          source: `let ciudad = "cali";
ciudad.toUpperCase(); // se pierde
ciudad = ciudad.toUpperCase(); // se guarda`,
        },
      },
      {
        title: "Cortar por posición",
        diagram: {
          kind: "tabla",
          headers: ['Texto "Cartagena"', "Resultado"],
          rows: [
            ["slice(0, 5)", "Carta"],
            ["slice(-4)", "gena"],
            ['indexOf("g")', "5"],
          ],
        },
      },
      {
        title: "¿Hacia dónde redondeo?",
        diagram: {
          kind: "tabla",
          headers: ["4,6 con", "Resultado"],
          rows: [
            ["Math.round", "5"],
            ["Math.floor", "4"],
            ["Math.ceil", "5"],
          ],
        },
      },
      {
        title: "Cuánto es 0.1 + 0.2",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Esperas", items: ["0.3"] },
            { title: "Obtienes", items: ["0.30000000000000004"] },
          ],
        },
        note: "Con dinero, usa pesos enteros.",
      },
      {
        title: "Guardar limpio, mostrar bonito",
        diagram: { kind: "flujo", steps: ['"48.500"', "48500", "cálculos", '"$ 48.500"'] },
      },
      {
        title: "Rutina para lo que escribe la gente",
        points: [
          "Limpia los extremos.",
          "Iguala mayúsculas antes de comparar.",
          "Convierte antes de calcular.",
          "Da formato al final.",
        ],
      },
    ],
    activity: {
      title: "Limpiador de registros",
      instructions: `Recibes: \`" PEDRO pérez ; 1.250.000 ; pedro@Prueba.example "\`.

- Separa los tres datos y limpia cada uno.
- Entrega nombre con mayúscula inicial, valor numérico y correo en minúsculas.
- Oculta el correo dejando visibles las dos primeras letras y el dominio.
- Muestra el valor en pesos y también dividido en 3 cuotas redondeadas hacia arriba.
- Prueba con dos registros mal escritos y decide qué mensaje mostrar.`,
    },
    questions: [
      opcion(
        '`let t = " hola "; t.trim();` ¿Cuánto vale t después?',
        '" hola ", sin cambios',
        ['"hola"', "undefined", '"HOLA"'],
        "trim devuelve un texto nuevo; hay que guardarlo.",
      ),
      opcion(
        '¿Qué entrega `"Medellín".slice(0, 3)`?',
        '"Med"',
        ['"Mede"', '"ell"', '"lín"'],
        "Toma las posiciones 0, 1 y 2.",
      ),
      opcion(
        "Tienes 23 productos y caben 5 por caja. ¿Qué función da las cajas necesarias?",
        "Math.ceil(23 / 5)",
        ["Math.floor(23 / 5)", "(23 / 5).toFixed(0)", 'parseInt("23")'],
        "Hay que redondear hacia arriba para que quepan todos.",
      ),
      opcion(
        "¿De qué tipo es el resultado de `toFixed(2)`?",
        "Texto",
        ["Número", "Booleano", "Lista"],
        "Sirve para mostrar; para seguir calculando hay que convertirlo.",
      ),
      vf(
        "Es mejor guardar el precio como número y darle formato solo al mostrarlo.",
        true,
        "Un texto con puntos no se puede sumar.",
      ),
    ],
    resources: [
      [
        "MDN: matemáticas básicas en JavaScript",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Math",
      ],
    ],
  }),

  "JSON, errores con try/catch y depuración": clase({
    description:
      "Conviertes datos a JSON y de regreso, manejas errores sin esconderlos y usas el depurador del navegador.",
    objectives: [
      "Convertir entre objetos y JSON",
      "Manejar errores previsibles",
      "Depurar con puntos de interrupción",
    ],
    topics: ["JSON", "try, catch y finally", "Lanzar errores", "Depuración"],
    concepts: [
      ["JSON", "Formato de texto para intercambiar datos entre programas."],
      ["Excepción", "Error que interrumpe la ejecución normal."],
      ["try/catch", "Estructura que intenta una operación y atiende el error si ocurre."],
      ["Punto de interrupción", "Marca donde el depurador pausa el programa para inspeccionarlo."],
    ],
    theory: `Un mensaje rojo en la consola no es un regaño. Es la pista más exacta que recibirás: dice **qué** pasó, en **qué archivo** y en **qué línea**. Quien aprende a leerlo avanza más rápido que quien lo cierra.

## JSON

Es texto con forma de objeto. \`JSON.stringify(objeto)\` lo escribe y \`JSON.parse(texto)\` lo lee. Exige comillas dobles en los nombres, no acepta comentarios, funciones ni coma final. Las fechas quedan como texto. Si el contenido está dañado, \`parse\` lanza un error.

## Atender el error

\`try\` contiene lo que puede fallar, \`catch\` recibe el error y \`finally\` corre siempre, por ejemplo para ocultar "Cargando". Atrapa lo que **sabes** resolver. Un \`catch\` vacío es como quitarle la pila a la alarma de humo.

Puedes avisar tú: \`throw new Error("La cantidad debe ser mayor que cero")\`. Es mejor detenerse con un mensaje claro que seguir con un dato absurdo.

## Tres familias

De **sintaxis**: falta una llave y nada corre. De **ejecución**: \`Cannot read properties of undefined\` aparece al usar algo que no existe. De **lógica**: no hay mensaje, pero el resultado es incorrecto; son las más difíciles.

## Depurar

En las herramientas del navegador, pestaña Sources, haz clic en el número de línea para poner un **punto de interrupción**. El programa se pausa: mira cada variable y avanza paso a paso. También sirve escribir \`debugger\` o \`console.table(lista)\`.

Método: reproduce, reduce el caso, supón una causa, compruébala, corrige y prueba otra vez.`,
    example: `const pedido = { cliente: "Nora", productos: ["arroz", "panela"] };
const texto = JSON.stringify(pedido);
console.log(texto); // {"cliente":"Nora","productos":["arroz","panela"]}
console.log(JSON.parse(texto).productos.length); // 2

function leerPedido(entrada) {
  try {
    const datos = JSON.parse(entrada);
    if (!datos.cliente) throw new Error("Falta el nombre del cliente");
    return { ok: true, datos };
  } catch (error) {
    // Dos causas distintas, dos mensajes útiles
    const mensaje =
      error instanceof SyntaxError ? "El archivo está dañado" : error.message;
    return { ok: false, mensaje };
  } finally {
    console.log("Lectura terminada");
  }
}

console.log(leerPedido(texto).ok); // true
console.log(leerPedido("{cliente: Nora}").mensaje); // El archivo está dañado
console.log(leerPedido('{"productos":[]}').mensaje); // Falta el nombre del cliente`,
    exampleLanguage: "javascript",
    slidesTitle: "Cuando algo falla, investiga",
    slides: [
      {
        title: "Lee el mensaje completo",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Te dice"],
          rows: [
            ["TypeError", "Qué clase de error"],
            ["Cannot read properties of undefined", "Qué ocurrió"],
            ["pedidos.js:18", "Dónde mirar"],
          ],
        },
      },
      {
        title: "Objeto o JSON",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Objeto", items: ['{ cliente: "Nora" }', "Vive en el programa"] },
            { title: "JSON", items: ['{"cliente":"Nora"}', "Es texto para enviar o guardar"] },
          ],
        },
      },
      {
        title: "Ida y vuelta",
        diagram: {
          kind: "flujo",
          steps: ["Objeto", "JSON.stringify", "Texto", "JSON.parse", "Objeto"],
        },
      },
      {
        title: "Intentar, atender, terminar",
        code: {
          language: "javascript",
          source: `try {
  datos = JSON.parse(entrada);
} catch (error) {
  mostrar("El archivo está dañado");
} finally {
  ocultarCarga();
}`,
        },
      },
      {
        title: "Tres familias de errores",
        diagram: {
          kind: "tabla",
          headers: ["Familia", "Señal"],
          rows: [
            ["Sintaxis", "Nada corre"],
            ["Ejecución", "Se detiene con mensaje"],
            ["Lógica", "Resultado equivocado, sin mensaje"],
          ],
        },
      },
      {
        title: "Depurar con método",
        diagram: {
          kind: "flujo",
          steps: ["Reproducir", "Reducir", "Suponer", "Comprobar", "Corregir", "Probar"],
        },
      },
      {
        title: "Hábitos de quien depura bien",
        points: [
          "Lee la línea antes de cambiarla.",
          "Cambia una cosa a la vez.",
          "Nunca dejes un catch vacío.",
        ],
      },
    ],
    activity: {
      title: "Encuentra tres fallas",
      instructions: `Copia este código y arréglalo usando el depurador, no adivinando:

\`function promedio(notas) { let s; for (let i = 0; i <= notas.length; i++) { s += notas[i]; } return s / notas.length }\`

- Pon un punto de interrupción y anota el valor de \`s\` e \`i\` en cada vuelta.
- Escribe qué falla encontraste, a qué familia pertenece y cómo lo supiste.
- Agrega un \`throw\` para una lista vacía y atiéndelo con un mensaje.
- Guarda las notas como JSON, daña el texto a propósito y maneja el error.`,
    },
    questions: [
      opcion(
        "¿Cuál texto es JSON válido?",
        '{"ciudad":"Ibagué"}',
        ['{ciudad:"Ibagué"}', "{'ciudad':'Ibagué'}", '{"ciudad":"Ibagué",}'],
        "Los nombres van entre comillas dobles y no se admite coma final.",
      ),
      opcion(
        "¿Cuándo se ejecuta `finally`?",
        "Siempre, haya error o no",
        ["Solo si hay error", "Solo si no hay error", "Nunca después de return"],
        "Sirve para tareas de cierre.",
      ),
      opcion(
        "El programa no muestra errores pero el promedio es incorrecto. ¿Qué tipo de error es?",
        "De lógica",
        ["De sintaxis", "De conexión", "De instalación"],
        "El código corre, pero hace algo distinto de lo esperado.",
      ),
      opcion(
        "¿Qué permite un punto de interrupción?",
        "Pausar y ver el valor de las variables",
        ["Borrar la línea", "Acelerar el programa", "Publicar la página"],
        "Se avanza paso a paso para comprobar una hipótesis.",
      ),
      vf(
        "Un catch vacío es buena práctica porque evita mensajes molestos.",
        false,
        "Oculta el problema y hace muy difícil encontrarlo.",
      ),
    ],
    resources: [
      [
        "MDN: ¿qué salió mal? Solución de problemas",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_went_wrong",
      ],
    ],
  }),

  "Clases: moldes para crear objetos": clase({
    description:
      "Creas clases con constructor, métodos, datos privados y herencia, y sabes cuándo un objeto simple basta.",
    objectives: [
      "Definir una clase y crear instancias",
      "Proteger datos internos",
      "Extender una clase con criterio",
    ],
    topics: ["Clase e instancia", "Constructor y métodos", "Campos privados", "Herencia"],
    concepts: [
      ["Clase", "Molde que describe los datos y métodos de un tipo de objeto."],
      ["Instancia", "Objeto creado a partir de una clase con `new`."],
      ["Constructor", "Método que se ejecuta al crear la instancia y prepara sus datos."],
      ["Herencia", "Mecanismo por el que una clase aprovecha y amplía otra."],
    ],
    theory: `Un molde de arepas no es una arepa. Sirve para hacer muchas con la misma forma y distinto relleno. Una **clase** es el molde; cada arepa es una **instancia**.

## Crear

\`\`\`
class Cuenta { constructor(titular) { this.titular = titular; } }
\`\`\`

\`new Cuenta("Olga")\` llama al **constructor** y devuelve un objeto nuevo. Los métodos se escriben adentro sin la palabra \`function\` y todas las instancias los comparten. Olvidar \`new\` produce un error.

## Proteger

Si cualquiera puede escribir \`cuenta.saldo = 1000000\`, las reglas no valen nada. Un campo con almohadilla, \`#saldo\`, solo se toca desde la clase. Ofreces métodos como \`depositar\`, que validan, y un \`get saldo()\` para consultar. Quien usa la clase no necesita saber cómo funciona por dentro: a eso se le llama **encapsular**.

## Extender

\`class CuentaAhorro extends Cuenta\` hereda todo y agrega lo suyo. En su constructor hay que llamar primero a \`super(...)\`. Extiende solo si la frase "es un tipo de" suena natural: una cuenta de ahorro **es** una cuenta. Un carro no es un motor: **tiene** un motor, y eso se resuelve guardando un objeto dentro de otro.

## ¿Siempre clases?

No. Para guardar datos de un formulario, un objeto simple es suficiente. Una clase conviene cuando hay varias instancias, con reglas que se deben cumplir siempre. En React verás sobre todo funciones, pero muchas librerías usan clases y ahora sabrás leerlas.`,
    example: `class Cuenta {
  #saldo = 0; // privado: solo se toca aquí

  constructor(titular) {
    this.titular = titular;
  }

  depositar(valor) {
    if (valor <= 0) throw new Error("El depósito debe ser mayor que cero");
    this.#saldo += valor;
    return this;
  }

  get saldo() {
    return this.#saldo;
  }
}

class CuentaAhorro extends Cuenta {
  constructor(titular, tasaMensual) {
    super(titular); // primero, la clase base
    this.tasaMensual = tasaMensual;
  }

  aplicarInteres() {
    return this.depositar(this.saldo * this.tasaMensual);
  }
}

const olga = new CuentaAhorro("Olga", 0.01);
olga.depositar(200000).aplicarInteres();
console.log(olga.titular, olga.saldo); // Olga 202000
console.log(olga instanceof Cuenta); // true

try {
  olga.depositar(-5);
} catch (error) {
  console.log(error.message); // El depósito debe ser mayor que cero
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Un molde, muchos objetos",
    slides: [
      {
        title: "El molde no es la arepa",
        diagram: {
          kind: "flujo",
          steps: ["class Cuenta", "new", "Cuenta de Olga", "Cuenta de Efraín"],
        },
      },
      {
        title: "Partes de una clase",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Para qué"],
          rows: [
            ["constructor", "Prepara los datos"],
            ["Método", "Lo que sabe hacer"],
            ["#campo", "Dato protegido"],
            ["get", "Consultar como si fuera un dato"],
          ],
        },
      },
      {
        title: "Reglas que nadie se salta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin proteger", items: ["cuenta.saldo = 1000000"] },
            { title: "Protegido", items: ["cuenta.depositar(5000) valida"] },
          ],
        },
      },
      {
        title: "Crear una instancia",
        code: {
          language: "javascript",
          source: `class Turno {
  constructor(numero) {
    this.numero = numero;
  }
}
const t = new Turno(15);`,
        },
      },
      {
        title: '¿"Es un" o "tiene un"?',
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Es un: herencia", items: ["Cuenta de ahorro es una cuenta"] },
            { title: "Tiene un: guardar", items: ["Un carro tiene un motor"] },
          ],
        },
      },
      {
        title: "Heredar en orden",
        diagram: {
          kind: "flujo",
          steps: ["new CuentaAhorro", "constructor", "super(titular)", "Datos propios"],
        },
      },
      {
        title: "Cuándo sí y cuándo no",
        points: [
          "Varias instancias con reglas: clase.",
          "Datos sueltos: objeto simple.",
          "Herencia de más de dos niveles: repiénsalo.",
        ],
      },
    ],
    activity: {
      title: "Parqueadero con reglas",
      instructions: `Modela un parqueadero de motos y carros.

- Clase \`Vehiculo\` con placa y hora de ingreso, y un método que calcule el valor por horas.
- Campo privado para el total cobrado y un \`get\` para leerlo.
- Una clase hija con tarifa distinta, usando \`super\`.
- Lanza un error si la salida es anterior al ingreso.
- Decide si \`Parqueadero\` debe heredar de \`Vehiculo\` y justifícalo en dos frases.`,
    },
    questions: [
      opcion(
        "¿Qué es una instancia?",
        "Un objeto creado con new a partir de una clase",
        ["El archivo de la clase", "Un método privado", "Un error"],
        "Cada una tiene sus propios datos.",
      ),
      opcion(
        "¿Desde dónde se puede cambiar `#saldo`?",
        "Solo desde dentro de la clase",
        ["Desde cualquier archivo", "Desde la consola", "Desde una clase hija directamente"],
        "La almohadilla lo hace privado.",
      ),
      opcion(
        "En una clase que usa `extends`, ¿qué va primero en el constructor antes de usar this?",
        "super(...)",
        ["return", "new", "get"],
        "Prepara la parte heredada.",
      ),
      opcion(
        "¿Cuál relación justifica herencia?",
        "Un gerente es un empleado",
        ["Una casa tiene puertas", "Un pedido contiene productos", "Un curso tiene clases"],
        "Las otras se resuelven guardando objetos adentro.",
      ),
      vf(
        "Para guardar los datos de un formulario es obligatorio crear una clase.",
        false,
        "Un objeto simple suele bastar.",
      ),
    ],
    resources: [
      [
        "MDN: introducción a los objetos",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Object_basics",
      ],
    ],
  }),

  "Promesas, async/await y fetch": clase({
    description:
      "Pides datos a una API, esperas la respuesta sin bloquear la página y atiendes cada forma de fallar.",
    objectives: [
      "Explicar qué es una promesa",
      "Usar async y await",
      "Pedir datos con fetch y revisar la respuesta",
    ],
    topics: ["Asincronía", "Promesas", "async y await", "fetch y APIs"],
    concepts: [
      ["Asíncrono", "Que comienza ahora y termina después sin detener el resto."],
      ["Promesa", "Objeto que representa un resultado que llegará más tarde."],
      ["await", "Palabra que espera una promesa dentro de una función async."],
      ["API", "Conjunto de reglas para que un programa pida datos o acciones a otro."],
    ],
    theory: `Pides un jugo y te dan una ficha. No te quedas parado mirando la licuadora: buscas mesa y conversas. Cuando esté, la ficha vibra. Esa ficha es una **promesa**.

## Tres estados

**Pendiente** mientras se prepara, **cumplida** si llegó, **rechazada** si falló. JavaScript sigue atendiendo clics entretanto. Por eso una página que pide datos no se congela.

## async y await

Pon \`async\` antes de la función y \`await\` antes de la promesa. Se lee de arriba abajo, como código normal, y los errores se atienden con \`try/catch\`. Una función \`async\` siempre devuelve una promesa: si la llamas sin \`await\`, tendrás la ficha y no el jugo. También verás \`.then()\` y \`.catch()\`, la forma anterior de escribir lo mismo.

## fetch

\`fetch(url)\` pide algo a un servidor. Dos esperas: primero llega la respuesta, después su contenido con \`await respuesta.json()\`.

Cuidado: \`fetch\` solo falla si no hubo conexión. Un 404 o un 500 cuentan como respuesta recibida. Comprueba siempre \`respuesta.ok\`.

## Una API

Es una ventanilla con reglas: qué puedes pedir, cómo y qué te devuelve. Lee su documentación antes de escribir código y respeta sus límites. No pongas claves secretas en el navegador, porque cualquiera puede verlas.

## Varias a la vez

Si dos pedidos no dependen entre sí, no los hagas en fila: \`await Promise.all([a, b])\` los lanza juntos. Si uno falla, falla el grupo; \`Promise.allSettled\` te cuenta cómo terminó cada uno.`,
    example: `const esperar = (ms) => new Promise((listo) => setTimeout(listo, ms));

// Simula un servidor para practicar sin internet
async function pedirClima(ciudad) {
  await esperar(50);
  if (ciudad === "Atlantis") return { ok: false, status: 404 };
  return { ok: true, status: 200, json: async () => ({ ciudad, grados: 24 }) };
}

async function mostrarClima(ciudad) {
  try {
    const respuesta = await pedirClima(ciudad);
    if (!respuesta.ok) throw new Error(\`No encontrado (\${respuesta.status})\`);
    const datos = await respuesta.json();
    return \`\${datos.ciudad}: \${datos.grados} °C\`;
  } catch (error) {
    return \`No se pudo mostrar: \${error.message}\`;
  }
}

console.log("1. Pido los datos");
mostrarClima("Manizales").then((texto) => console.log("3.", texto));
console.log("2. La página sigue respondiendo");

const varios = await Promise.all([mostrarClima("Leticia"), mostrarClima("Atlantis")]);
console.log(varios);
// [ 'Leticia: 24 °C', 'No se pudo mostrar: No encontrado (404)' ]`,
    exampleLanguage: "javascript",
    slidesTitle: "Esperar sin congelar",
    slides: [
      {
        title: "La ficha del jugo",
        diagram: {
          kind: "flujo",
          steps: ["Pides", "Te dan una ficha", "Sigues con lo tuyo", "Vibra: está listo"],
        },
      },
      {
        title: "Estados de una promesa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Pendiente", items: ["Aún se prepara"] },
            { title: "Cumplida", items: ["Llegó el resultado"] },
            { title: "Rechazada", items: ["Algo falló"] },
          ],
        },
      },
      {
        title: "Se lee de arriba abajo",
        code: {
          language: "javascript",
          source: `async function cargar() {
  const respuesta = await fetch("/api/clases");
  if (!respuesta.ok) throw new Error(respuesta.status);
  return await respuesta.json();
}`,
        },
      },
      {
        title: "El 404 que pasó por éxito",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "¿fetch falla?", "respuesta.ok"],
          rows: [
            ["Todo bien (200)", "No", "true"],
            ["No existe (404)", "No", "false"],
            ["Sin internet", "Sí", "no hay respuesta"],
          ],
        },
      },
      {
        title: "En fila o juntas",
        diagram: {
          kind: "barras",
          items: [
            { label: "Una tras otra", value: 600 },
            { label: "Promise.all", value: 300 },
          ],
          unit: "ms, dos pedidos de 300 ms",
        },
      },
      {
        title: "La página debe contar qué pasa",
        diagram: { kind: "flujo", steps: ["Cargando", "Datos", "Vacío", 'Error con "Reintentar"'] },
      },
      {
        title: "Antes de usar una API",
        points: [
          "Lee sus reglas y límites.",
          "Comprueba respuesta.ok.",
          "Las claves secretas van en el servidor.",
        ],
      },
    ],
    activity: {
      title: "Buscador de personajes",
      instructions: `Usa la API pública rickandmortyapi.com, que no pide clave.

- Lee su documentación y anota la dirección para buscar por nombre.
- Muestra tres personajes con imagen, nombre y estado.
- Diseña los mensajes de cargando, sin resultados y sin conexión.
- Provoca un 404 y comprueba que tu página lo explica.
- Lanza dos búsquedas independientes con \`Promise.all\` y mide el tiempo.`,
    },
    questions: [
      opcion(
        "¿Qué representa una promesa?",
        "Un resultado que llegará después",
        ["Un error seguro", "Una variable global", "Un archivo descargado"],
        "Puede cumplirse o rechazarse.",
      ),
      opcion(
        "Pides un personaje que no existe y la API contesta 404. ¿Cómo lo recibe tu código?",
        "Entrega la respuesta con ok en false",
        ["Lanza un error siempre", "Reintenta solo", "Devuelve null"],
        "Por eso hay que revisar respuesta.ok.",
      ),
      opcion(
        "Llamas una función async sin await y muestras el resultado. ¿Qué ves?",
        "Una promesa",
        ["Los datos", "undefined siempre", "Un 404"],
        "Falta esperar a que termine.",
      ),
      opcion(
        "Dos pedidos no dependen entre sí. ¿Qué es más rápido?",
        "Promise.all",
        ["Un await después del otro", "Un ciclo while", "alert"],
        "Se lanzan al mismo tiempo.",
      ),
      vf(
        "Mientras espera un fetch, la página puede atender otros clics.",
        true,
        "La espera es asíncrona y no bloquea.",
      ),
    ],
    resources: [
      ["MDN: usar Fetch", "https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch"],
    ],
  }),

  "Módulos: repartir el código en archivos": clase({
    description:
      "Divides un programa en módulos con import y export, y organizas carpetas que otra persona entiende.",
    objectives: [
      "Exportar e importar funciones",
      "Diferenciar exportación con nombre y por defecto",
      "Organizar archivos por responsabilidad",
    ],
    topics: ["export", "import", "Módulos en el navegador", "Organización"],
    concepts: [
      ["Módulo", "Archivo de JavaScript que decide qué comparte y qué usa de otros."],
      ["export", "Palabra que hace disponible algo para otros archivos."],
      ["import", "Palabra que trae algo exportado por otro archivo."],
      ["Dependencia", "Módulo que otro necesita para funcionar."],
    ],
    theory: `Un cajón con cubiertos, facturas, pilas y medicinas funciona… hasta que necesitas algo con afán. Un archivo de 1.200 líneas es ese cajón. Los **módulos** son cajones con etiqueta.

## Compartir

En \`precios.js\` escribes \`export function conIva(valor) {}\`. Lo que no exportas queda privado. En otro archivo: \`import { conIva } from "./precios.js"\`. Las llaves indican el **nombre exacto**. Si choca con otro, cámbialo al importar: \`import { conIva as sumarIva }\`.

Hay también una exportación **por defecto**, una por archivo: \`export default\`, y se importa sin llaves y con el nombre que quieras. Con nombre es más fácil de buscar y evita que cada quien la llame distinto.

## En el navegador

Usa \`<script type="module" src="app.js"></script>\`. Un módulo se ejecuta después de leer el HTML, tiene su propia zona de variables y necesita que abras la página desde un servidor, como la extensión Live Server: con doble clic en el archivo, la importación falla. Escribe la ruta con \`./\` y la extensión \`.js\`.

Con herramientas como Vite, la extensión suele ser opcional y además puedes importar paquetes instalados: \`import { z } from "zod"\`.

## Organizar

Separa por **responsabilidad**: datos, cálculos, pantalla. Una buena señal: puedes probar los cálculos sin abrir la página. Evita que dos módulos se importen entre sí, y también un \`utilidades.js\` donde cae todo lo que nadie supo ubicar. No partas en veinte archivos algo de cuarenta líneas.`,
    example: `// ----- precios.js -----
const IVA = 0.19; // privado: no se exporta

export function conIva(valor) {
  return Math.round(valor * (1 + IVA));
}

export const formato = (valor) => \`$\${valor.toLocaleString("es-CO")}\`;

// ----- carrito.js -----
// import { conIva } from "./precios.js";
export function totalizar(productos) {
  const suma = productos.reduce((t, p) => t + p.precio, 0);
  return conIva(suma);
}

// ----- app.js (el que carga la página) -----
// import { totalizar } from "./carrito.js";
// import { formato } from "./precios.js";
const total = totalizar([{ precio: 10000 }, { precio: 25000 }]);
console.log(formato(total)); // $41.650

// ----- index.html -----
// <script type="module" src="./app.js"></script>`,
    exampleLanguage: "javascript",
    slidesTitle: "Cada archivo con su oficio",
    slides: [
      {
        title: "El cajón de todo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Un archivo gigante", items: ["1.200 líneas", "Nadie sabe dónde"] },
            { title: "Módulos", items: ["precios.js", "carrito.js", "app.js"] },
          ],
        },
      },
      {
        title: "Sale y entra",
        diagram: {
          kind: "flujo",
          steps: [
            "precios.js: export conIva",
            "carrito.js: import conIva",
            "app.js: import totalizar",
          ],
        },
      },
      {
        title: "¿Con llaves o sin llaves?",
        diagram: {
          kind: "tabla",
          headers: ["Exporta", "Importa"],
          rows: [
            ["export function sumar", "import { sumar }"],
            ["export default Tarjeta", "import Tarjeta"],
          ],
        },
      },
      {
        title: "En la página",
        code: { language: "html", source: '<script type="module" src="./app.js"></script>' },
      },
      {
        title: '"No me carga el módulo"',
        points: [
          "¿Abriste desde un servidor local?",
          "¿La ruta empieza por ./?",
          "¿Tiene .js?",
          "¿El nombre es idéntico?",
        ],
      },
      {
        title: "Una división que se sostiene",
        diagram: {
          kind: "tabla",
          headers: ["Archivo", "Responsabilidad"],
          rows: [
            ["datos.js", "Leer y guardar"],
            ["precios.js", "Calcular"],
            ["pantalla.js", "Mostrar"],
          ],
        },
      },
      {
        title: "Un módulo sano",
        points: ["Hace una cosa.", "Exporta lo mínimo.", "Se puede probar solo."],
      },
    ],
    activity: {
      title: "Ordena un programa tuyo",
      instructions: `Toma un ejercicio anterior de más de 60 líneas.

- Marca con colores qué líneas son datos, cálculo o pantalla.
- Repártelas en tres módulos y conéctalos.
- Provoca y explica dos errores: nombre mal escrito y página abierta sin servidor.
- Dibuja las flechas de quién importa a quién y revisa que no haya un círculo.`,
    },
    questions: [
      opcion(
        "En precios.js, una constante no tiene export. ¿Quién puede usarla?",
        "Solo ese archivo",
        ["Todos los archivos", "Solo app.js", "Nadie, da error"],
        "Lo que no se exporta queda privado.",
      ),
      opcion(
        "¿Cómo importas `export function sumar`?",
        'import { sumar } from "./cuentas.js"',
        ['import sumar from "./cuentas.js"', "export sumar", "include cuentas.js"],
        "Una exportación con nombre usa llaves.",
      ),
      opcion(
        "Abres el HTML con doble clic y el módulo no carga. ¿Qué haces?",
        "Usar un servidor local",
        ['Quitar type="module" y los import siguen', "Cambiar el color", "Renombrar la carpeta"],
        "Los módulos necesitan http, no una ruta de archivo.",
      ),
      opcion(
        "¿Cuál es una buena razón para separar los cálculos de la pantalla?",
        "Se pueden probar sin abrir la página",
        ["Se ven mejor los colores", "El navegador lo exige", "Ocupan menos disco"],
        "Cada parte cambia y se verifica por separado.",
      ),
      vf(
        "Un módulo puede tener varias exportaciones con nombre.",
        true,
        "Por defecto, en cambio, solo una.",
      ),
    ],
    resources: [
      [
        "MDN: ¿qué es JavaScript?",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_is_JavaScript",
      ],
    ],
  }),

  "Crear, cambiar y quitar elementos del DOM": clase({
    description:
      "Cambias texto, atributos y clases, y agregas o quitas elementos sin abrir una puerta a código malicioso.",
    objectives: [
      "Modificar texto, atributos y clases",
      "Crear y eliminar elementos",
      "Mostrar una lista a partir de datos",
    ],
    topics: ["Texto y atributos", "Clases", "Crear y eliminar", "Dibujar desde los datos"],
    concepts: [
      ["Nodo", "Cada pieza del árbol del DOM: un elemento, un texto o un comentario."],
      ["Atributo", "Información adicional de un elemento, como `href` o `alt`."],
      ["classList", "Herramienta para agregar, quitar o alternar clases de un elemento."],
      ["Dibujar (renderizar)", "Convertir datos en elementos visibles."],
    ],
    theory: `Tu HTML tiene una lista vacía. Los domicilios llegan durante el día. Nadie va a editar el archivo por cada pedido: el programa crea los renglones.

## Cambiar lo que existe

- **Texto**: \`elemento.textContent = "Listo"\`.
- **Atributos**: \`imagen.setAttribute("alt", "Mapa")\` o \`enlace.href = "/ruta"\`; \`removeAttribute\` lo quita.
- **Clases**: \`classList.add\`, \`remove\` y \`toggle\`. Es mejor cambiar una clase que escribir estilos uno por uno; el diseño queda en el CSS.

Para seleccionar tienes \`getElementById("lista")\`, que busca un identificador, \`querySelector(".activo")\`, que toma el primero, y \`querySelectorAll("li")\`, que entrega todos y se recorre con \`forEach\`.

## Crear y quitar

Tres pasos: \`document.createElement("li")\`, llenar, e insertar con \`append\`, \`prepend\` o \`before\`. Hasta que no lo insertas, no se ve. \`elemento.remove()\` lo elimina y \`lista.replaceChildren()\` la vacía.

## El peligro de innerHTML

\`innerHTML\` interpreta etiquetas. Si un cliente escribe código en el campo "nombre" y tú lo insertas así, podría ejecutarse en la pantalla de otra persona. Con texto de usuarios usa **siempre** \`textContent\`.

## Los datos mandan

No busques en la página cuántos pedidos hay. Guarda una lista, cámbiala y vuelve a dibujar. Los datos son la verdad; la pantalla es su reflejo. React lleva esta idea hasta el final, y por eso la entenderás rápido.

Si agregas algo importante, avísalo también a quien usa lector de pantalla con una zona \`aria-live="polite"\`.`,
    example: `<h1 id="titulo">Domicilios</h1>
<p id="aviso" aria-live="polite"></p>
<ul id="lista"></ul>
<button id="agregar">Agregar pedido</button>

<script>
  let pedidos = [
    { id: 1, cliente: "Nubia", entregado: false },
    { id: 2, cliente: "<b>Hugo</b>", entregado: true }, // textContent lo muestra tal cual
  ];
  const lista = document.getElementById("lista");

  function dibujar() {
    lista.replaceChildren(); // vaciar
    pedidos.forEach((pedido) => {
      const item = document.createElement("li");
      item.textContent = pedido.cliente + " ";
      item.classList.toggle("entregado", pedido.entregado);

      const quitar = document.createElement("button");
      quitar.textContent = "Quitar";
      quitar.setAttribute("aria-label", \`Quitar pedido de \${pedido.cliente}\`);
      quitar.addEventListener("click", () => {
        pedidos = pedidos.filter((p) => p.id !== pedido.id);
        dibujar();
      });
      item.append(quitar);
      lista.append(item);
    });
    document.querySelector("#aviso").textContent = \`\${pedidos.length} pedidos\`;
  }

  document.querySelector("#agregar").addEventListener("click", () => {
    pedidos.push({ id: Date.now(), cliente: "Cliente nuevo", entregado: false });
    dibujar();
  });
  dibujar();
</script>`,
    exampleLanguage: "html",
    slidesTitle: "Una página que se construye sola",
    slides: [
      {
        title: "Cambiar lo que ya está",
        diagram: {
          kind: "tabla",
          headers: ["Quiero cambiar", "Uso"],
          rows: [
            ["El texto", "textContent"],
            ["Un atributo", "setAttribute"],
            ["La apariencia", "classList"],
          ],
        },
      },
      {
        title: "Buscar en la página",
        diagram: {
          kind: "tabla",
          headers: ["Método", "Entrega"],
          rows: [
            ['getElementById("lista")', "Uno, por identificador"],
            ['querySelector(".activo")', "El primero que coincide"],
            ['querySelectorAll("li")', "Todos"],
          ],
        },
      },
      {
        title: "Tres pasos para crear",
        diagram: {
          kind: "flujo",
          steps: ["createElement", "Llenar texto y clases", "append", "Ya se ve"],
        },
      },
      {
        title: "El nombre que traía una trampa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "innerHTML", items: ["Interpreta etiquetas", "Riesgo"] },
            { title: "textContent", items: ["Muestra el texto tal cual", "Seguro"] },
          ],
        },
      },
      {
        title: "Los datos mandan",
        diagram: {
          kind: "flujo",
          steps: ["Lista de pedidos", "Cambia la lista", "dibujar()", "La pantalla se actualiza"],
        },
      },
      {
        title: "Quitar un elemento",
        code: {
          language: "javascript",
          source: `pedidos = pedidos.filter((p) => p.id !== id);
dibujar();`,
        },
      },
      {
        title: "Al modificar la página",
        points: [
          "Texto de usuarios: textContent.",
          "Apariencia: una clase.",
          "Verdad: en los datos, no en la pantalla.",
        ],
      },
    ],
    activity: {
      title: "Lista de mercado viva",
      instructions: `Construye una página que empiece con una lista vacía.

- Agrega productos desde un campo de texto y elimina cada uno con su botón.
- Marca "comprado" con una clase, no con estilos directos.
- Muestra el total y cuántos faltan en una zona \`aria-live\`.
- Escribe \`<img src=x>\` como producto y demuestra que se ve como texto.
- Dibuja siempre desde una lista en memoria con una sola función.`,
    },
    questions: [
      opcion(
        "Creaste un elemento y no aparece. ¿Qué faltó?",
        "Insertarlo en la página con append",
        ["Ponerle un color", "Guardarlo en JSON", "Recargar"],
        "createElement lo crea en memoria.",
      ),
      opcion(
        "¿Qué método entrega todos los elementos que coinciden?",
        "querySelectorAll",
        ["querySelector", "getElementById", "createElement"],
        "Los otros entregan uno solo.",
      ),
      opcion(
        "Un cliente escribió su nombre con etiquetas HTML. ¿Cómo lo insertas sin riesgo?",
        "textContent",
        ["innerHTML", "document.write", "eval"],
        "Evita que el texto se interprete como código.",
      ),
      opcion(
        "Un menú debe abrirse y cerrarse con el mismo botón. ¿Qué hace `toggle` con su clase?",
        "Agrega la clase si falta y la quita si está",
        ["La agrega siempre", "Borra todas las clases", "Cambia el identificador"],
        "Es útil para abrir y cerrar menús.",
      ),
      vf(
        "La mejor forma de saber cuántos pedidos hay es contar los elementos de la pantalla.",
        false,
        "La fuente confiable es la lista de datos; la pantalla solo la muestra.",
      ),
    ],
    resources: [
      [
        "MDN: document.createElement",
        "https://developer.mozilla.org/es/docs/Web/API/Document/createElement",
      ],
    ],
  }),
};

export default content;
