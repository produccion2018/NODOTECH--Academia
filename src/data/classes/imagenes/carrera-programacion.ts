// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-programacion.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  Algoritmos: {
    src: "/material/carrera-programacion/algoritmos.svg",
    title: "El algoritmo antes del código",
    note: "Hazlo con papel y prueba un caso límite: ¿qué pasa si la lista está vacía?",
    alt: "Documento comentado, PSEUDOCÓDIGO. 1. Leer la lista de precios. 2. mayor = el primer precio: Un punto de partida. 3. Para cada precio de la lista:: Se repite. → si precio > mayor, mayor = precio: Se decide. 4. Mostrar mayor: El resultado",
  },
  Constantes: {
    src: "/material/carrera-programacion/constantes.svg",
    title: "Lo que const impide y lo que no",
    note: "const protege el nombre, no el contenido.",
    alt: "Dos versiones lado a lado, Reasignar, Mutar. const tope = 5. tope = 6. Error: no se puede cambiar. const lista = [1, 2]. lista.push(3). Funciona: es la misma lista, con más cosas",
  },
  Operadores: {
    src: "/material/carrera-programacion/operadores.svg",
    title: "Operadores que ahorran líneas",
    note: "El cortocircuito deja de mirar apenas conoce la respuesta.",
    alt: 'Código comentado, consola. 17 % 5 // 2: Módulo: lo que sobra. 8 % 2 === 0 // true: Así se sabe si es par. 0 == "" // true: Con dos iguales convierte: evítalo. 0 === "" // false: Con tres, compara de verdad. usuario && usuario.nombre: Si no hay usuario, no sigue',
  },
  Objetos: {
    src: "/material/carrera-programacion/objetos.svg",
    title: "Las partes de un objeto",
    note: "Usa punto cuando sabes el nombre y corchetes cuando el nombre está en una variable.",
    alt: 'Código comentado, producto.js. const producto = {. nombre: "Arepa",: Propiedad: nombre y valor. precio: 5000,. conIva() { return this.precio * 1.19; },: Método: una función adentro. };. producto.precio // 5000: Con punto. const campo = "nombre";. producto[campo] // "Arepa": Con corchetes y variable',
  },
  "Resolución de problemas": {
    src: "/material/carrera-programacion/resolucion-de-problemas.svg",
    title: "Leer el error de arriba abajo",
    note: "Copia el mensaje, busca tu archivo y ve a esa línea antes de cambiar nada.",
    alt: "Código comentado, Una traza de error. TypeError: Cannot read properties: Qué pasó. of undefined (reading 'precio'): Qué estaba leyendo. at total (carrito.js:12:20): Dónde: archivo, línea y columna. at pagar (carrito.js:30:5): Quién la llamó",
  },
  "Manipulación de elementos": {
    src: "/material/carrera-programacion/manipulacion-de-elementos.svg",
    title: "El mismo comentario, dos resultados",
    note: "Lo que escribe la gente se pone con textContent.",
    alt: "Dos versiones lado a lado, innerHTML, textContent. Comentario: <img src=x onerror=robar()>. El navegador lo ejecuta. XSS: código ajeno en tu página. Comentario: <img src=x onerror=robar()>. Se ve escrito tal cual, como texto. No se ejecuta nada",
  },
  "Formularios en JavaScript": {
    src: "/material/carrera-programacion/formularios-en-javascript.svg",
    title: "Lo que ocurre al presionar Enviar",
    note: "Desactiva el botón mientras envías: evita pedidos repetidos.",
    alt: "Línea de tiempo. submit: La persona presiona Enviar o la tecla Enter. preventDefault(): Evitas que la página se recargue. FormData: Lees todos los campos por su name. Enviando…: Botón desactivado y aviso visible. Respuesta: Confirmas, o muestras el error sin borrar lo escrito.",
  },
  JSON: {
    src: "/material/carrera-programacion/json.svg",
    title: "Un detalle y no se puede leer",
    note: "JSON se parece a un objeto de JavaScript, pero es solo texto y con reglas más estrictas.",
    alt: 'Dos versiones lado a lado, JSON con errores, JSON correcto. { nombre: \'Pan\',. "precio": 1500, }. Faltan comillas en nombre. Comillas simples. Sobra la última coma. { "nombre": "Pan",. "precio": 1500,. "activo": true }. Comillas dobles y sin coma final',
  },
  Fetch: {
    src: "/material/carrera-programacion/fetch.svg",
    title: "Pedir datos sin sorpresas",
    note: "fetch no falla con un 404: por eso hay que mirar ok.",
    alt: 'Código comentado, productos.js. const control = new AbortController();: Permite cancelar. const r = await fetch("/api/productos", {. signal: control.signal,. });: await: espera la respuesta. if (!r.ok) throw new Error(r.status);: 404 y 500 llegan hasta aquí. const datos = await r.json();: Otra espera: leer el contenido',
  },
  APIs: {
    src: "/material/carrera-programacion/apis.svg",
    title: "Las partes de una llamada",
    note: "Al pasarte del límite, espera lo que diga la respuesta y vuelve a intentar.",
    alt: 'Terminal comentada, Una petición con curl. $ curl https://api.ejemplo.co/v1/clima \\: Endpoint: la dirección del recurso. -H "Authorization: Bearer $CLAVE": La clave sale de una variable. { "ciudad": "Cartagena", "grados": 31 }: Respuesta en JSON. $ curl https://api.ejemplo.co/v1/clima. 401 Unauthorized: Faltó la clave. 429 Too Many Requests: Pasaste el límite de uso',
  },
  "TypeScript: tipos que avisan antes": {
    src: "/material/carrera-programacion/typescript-tipos-que-avisan-antes.svg",
    title: "El error aparece mientras escribes",
    note: "Al compilar, los tipos desaparecen: el navegador recibe JavaScript normal.",
    alt: 'Código comentado, envio.ts. type Estado = "pendiente" | "enviado";: Unión: solo esos dos textos. let cupos = 20;: Inferencia: ya sabe que es número. function avisar(estado: Estado) { }. avisar("enviado"); // bien. avisar("envido"); // error: Una letra menos y te avisa. cupos = "veinte"; // error: Texto donde iba un número',
  },
};

export default imagenes;
