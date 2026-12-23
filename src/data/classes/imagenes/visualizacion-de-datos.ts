// Generado por scripts/imagenes/generar.ts a partir de fichas/visualizacion-de-datos.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué pregunta responde un gráfico": {
    src: "/material/visualizacion-de-datos/que-pregunta-responde-un-grafico.svg",
    title: "¿En qué mes cayeron los pedidos?",
    note: "Datos de ejemplo. Escribe la pregunta antes de abrir la herramienta.",
    alt: "Gráfico, lineas, Mes, Pedidos. Ene, Feb, Mar, Abr, May, Jun. Pedidos: 210,225,230,140,150,190. La respuesta se ve sola: en abril. El gráfico muestra cuándo, no por qué. Eso pide otra pregunta.",
  },
  "Barras, líneas, dispersión y cuándo usar cada uno": {
    src: "/material/visualizacion-de-datos/barras-lineas-dispersion-y-cuando-usar-cada-uno.svg",
    title: "La dispersión busca relaciones",
    note: "Datos de ejemplo. Barras comparan, líneas muestran tiempo y puntos muestran relación.",
    alt: "Gráfico, puntos, Precio del envío, en miles de pesos, Pedidos por día. Un día: 2 48,3 45,4 41,5 40,6 33,7 31,8 26,9 22,10 45. Los puntos bajan hacia la derecha: a más costo, menos pedidos. El punto alto de la derecha es un valor atípico. Averigua qué pasó ese día.",
  },
  "Ejes, escalas y comparaciones justas": {
    src: "/material/visualizacion-de-datos/ejes-escalas-y-comparaciones-justas.svg",
    title: "Cuando el eje exagera",
    note: "Datos de ejemplo. En barras, el eje empieza en cero. Siempre mira los números del eje.",
    alt: "Gráfico, barras, Año, Ventas (el eje empieza en 96). Este año, El año pasado. Ventas: 100,98. Una barra parece el doble de la otra, pero la diferencia es de 2 %. Con el eje desde cero, las dos barras se verían casi iguales.",
  },
  "Color con propósito y accesible": {
    src: "/material/visualizacion-de-datos/color-con-proposito-y-accesible.svg",
    title: "Qué paleta usar según el dato",
    note: "No dependas solo del color: agrega una etiqueta o una forma distinta.",
    alt: "Capas. Secuencial: De claro a oscuro. Para cantidades: pocos o muchos clientes. Divergente: Dos colores que se abren desde el centro. Para bajo y sobre la meta. Categórica: Colores distintos. Para grupos sin orden, como ciudades. Un solo acento: Todo gris y un dato en color. Para señalar lo importante",
  },
  "Títulos y etiquetas que explican": {
    src: "/material/visualizacion-de-datos/titulos-y-etiquetas-que-explican.svg",
    title: "El título hace la mitad del trabajo",
    note: "Lee solo el título. Si ya sabes qué pasó, funciona.",
    alt: "Dos versiones lado a lado, Título que nombra, Título que explica. Ventas por ciudad. Serie 1 80. Serie 2 45. Falta la conclusión y las etiquetas. Cartagena vende casi el doble que Turbaco. Cartagena: 80 80. Turbaco: 45 45. Fuente: registro de ventas, marzo",
  },
  "Indicadores clave": {
    src: "/material/visualizacion-de-datos/indicadores-clave.svg",
    title: "Un indicador necesita su ficha",
    note: "Un indicador solo se puede engañar. Por eso lleva otro que lo equilibra.",
    alt: "Documento comentado, FICHA DE UN INDICADOR. Nombre: Pedidos entregados a tiempo. Cómo se calcula: A tiempo ÷ total × 100: Sin fórmula, cada quien mide distinto. Meta: 95 %: Con qué se compara. Se equilibra con: Pedidos dañados: Evita correr y romper. Lo revisa: Logística, cada lunes: Alguien decide con él",
  },
  "Un tablero en Power BI desde cero": {
    src: "/material/visualizacion-de-datos/un-tablero-en-power-bi-desde-cero.svg",
    title: "El camino de los datos en Power BI",
    note: "Datos sucios dan un tablero sucio. La limpieza va antes del diseño.",
    alt: "Esquema de conexiones. Archivo de Excel lleva a Power Query: limpia. Power Query: limpia lleva a Modelo: relaciona. Modelo: relaciona lleva a Medidas: calcula. Medidas: calcula lleva a Tablero con segmentador",
  },
  "Contar la historia de los datos": {
    src: "/material/visualizacion-de-datos/contar-la-historia-de-los-datos.svg",
    title: "Una historia que cabe en una hoja",
    note: "Datos de ejemplo. Primero lo que encontraste, después cómo lo sabes.",
    alt: "Documento comentado, RESUMEN EJECUTIVO. Los pedidos cayeron 39 % en abril.: Hallazgo: qué pasó. Coincide con el alza del envío.: Explicación posible, no una prueba. Propongo envío gratis desde $ 60.000 por un mes.: Llamado a la acción. No incluye las ventas por teléfono.: Limitación, dicha con honestidad",
  },
};

export default imagenes;
