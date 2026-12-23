// Generado por scripts/imagenes/generar.ts a partir de fichas/react-fundamentos.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Por qué React y cómo crear un proyecto": {
    src: "/material/react-fundamentos/por-que-react-y-como-crear-un-proyecto.svg",
    title: "Cuatro órdenes para empezar",
    note: "Deja la terminal abierta mientras trabajas: si la cierras, la página deja de responder.",
    alt: "Terminal comentada, Crear el proyecto con Vite. $ npm create vite@latest mi-tienda: Crea la carpeta. Framework: React. $ cd mi-tienda: Entra en ella. $ npm install: Descarga lo que necesita. $ npm run dev: Enciende el proyecto. Local: http://localhost:5173/: Ábrela en el navegador",
  },
  "JSX: HTML dentro de JavaScript": {
    src: "/material/react-fundamentos/jsx-html-dentro-de-javascript.svg",
    title: "Lo que cambia frente al HTML",
    note: "Entre llaves va cualquier expresión de JavaScript: algo que da un valor.",
    alt: 'Código comentado, Saludo.jsx. return (. <>: Fragmento: envuelve sin agregar un div. <h1 className="titulo">: className, no class. Hola, {nombre}: Entre llaves, una expresión. </h1>. {esNuevo && <p>¡Bienvenida!</p>}: Se ve solo si esNuevo es verdadero. <img src={foto} alt="" />: Toda etiqueta se cierra. </>. );',
  },
  "Componentes y props": {
    src: "/material/react-fundamentos/componentes-y-props.svg",
    title: "Un componente, tres tarjetas",
    note: "Los datos viajan del padre al hijo. El hijo no cambia sus props.",
    alt: "Esquema de conexiones. Lista (padre) lleva a Tarjeta: Mango (nombre, precio). Lista (padre) lleva a Tarjeta: Piña (nombre, precio). Lista (padre) lleva a Tarjeta: Coco (nombre, precio)",
  },
  "useState: datos que cambian": {
    src: "/material/react-fundamentos/usestate-datos-que-cambian.svg",
    title: "La vuelta que da un estado",
    note: "No cambies la variable a mano: React no se entera y la pantalla queda vieja.",
    alt: "Ciclo, Cada clic da una vuelta. La persona hace clic: onClick llama a tu función. setCantidad(cantidad + 1): Pides un valor nuevo. React vuelve a ejecutar el componente: Ahora cantidad vale uno más. La pantalla se actualiza: Solo cambia lo que es distinto",
  },
  "Eventos y formularios controlados": {
    src: "/material/react-fundamentos/eventos-y-formularios-controlados.svg",
    title: "Un campo que obedece al estado",
    note: "Si pones value sin onChange, el campo queda trabado y no se puede escribir.",
    alt: "Ciclo, El estado manda. Escribes una letra: Ocurre onChange. setNombre(…): Guardas e.target.value: lo que hay en el campo. El estado cambia: nombre tiene el texto nuevo. value={nombre}: El campo muestra el estado",
  },
  "Listas y claves": {
    src: "/material/react-fundamentos/listas-y-claves.svg",
    title: "Qué pasa al borrar el primero",
    note: "Usa el id que ya traen los datos. La posición cambia cuando la lista cambia.",
    alt: "Dos versiones lado a lado, key = posición, key = id. 0: Mango (borrado). 1: Piña pasa a ser 0. 2: Coco pasa a ser 1. React confunde uno con otro. a7: Mango (borrado). b2: Piña sigue siendo b2. c9: Coco sigue siendo c9. React sabe cuál se fue",
  },
  "useEffect y consumo de una API": {
    src: "/material/react-fundamentos/useeffect-y-consumo-de-una-api.svg",
    title: "Las tres partes de un efecto",
    note: "Si olvidas el segundo argumento, el efecto corre en cada dibujo y puede pedir datos sin parar.",
    alt: "Código comentado, Productos.jsx. useEffect(() => {. const control = new AbortController();. fetch(url, { signal: control.signal }): Lo que hace al aparecer. .then((r) => r.json()). .then(setProductos). .catch(() => {});. return () => control.abort();: Limpieza, al salir o repetir. }, [url]);: Se repite solo si cambia url",
  },
  "Estados de carga y error": {
    src: "/material/react-fundamentos/estados-de-carga-y-error.svg",
    title: "Lo que la persona necesita ver",
    note: "Diseña los cuatro casos: cargando, error, lista vacía y lista con datos.",
    alt: 'Dos versiones lado a lado, Mientras carga, Si falla. Productos. Cargando productos… role="status" lo anuncia al lector de pantalla. Productos. No pudimos cargar los productos. Reintentar. Dice qué pasó y qué hacer',
  },
  "Navegación entre páginas con React Router": {
    src: "/material/react-fundamentos/navegacion-entre-paginas-con-react-router.svg",
    title: "Cada dirección muestra un componente",
    note: "Usa Link para moverte. Un enlace común recarga todo y borra el estado.",
    alt: "Árbol, Rutas de una tienda. /: Inicio. /productos: Lista completa. /productos/:id: :id cambia: 7, 8, 9… /productos?orden=precio: Parámetro de búsqueda. /carrito. *: Cualquier otra: página no encontrada",
  },
};

export default imagenes;
