import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué es JavaScript y dónde se ejecuta": {
    uses: [
      ["En una tienda en línea", "El carrito suma solo cuando agregas un producto."],
      ["En un mapa", "La vista se mueve cuando arrastras el dedo."],
      ["En un formulario", "Un aviso aparece antes de enviar si falta un dato."],
    ],
    think: [
      [
        "Escribes esto en la consola. ¿Qué aparece?",
        "Aparece 12. La consola hace la cuenta y muestra el resultado, sin comillas porque es un número.",
        "console.log(7 + 5);",
      ],
      [
        "Tu mensaje no sale en la consola. ¿Qué revisas primero?",
        "Que el archivo esté guardado, que la página se haya recargado y que el nombre en `src` sea igual al del archivo.",
      ],
    ],
  },
  "Variables con let y const": {
    uses: [
      ["En una tienda", "El precio, la cantidad y el total de la compra."],
      ["En una red social", "Tu nombre y el número de seguidores."],
      ["En un juego", "El puntaje y las vidas que te quedan."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra 4. Calcula 3 + 1 y guarda el resultado en la misma variable.",
        "let clases = 3;\nclases = clases + 1;\nconsole.log(clases);",
      ],
      [
        "Fecha de nacimiento, puntaje de un juego e intentos que quedan. ¿Cuál va con `const`?",
        "La fecha de nacimiento, porque no cambia. El puntaje y los intentos cambian, así que van con `let`.",
      ],
    ],
  },
  "Tipos de datos y operadores": {
    uses: [
      ["Texto", "Tu nombre, tu correo, una dirección."],
      ["Número", "La edad, el precio, la temperatura."],
      ["Verdadero o falso", "Si aceptaste los términos o si hay cupo."],
    ],
    think: [
      [
        "¿Qué muestra cada línea?",
        "La primera muestra 1010, porque con un texto el signo + une. La segunda muestra 20, porque suma dos números.",
        'console.log("10" + 10);\nconsole.log(10 + 10);',
      ],
      [
        "El número de tu documento, ¿lo guardas como texto o como número?",
        "Como texto. No vas a sumar ni a multiplicar con él, y un texto conserva los ceros del comienzo.",
      ],
    ],
  },
  "Condicionales: if, else y switch": {
    uses: [
      ["En un cajero", "Si hay saldo, entrega el dinero. Si no, avisa."],
      ["En un semáforo", "Verde sigue, amarillo previene y rojo detiene."],
      ["En un envío", "Desde cierto valor, el domicilio es gratis."],
    ],
    think: [
      [
        "¿Qué mensaje aparece?",
        "Aparece «Aprobaste». La nota es igual a 3, y >= incluye el 3.",
        'const nota = 3;\nif (nota >= 3) {\n  console.log("Aprobaste");\n} else {\n  console.log("Vuelve a intentarlo");\n}',
      ],
      [
        "Preguntas primero si la nota es mayor que 3 y después si es mayor que 4.5. ¿Qué falla?",
        "El 4.8 entra en la primera pregunta y nunca llega a la segunda. Pregunta primero por el caso más exigente.",
      ],
    ],
  },
  "Bucles: for y while": {
    uses: [
      ["Una lista de compras", "Repites la misma suma con cada producto."],
      ["Una alarma", "Suena una y otra vez hasta que la apagas."],
      ["Un calendario", "Dibuja un cuadro por cada día del mes."],
    ],
    think: [
      [
        "¿Cuántas líneas muestra?",
        "Muestra tres: 1, 2 y 3. Cuando i llega a 4, la condición ya no se cumple y termina.",
        "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
      ],
      [
        "Quieres pedir una clave hasta que sea correcta. ¿Usas `for` o `while`?",
        "`while`, porque no sabes cuántas veces se va a repetir. `for` es cómodo cuando conoces la cantidad.",
      ],
    ],
  },
  "Funciones y parámetros": {
    uses: [
      ["Una licuadora", "Recibe fruta, hace siempre lo mismo y devuelve jugo."],
      ["Una calculadora de propina", "Recibe la cuenta y devuelve cuánto dejar."],
      ["Un saludo", "El mismo texto, con el nombre de cada persona."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra 12. La función recibe 6, lo multiplica por 2 y devuelve el resultado.",
        "function doble(numero) {\n  return numero * 2;\n}\n\nconsole.log(doble(6));",
      ],
      [
        "Escribiste una función, pero al cargar la página no pasa nada. ¿Por qué?",
        "Porque declararla solo la prepara. Se ejecuta cuando la llamas con su nombre y los paréntesis.",
      ],
    ],
  },
  "Arrays y objetos": {
    uses: [
      ["Lista de canciones", "Varios elementos en orden: un array."],
      ["Ficha de un contacto", "Nombre, teléfono y ciudad: un objeto."],
      ["Agenda completa", "Muchas fichas en una lista: un array de objetos."],
    ],
    think: [
      [
        "¿Qué fruta aparece?",
        "Aparece pera. La cuenta empieza en 0, así que el 1 es el segundo elemento.",
        'const frutas = ["mango", "pera", "uva"];\nconsole.log(frutas[1]);',
      ],
      [
        "Vas a guardar el título, el autor y el año de un libro. ¿Array u objeto?",
        "Un objeto, porque cada dato significa algo distinto y conviene que tenga su propio nombre.",
      ],
    ],
  },
  "Seleccionar elementos del DOM": {
    uses: [
      ["Pasar lista", "Llamas a alguien por su nombre y te responde."],
      ["Un control remoto", "Primero apuntas al equipo y después lo cambias."],
      ["Un tablero", "Buscas la ficha correcta antes de moverla."],
    ],
    think: [
      [
        "En la página hay un `h1` que dice «Hola». ¿Qué hace este código?",
        "Encuentra el título y cambia su texto por «Bienvenida». El archivo HTML no cambia, solo lo que se ve.",
        'const titulo = document.querySelector("h1");\ntitulo.textContent = "Bienvenida";',
      ],
      [
        "`querySelector` te devolvió `null`. ¿Qué significa?",
        "Que no encontró nada con ese selector. Revisa si está bien escrito y si el HTML ya había cargado.",
      ],
    ],
  },
  "Eventos: clic, teclado y envío": {
    uses: [
      ["El timbre", "Nadie está mirando la puerta, pero suena y alguien responde."],
      ["Un botón «Me gusta»", "Cambia de color cuando lo tocas."],
      ["Un buscador", "Muestra opciones mientras escribes."],
    ],
    think: [
      [
        "¿Cuándo aparece «Clic»?",
        "Cada vez que se toca el botón. Al cargar la página no aparece nada: el programa queda escuchando.",
        'boton.addEventListener("click", () => {\n  console.log("Clic");\n});',
      ],
      [
        "Tienes 50 productos con botón «Borrar». ¿Escribes 50 escuchadores?",
        "Basta con uno en la lista que los contiene. El clic sube hasta ella y `event.target` te dice cuál fue.",
      ],
    ],
  },
  "Validar un formulario": {
    uses: [
      ["Un correo sin arroba", "El aviso aparece junto al campo, no al final."],
      ["Una fecha imposible", "No deja reservar para el día de ayer."],
      ["Una clave corta", "Dice cuántos caracteres faltan."],
    ],
    think: [
      [
        "¿Qué respuesta da la función si escriben solo espacios?",
        "Responde false. `trim` quita los espacios y queda un texto vacío, de longitud 0.",
        'function tieneNombre(texto) {\n  return texto.trim().length > 0;\n}\nconsole.log(tieneNombre("   "));',
      ],
      [
        "¿Cuál mensaje ayuda más: «Dato inválido» o «Escribe un celular de 10 números»?",
        "El segundo, porque dice qué hacer. El primero solo informa que algo está mal.",
      ],
    ],
  },
  "Guardar datos con localStorage": {
    uses: [
      ["Modo oscuro", "La página recuerda tu elección cuando vuelves."],
      ["Una lista de tareas", "Sigue ahí después de cerrar el navegador."],
      ["Un borrador", "Recuperas lo escrito si se cierra la pestaña."],
    ],
    think: [
      [
        "¿Qué tipo de dato muestra?",
        "Muestra string. `localStorage` guarda todo como texto, aunque le des un número.",
        'localStorage.setItem("puntos", 20);\nconsole.log(typeof localStorage.getItem("puntos"));',
      ],
      [
        "¿Guardarías una contraseña en `localStorage`?",
        "No. Cualquier código que corra en esa página puede leerla, y también quien use el mismo equipo.",
      ],
    ],
  },
  "Null, undefined, BigInt y Symbol": {
    uses: [
      ["Casilla vacía a propósito", "El segundo nombre de quien no tiene uno: `null`."],
      ["Casilla que nadie llenó", "Un dato que el programa todavía no recibió: `undefined`."],
      ["Número gigante", "Un identificador de más de 16 cifras: `BigInt`."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra undefined. La variable existe, pero todavía no tiene un valor.",
        "let telefono;\nconsole.log(telefono);",
      ],
      [
        "Una persona dice que no tiene correo. ¿Guardas `null` o lo dejas sin definir?",
        "`null`. Así queda escrito que preguntaste y que la respuesta es que no hay correo.",
      ],
    ],
  },
  "Operadores de asignación, lógicos y ternario": {
    uses: [
      ["Sumar puntos", "El puntaje sube con `+=` cada vez que aciertas."],
      ["Pedir dos condiciones", "Entras si tienes entrada y también documento: `&&`."],
      ["Elegir entre dos textos", "Mostrar «Abierto» o «Cerrado» con un ternario."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra 15. El signo += suma 5 a lo que ya había y guarda el resultado.",
        "let puntos = 10;\npuntos += 5;\nconsole.log(puntos);",
      ],
      [
        "Hay descuento para estudiantes o para mayores de 60. ¿Usas `&&` o `",
        "",
        "`?|`||`, porque basta con cumplir una de las dos. Con `&&` tendrían que cumplirse ambas.",
      ],
    ],
  },
  "Ciclos do...while, anidados, break y continue": {
    uses: [
      ["Un menú", "Se muestra al menos una vez y se repite si no eliges salir."],
      ["Buscar tus llaves", "Dejas de buscar apenas las encuentras: `break`."],
      ["Las sillas de un teatro", "Recorres cada fila y, dentro de ella, cada silla."],
    ],
    think: [
      [
        "¿Qué números muestra?",
        "Muestra 1 y 3. En el 2, `continue` salta el resto de esa vuelta y sigue con la próxima.",
        "for (let i = 1; i <= 3; i++) {\n  if (i === 2) continue;\n  console.log(i);\n}",
      ],
      [
        "Una sala tiene 4 filas de 5 sillas. ¿Cuántas veces trabaja el ciclo de adentro?",
        "Veinte. Por cada una de las 4 filas da 5 vueltas.",
      ],
    ],
  },
  "Alcance, hoisting y formas de escribir una función": {
    uses: [
      ["Dentro de tu casa", "Lo que guardas en tu cuarto no se ve desde la calle."],
      ["En la plaza", "Lo que está afuera lo puede ver todo el mundo."],
      ["Un apodo", "En tu casa saben a quién se refiere; afuera, no."],
    ],
    think: [
      [
        "¿Qué pasa con esta línea final?",
        "Da un ReferenceError. La variable existe solo dentro de las llaves donde se creó.",
        'if (true) {\n  const saludo = "Hola";\n}\nconsole.log(saludo);',
      ],
      [
        "Una función usa `total`, que está afuera, y otra crea su propio `total`. ¿Se mezclan?",
        "No. Cada función mira primero adentro y, si no lo encuentra, busca afuera. La segunda usa el suyo.",
      ],
    ],
  },
  "Métodos de arrays: agregar, buscar y transformar": {
    uses: [
      ["Fila del banco", "Alguien llega al final y otra persona sale por delante."],
      ["Filtro de una tienda", "Muestra solo los productos de tu talla."],
      ["Cuenta del restaurante", "Suma todos los platos en un solo total."],
    ],
    think: [
      [
        "¿Qué lista queda?",
        "Queda [10, 12]. `filter` conserva solo los elementos que cumplen la condición.",
        "const edades = [10, 25, 12];\nconsole.log(edades.filter((edad) => edad < 18));",
      ],
      [
        "Tienes una lista de precios y quieres otra con el precio más IVA. ¿`filter` o `map`?",
        "`map`, porque transforma cada elemento y devuelve la misma cantidad. `filter` solo escoge.",
      ],
    ],
  },
  "Objetos por dentro: métodos, anidados y desestructuración": {
    uses: [
      ["Ficha médica", "Dentro del paciente hay otra ficha: su contacto de emergencia."],
      ["Una mascota virtual", "Tiene datos y también acciones, como comer."],
      ["Abrir una maleta", "Sacas solo lo que necesitas y lo pones a mano."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra Cartagena. Primero entra en `direccion` y después lee `ciudad`.",
        'const persona = {\n  nombre: "Laura",\n  direccion: { ciudad: "Cartagena" },\n};\nconsole.log(persona.direccion.ciudad);',
      ],
      [
        "Haces `const copia = persona` y cambias el nombre en la copia. ¿Cambia el original?",
        "Sí. Los dos nombres apuntan al mismo objeto. Para copiarlo se usa `{ ...persona }`.",
      ],
    ],
  },
  "Métodos de texto y de números": {
    uses: [
      ["Un buscador", "Encuentra «café» aunque escribas CAFÉ."],
      ["Un recibo", "Muestra $ 25.000 en lugar de 25000."],
      ["Un registro", "Quita los espacios que sobran en tu correo."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra ana. `trim` quita los espacios de los lados y `toLowerCase` pasa todo a minúsculas.",
        'const nombre = "  ANA ";\nconsole.log(nombre.trim().toLowerCase());',
      ],
      [
        "Una persona escribe su correo con mayúsculas y otra vez con minúsculas. ¿Cómo evitas dos cuentas?",
        "Limpias el texto antes de comparar o guardar: sin espacios y siempre en minúsculas.",
      ],
    ],
  },
  "JSON, errores con try/catch y depuración": {
    uses: [
      ["Una carta", "Conviertes tu dato en texto para poder enviarlo."],
      ["Un plan B", "Si algo falla, el programa avisa y sigue."],
      ["Una lupa", "El depurador detiene el código para mirar cada valor."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra «Texto dañado». A ese JSON le faltan las comillas en el nombre, así que `JSON.parse` falla y sigue en `catch`.",
        'try {\n  JSON.parse("{ nombre: \'Ana\' }");\n} catch {\n  console.log("Texto dañado");\n}',
      ],
      [
        "¿Es buena idea dejar un `catch` vacío para que no se vean errores?",
        "No. El error sigue ahí, pero nadie se entera. Como mínimo, regístralo y avisa a la persona.",
      ],
    ],
  },
  "Clases: moldes para crear objetos": {
    uses: [
      ["Un molde de galletas", "El molde es uno; las galletas, muchas."],
      ["Fichas de estudiantes", "Todas tienen los mismos datos, con valores distintos."],
      ["Una cuenta bancaria", "Guarda el saldo y las acciones para depositar o retirar."],
    ],
    think: [
      [
        "¿Qué muestra la consola?",
        "Muestra «Hola, soy Ana». `new` crea un objeto con ese nombre y después usamos su método.",
        'class Estudiante {\n  constructor(nombre) {\n    this.nombre = nombre;\n  }\n  saludar() {\n    return `Hola, soy ${this.nombre}`;\n  }\n}\nconsole.log(new Estudiante("Ana").saludar());',
      ],
      [
        "Necesitas guardar una sola configuración con tres datos. ¿Hace falta una clase?",
        "No. Un objeto simple basta. La clase ayuda cuando vas a crear muchos objetos parecidos.",
      ],
    ],
  },
  "Promesas, async/await y fetch": {
    uses: [
      ["Pedir comida", "Te dan un número y sigues con lo tuyo hasta que esté lista."],
      ["El clima en el celular", "La aplicación pregunta a un servidor y espera."],
      ["Un envío", "Puede llegar o puede fallar, y hay que saber qué hacer en ambos casos."],
    ],
    think: [
      [
        "¿En qué orden aparecen los textos?",
        "Uno, tres, dos. Lo que espera queda para después, aunque la espera sea de cero milisegundos.",
        'console.log("uno");\nsetTimeout(() => console.log("dos"), 0);\nconsole.log("tres");',
      ],
      [
        "El servidor responde con un error 404. ¿`fetch` salta solo al `catch`?",
        "No. Para `fetch` eso también es una respuesta. Revisa `respuesta.ok` antes de usar los datos.",
      ],
    ],
  },
  "Módulos: repartir el código en archivos": {
    uses: [
      ["Una cocina", "Cada cajón guarda un tipo de cosa y sabes dónde buscar."],
      ["Una caja de herramientas", "Sacas solo la que necesitas."],
      ["Un trabajo en grupo", "Cada quien avanza en su archivo sin pisar al otro."],
    ],
    think: [
      [
        "¿Qué falta para poder usar `sumar` en otro archivo?",
        "Falta `export` delante de la función. Sin esa palabra, solo existe dentro de su archivo.",
        "// cuentas.js\nfunction sumar(a, b) {\n  return a + b;\n}",
      ],
      [
        "Un archivo `utilidades.js` tiene 900 líneas de temas distintos. ¿Qué harías?",
        "Separarlo por tema: fechas, precios, textos. El nombre del archivo debe decirte qué hay adentro.",
      ],
    ],
  },
  "Crear, cambiar y quitar elementos del DOM": {
    uses: [
      ["Una lista de tareas", "Aparece un renglón nuevo cuando agregas una."],
      ["Un chat", "Cada mensaje es un elemento que se crea al llegar."],
      ["Un aviso", "Se quita de la pantalla cuando lo cierras."],
    ],
    think: [
      [
        "Creaste un elemento, pero no se ve en la página. ¿Qué falta?",
        "Falta agregarlo. `createElement` lo deja en memoria y `append` lo pone en su lugar.",
        'const item = document.createElement("li");\nitem.textContent = "Comprar pan";',
      ],
      [
        "Una persona escribe su nombre y tú lo muestras. ¿`textContent` o `innerHTML`?",
        "`textContent`. Trata lo escrito como texto. `innerHTML` podría ejecutar algo peligroso.",
      ],
    ],
  },
};

export default rhythms;
