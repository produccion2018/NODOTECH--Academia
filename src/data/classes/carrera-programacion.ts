import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  Algoritmos: clase({
    description:
      "Conviertes un problema cotidiano en pasos exactos que cualquier persona, o un computador, pueda seguir.",
    durationMinutes: 35,
    objectives: [
      "Identificar entrada, proceso y salida",
      "Escribir pseudocódigo claro",
      "Comprobar un algoritmo con una prueba de escritorio",
    ],
    topics: ["Entrada, proceso, salida", "Pseudocódigo", "Prueba de escritorio", "Eficiencia"],
    concepts: [
      ["Algoritmo", "Secuencia finita de pasos precisos que resuelve un problema."],
      [
        "Pseudocódigo",
        "Descripción de los pasos en lenguaje cotidiano ordenado, sin las reglas de un lenguaje.",
      ],
      ["Prueba de escritorio", "Seguir un algoritmo a mano, anotando el valor de cada variable."],
      ["Caso límite", "Entrada extrema o rara: lista vacía, cero, un solo elemento."],
    ],
    theory: `Un computador hace exactamente lo que le dices, no lo que quisiste decir. "Echa sal al gusto" no le sirve. Programar empieza por aprender a dar instrucciones sin huecos, y eso se puede hacer con papel.

## Tres partes

- **Entrada**: lo que recibes. Una lista de precios.
- **Proceso**: lo que haces. Recorrerla comparando.
- **Salida**: lo que entregas. El menor.

Escribirlas antes de empezar descubre preguntas: ¿y si la lista está vacía?, ¿puede haber dos iguales?

## Pseudocódigo

Usa verbos concretos y una acción por línea. SI, SINO, MIENTRAS y PARA CADA bastan para casi todo. No te preocupes por puntos y comas: te preocuparás por el orden.

## Prueba de escritorio

Haz una tabla con una columna por variable y ejecuta tú los pasos con datos pequeños. Si el resultado no coincide, verás en qué fila se torció. Prueba un caso normal y al menos dos límites.

## El mismo problema, varios caminos

Buscar un nombre en una lista ordenada de 1.000 puede hacerse de uno en uno, hasta 1.000 pasos. O abriendo por la mitad y descartando la otra: como máximo 10. Ambos son correctos, pero uno crece mucho más despacio. A eso se le llama eficiencia. Al comenzar, busca primero que sea correcto y claro; mejora después si hace falta.

## Dividir

Si un paso no cabe en una frase, es otro problema más pequeño. "Calcular la factura" se vuelve sumar productos, aplicar descuento y calcular impuesto. Cada pieza se resuelve y se prueba por separado.`,
    example: `PROBLEMA: encontrar el precio más bajo

ENTRADA  precios = [18000, 6000, 9500]
SALIDA   el menor, o "sin datos"

SI precios está vacía
    ENTREGAR "sin datos"
menor = primer precio
PARA CADA precio de la lista
    SI precio < menor
        menor = precio
ENTREGAR menor

PRUEBA DE ESCRITORIO
precio   ¿menor que?      menor
18000    18000 < 18000 no 18000
6000     6000 < 18000 sí   6000
9500     9500 < 6000 no    6000   → entrega 6000`,
    exampleLanguage: "text",
    slidesTitle: "Algoritmos: pensar antes de programar",
    slides: [
      {
        title: "El computador no adivina",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Para una persona", items: ['"Echa sal al gusto"'] },
            { title: "Para un computador", items: ['"Agrega 5 gramos de sal"'] },
          ],
        },
      },
      {
        title: "Entrada, proceso, salida",
        diagram: { kind: "flujo", steps: ["Lista de precios", "Comparar uno por uno", "El menor"] },
      },
      {
        title: "Pseudocódigo",
        code: {
          language: "text",
          source: `menor = primer precio
PARA CADA precio de la lista
    SI precio < menor
        menor = precio
ENTREGAR menor`,
        },
      },
      {
        title: "Ejecútalo tú",
        diagram: {
          kind: "tabla",
          headers: ["Precio", "¿Es menor?", "menor"],
          rows: [
            ["18000", "No", "18000"],
            ["6000", "Sí", "6000"],
            ["9500", "No", "6000"],
          ],
        },
      },
      {
        title: "Pregunta por los extremos",
        points: ["¿Y si no hay datos?", "¿Y si hay uno solo?", "¿Y si todos son iguales?"],
      },
      {
        title: "Buscar entre mil nombres ordenados",
        diagram: {
          kind: "barras",
          items: [
            { label: "Uno por uno", value: 1000 },
            { label: "Partiendo a la mitad", value: 10 },
          ],
          unit: "pasos como máximo",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Define entrada y salida primero.",
          "Prueba en papel, con extremos.",
          "Divide lo que no quepa en una frase.",
        ],
      },
    ],
    activity: {
      title: "Cuatro algoritmos en papel",
      instructions: `Escribe entrada, salida y pseudocódigo para:

- Calcular cuánto pagar en un parqueadero: 3.000 la primera hora y 2.000 cada hora adicional o fracción.
- Encontrar el mayor de tres números sin usar una función.
- Decir si una palabra se lee igual al revés.
- Contar cuántos estudiantes aprobaron con 3,0 o más.

Haz la prueba de escritorio de dos, con un caso normal y dos límites. Pide a alguien que siga uno al pie de la letra y anota dónde tuvo que adivinar.`,
    },
    questions: [
      opcion(
        "¿Cuál instrucción es suficientemente precisa?",
        "Suma 1 al contador si la nota es 3,0 o más",
        ["Cuenta los buenos", "Haz el cálculo", "Revisa más o menos la lista"],
        "Dice la acción, la condición y la variable.",
      ),
      opcion(
        "¿Para qué sirve una prueba de escritorio?",
        "Para encontrar errores siguiendo los valores paso a paso",
        ["Para limpiar el escritorio", "Para acelerar el computador", "Para dibujar la interfaz"],
        "Se ejecuta a mano con datos pequeños.",
      ),
      opcion(
        "Buscas el menor de una lista. ¿Qué caso límite debes considerar?",
        "Que la lista esté vacía",
        ["Que sea lunes", "Que los precios sean en pesos", "Que la lista tenga nombre"],
        "No existe un primer precio con el cual empezar.",
      ),
      opcion(
        "En un parqueadero de 3.000 la primera hora y 2.000 cada adicional o fracción, ¿cuánto vale estar 2 horas y 10 minutos?",
        "7.000",
        ["5.000", "6.000", "9.000"],
        "Primera hora 3.000 y dos adicionales, porque la fracción cuenta completa.",
      ),
      vf(
        "Dos algoritmos correctos pueden necesitar una cantidad de pasos muy diferente.",
        true,
        "Con muchos datos esa diferencia se nota.",
      ),
    ],
    resources: [
      [
        "Khan Academy: algoritmos",
        "https://es.khanacademy.org/computing/computer-science/algorithms",
      ],
    ],
  }),

  Constantes: clase({
    description:
      "Usas const para expresar intención y pones nombre a los valores misteriosos de tu código.",
    durationMinutes: 25,
    objectives: [
      "Elegir const por defecto y let cuando algo cambia",
      "Diferenciar reasignar y modificar",
      "Reemplazar números mágicos por nombres",
    ],
    topics: ["const por defecto", "Reasignar y modificar", "Números mágicos", "Congelar objetos"],
    concepts: [
      ["Constante", "Nombre que no se puede volver a asignar después de crearse."],
      ["Reasignar", "Hacer que un nombre apunte a otro valor."],
      ["Mutar", "Cambiar por dentro un objeto o array sin cambiar el nombre que lo señala."],
      ["Número mágico", "Valor suelto en el código cuyo significado no se explica."],
    ],
    theory: `Cuando lees \`const total\`, sabes algo valioso: más abajo ese nombre seguirá valiendo lo mismo. Cada \`const\` es una preocupación menos para quien lee, incluido tu yo de dentro de seis meses.

## La regla

Empieza siempre con \`const\`. Si el programa necesita cambiar el valor, por ejemplo un contador, cámbialo a \`let\`. Evita \`var\`: tiene reglas de alcance antiguas que causan sorpresas.

Una constante debe recibir su valor al crearse. \`const nombre;\` es un error.

## Constante no es congelado

\`const\` protege el **nombre**, no lo que hay adentro. Con \`const cursos = ["HTML"]\` puedes hacer \`cursos.push("CSS")\`, porque el nombre sigue señalando la misma lista. Lo que no puedes es escribir \`cursos = []\`.

Piensa en una etiqueta pegada a una caja: no puedes mover la etiqueta a otra caja, pero sí meter cosas en ella.

Si quieres impedirlo, \`Object.freeze(objeto)\` bloquea los cambios del primer nivel. Lo que esté más adentro sigue siendo modificable.

## Adiós a los números mágicos

\`if (nota >= 3)\` obliga a adivinar. \`if (nota >= NOTA_MINIMA)\` se explica solo y se corrige en un lugar. Lo mismo ocurre con \`86400000\`: es un día en milisegundos, así que escribe la cuenta.

Por costumbre, los valores fijos conocidos antes de ejecutar van en \`MAYÚSCULAS_CON_GUION\`. Para lo calculado, como \`const total = precio * cantidad\`, se usa \`camelCase\` normal.

Cuando varias constantes van juntas, agrúpalas en un objeto: \`ESTADOS.APROBADO\` evita escribir mal "aprovado" en alguna esquina.`,
    example: `const NOTA_MINIMA = 3;
const DIA_EN_MS = 24 * 60 * 60 * 1000;
const ESTADOS = Object.freeze({
  APROBADO: "aprobado",
  PENDIENTE: "pendiente",
});

const notas = [4.2, 2.8];
notas.push(3.5); // permitido: la lista cambia por dentro
console.log(notas.length); // 3

const promedio = (4.2 + 2.8 + 3.5) / 3;
const estado = promedio >= NOTA_MINIMA ? ESTADOS.APROBADO : ESTADOS.PENDIENTE;

console.log(promedio); // 3.5
console.log(estado); // aprobado
console.log(DIA_EN_MS); // 86400000`,
    exampleLanguage: "javascript",
    slidesTitle: "Constantes: lo que no debe cambiar",
    slides: [
      {
        title: "Una preocupación menos",
        diagram: {
          kind: "flujo",
          steps: ["Empieza con const", "¿Necesita cambiar?", "Solo entonces, let"],
        },
      },
      {
        title: "Etiqueta y caja",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No se puede", items: ["`cursos = []`", "Mover la etiqueta"] },
            { title: "Sí se puede", items: ['`cursos.push("CSS")`', "Llenar la caja"] },
          ],
        },
      },
      {
        title: "Números que nadie entiende",
        diagram: {
          kind: "tabla",
          headers: ["Antes", "Después"],
          rows: [
            ["`nota >= 3`", "`nota >= NOTA_MINIMA`"],
            ["`86400000`", "`24 * 60 * 60 * 1000`"],
          ],
        },
      },
      {
        title: "Cómo nombrarlas",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ejemplo"],
          rows: [
            ["Fija y conocida", "`NOTA_MINIMA`"],
            ["Calculada", "`totalConDescuento`"],
          ],
        },
      },
      {
        title: "Grupos sin errores de dedo",
        code: {
          language: "javascript",
          source: `const ESTADOS = Object.freeze({
  APROBADO: "aprobado",
  PENDIENTE: "pendiente",
});`,
        },
      },
      {
        title: "freeze tiene límite",
        points: ["Bloquea el primer nivel.", "Lo que está más adentro aún cambia."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "`const` por defecto.",
          "Protege el nombre, no el contenido.",
          "Un nombre explica mejor que un número.",
        ],
      },
    ],
    activity: {
      title: "Caza de números mágicos",
      instructions: `Escribe un programa que calcule el valor de un envío: tarifa base 8.000, 1.500 por kilo adicional al primero, recargo de 20 % fuera de la ciudad y gratis desde 150.000 de compra.

- Hazlo primero con los números sueltos.
- Reescríbelo con constantes bien nombradas.
- Cambia dos tarifas y cuenta cuántas líneas tocaste en cada versión.
- Usa \`let\` solo donde sea necesario y justifica cada uno.

Prueba qué ocurre al reasignar una constante y copia el mensaje.`,
    },
    questions: [
      opcion(
        "`const lista = [1]; lista.push(2);` ¿Qué ocurre?",
        "La lista queda con dos elementos",
        ["Da error, porque es constante", "Se crea otra lista", "Se borra el 1"],
        "No se reasigna el nombre; se modifica el contenido.",
      ),
      opcion(
        "¿Cuál es un número mágico?",
        "El 0.19 suelto en `total * 0.19`",
        ["`const IVA = 0.19`", '`nombre = "Ana"`', "`lista.length`"],
        "Quien lee debe adivinar qué significa.",
      ),
      opcion(
        "Vas a llevar la cuenta de intentos en un bucle. ¿Qué usas?",
        "let",
        ["const", "Object.freeze", "Un comentario"],
        "El valor cambia en cada vuelta.",
      ),
      opcion(
        "¿Qué ocurre con `const total;`?",
        "Error: falta el valor inicial",
        ["Vale 0", "Se comporta como let", 'Vale "total"'],
        "Una constante se asigna al declararla.",
      ),
      vf(
        "Object.freeze impide cambios en todos los niveles de un objeto.",
        false,
        "Solo protege el primer nivel.",
      ),
    ],
    resources: [
      [
        "MDN: const",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/const",
      ],
    ],
  }),

  Operadores: clase({
    description: "Combinas valores con seguridad y evitas las trampas clásicas de JavaScript.",
    durationMinutes: 35,
    objectives: [
      "Usar operadores aritméticos y de asignación",
      "Comparar con igualdad estricta",
      "Combinar condiciones y dar valores por defecto",
    ],
    topics: ["Aritméticos", "Comparación", "Lógicos", "Valores por defecto"],
    concepts: [
      ["Operador", "Símbolo que realiza una acción con uno o más valores."],
      ["Igualdad estricta", "`===` compara valor y tipo, sin convertir nada."],
      ["Cortocircuito", "`&&` y `||` dejan de evaluar cuando ya conocen el resultado."],
      ["Módulo", "Resto de una división, con el operador `%`."],
    ],
    theory: `Los operadores parecen matemáticas de primaria, y ahí está el peligro: \`"5" + 1\` no es 6.

## Calcular

\`+ - * / %\` y \`**\` para potencias. El módulo \`%\` da el resto: \`10 % 3\` es 1. Sirve para saber si algo es par, para alternar colores o para repartir turnos. Multiplicaciones y divisiones van antes que sumas; con paréntesis lo dejas claro.

\`+\` también une textos. Si uno de los lados es texto, une: \`"5" + 1\` es \`"51"\`. En cambio \`"5" - 1\` da 4. Convierte antes con \`Number()\`.

Los decimales tienen un detalle famoso: \`0.1 + 0.2\` da \`0.30000000000000004\`. Para dinero trabaja en enteros, por ejemplo centavos, o redondea al mostrar.

## Comparar

Usa siempre \`===\` y \`!==\`. La versión de dos signos convierte los tipos por su cuenta, y \`0 == ""\` resulta verdadero. Al comparar textos importan mayúsculas: \`"Ana" === "ana"\` es falso.

## Decidir

\`&&\` exige que ambas se cumplan; \`||\`, al menos una; \`!\` niega. Con cortocircuito, \`usuario && usuario.nombre\` no falla si no hay usuario. Más corto: \`usuario?.nombre\`.

Para valores por defecto prefiere \`??\`: solo actúa si el valor es \`null\` o \`undefined\`. \`||\` también reemplaza el 0 y el texto vacío, que quizá eran válidos.

## Abreviar

\`total += 5\` equivale a \`total = total + 5\`. El ternario \`condición ? a : b\` elige entre dos valores. Uno está bien; tres anidados son un acertijo. Ahí conviene \`if\`.`,
    example: `const texto = "5";
console.log(texto + 1); // "51"
console.log(Number(texto) + 1); // 6

console.log(0 == ""); // true, sorpresa
console.log(0 === ""); // false

const horas = 7;
console.log(horas % 2 === 0 ? "par" : "impar"); // impar

const descuento = 0;
console.log(descuento || 10); // 10: perdió el cero
console.log(descuento ?? 10); // 0: lo respeta

const usuario = null;
console.log(usuario?.nombre ?? "Invitado"); // Invitado

console.log(0.1 + 0.2 === 0.3); // false
console.log((10 + 20) / 100 === 0.3); // true`,
    exampleLanguage: "javascript",
    slidesTitle: "Operadores: calcular, comparar, decidir",
    slides: [
      {
        title: "`+` tiene dos trabajos",
        diagram: {
          kind: "tabla",
          headers: ["Escribes", "Obtienes"],
          rows: [
            ["`5 + 1`", "6"],
            ['`"5" + 1`', '"51"'],
            ['`"5" - 1`', "4"],
          ],
        },
        note: "Convierte con `Number()` antes de sumar.",
      },
      {
        title: "El resto es útil",
        diagram: {
          kind: "tabla",
          headers: ["Uso", "Operación"],
          rows: [
            ["¿Es par?", "`n % 2 === 0`"],
            ["Cada tercer elemento", "`i % 3 === 0`"],
            ["Turno de 4 personas", "`dia % 4`"],
          ],
        },
      },
      {
        title: "Tres signos, menos sorpresas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "`==`", items: ['`0 == ""` es true'] },
            { title: "`===`", items: ['`0 === ""` es false'] },
          ],
        },
      },
      {
        title: "Y, O, NO",
        diagram: {
          kind: "tabla",
          headers: ["a", "b", "`a && b`", "`a || b`"],
          rows: [
            ["true", "true", "true", "true"],
            ["true", "false", "false", "true"],
            ["false", "false", "false", "false"],
          ],
        },
      },
      {
        title: "El cero también es un dato",
        code: {
          language: "javascript",
          source: `const descuento = 0;
descuento || 10; // 10
descuento ?? 10; // 0`,
        },
      },
      {
        title: "Decimales y dinero",
        code: {
          language: "javascript",
          source: `0.1 + 0.2;          // 0.30000000000000004
(10 + 20) / 100;    // 0.3, en centavos`,
        },
      },
      {
        title: "Lo que te llevas",
        points: ["Convierte, luego calcula.", "`===` siempre.", "`??` cuando el cero es válido."],
      },
    ],
    activity: {
      title: "Predice y comprueba",
      instructions: `Escribe en papel el resultado de quince expresiones que combinen tipos, módulo, comparación y lógica. Luego ejecútalas en la consola y explica cada diferencia.

Después programa una calculadora de cuenta en un restaurante:

- Recibe subtotal y personas como texto.
- Propina sugerida de 10 %, que la persona puede cambiar, incluso a 0.
- Rechaza cero personas y valores que no sean números.
- Redondea a pesos y explica qué haces si la división no es exacta.`,
    },
    questions: [
      opcion('¿Cuánto vale `"10" + 5`?', '"105"', ["15", "NaN", "Error"], "Con un texto, + une."),
      opcion(
        "¿Cuál condición exige mayor de edad y documento?",
        "`edad >= 18 && documento`",
        ["`edad >= 18 || documento`", "`!edad && documento`", "`edad > 18`"],
        "&& pide que ambas se cumplan; el 18 exacto también cuenta.",
      ),
      opcion(
        "Un usuario eligió propina 0. ¿Qué expresión la respeta?",
        "`propina ?? 10`",
        ["`propina || 10`", "`propina && 10`", "`!propina`"],
        "?? solo reemplaza null o undefined.",
      ),
      opcion(
        "¿Cuánto vale `17 % 5`?",
        "2",
        ["3", "3.4", "5"],
        "5 cabe tres veces en 17 y sobran 2.",
      ),
      vf(
        "En JavaScript, `0.1 + 0.2 === 0.3` es falso.",
        true,
        "Los decimales se guardan de forma aproximada.",
      ),
    ],
    resources: [
      [
        "MDN: expresiones y operadores",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Expressions_and_operators",
      ],
    ],
  }),

  Objetos: clase({
    description:
      "Representas cosas del mundo real con propiedades, las recorres, copias y combinas sin efectos inesperados.",
    durationMinutes: 40,
    objectives: [
      "Crear objetos y acceder a sus propiedades",
      "Recorrer con Object.entries",
      "Copiar y desestructurar",
      "Modelar datos anidados",
    ],
    topics: ["Propiedades y métodos", "Acceso", "Desestructuración y copia", "Datos anidados"],
    concepts: [
      ["Objeto", "Colección de pares nombre y valor."],
      ["Propiedad", "Cada par de un objeto. Su nombre es la clave."],
      ["Método", "Función guardada en una propiedad."],
      [
        "Referencia",
        "Dirección del objeto en memoria. Asignar un objeto copia la referencia, no el contenido.",
      ],
    ],
    theory: `Con variables sueltas, un estudiante es \`nombre1\`, \`nota1\`, \`correo1\`. Con un objeto es un estudiante. Agrupar lo que pertenece junto es el primer paso para programas grandes.

## Leer y escribir

\`curso.titulo\` si conoces el nombre; \`curso[campo]\` si el nombre está en una variable o tiene espacios. Pedir algo que no existe da \`undefined\`, sin error. El error llega al seguir: \`curso.docente.nombre\` falla si no hay docente. \`curso.docente?.nombre\` lo evita.

Agregas con asignación y borras con \`delete\`. \`"titulo" in curso\` pregunta si existe.

## Recorrer

\`Object.keys\` da los nombres, \`Object.values\` los valores y \`Object.entries\` ambos. Se combinan bien con \`for...of\`.

## La sorpresa de las copias

\`const copia = curso\` no crea otro objeto: ahora hay dos nombres para el mismo. Cambias uno y "cambian los dos". Para copiar usa \`{ ...curso }\`. Es una copia de un nivel: los objetos de adentro siguen compartidos. \`structuredClone(curso)\` copia todo.

Por la misma razón, \`{} === {}\` es falso: son dos objetos distintos.

## Desempacar

\`const { titulo, horas = 20 } = curso\` crea dos variables y un valor por defecto. Es muy común en parámetros de funciones y lo verás en todo React.

## Modelar

Antes de programar, decide la forma de los datos. Un estudiante con una lista de notas es más útil que \`nota1\`, \`nota2\`. Pregunta qué se repite (array) y qué describe (propiedad). Si un objeto crece a cuarenta propiedades, probablemente son varios.`,
    example: `const curso = {
  titulo: "HTML desde cero",
  horas: 20,
  docente: { nombre: "Laura" },
  temas: ["etiquetas", "formularios"],
  resumen() {
    return \`\${this.titulo}: \${this.horas} horas\`;
  },
};

console.log(curso.resumen()); // HTML desde cero: 20 horas
console.log(curso.sede?.ciudad); // undefined, sin error

const mismo = curso;
mismo.horas = 24;
console.log(curso.horas); // 24: es el mismo objeto

const copia = { ...curso, titulo: "CSS" };
console.log(curso.titulo); // HTML desde cero

const { titulo, precio = 0 } = curso;
console.log(titulo, precio); // HTML desde cero 0

for (const [clave, valor] of Object.entries({ a: 1, b: 2 })) {
  console.log(clave, valor); // a 1, luego b 2
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Objetos: datos con nombre",
    slides: [
      {
        title: "De variables sueltas a una cosa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Suelto", items: ["`nombre1`", "`nota1`", "`correo1`"] },
            { title: "Objeto", items: ["`estudiante.nombre`", "`estudiante.notas`"] },
          ],
        },
      },
      {
        title: "Dos formas de acceder",
        diagram: {
          kind: "tabla",
          headers: ["Forma", "Cuándo"],
          rows: [
            ["`curso.titulo`", "Conoces el nombre"],
            ["`curso[campo]`", "El nombre está en una variable"],
          ],
        },
      },
      {
        title: "Lo que no existe",
        code: {
          language: "javascript",
          source: `curso.sede;          // undefined
curso.sede.ciudad;   // TypeError
curso.sede?.ciudad;  // undefined, sin error`,
        },
      },
      {
        title: "Dos nombres, un objeto",
        diagram: { kind: "flujo", steps: ["curso", "mismo objeto", "mismo"] },
        note: "`const mismo = curso` no copia. Cambias uno y se ve en ambos.",
      },
      {
        title: "Copiar",
        diagram: {
          kind: "tabla",
          headers: ["Forma", "Copia"],
          rows: [
            ["`{ ...curso }`", "Un nivel"],
            ["`structuredClone(curso)`", "Todo"],
          ],
        },
      },
      {
        title: "Desempacar",
        code: {
          language: "javascript",
          source: `const { titulo, horas = 20 } = curso;

function ficha({ titulo, horas }) {
  return \`\${titulo}, \${horas} h\`;
}`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Agrupa lo que pertenece junto.",
          "Asignar no es copiar.",
          "Diseña los datos antes que el código.",
        ],
      },
    ],
    activity: {
      title: "Modela una biblioteca",
      instructions: `Diseña los datos de una biblioteca de barrio: libros con autor, copias disponibles y temas; y préstamos con persona, fecha y devolución.

- Escribe tres libros y dos préstamos.
- Crea una función que muestre la ficha de un libro usando desestructuración.
- Crea otra que registre un préstamo y devuelva una copia nueva, sin modificar el original.
- Cuenta cuántos libros hay de cada tema con un objeto como resultado.

Demuestra con \`console.log\` que el original no cambió y dibuja la estructura.`,
    },
    questions: [
      opcion(
        "`const b = a; b.x = 9;` con a = { x: 1 }. ¿Cuánto vale a.x?",
        "9",
        ["1", "undefined", "Error"],
        "a y b señalan el mismo objeto.",
      ),
      opcion(
        "El nombre de la propiedad está en la variable `campo`. ¿Cómo la lees?",
        "`curso[campo]`",
        ["`curso.campo`", "`curso(campo)`", "`campo.curso`"],
        'Con punto buscarías una propiedad llamada literalmente "campo".',
      ),
      opcion(
        "¿Qué devuelve `Object.entries({ a: 1 })`?",
        '`[["a", 1]]`',
        ['`["a"]`', "`[1]`", "`{ a: 1 }`"],
        "Una lista de pares clave y valor.",
      ),
      opcion(
        "¿Qué hace `{ ...curso, horas: 30 }`?",
        "Crea un objeto nuevo con horas en 30",
        ["Modifica curso", "Suma 30 horas", "Da error"],
        "Copia las propiedades y luego reemplaza horas.",
      ),
      vf(
        '`{ nombre: "Ana" } === { nombre: "Ana" }` es verdadero.',
        false,
        "Son dos objetos diferentes; se comparan las referencias.",
      ),
    ],
    resources: [
      [
        "MDN: trabajando con objetos",
        "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Working_with_objects",
      ],
    ],
  }),

  "Resolución de problemas": clase({
    description: "Aplicas un método para salir del bloqueo: entender, dividir, probar y depurar.",
    durationMinutes: 40,
    objectives: [
      "Reformular un problema con ejemplos",
      "Avanzar en versiones pequeñas que funcionan",
      "Usar el depurador y leer mensajes de error",
      "Pedir ayuda con un ejemplo mínimo",
    ],
    topics: ["Entender", "Versiones pequeñas", "Depurar", "Pedir ayuda"],
    concepts: [
      ["Depurar", "Buscar la causa de un error comparando lo que esperas con lo que ocurre."],
      [
        "Punto de interrupción",
        "Marca que detiene el programa en una línea para inspeccionar valores.",
      ],
      ["Ejemplo mínimo reproducible", "El código más corto que todavía muestra el problema."],
      ["Traza de error", "Lista de funciones que llevaron al error, con archivo y línea."],
    ],
    theory: `Estar atascado no significa que no sirvas para esto. Es la parte normal del trabajo. Lo que cambia con la experiencia es tener un método para salir.

## 1. Entender

Explica el problema con tus palabras y escribe tres ejemplos de entrada y salida, uno de ellos raro. Si no puedes hacer los ejemplos, todavía no entendiste, y ningún código te salvará.

## 2. Dividir

Haz una lista de pasos y resuelve el más pequeño que puedas ver funcionando. Para "calcular el promedio de aprobados": primero imprime las notas; luego filtra; luego suma; luego divide. Cuatro versiones que funcionan en vez de una enorme que no.

## 3. Depurar

Lee el error de arriba abajo. \`TypeError: Cannot read properties of undefined (reading 'nota')\` dice exactamente qué pasó: algo antes de \`.nota\` no existía. La traza indica archivo y línea; busca la primera que sea tuya.

Formula una hipótesis y compruébala: "creo que \`lista\` está vacía aquí". Usa \`console.log({ lista })\` o, mejor, un punto de interrupción en la pestaña Fuentes de \`F12\`: avanzas línea por línea viendo cada variable.

Cambia una cosa a la vez. Si cambias tres y funciona, no aprendiste nada.

## 4. Pedir ayuda

Después de unos 30 minutos sin avanzar, pregunta. Di qué quieres lograr, qué ocurre, qué intentaste y pega un ejemplo mínimo. A menudo, al prepararlo, encuentras la respuesta.

Con una IA aplica igual, y además debes poder explicar cada línea que aceptes.

## 5. Mejorar

Cuando funcione, vuelve: mejores nombres, menos repetición, casos límite.`,
    example: `// Problema: promedio de las notas aprobadas (3 o más)
// Ejemplos: [4, 2, 5] → 4.5   [2, 1] → 0   [] → 0

function promedioAprobados(notas) {
  const aprobadas = notas.filter((nota) => nota >= 3);
  if (aprobadas.length === 0) return 0; // sin esto: 0 / 0 = NaN

  let suma = 0;
  for (const nota of aprobadas) suma += nota;
  return suma / aprobadas.length;
}

console.log(promedioAprobados([4, 2, 5])); // 4.5
console.log(promedioAprobados([2, 1])); // 0
console.log(promedioAprobados([])); // 0`,
    exampleLanguage: "javascript",
    slidesTitle: "Resolver problemas como programador",
    slides: [
      {
        title: "Atascarse es parte del trabajo",
        diagram: { kind: "flujo", steps: ["Entender", "Dividir", "Probar", "Depurar", "Mejorar"] },
      },
      {
        title: "Tres ejemplos antes de programar",
        diagram: {
          kind: "tabla",
          headers: ["Entrada", "Salida"],
          rows: [
            ["[4, 2, 5]", "4.5"],
            ["[2, 1]", "0"],
            ["[]", "0"],
          ],
        },
        note: "El tercero descubre el caso que da NaN.",
      },
      {
        title: "Versiones que funcionan",
        diagram: { kind: "flujo", steps: ["Imprimir notas", "Filtrar", "Sumar", "Dividir"] },
      },
      {
        title: "El error te está hablando",
        code: {
          language: "text",
          source: `TypeError: Cannot read properties of undefined
  (reading 'nota')
    at promedio (notas.js:12)`,
        },
        note: "Algo antes de `.nota` no existía, en la línea 12.",
      },
      {
        title: "Hipótesis, no azar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Al azar", items: ["Cambio tres cosas", "Funcionó, no sé por qué"] },
            { title: "Con método", items: ["Creo que está vacía", "Lo compruebo", "Cambio una"] },
          ],
        },
      },
      {
        title: "Una buena pregunta",
        points: [
          "Qué quiero lograr.",
          "Qué ocurre, con el mensaje exacto.",
          "Qué intenté.",
          "El ejemplo más corto que falla.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: ["Ejemplos primero.", "Una versión pequeña a la vez.", "Lee el error completo."],
      },
    ],
    activity: {
      title: "Diario de un bloqueo",
      instructions: `Resuelve estos tres retos: decir si un año es bisiesto; encontrar la palabra más larga de una frase; y dar el cambio de una compra con la menor cantidad de billetes y monedas colombianas.

Para cada uno entrega:

- Tres ejemplos de entrada y salida.
- Lista de versiones intermedias.
- Un error que tuviste, su mensaje, tu hipótesis y la solución.

Usa el depurador al menos una vez y adjunta una captura con las variables visibles.`,
    },
    questions: [
      opcion(
        "¿Qué haces antes de escribir código?",
        "Ejemplos de entrada y salida",
        ["Elegir el color del editor", "Copiar una solución", "Instalar una biblioteca"],
        "Los ejemplos muestran si entendiste el problema.",
      ),
      opcion(
        "\"Cannot read properties of undefined (reading 'nota')\". ¿Qué revisas?",
        "Lo que está antes de .nota",
        ["La conexión a internet", "La palabra nota en el HTML", "El tamaño del archivo"],
        "El objeto del que quieres leer no existe en ese momento.",
      ),
      opcion(
        "Cambiaste tres cosas y funcionó. ¿Cuál es el problema?",
        "No sabes cuál era la causa",
        ["Ninguno", "Que debías cambiar cinco", "Que el código es corto"],
        "Con un cambio a la vez puedes aprender y repetir la solución.",
      ),
      opcion(
        "¿Qué es un ejemplo mínimo reproducible?",
        "El código más corto que todavía muestra el error",
        [
          "Todo el proyecto comprimido",
          "Una foto de la pantalla",
          "La primera versión del programa",
        ],
        "Permite que otra persona vea el problema enseguida.",
      ),
      vf(
        "El promedio de una lista vacía requiere una decisión explícita.",
        true,
        "0 / 0 da NaN. Hay que definir qué entregar.",
      ),
    ],
    resources: [
      [
        "MDN: ¿qué ha salido mal?",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/What_went_wrong",
      ],
      [
        "Chrome DevTools: depurar JavaScript",
        "https://developer.chrome.com/docs/devtools/javascript?hl=es",
      ],
    ],
  }),

  "Manipulación de elementos": clase({
    description: "Generas partes de la página desde datos, de forma segura y sin redibujar todo.",
    durationMinutes: 40,
    objectives: [
      "Cambiar texto, atributos y clases",
      "Crear e insertar elementos desde un array",
      "Evitar innerHTML con datos de usuarios",
    ],
    topics: ["Texto y clases", "Crear e insertar", "Seguridad", "Rendimiento"],
    concepts: [
      [
        "textContent",
        "Propiedad que lee o cambia el texto de un elemento, sin interpretar etiquetas.",
      ],
      ["classList", "Lista de clases de un elemento, con `add`, `remove` y `toggle`."],
      ["Nodo", "Cada pieza del DOM: elemento, texto o comentario."],
      ["XSS", "Ataque en el que un texto de otra persona se ejecuta como código en tu página."],
    ],
    theory: `En la clase anterior aprendiste a encontrar elementos. Ahora los cambiarás y crearás. Así funcionan un carrito, una lista de tareas o un buscador que filtra mientras escribes.

## Cambiar

- \`el.textContent = "Listo"\` cambia el texto.
- \`el.setAttribute("aria-expanded", "true")\` cambia un atributo. Muchos tienen atajo: \`img.src\`, \`campo.value\`, \`boton.disabled\`.
- \`el.classList.toggle("abierto")\` pone o quita una clase.
- \`el.dataset.id\` lee \`data-id\`.

Cambia clases y deja los colores en el CSS. Escribir \`el.style.color\` en veinte lugares mezcla los dos trabajos.

## Crear

\`document.createElement("li")\` crea un elemento que todavía no se ve. Le pones contenido y lo insertas con \`lista.append(li)\`. \`prepend\` lo pone al inicio y \`el.remove()\` lo quita. \`lista.replaceChildren(...nuevos)\` cambia todos de una vez.

El patrón que usarás siempre: datos, función que convierte un dato en elemento, y \`append\`.

## El peligro de innerHTML

\`el.innerHTML = comentario\` interpreta el texto como HTML. Si alguien escribió una etiqueta con código, tu página lo ejecuta y puede robar la sesión de otras personas. Con datos ajenos usa \`textContent\`. Reserva \`innerHTML\` para textos escritos por ti.

## Rendimiento y foco

Insertar mil elementos uno por uno puede sentirse lento. Prepáralos en un array y agrégalos juntos. Si borras el botón que la persona acaba de usar, el foco del teclado se pierde: muévelo a un lugar lógico. Y anuncia los cambios importantes con una zona \`role="status"\`.

React automatiza todo esto. Entender el DOM te permitirá saber qué hace por debajo.`,
    example: `const cursos = [
  { id: 1, titulo: "HTML", horas: 20 },
  { id: 2, titulo: "CSS", horas: 25 },
];

const lista = document.querySelector("#cursos");
const estado = document.querySelector("#estado"); // role="status"

function crearCurso(curso) {
  const item = document.createElement("li");
  item.className = "curso";
  item.dataset.id = curso.id;

  const titulo = document.createElement("strong");
  titulo.textContent = curso.titulo; // seguro

  const horas = document.createElement("span");
  horas.textContent = \` \${curso.horas} horas\`;

  item.append(titulo, horas);
  return item;
}

lista.replaceChildren(...cursos.map(crearCurso));
estado.textContent = \`\${cursos.length} cursos\`;`,
    exampleLanguage: "javascript",
    slidesTitle: "Crear, cambiar y quitar elementos",
    slides: [
      {
        title: "De datos a pantalla",
        diagram: {
          kind: "flujo",
          steps: ["Array de cursos", "crearCurso(curso)", "Elementos li", "append a la lista"],
        },
      },
      {
        title: "Cambiar lo que ya existe",
        diagram: {
          kind: "tabla",
          headers: ["Quieres", "Usas"],
          rows: [
            ["Texto", "`el.textContent`"],
            ["Clase", '`el.classList.toggle("abierto")`'],
            ["Atributo", "`el.setAttribute(...)`"],
            ["Dato propio", "`el.dataset.id`"],
          ],
        },
      },
      {
        title: "Crear tiene tres pasos",
        code: {
          language: "javascript",
          source: `const li = document.createElement("li"); // 1
li.textContent = "HTML";                 // 2
lista.append(li);                        // 3`,
        },
      },
      {
        title: "innerHTML y textos ajenos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Peligroso", items: ["`el.innerHTML = comentario`"] },
            { title: "Seguro", items: ["`el.textContent = comentario`"] },
          ],
        },
        note: "Lo que escribe otra persona es texto, nunca código.",
      },
      {
        title: "El color va en CSS",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mezclado", items: ['`el.style.color = "red"`'] },
            { title: "Ordenado", items: ['`el.classList.add("error")`'] },
          ],
        },
      },
      {
        title: "Cuida a quien usa teclado",
        points: [
          "Si borras un elemento con foco, mueve el foco.",
          'Anuncia cambios con `role="status"`.',
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una función que convierte dato en elemento.",
          "`textContent` para datos ajenos.",
          "Clases en vez de estilos sueltos.",
        ],
      },
    ],
    activity: {
      title: "Lista de inscritos",
      instructions: `Construye una página que muestre inscritos desde un array de objetos con nombre, curso y estado.

- Crea una función por elemento y una para dibujar toda la lista.
- Agrega un botón para eliminar y otro para cambiar el estado, usando \`data-id\`.
- Muestra cuántos quedan en una zona \`role="status"\`.
- Incluye un nombre como \`<b>Ana</b>\` y demuestra que se ve como texto.
- Al eliminar, lleva el foco al siguiente elemento o al título.

Muestra un mensaje cuando la lista quede vacía.`,
    },
    questions: [
      opcion(
        "¿Qué es más seguro para mostrar un comentario de un usuario?",
        "textContent",
        ["innerHTML", "document.write", "eval"],
        "No interpreta etiquetas, así que no ejecuta código.",
      ),
      opcion(
        "Creaste un li con createElement y no se ve. ¿Qué falta?",
        "Insertarlo en el documento",
        ["Recargar la página", "Cambiar el navegador", "Ponerle un id"],
        "append lo agrega a un elemento visible.",
      ),
      opcion(
        '¿Qué hace `classList.toggle("abierto")`?',
        "Pone la clase si no está y la quita si está",
        ["La agrega dos veces", "Borra todas las clases", "Cambia el texto"],
        "Es útil para menús y paneles.",
      ),
      opcion(
        '¿Cómo lees `data-id="7"` desde JavaScript?',
        "`el.dataset.id`",
        ["`el.data-id`", "`el.id.data`", "`el.dataId()`"],
        "dataset reúne los atributos data-*. El valor es texto.",
      ),
      vf(
        "Conviene cambiar clases desde JavaScript y dejar los colores en CSS.",
        true,
        "Cada archivo conserva su trabajo y el diseño se cambia en un lugar.",
      ),
    ],
    resources: [
      [
        "MDN: Document.createElement",
        "https://developer.mozilla.org/es/docs/Web/API/Document/createElement",
      ],
      ["MDN: Element.classList", "https://developer.mozilla.org/es/docs/Web/API/Element/classList"],
    ],
  }),

  "Formularios en JavaScript": clase({
    description:
      "Capturas lo que escribe la persona, lo conviertes al tipo correcto y das una respuesta clara al enviar.",
    durationMinutes: 40,
    objectives: [
      "Escuchar submit y evitar la recarga",
      "Leer campos con FormData",
      "Manejar casillas, listas y archivos",
      "Mostrar estados de envío",
    ],
    topics: ["Evento submit", "FormData", "Tipos de campo", "Estados de envío"],
    concepts: [
      ["submit", "Evento que ocurre al enviar un formulario, con botón o tecla Enter."],
      ["preventDefault()", "Método que evita la acción normal del navegador, como recargar."],
      ["FormData", "Objeto con los nombres y valores de los campos de un formulario."],
      ["Estado de envío", "Momento en que se encuentra: listo, enviando, enviado o con error."],
    ],
    theory: `Un formulario funciona sin JavaScript: el navegador envía los datos y carga otra página. Tomas el control cuando quieres responder sin recargar.

## Escucha el envío, no el clic

Si escuchas \`click\` en el botón, pierdes a quien presiona Enter. Escucha \`submit\` en el formulario y llama a \`event.preventDefault()\`. La validación del HTML (\`required\`, \`type="email"\`) se ejecuta antes, así que aprovéchala.

## Leer

\`new FormData(formulario)\` recoge todos los campos que tengan \`name\`. Sin \`name\`, el campo no existe para él. \`Object.fromEntries(datos)\` lo vuelve un objeto.

Tres detalles:

- Todo llega como **texto**. Convierte la edad con \`Number()\`.
- Una casilla sin marcar **no aparece**. Pregunta con \`datos.has("acepta")\`.
- Varias casillas con el mismo nombre se leen con \`getAll("temas")\`; \`fromEntries\` conservaría solo la última.

Quita espacios con \`trim()\`. Los campos \`disabled\` tampoco se envían.

## Mientras se envía

La persona hace doble clic y crea dos inscripciones. Al enviar, desactiva el botón y cambia su texto a "Enviando…". Al terminar, reactívalo siempre, también si hubo error: \`finally\` es el lugar ideal.

## Después

Si salió bien, confirma qué ocurrió y qué sigue: "Recibimos tu inscripción. Revisa tu correo". Limpia con \`formulario.reset()\`. Si falló, conserva lo escrito: perder diez respuestas por mala señal es razón suficiente para no volver.

En la clase de validaciones agregarás mensajes propios junto a cada campo.`,
    example: `const formulario = document.querySelector("#inscripcion");
const boton = formulario.querySelector("button");
const estado = document.querySelector("#estado"); // role="status"

formulario.addEventListener("submit", async (event) => {
  event.preventDefault();
  const datos = new FormData(formulario);

  const inscripcion = {
    nombre: datos.get("nombre").trim(),
    edad: Number(datos.get("edad")),
    temas: datos.getAll("temas"),
    avisos: datos.has("avisos"),
  };

  boton.disabled = true;
  estado.textContent = "Enviando…";
  try {
    await guardar(inscripcion); // función que envía al servidor
    estado.textContent = \`Listo, \${inscripcion.nombre}. Te escribiremos.\`;
    formulario.reset();
  } catch {
    estado.textContent = "No se pudo enviar. Tus datos siguen aquí.";
  } finally {
    boton.disabled = false;
  }
});`,
    exampleLanguage: "javascript",
    slidesTitle: "Leer formularios con JavaScript",
    slides: [
      {
        title: "¿Clic o submit?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "`click` en el botón", items: ["Ignora la tecla Enter"] },
            {
              title: "`submit` en el formulario",
              items: ["Enter y botón", "Validación HTML antes"],
            },
          ],
        },
      },
      {
        title: "Leer todo de una vez",
        code: {
          language: "javascript",
          source: `const datos = new FormData(formulario);
const objeto = Object.fromEntries(datos);`,
        },
        note: "Solo incluye campos con `name`.",
      },
      {
        title: "Cada campo tiene su maña",
        diagram: {
          kind: "tabla",
          headers: ["Campo", "Cómo leerlo"],
          rows: [
            ["Número", '`Number(datos.get("edad"))`'],
            ["Casilla", '`datos.has("avisos")`'],
            ["Varias casillas", '`datos.getAll("temas")`'],
            ["Texto", '`datos.get("nombre").trim()`'],
          ],
        },
      },
      {
        title: "Cuatro estados",
        diagram: {
          kind: "flujo",
          steps: ["Listo", "Enviando…", "Enviado o error", "Listo otra vez"],
        },
      },
      {
        title: "Evita el doble envío",
        code: {
          language: "javascript",
          source: `boton.disabled = true;
try { await guardar(datos); }
finally { boton.disabled = false; }`,
        },
      },
      {
        title: "Si falla, no borres",
        points: ["Conserva lo escrito.", "Explica qué pasó.", "Permite intentar de nuevo."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "`submit` más `preventDefault`.",
          "Todo llega como texto.",
          "Un botón que se desactiva y vuelve.",
        ],
      },
    ],
    activity: {
      title: "Formulario de inscripción completo",
      instructions: `Crea un formulario con nombre, edad, correo, curso en lista, temas con casillas y autorización de datos.

- Léelo con \`FormData\` y construye un objeto con los tipos correctos.
- Simula el envío con una promesa que tarde dos segundos y falle una de cada tres veces.
- Muestra los cuatro estados y evita el doble envío.
- Conserva los datos cuando falle y límpialos cuando funcione.

Prueba con Enter, con doble clic y sin marcar casillas. Entrega una tabla con lo que esperabas y lo que ocurrió.`,
    },
    questions: [
      opcion(
        "¿Por qué escuchas submit en lugar de click?",
        "Porque también detecta el envío con Enter",
        ["Porque es más corto", "Porque click no existe", "Porque evita usar name"],
        "submit cubre todas las formas de enviar.",
      ),
      opcion(
        "Un campo no aparece en FormData. ¿Qué revisas?",
        "Que tenga atributo name",
        ["Que tenga color", "Que tenga placeholder", "Que esté al final"],
        "FormData identifica los campos por su name. También excluye los desactivados.",
      ),
      opcion(
        '`datos.get("edad")` devuelve "20". ¿Qué haces antes de sumar?',
        "Convertirlo con Number()",
        ["Nada", "Usar trim solamente", "Usar has()"],
        "Los valores llegan como texto.",
      ),
      opcion(
        "¿Cómo lees tres casillas marcadas con el mismo nombre?",
        '`datos.getAll("temas")`',
        ['`datos.get("temas")`', '`datos.has("temas")`', "`Object.fromEntries(datos)`"],
        "get devuelve solo la primera y fromEntries, la última.",
      ),
      vf(
        "Si falla el envío, lo mejor es limpiar el formulario para empezar de nuevo.",
        false,
        "Conserva los datos para que la persona pueda reintentar.",
      ),
    ],
    resources: [
      [
        "MDN: usando objetos FormData",
        "https://developer.mozilla.org/es/docs/Web/API/XMLHttpRequest_API/Using_FormData_Objects",
      ],
    ],
  }),

  JSON: clase({
    description:
      "Conviertes datos de tu programa en texto que otros sistemas entienden, y al revés, sin perder información.",
    durationMinutes: 30,
    objectives: [
      "Escribir JSON válido",
      "Usar JSON.stringify y JSON.parse",
      "Reconocer lo que JSON no puede guardar",
      "Manejar datos mal formados",
    ],
    topics: ["Sintaxis", "Convertir", "Límites", "Errores"],
    concepts: [
      ["JSON", "Formato de texto para intercambiar datos, usado por casi todas las API."],
      ["Serializar", "Convertir un valor del programa en texto. En JavaScript, `JSON.stringify`."],
      ["Interpretar (parse)", "Convertir ese texto de vuelta en un valor."],
      ["Esquema", "Descripción de qué campos y tipos debe tener un dato."],
    ],
    theory: `Un servidor en Python y una página en JavaScript no comparten variables. Comparten texto. JSON es el acuerdo sobre cómo escribirlo, y lo encontrarás en API, archivos de configuración y bases de datos.

## Reglas

Se parece a un objeto de JavaScript, pero es más estricto:

- Las claves van siempre entre comillas **dobles**.
- Los textos también. Las simples no sirven.
- No hay coma después del último elemento.
- No admite comentarios, funciones ni \`undefined\`.

Los tipos son seis: texto, número, booleano, \`null\`, lista y objeto.

## Ida y vuelta

\`JSON.stringify(valor)\` produce el texto; con \`JSON.stringify(valor, null, 2)\` sale ordenado para leerlo. \`JSON.parse(texto)\` lo convierte en valor.

## Lo que se pierde

Una fecha se guarda como texto ISO, \`"2026-12-23T15:00:00.000Z"\`, y al volver sigue siendo texto: hay que hacer \`new Date(...)\`. \`undefined\` y las funciones desaparecen. \`NaN\` se vuelve \`null\`. Los números enormes, como algunos identificadores, pierden precisión: guárdalos como texto.

## Desconfía

\`JSON.parse\` lanza un \`SyntaxError\` si el texto está mal formado. Protégelo con \`try/catch\` cuando venga de fuera. Y que sea válido no significa que tenga lo que esperas: comprueba los campos antes de usarlos. Bibliotecas como Zod describen esa forma y la verifican.

Recuerda que un JSON enviado al navegador es completamente visible. Nunca incluyas claves ni datos de otras personas "porque no se muestran en pantalla".`,
    example: `const estudiante = {
  nombre: "Sofía",
  notas: [4.5, 3.8],
  inscrita: new Date("2026-02-01T12:00:00Z"),
  apodo: undefined,
};

const texto = JSON.stringify(estudiante);
console.log(texto);
// {"nombre":"Sofía","notas":[4.5,3.8],"inscrita":"2026-02-01T12:00:00.000Z"}

const vuelta = JSON.parse(texto);
console.log(typeof vuelta.inscrita); // string
console.log(new Date(vuelta.inscrita).getUTCFullYear()); // 2026

function leer(texto) {
  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}
console.log(leer("{nombre: 'Ana'}")); // null: no es JSON válido`,
    exampleLanguage: "javascript",
    slidesTitle: "JSON: el idioma común",
    slides: [
      {
        title: "Dos programas, un acuerdo",
        diagram: {
          kind: "flujo",
          steps: ["Objeto en Python", "Texto JSON", "Internet", "Objeto en JavaScript"],
        },
      },
      {
        title: "Más estricto que JavaScript",
        diagram: {
          kind: "tabla",
          headers: ["No es JSON", "Sí es JSON"],
          rows: [
            ["`{nombre: 'Ana'}`", '`{"nombre": "Ana"}`'],
            ["`[1, 2,]`", "`[1, 2]`"],
            ['`{"x": undefined}`', '`{"x": null}`'],
          ],
        },
      },
      {
        title: "Ida y vuelta",
        code: {
          language: "javascript",
          source: `const texto = JSON.stringify({ a: 1 }); // '{"a":1}'
const valor = JSON.parse(texto);        // { a: 1 }`,
        },
      },
      {
        title: "Lo que no sobrevive",
        diagram: {
          kind: "tabla",
          headers: ["Valor", "Después"],
          rows: [
            ["Fecha", "Texto"],
            ["undefined", "Desaparece"],
            ["Función", "Desaparece"],
            ["NaN", "null"],
          ],
        },
      },
      {
        title: "Puede venir roto",
        code: {
          language: "javascript",
          source: `try {
  datos = JSON.parse(texto);
} catch {
  mostrarError("La respuesta no se pudo leer");
}`,
        },
      },
      {
        title: "Válido no es correcto",
        points: [
          "¿Tiene los campos que espero?",
          "¿Son del tipo correcto?",
          "¿Trae algo que no debería viajar?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Comillas dobles, sin coma final.",
          "Las fechas vuelven como texto.",
          "`try/catch` con datos ajenos.",
        ],
      },
    ],
    activity: {
      title: "Exportar e importar",
      instructions: `Crea una pequeña agenda de contactos en un array de objetos con nombre, teléfono y fecha de creación.

- Conviértela en JSON con formato legible y muéstralo en un área de texto.
- Permite pegar un JSON, léelo con \`try/catch\` y verifica que cada contacto tenga nombre y teléfono.
- Vuelve a convertir las fechas en objetos \`Date\`.
- Prueba cinco textos: válido, con comillas simples, con coma final, vacío y válido pero sin los campos.

Usa datos inventados y explica el mensaje que verá la persona en cada caso.`,
    },
    questions: [
      opcion(
        "¿Cuál es JSON válido?",
        '`{"horas": 20}`',
        ["`{horas: 20}`", "`{'horas': 20}`", '`{"horas": 20,}`'],
        "Las claves llevan comillas dobles y no hay coma final.",
      ),
      opcion(
        "Guardas una fecha con stringify y la recuperas con parse. ¿Qué tienes?",
        "Un texto que debes convertir en Date",
        ["Un objeto Date", "Un número", "null"],
        "JSON no tiene un tipo fecha.",
      ),
      opcion(
        "¿Qué pasa con `{ a: undefined }` al convertirlo?",
        "Queda `{}`",
        ['Queda `{"a":"undefined"}`', "Da error", 'Queda `{"a":0}`'],
        "Las propiedades undefined se omiten.",
      ),
      opcion(
        '¿Qué hace `JSON.parse("hola")`?',
        "Lanza un SyntaxError",
        ['Devuelve "hola"', "Devuelve null", "Devuelve un array"],
        "El texto hola sin comillas no es JSON. Por eso se usa try/catch.",
      ),
      vf(
        "Es seguro enviar una clave en un JSON si la página no la muestra.",
        false,
        "Cualquiera puede verla en la pestaña Red.",
      ),
    ],
    resources: [
      [
        "MDN: trabajar con JSON",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/JSON",
      ],
    ],
  }),

  Fetch: clase({
    description:
      "Consultas y envías datos a un servidor, manejas la espera y respondes bien cuando algo falla.",
    durationMinutes: 45,
    objectives: [
      "Hacer una petición GET y una POST",
      "Escribir código asíncrono con async y await",
      "Distinguir error de red y error HTTP",
      "Cancelar una petición lenta",
    ],
    topics: ["Promesas y await", "GET y POST", "Errores", "Cancelar"],
    concepts: [
      ["Promesa", "Valor que llegará después: pendiente, cumplida o rechazada."],
      ["await", "Palabra que espera una promesa dentro de una función `async`."],
      ["response.ok", "Verdadero si el código de estado está entre 200 y 299."],
      ["AbortController", "Objeto que permite cancelar una petición en curso."],
    ],
    theory: `Leer una variable es inmediato. Pedir datos a un servidor en otro continente toma tiempo, y puede fallar. \`fetch\` devuelve una **promesa**: "te aviso cuando sepa".

## Esperar sin congelar

En una función \`async\` escribes \`await fetch(url)\`. El código parece detenerse, pero la página sigue respondiendo a clics. Hay dos esperas: una para la respuesta y otra para leer el cuerpo con \`response.json()\`.

## La trampa principal

\`fetch\` **no falla** con un 404 ni con un 500. Para él, el servidor contestó y eso es éxito. Solo se rechaza si no hubo comunicación. Por eso siempre compruebas \`response.ok\`.

Son dos fallas con mensajes distintos: "Revisa tu conexión" y "El curso no existe".

## Enviar

Para \`POST\` indicas \`method\`, la cabecera \`Content-Type: application/json\` y un \`body\` con \`JSON.stringify(datos)\`. Olvidar la cabecera hace que muchos servidores reciban un cuerpo vacío.

## Ni muy lento ni duplicado

\`AbortSignal.timeout(8000)\` cancela después de ocho segundos. Con \`AbortController\` cancelas tú, por ejemplo cuando la persona escribe otra letra en el buscador y la búsqueda anterior ya no interesa. Sin eso, una respuesta vieja puede llegar después de la nueva y mostrar resultados equivocados.

Si necesitas varias cosas independientes, pídelas a la vez con \`Promise.all\`. Tres peticiones de un segundo tardan uno, no tres.

## Siempre tres estados

Cargando, datos y error. Y uno que se olvida: respuesta correcta, pero vacía. Diseña los cuatro. No reintentes sin parar cuando falle; espera cada vez más o deja un botón.`,
    example: `async function obtenerCurso(id) {
  const respuesta = await fetch(\`/api/cursos/\${id}\`, {
    signal: AbortSignal.timeout(8000),
  });
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(\`Error \${respuesta.status}\`);
  return respuesta.json();
}

async function inscribir(datos) {
  const respuesta = await fetch("/api/inscripciones", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  if (!respuesta.ok) throw new Error(\`Error \${respuesta.status}\`);
  return respuesta.json();
}

async function mostrar(id, estado) {
  estado.textContent = "Cargando…";
  try {
    const curso = await obtenerCurso(id);
    estado.textContent = curso ? curso.titulo : "Ese curso no existe.";
  } catch {
    estado.textContent = "No pudimos cargar el curso. Intenta de nuevo.";
  }
}`,
    exampleLanguage: "javascript",
    slidesTitle: "Fetch: pedir datos por la red",
    slides: [
      {
        title: "Una promesa en tres estados",
        diagram: {
          kind: "flujo",
          steps: ["Pendiente", "Cumplida: hay respuesta", "o Rechazada: no hubo comunicación"],
        },
      },
      {
        title: "Dos esperas",
        code: {
          language: "javascript",
          source: `const respuesta = await fetch(url);   // llegó la respuesta
const datos = await respuesta.json(); // se leyó el cuerpo`,
        },
      },
      {
        title: "404 no es un fallo para fetch",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "¿Se rechaza?", "Qué revisar"],
          rows: [
            ["Sin internet", "Sí", "`catch`"],
            ["404 o 500", "No", "`respuesta.ok`"],
            ["200", "No", "Los datos"],
          ],
        },
      },
      {
        title: "Enviar datos",
        code: {
          language: "javascript",
          source: `await fetch("/api/inscripciones", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(datos),
});`,
        },
      },
      {
        title: "A la vez o en fila",
        diagram: {
          kind: "barras",
          items: [
            { label: "En fila, uno tras otro", value: 3 },
            { label: "Con Promise.all", value: 1 },
          ],
          unit: "segundos",
        },
        note: "Tres peticiones independientes de un segundo cada una.",
      },
      {
        title: "Cuatro pantallas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Cargando", items: ['"Buscando…"'] },
            { title: "Datos", items: ["La lista"] },
            { title: "Vacío", items: ['"No hay cursos"'] },
            { title: "Error", items: ["Mensaje y reintentar"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Comprueba siempre `ok`.",
          "Red y HTTP son errores distintos.",
          "Cancela lo que ya no interesa.",
        ],
      },
    ],
    activity: {
      title: "Buscador con API pública",
      instructions: `Usa una API pública sin clave, como \`https://rickandmortyapi.com/api/character/?name=\`, y crea un buscador.

- Muestra los cuatro estados.
- Distingue el 404, que en esa API significa sin resultados, de una falla de red.
- Espera 400 ms después de la última letra antes de buscar.
- Cancela la búsqueda anterior con \`AbortController\`.
- Pon un límite de ocho segundos.

Prueba sin internet y con velocidad 3G simulada. Entrega una tabla con cada caso y el mensaje mostrado.`,
    },
    questions: [
      opcion(
        "El servidor responde 404. ¿Qué hace fetch?",
        "Cumple la promesa y response.ok es false",
        ["Lanza un error automáticamente", "Vuelve a intentar", "Devuelve null"],
        "Hubo comunicación. Debes comprobar ok o status.",
      ),
      opcion(
        "¿Qué falta en un POST con JSON si el servidor recibe el cuerpo vacío?",
        "La cabecera Content-Type: application/json",
        ["Un segundo await", "Un console.log", "El método GET"],
        "Muchos servidores la necesitan para interpretar el cuerpo.",
      ),
      opcion(
        "Necesitas curso, docente y horarios, que no dependen entre sí. ¿Qué conviene?",
        "Promise.all",
        ["Tres await en fila", "Un bucle infinito", "Tres páginas"],
        "Se piden a la vez y el total es lo que tarde la más lenta.",
      ),
      opcion(
        "¿Por qué cancelar la búsqueda anterior al escribir otra letra?",
        "Para que una respuesta vieja no reemplace a la nueva",
        ["Para gastar más datos", "Porque fetch solo permite una por día", "Para borrar el texto"],
        "Las respuestas pueden llegar en distinto orden.",
      ),
      vf(
        "`await` congela la página completa hasta que llega la respuesta.",
        false,
        "Solo pausa esa función; la página sigue respondiendo.",
      ),
    ],
    resources: [
      ["MDN: uso de Fetch", "https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch"],
    ],
  }),

  APIs: clase({
    description:
      "Lees la documentación de una API, haces tu primera consulta y respetas claves, límites y condiciones.",
    durationMinutes: 40,
    objectives: [
      "Interpretar la documentación de una API",
      "Construir direcciones con parámetros y páginas",
      "Proteger una clave de acceso",
      "Respetar límites de uso",
    ],
    topics: ["Qué es una API", "Leer documentación", "Claves", "Límites y paginación"],
    concepts: [
      ["API", "Conjunto de operaciones que un programa ofrece a otros programas."],
      ["Endpoint", "Dirección concreta que ofrece un recurso o acción, como `/api/cursos`."],
      ["Clave de API", "Texto secreto que identifica a quien hace la petición."],
      [
        "Límite de uso",
        "Cantidad máxima de peticiones en un tiempo. Al superarla suele responder 429.",
      ],
    ],
    theory: `Una API es como el menú de un restaurante: dice qué puedes pedir y qué recibirás, sin mostrarte la cocina. Gracias a ellas agregas mapas, pagos o el clima sin construirlos.

## Leer la documentación

Busca siempre lo mismo, en este orden:

- **URL base** y versión: \`https://api.ejemplo.com/v1\`.
- **Autenticación**: ¿necesita clave?, ¿dónde va?
- **Endpoints**: método, dirección y parámetros.
- **Ejemplo de respuesta**: qué campos trae.
- **Errores y límites**.

Prueba primero desde la terminal con \`curl\` o con una herramienta como Postman, Insomnia o Bruno. Si ahí funciona y en tu código no, el problema es tuyo.

## Parámetros

En \`?ciudad=Cartagena&pagina=2\` van después del signo de pregunta. Construye con \`URLSearchParams\`, que se encarga de tildes y espacios. Las listas largas llegan por **páginas**; la respuesta indica cuántas hay o cuál sigue.

## La clave es una llave

Todo lo que pones en el JavaScript del navegador es público, también si está "escondido" en una variable de entorno que tu herramienta incluye en la página. Una clave secreta va en un servidor tuyo: la página le pide a tu servidor y este llama a la API. Si se filtró, revócala; borrarla del código no basta, porque queda en el historial.

## Convivir

Respeta los límites: guarda respuestas que no cambian cada minuto y, ante un 429, espera lo que indique \`Retry-After\`. Lee las condiciones: algunas prohíben uso comercial o piden mencionar la fuente.

Planea qué verá la persona si esa API deja de responder. Algún día ocurrirá.`,
    example: `# 1. Probar en la terminal
curl "https://api.ejemplo.example/v1/cursos?ciudad=Cartagena&pagina=1" \\
  -H "Authorization: Bearer $CLAVE"

# 2. Respuesta
# {
#   "datos": [{ "id": 7, "titulo": "HTML desde cero" }],
#   "pagina": 1,
#   "total_paginas": 3
# }

# 3. Leer las cabeceras de límite
# X-RateLimit-Remaining: 58
# Retry-After: 30        (solo si respondió 429)`,
    exampleLanguage: "bash",
    slidesTitle: "APIs: usar lo que otros construyeron",
    slides: [
      {
        title: "Un menú para programas",
        diagram: {
          kind: "flujo",
          steps: ["Tu página", "Pide según el menú", "API", "Responde datos"],
        },
        note: "No necesitas conocer la cocina.",
      },
      {
        title: "Qué busco en la documentación",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Ejemplo"],
          rows: [
            ["¿Dónde?", "`https://api.ejemplo.com/v1`"],
            ["¿Con qué permiso?", "Clave en `Authorization`"],
            ["¿Qué pido?", "`GET /cursos`"],
            ["¿Qué recibo?", "JSON con `datos`"],
          ],
        },
      },
      {
        title: "Parámetros sin errores",
        code: {
          language: "javascript",
          source: `const params = new URLSearchParams({
  ciudad: "Cartagena",
  tema: "diseño web",
});
const url = \`/api/cursos?\${params}\`;
// ciudad=Cartagena&tema=dise%C3%B1o+web`,
        },
      },
      {
        title: "Una clave en la página es pública",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mal", items: ["Navegador con clave → API"] },
            { title: "Bien", items: ["Navegador → tu servidor con clave → API"] },
          ],
        },
      },
      {
        title: "Por páginas",
        diagram: { kind: "flujo", steps: ["Página 1 de 3", "Página 2", "Página 3", "Fin"] },
      },
      {
        title: "429: vas muy rápido",
        points: [
          "Espera lo que diga `Retry-After`.",
          "Guarda lo que no cambia.",
          "No repitas la misma consulta.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Prueba primero en la terminal.",
          "El secreto vive en el servidor.",
          "Ten un plan si la API falla.",
        ],
      },
    ],
    activity: {
      title: "Ficha de una API",
      instructions: `Elige una API pública y elabora su ficha: URL base, autenticación, tres endpoints, parámetros, paginación, límites, condiciones de uso y contacto.

- Haz dos consultas desde la terminal o un cliente de API y guarda las respuestas.
- Provoca un error a propósito y explica su código.
- Escribe una función que recorra máximo tres páginas y reúna los resultados.
- Dibuja dónde guardarías la clave si la necesitara.

Si usas una API con clave, no la incluyas en la entrega ni en capturas.`,
    },
    questions: [
      opcion(
        "¿Dónde guardas una clave secreta de API?",
        "En el servidor",
        ["En el JavaScript de la página", "En un comentario HTML", "En una clase de CSS"],
        "Todo lo que llega al navegador se puede leer.",
      ),
      opcion(
        "Recibes un 429. ¿Qué significa?",
        "Hiciste demasiadas peticiones",
        ["La clave venció", "El recurso no existe", "Falló tu computador"],
        "Espera el tiempo indicado antes de repetir.",
      ),
      opcion(
        "¿Por qué usar URLSearchParams?",
        "Porque codifica bien tildes, espacios y símbolos",
        ["Porque oculta la clave", "Porque acelera internet", "Porque es obligatorio en GET"],
        "Evita direcciones rotas al unir textos a mano.",
      ),
      opcion(
        "Publicaste por error una clave en GitHub. ¿Qué haces primero?",
        "Revocarla y crear otra",
        [
          "Borrar la línea y seguir",
          "Cambiar el nombre del archivo",
          "Hacer privado el repositorio y nada más",
        ],
        "Queda en el historial y pudo copiarse. Debe dejar de funcionar.",
      ),
      vf(
        "Si funciona con curl pero no en tu código, revisa tu código.",
        true,
        "La prueba aislada demuestra que la API y la clave responden.",
      ),
    ],
    resources: [
      [
        "MDN: introducción a las API web",
        "https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction",
      ],
      [
        "The Rick and Morty API: documentación (en inglés)",
        "https://rickandmortyapi.com/documentation",
      ],
    ],
  }),
  "TypeScript: tipos que avisan antes": clase({
    description:
      "Agregas tipos a JavaScript, modelas datos y dejas que el editor encuentre errores antes de ejecutar.",
    durationMinutes: 45,
    objectives: [
      "Escribir tipos básicos y de objetos",
      "Modelar opciones con uniones",
      "Interpretar un error de TypeScript",
    ],
    topics: ["Por qué tipos", "Tipos y objetos", "Uniones y opcionales", "Límites"],
    concepts: [
      ["TypeScript", "Lenguaje que agrega tipos a JavaScript y se convierte en él."],
      ["Inferencia", "Capacidad de deducir el tipo sin que lo escribas."],
      ["Unión", 'Tipo que admite una de varias opciones, como `"mañana" | "tarde"`.'],
      ["Compilar", "Transformar TypeScript en el JavaScript que se ejecuta."],
    ],
    theory: `Escribes \`cliente.telfono\` y JavaScript no protesta. Lo descubre un usuario, un viernes, cuando ve "undefined" en su recibo. TypeScript subraya la palabra mientras escribes.

## Qué es

JavaScript con **tipos**. Todo lo que sabes sigue sirviendo. Los archivos terminan en \`.ts\`, o \`.tsx\` con React. Al **compilar**, los tipos desaparecen y queda JavaScript normal: el navegador nunca los ve.

## Escribir tipos

\`function total(precio: number, cantidad: number): number\`. Muchas veces no hace falta: en \`const ciudad = "Neiva"\` se **infiere** que es texto. Escribe tipos en los parámetros y en los datos compartidos.

Para un objeto: \`type Cita = { paciente: string; hora: string; nota?: string }\`. El signo \`?\` dice que puede faltar, y te obligará a comprobarlo antes de usarlo.

## Uniones

\`type Estado = "pendiente" | "confirmada" | "cancelada"\`. Si escribes \`"confirmda"\`, hay error. Vale más que un texto libre y que cinco comentarios.

## Leer el error

\`Argument of type 'string' is not assignable to parameter of type 'number'\`: enviaste un texto donde se esperaba un número. Lee la última línea primero; suele ser la más concreta.

## Hasta dónde llega

Los tipos no revisan los datos que llegan de una API o de un formulario mientras el programa corre. Eso se valida aparte, por ejemplo con Zod. Y evita \`any\`: apaga la alarma. Si no conoces el tipo, usa \`unknown\` y compruébalo.

Empieza en un proyecto pequeño y deja activado el modo \`strict\`.`,
    example: `type Estado = "pendiente" | "confirmada" | "cancelada";

type Cita = {
  paciente: string;
  minutos: number;
  estado: Estado;
  nota?: string; // puede faltar
};

function resumir(cita: Cita): string {
  const nota = cita.nota ? \` (\${cita.nota.toLowerCase()})\` : "";
  return \`\${cita.paciente}: \${cita.minutos} min, \${cita.estado}\${nota}\`;
}

const citas: Cita[] = [
  { paciente: "Berta", minutos: 30, estado: "confirmada" },
  { paciente: "Saúl", minutos: 45, estado: "pendiente", nota: "PRIMERA VEZ" },
];

citas.forEach((c) => console.log(resumir(c)));
// Berta: 30 min, confirmada
// Saúl: 45 min, pendiente (primera vez)

// Estas líneas no compilan, y esa es la idea:
// resumir({ paciente: "Ema", minutos: "30", estado: "confirmada" });
//   'string' no se puede asignar a 'number'
// const e: Estado = "confirmda";`,
    exampleLanguage: "typescript",
    slidesTitle: "El corrector ortográfico del código",
    slides: [
      {
        title: "El error que encontró un cliente",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "JavaScript", items: ["cliente.telfono", "undefined en el recibo"] },
            { title: "TypeScript", items: ["Subrayado rojo", "Antes de publicar"] },
          ],
        },
      },
      {
        title: "Los tipos no viajan",
        diagram: {
          kind: "flujo",
          steps: ["archivo.ts", "Comprobar tipos", "Compilar", "JavaScript normal", "Navegador"],
        },
      },
      {
        title: "Describir un dato",
        code: {
          language: "typescript",
          source: `type Producto = {
  nombre: string;
  precio: number;
  descuento?: number;
};`,
        },
      },
      {
        title: "Solo estas opciones",
        code: {
          language: "typescript",
          source: `type Turno = "mañana" | "tarde" | "noche";
const mio: Turno = "tarde";`,
        },
      },
      {
        title: "Traducir el mensaje",
        diagram: {
          kind: "tabla",
          headers: ["Dice", "Significa"],
          rows: [
            ["not assignable to 'number'", "Enviaste otro tipo"],
            ["possibly 'undefined'", "Puede faltar: compruébalo"],
            ["Property does not exist", "Nombre mal escrito o no definido"],
          ],
        },
      },
      {
        title: "Lo que no hace",
        points: [
          "No valida lo que llega de una API.",
          "No corrige una fórmula equivocada.",
          "No protege si escribes any en todo.",
        ],
      },
      {
        title: "Para empezar sin sufrir",
        points: [
          "Activa strict.",
          "Tipa parámetros y datos compartidos.",
          "Prefiere uniones a texto libre.",
        ],
      },
    ],
    activity: {
      title: "Ponle tipos a un programa",
      instructions: `Elige un ejercicio tuyo con objetos y funciones, o el parqueadero.

- Cambia la extensión a \`.ts\` y anota los primeros cinco errores que aparezcan.
- Define un \`type\` para cada dato y una unión para los estados.
- Marca un campo opcional y maneja el caso en que falte.
- Escribe tres líneas que deberían fallar y comprueba que TypeScript las rechaza.
- Busca un error real que tu versión en JavaScript permitía.`,
    },
    questions: [
      opcion(
        "¿Qué recibe el navegador después de compilar TypeScript?",
        "JavaScript sin tipos",
        ["El archivo .ts", "Un programa de Windows", "Solo los tipos"],
        "Los tipos se usan al desarrollar y se eliminan.",
      ),
      opcion(
        '`type Talla = "S" | "M" | "L"`. ¿Qué valor produce error?',
        '"XL"',
        ['"S"', '"M"', '"L"'],
        "No está entre las opciones de la unión.",
      ),
      opcion(
        "¿Qué significa `correo?: string`?",
        "Que el correo puede faltar",
        ["Que es secreto", "Que es un número", "Que es obligatorio"],
        "Hay que comprobar que exista antes de usarlo.",
      ),
      opcion(
        "Una API devuelve datos con forma distinta a la esperada. ¿TypeScript lo detecta al ejecutar?",
        "No, hay que validar los datos",
        ["Sí, siempre", "Solo en Chrome", "Solo con any"],
        "Los tipos ya no existen cuando el programa corre.",
      ),
      vf(
        "Usar `any` en todas partes elimina casi todo el beneficio de TypeScript.",
        true,
        "Le indica al compilador que no revise.",
      ),
    ],
    resources: [
      [
        "TypeScript: manual de introducción (en inglés)",
        "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html",
      ],
    ],
  }),
};

export default content;
