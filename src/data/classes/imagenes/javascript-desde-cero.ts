// Generado por scripts/imagenes/generar.ts a partir de fichas/javascript-desde-cero.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué es JavaScript y dónde se ejecuta": {
    src: "/material/javascript-desde-cero/que-es-javascript-y-donde-se-ejecuta.svg",
    title: "Tres archivos, una página",
    note: "defer hace que el código espere a que la página esté armada.",
    alt: "Esquema de conexiones. HTML: el contenido lleva a El navegador los une. CSS: la apariencia lleva a El navegador los une. JavaScript: el comportamiento lleva a El navegador los une (script defer)",
  },
  "Variables con let y const": {
    src: "/material/javascript-desde-cero/variables-con-let-y-const.svg",
    title: "Dos cajas con reglas distintas",
    note: "Empieza con const. Pasa a let solo cuando el valor de verdad tenga que cambiar.",
    alt: "Dos versiones lado a lado, const, let. precio. Valor: 4000. precio = 5000 da error. Úsala para lo que no se reasigna. cantidad. Valor: 1. cantidad = 2 funciona. Úsala para lo que cambia",
  },
  "Tipos de datos y operadores": {
    src: "/material/javascript-desde-cero/tipos-de-datos-y-operadores.svg",
    title: "Lo que responde la consola",
    note: "El mismo signo hace cosas distintas según el tipo. Por eso conviene revisar el tipo primero.",
    alt: 'Código comentado, consola. "5" + 2 // "52": Con un texto, + une. "5" * 2 // 10: Con *, convierte el texto en número. "hola" * 2 // NaN: No se puede: no es un número. 5 === "5" // false: Compara valor y tipo. typeof 5 // "number": Pregunta el tipo',
  },
  "Condicionales: if, else y switch": {
    src: "/material/javascript-desde-cero/condicionales-if-else-y-switch.svg",
    title: "Un camino u otro",
    note: "Prueba siempre el valor del borde: justo el número donde cambia el camino.",
    alt: "Esquema de conexiones. Edad: 18 lleva a ¿edad >= 18? ¿edad >= 18? lleva a Entra (sí). ¿edad >= 18? lleva a No entra (no)",
  },
  "Bucles: for y while": {
    src: "/material/javascript-desde-cero/bucles-for-y-while.svg",
    title: "Las vueltas, una por una",
    note: "Hacer esta tabla a mano se llama prueba de escritorio y encuentra casi todos los errores de un bucle.",
    alt: "Hoja de cálculo, Recorrido de for (let i = 1; i <= 3; i++) total += i. Vuelta, i, ¿i <= 3?, total. Antes, 1, sí, 0. 1, 1, sí, 1. 2, 2, sí, 3. 3, 3, sí, 6. Fin, 4, no, 6. Cuando la condición es falsa, el bucle termina y total se queda en 6. Si i nunca cambiara, la condición sería siempre verdadera: bucle infinito.",
  },
  "Funciones y parámetros": {
    src: "/material/javascript-desde-cero/funciones-y-parametros.svg",
    title: "Las partes de una función",
    note: "Escribirla no hace nada: el código corre cuando la llamas.",
    alt: "Código comentado, funciones.js. function descuento(precio, tasa) {: Parámetros: huecos con nombre. const rebaja = precio * tasa;: Vive solo aquí adentro. return precio - rebaja;: Lo que devuelve. }. const total = descuento(20000, 0.1);: Argumentos: los valores reales. console.log(total); // 18000",
  },
  "Arrays y objetos": {
    src: "/material/javascript-desde-cero/arrays-y-objetos.svg",
    title: "Posiciones o nombres",
    note: "Una lista de productos suele ser un array lleno de objetos: usas los dos a la vez.",
    alt: "Dos versiones lado a lado, Array, Objeto. frutas. frutas[0]: mango. frutas[1]: piña. frutas[2]: coco. Se busca por posición, desde cero. producto. nombre: Mango. precio: 3000. enOferta: true. Se busca por nombre: producto.precio",
  },
  "Seleccionar elementos del DOM": {
    src: "/material/javascript-desde-cero/seleccionar-elementos-del-dom.svg",
    title: "El navegador convierte tu HTML en un árbol",
    note: "Si ningún elemento coincide, querySelector devuelve null y la línea siguiente falla.",
    alt: 'Árbol, document.querySelector busca en este árbol. document. body. h1.titulo: querySelector(".titulo"). ul#lista: querySelector("#lista"). li: querySelector("li"): solo el primero. li: querySelectorAll("li"): todos',
  },
  "Eventos: clic, teclado y envío": {
    src: "/material/javascript-desde-cero/eventos-clic-teclado-y-envio.svg",
    title: "De la acción a la función",
    note: "La función se entrega sin paréntesis: el navegador la llama cuando ocurre el evento.",
    alt: "Esquema de conexiones. Hace clic en Agregar lleva a El botón avisa: click. El botón avisa: click lleva a Tu función agregar(evento) (addEventListener)",
  },
  "Validar un formulario": {
    src: "/material/javascript-desde-cero/validar-un-formulario.svg",
    title: "Lo que ve la persona cuando algo falla",
    note: "El mensaje dice qué falta y cómo corregirlo, al lado del campo.",
    alt: 'Pantalla comentada, Tres revisiones antes de enviar. Nombre: (tres espacios): trim() quita los espacios: queda vacío. Escribe tu nombre. Edad: quince: Number("quince") da NaN. Escribe la edad en números. Enviar: Solo envía si la lista de errores está vacía',
  },
  "Guardar datos con localStorage": {
    src: "/material/javascript-desde-cero/guardar-datos-con-localstorage.svg",
    title: "Ida y vuelta de tus datos",
    note: "localStorage solo guarda texto. No pongas ahí contraseñas ni datos sensibles.",
    alt: "Esquema de conexiones. Array en tu programa lleva a localStorage (JSON.stringify). localStorage lleva a Texto guardado (queda en este navegador). Texto guardado lleva a Otro día, al abrir (JSON.parse)",
  },
  "Null, undefined, BigInt y Symbol": {
    src: "/material/javascript-desde-cero/null-undefined-bigint-y-symbol.svg",
    title: "Cuatro valores poco comunes",
    note: "undefined lo pone JavaScript. null lo pones tú, a propósito.",
    alt: 'Código comentado, consola. let nombre;. nombre // undefined: Nadie le dio valor. let jefe = null; // null: Vacío a propósito. typeof null // "object": Un error histórico del lenguaje. 2n ** 64n // 18446744073709551616n: BigInt: enteros gigantes. Symbol("a") === Symbol("a") // false: Cada Symbol es único',
  },
  "Operadores de asignación, lógicos y ternario": {
    src: "/material/javascript-desde-cero/operadores-de-asignacion-logicos-y-ternario.svg",
    title: "Atajos que vas a leer todos los días",
    note: "?? solo reemplaza null y undefined. || también reemplaza 0 y texto vacío.",
    alt: 'Código comentado, operadores.js. total += 500;: Igual que total = total + 500. visitas++;: Suma uno. const tipo = edad >= 18 ? "adulto" : "menor";: Si sí, lo primero; si no, lo segundo. const n = cantidad ?? 1;: Usa 1 si no hay valor. const m = cantidad || 1;: Usa 1 también si es 0',
  },
  "Ciclos do...while, anidados, break y continue": {
    src: "/material/javascript-desde-cero/ciclos-do-while-anidados-break-y-continue.svg",
    title: "Un ciclo dentro de otro",
    note: "El de adentro da todas sus vueltas por cada vuelta del de afuera: 3 × 3 = 9.",
    alt: "Hoja de cálculo, Ciclo anidado: fila por fuera, columna por dentro. , columna 1, columna 2, columna 3. fila 1, 1ª vuelta, 2ª vuelta, 3ª vuelta. fila 2, 4ª vuelta, continue, 6ª vuelta. fila 3, 7ª vuelta, break, no se llega. continue salta solo esa vuelta y sigue con la próxima. break termina el ciclo de adentro.",
  },
  "Alcance, hoisting y formas de escribir una función": {
    src: "/material/javascript-desde-cero/alcance-hoisting-y-formas-de-escribir-una-funcion.svg",
    title: "Qué puede ver cada zona",
    note: "Desde adentro se ve hacia afuera, nunca al revés.",
    alt: "Cajas una dentro de otra. Todo el archivo: const iva = 0.19 se ve desde cualquier parte. function total(precio): precio y las variables de aquí solo existen en la función. if (precio > 0) { }: Un let creado aquí muere al cerrar la llave",
  },
  "Métodos de arrays: agregar, buscar y transformar": {
    src: "/material/javascript-desde-cero/metodos-de-arrays-agregar-buscar-y-transformar.svg",
    title: "El mismo array, cuatro resultados",
    note: "Ninguno de estos cuatro cambia el array original.",
    alt: "Esquema de conexiones. precios: 10, 25, 40 lleva a map: 20, 50, 80 (por dos). precios: 10, 25, 40 lleva a filter: 25, 40 (mayores a 20). precios: 10, 25, 40 lleva a find: 25 (el primero mayor a 20). precios: 10, 25, 40 lleva a reduce: 75 (la suma)",
  },
  "Objetos por dentro: métodos, anidados y desestructuración": {
    src: "/material/javascript-desde-cero/objetos-por-dentro-metodos-anidados-y-desestructuracion.svg",
    title: "Dos nombres para el mismo objeto",
    note: "Copiar la variable no copia el objeto. Para una copia usa { ...persona }.",
    alt: 'Esquema de conexiones. const persona lleva a { nombre: "Luz", ciudad: "Cartagena" } (apunta a). const copia = persona lleva a { nombre: "Luz", ciudad: "Cartagena" } (apunta a lo mismo)',
  },
  "Métodos de texto y de números": {
    src: "/material/javascript-desde-cero/metodos-de-texto-y-de-numeros.svg",
    title: "Un texto limpio, paso a paso",
    note: "Los métodos de texto devuelven uno nuevo. Si no lo guardas, se pierde.",
    alt: 'Código comentado, consola. const t = " Ana PÉREZ ";. t.trim() // "Ana PÉREZ": Quita espacios de las puntas. t.trim().toLowerCase() // "ana pérez": Todo en minúsculas. t.trim().split(" ") // ["Ana","PÉREZ"]: Corta donde hay espacio. (0.1 + 0.2).toFixed(2) // "0.30": Redondea y devuelve texto',
  },
  "JSON, errores con try/catch y depuración": {
    src: "/material/javascript-desde-cero/json-errores-con-try-catch-y-depuracion.svg",
    title: "Qué pasa cuando el texto está mal",
    note: "Sin try, el programa se detiene en esa línea y no llega a lo que sigue.",
    alt: "Esquema de conexiones. Texto que llega lleva a try: JSON.parse. try: JSON.parse lleva a Sigue con los datos (texto correcto). try: JSON.parse lleva a catch: avisa y sigue (falta una comilla)",
  },
  "Clases: moldes para crear objetos": {
    src: "/material/javascript-desde-cero/clases-moldes-para-crear-objetos.svg",
    title: "Un molde, muchos objetos",
    note: "Cada objeto guarda sus propios datos, y todos comparten los métodos de la clase.",
    alt: "Esquema de conexiones. class Curso lleva a nombre: HTML, cupos: 20 (new Curso()). class Curso lleva a nombre: SQL, cupos: 15. class Curso lleva a nombre: Excel, cupos: 30 (new Curso())",
  },
  "Promesas, async/await y fetch": {
    src: "/material/javascript-desde-cero/promesas-async-await-y-fetch.svg",
    title: "Qué hace JavaScript mientras espera",
    note: "await detiene tu función, no la página: los botones siguen funcionando.",
    alt: "Línea de tiempo. Pide: fetch sale a buscar los datos. La promesa queda pendiente. Espera: La página sigue viva. Muestra «Cargando…» a la persona. Llega: La promesa se cumple. Revisa respuesta.ok antes de seguir. Lee: await respuesta.json() convierte el texto en datos. Falla: Si no hay conexión, el error cae en catch.",
  },
  "Módulos: repartir el código en archivos": {
    src: "/material/javascript-desde-cero/modulos-repartir-el-codigo-en-archivos.svg",
    title: "Quién exporta y quién importa",
    note: 'En el HTML va un solo script con type="module". Él trae a los demás.',
    alt: 'Esquema de conexiones. precios.js lleva a main.js (export function total). fechas.js lleva a main.js (export function hoy). main.js lleva a index.html (type="module")',
  },
  "Crear, cambiar y quitar elementos del DOM": {
    src: "/material/javascript-desde-cero/crear-cambiar-y-quitar-elementos-del-dom.svg",
    title: "Qué cambió en el árbol",
    note: "Un elemento creado no se ve hasta que lo agregas dentro de otro que ya está en la página.",
    alt: 'Árbol, La lista después de tres instrucciones. ul#tareas. li Comprar harina. li.hecha Hornear: classList.add("hecha"). li Vender: createElement y append. li Limpiar: remove(): este desaparece',
  },
};

export default imagenes;
