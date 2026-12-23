// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-datos.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué es un dato y qué puede responder": {
    src: "/material/carrera-datos/que-es-un-dato-y-que-puede-responder.svg",
    title: "Datos, variables y metadatos",
    note: "Datos de ejemplo. Antes de analizar, pregunta quién tomó el dato, cuándo y cómo.",
    alt: "Hoja de cálculo, Una fila es una venta. fecha, ciudad, total, estrato. 02/03, Cartagena, 45000, 2. 02/03, Turbaco, 18000, 1. 03/03, Cartagena, 30000, 3. Lo dorado es un dato. Cada columna es una variable. «Total está en pesos, con IVA» es un metadato: explica los datos. Responde cuánto se vendió. No responde por qué.",
  },
  "Limpiar datos en Excel": {
    src: "/material/carrera-datos/limpiar-datos-en-excel.svg",
    title: "Encuentra los cuatro problemas",
    note: "Trabaja sobre una copia y anota cada cambio en la bitácora.",
    alt: "Hoja de cálculo, Antes de limpiar. id, ciudad, total. 1, Cartagena, 45000. 2, cartagena␣, 18000. 3, Turbaco, 1800000. 1, Cartagena, 45000. 4, (vacío), 22000. Espacio y minúscula: para Excel es otra ciudad. Un total cien veces mayor: ¿error o venta grande? Averigua antes de borrar. El id 1 está dos veces: es un duplicado.",
  },
  "Power Query: limpiar una vez, repetir siempre": {
    src: "/material/carrera-datos/power-query-limpiar-una-vez-repetir-siempre.svg",
    title: "Una receta que se repite sola",
    note: "El próximo mes cambias el archivo, presionas Actualizar y listo.",
    alt: "Pantalla comentada, Pasos aplicados. 1. Origen: carpeta «Ventas»: Anexar: une los archivos de cada mes. 2. Quitar filas vacías. 3. Recortar espacios en ciudad. 4. Anular dinamización de los meses: De 12 columnas a 2: mes y valor. Actualizar: Repite todos los pasos",
  },
  "Modelo y medidas en Power BI": {
    src: "/material/carrera-datos/modelo-y-medidas-en-power-bi.svg",
    title: "Un modelo en estrella",
    note: "La medida se calcula de nuevo en cada celda, según el filtro que haya.",
    alt: "Esquema de conexiones. Clientes lleva a Ventas: tabla de hechos (filtra). Productos lleva a Ventas: tabla de hechos (filtra). Calendario lleva a Ventas: tabla de hechos (filtra)",
  },
  "Diseñar un dashboard que se use": {
    src: "/material/carrera-datos/disenar-un-dashboard-que-se-use.svg",
    title: "Lo importante, arriba a la izquierda",
    note: "Datos de ejemplo. Pregunta qué decisión toma la persona y borra lo que no ayude.",
    alt: "Pantalla comentada, Tablero de despachos. 91 % a tiempo: La respuesta principal, primero. Meta: 95 %: Umbral: se sabe si está bien o mal. Cartagena 96 %: 96: El detalle que explica el total. Turbaco 78 % 78. Actualizado hoy a las 7 a. m.: Dice qué tan fresco es",
  },
  "Analizar sin engañarse": {
    src: "/material/carrera-datos/analizar-sin-enganarse.svg",
    title: "El promedio puede engañar",
    note: "Datos de ejemplo. Con un valor muy distinto, mira la mediana.",
    alt: "Gráfico, barras, Empleado, Salario, en millones de pesos. Ana, Luis, Marta, Iván, Gerente. Salario: 1.5,1.6,1.8,2,13.1. Promedio: 4 millones. Nadie gana cerca de eso. Mediana: 1,8 millones. Es el valor del medio y describe mejor al grupo.",
  },
  "Del análisis a la recomendación": {
    src: "/material/carrera-datos/del-analisis-a-la-recomendacion.svg",
    title: "De lo que viste a lo que propones",
    note: "Guarda los pasos: otra persona debe llegar al mismo resultado.",
    alt: "Documento comentado, UNA PÁGINA PARA DECIDIR. Hallazgo: Turbaco entrega tarde 22 de cada 100 pedidos: Lo que muestran los datos. Supuesto: El tráfico no cambia en los próximos dos meses: Lo que das por cierto. Recomendación: Sumar una ruta a las 2 p. m.: Una acción concreta. Se sabrá: Si baja de 10 en 30 días: Cómo comprobarlo",
  },
  "Variables y tipos de datos": {
    src: "/material/carrera-datos/variables-y-tipos-de-datos.svg",
    title: "Pregunta si tiene sentido promediarla",
    note: "Un número de teléfono parece cuantitativo, pero nadie promedia teléfonos.",
    alt: "Árbol, ¿Qué tipo de variable es? variable. cualitativa: Dice de qué clase es. ciudad: Sin orden. talla S, M, L: Con orden. cuantitativa: Dice cuánto. hijos: Se cuenta: 0, 1, 2. peso: Se mide: 62,4 kg",
  },
  "Archivos CSV sin sorpresas": {
    src: "/material/carrera-datos/archivos-csv-sin-sorpresas.svg",
    title: "Un archivo de texto con reglas",
    note: "Si ves «PÃ©rez», el archivo es UTF-8 y se abrió con otra codificación.",
    alt: 'Código comentado, clientes.csv. nombre;ciudad;nota: Primera fila: los títulos. Ana Pérez;Cartagena;4.5: Separador: punto y coma. "Ruiz; Luis";Turbaco;3.8: Comillas: ese ; es parte del dato. Marta Díaz;;4.1: Dos seguidos: ciudad vacía',
  },
  "Python para datos: primeros pasos": {
    src: "/material/carrera-datos/python-para-datos-primeros-pasos.svg",
    title: "Cuatro líneas que ya analizan",
    note: "En Python la sangría no es adorno: dice qué está dentro del ciclo.",
    alt: 'Código comentado, cuaderno.ipynb. ventas = [120, 95, 160]: Lista de números. precio = {"pan": 1500, "queso": 9000}: Diccionario: nombre y valor. for v in ventas: if v > 100:: La sangría manda. print(v): Imprime 120 y 160. print(sum(ventas) / len(ventas)): 125.0: el promedio',
  },
  "Pandas: tablas con código": {
    src: "/material/carrera-datos/pandas-tablas-con-codigo.svg",
    title: "De la tabla al resumen",
    note: "Mira siempre las primeras filas antes de calcular.",
    alt: 'Código comentado, ventas.py. import pandas as pd. df = pd.read_csv("ventas.csv"): DataFrame: una tabla. df.head(): Las primeras cinco filas. df["total"].isna().sum(): Cuántos valores faltan. df.groupby("ciudad")["total"].sum(): Suma por ciudad',
  },
};

export default imagenes;
