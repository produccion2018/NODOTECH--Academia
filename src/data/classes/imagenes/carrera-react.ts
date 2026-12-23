// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-react.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Pensar en componentes": {
    src: "/material/carrera-react/pensar-en-componentes.svg",
    title: "De la pantalla al árbol",
    note: "Si para describir un componente necesitas una «y», quizá son dos.",
    alt: "Árbol, La pantalla de una tienda. Tienda: Guarda los datos. Buscador. ListaProductos: Recorre los productos. Tarjeta: Muestra uno solo. BotonAgregar. Panel: Recibe lo de adentro con children",
  },
  Hooks: {
    src: "/material/carrera-react/hooks.svg",
    title: "Cuatro hooks, cuatro trabajos",
    note: "Los hooks se llaman siempre arriba del componente, nunca dentro de un if.",
    alt: "Código comentado, Contador.jsx. const [total, setTotal] = useState(0);: Recuerda y redibuja. const campo = useRef(null);: Recuerda sin redibujar. const tema = useContext(TemaContexto);: Lee un dato compartido. const { datos } = useProductos();: Hook propio: lógica con nombre",
  },
  "Arquitectura de componentes": {
    src: "/material/carrera-react/arquitectura-de-componentes.svg",
    title: "Elevar el estado",
    note: "El dato vive en el padre común más cercano de quienes lo usan.",
    alt: "Esquema de conexiones. Buscador: lo cambia lleva a Tienda: guarda el filtro (avisa el cambio). Tienda: guarda el filtro lleva a Lista: lo usa (pasa el filtro). Tienda: guarda el filtro lleva a Total: se calcula, no se guarda",
  },
};

export default imagenes;
