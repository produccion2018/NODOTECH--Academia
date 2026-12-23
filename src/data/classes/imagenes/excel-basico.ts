// Generado por scripts/imagenes/generar.ts a partir de fichas/excel-basico.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Libro, hojas, celdas y rangos": {
    src: "/material/excel-basico/libro-hojas-celdas-y-rangos.svg",
    title: "Cómo se llama cada parte",
    note: "La letra es la columna y el número es la fila. B2:B4 se lee «de B2 a B4».",
    alt: "Hoja de cálculo, B3, 4500. Producto, Precio, Cantidad. Pan, 1500, 20. Leche, 4500, 8. Queso, 9000, 5. Lo dorado es el rango B2:B4. La barra de arriba muestra lo que de verdad guarda la celda B3.",
  },
  "Formato de números, fechas y tablas": {
    src: "/material/excel-basico/formato-de-numeros-fechas-y-tablas.svg",
    title: "El formato es la ropa del número",
    note: "Cambiar el formato nunca cambia el valor. Las cuentas usan el valor guardado.",
    alt: "Hoja de cálculo, La celda guarda una cosa y muestra otra. Lo que guarda, Formato, Lo que muestra. 1500, Moneda, $ 1.500. 0,19, Porcentaje, 19 %. 46014, Fecha corta, 23/12/2025. '1500, Texto, 1500 (a la izquierda). Las fechas son números: días contados desde 1900. Un número guardado como texto no suma.",
  },
  "Ordenar y filtrar": {
    src: "/material/excel-basico/ordenar-y-filtrar.svg",
    title: "Mover filas o esconderlas",
    note: "Antes de ordenar, revisa que estén incluidas todas las columnas.",
    alt: "Dos versiones lado a lado, Ordenar, Filtrar. Turbaco: 80. Cartagena: 50. Arjona: 20. Están todas, en otro orden. Cartagena: 50. Cartagena: 30. Las demás siguen ahí, ocultas. SUBTOTALES suma solo lo visible",
  },
  "Operaciones y referencias relativas y absolutas": {
    src: "/material/excel-basico/operaciones-y-referencias-relativas-y-absolutas.svg",
    title: "Qué cambia al copiar hacia abajo",
    note: "Con la tecla F4 pones y quitas los signos de pesos.",
    alt: "Hoja de cálculo, C3, =B3*$E$1. Producto, Precio, IVA, Fórmula en C, 0,19. Pan, 1000, 190, =B2*$E$1, . Leche, 4000, 760, =B3*$E$1, . Queso, 9000, 1710, =B4*$E$1, . B2 pasa a B3 y B4: es relativa, se mueve con la fila. $E$1 no cambia: es absoluta, siempre mira la tasa.",
  },
  "SUMA, PROMEDIO, CONTAR y SI": {
    src: "/material/excel-basico/suma-promedio-contar-y-si.svg",
    title: "Una prueba y dos respuestas",
    note: "Según la configuración de tu equipo, los argumentos se separan con punto y coma o con coma.",
    alt: 'Hoja de cálculo, D2, =SI(C2>=B2;"Cumplió";"Falta"). Vendedor, Meta, Venta, Resultado. Ana, 100, 120, Cumplió. Luis, 100, 80, Falta. Marta, 100, 100, Cumplió. Total, 300, =SUMA(C2:C4), . Marta llegó justo a 100: cumple porque la prueba dice «mayor o igual». SUMA recorre el rango C2:C4 y da 300.',
  },
  "BUSCARX para cruzar datos": {
    src: "/material/excel-basico/buscarx-para-cruzar-datos.svg",
    title: "Buscar en una columna, traer de otra",
    note: "Si sale «No está» y tú lo ves en la lista, revisa espacios de más con ESPACIOS.",
    alt: 'Hoja de cálculo, E2, =BUSCARX(D2;A2:A4;B2:B4;"No está"). Código, Producto, , Busco, Encuentro. P01, Pan, , P03, Queso. P02, Leche, , P09, No está. P03, Queso, , P01, Pan. Busca P03 en la columna A y trae lo que hay en esa fila de la columna B. P09 no existe: en lugar de #N/D muestra tu mensaje.',
  },
  "Tablas dinámicas": {
    src: "/material/excel-basico/tablas-dinamicas.svg",
    title: "De la lista al resumen",
    note: "Si cambias los datos, la tabla dinámica no cambia sola: hay que actualizarla.",
    alt: "Dos versiones lado a lado, Tus datos, Tabla dinámica. Ana · Enero: 100. Luis · Enero: 80. Ana · Febrero: 120. Luis · Febrero: 60. Una fila por venta. Ana: 220. Luis: 140. Total general: 360. Filas: vendedor. Valores: suma de ventas",
  },
  "Gráficos simples": {
    src: "/material/excel-basico/graficos-simples.svg",
    title: "El mismo dato, leído de un vistazo",
    note: "Datos de ejemplo. Con pocos periodos, columnas; para ver una tendencia larga, líneas.",
    alt: "Gráfico, barras, Mes, Ventas en miles de pesos. Enero, Febrero, Marzo, Abril. Ventas: 120,95,160,180. El eje empieza en cero: la altura se puede comparar. Con una sola serie, la leyenda sobra.",
  },
};

export default imagenes;
