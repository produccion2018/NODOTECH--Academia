import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué es un dato y qué puede responder": {
    what: [
      "¿Qué es un dato?",
      "Es un valor registrado, como 23 o «Bosque». Se vuelve información cuando responde una pregunta.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Escribe la pregunta",
      "Identifica qué datos la responden",
      "Clasifica cada variable",
      "Revisa si son confiables",
    ],
    why: [
      "¿Por qué empezar por la pregunta?",
      "Porque con datos se puede calcular cualquier cosa, y sin pregunta terminas con cifras que nadie usa.",
    ],
  },
  "Limpiar datos en Excel": {
    what: [
      "¿Qué es limpiar datos?",
      "Es corregir espacios, duplicados, fechas y categorías mal escritas para poder contar bien.",
    ],
    how: [
      "¿Cómo se limpia en Excel?",
      "Guarda una copia intacta",
      "Diagnostica antes de tocar",
      "Corrige en columnas nuevas",
      "Anota cada cambio",
    ],
    why: [
      "¿Por qué se hace antes de analizar?",
      "Porque para Excel «Cartagena» y «cartagena » son dos ciudades, y tu total saldría repartido.",
    ],
  },
  "Power Query: limpiar una vez, repetir siempre": {
    what: [
      "¿Qué es Power Query?",
      "Es la herramienta de Excel y Power BI que guarda los pasos de limpieza para repetirlos con datos nuevos.",
    ],
    how: [
      "¿Cómo se usa?",
      "Conecta el archivo",
      "Aplica las transformaciones",
      "Revisa la lista de pasos",
      "Actualiza cuando lleguen datos",
    ],
    why: [
      "¿Por qué no limpiar a mano?",
      "Porque el archivo del mes que viene trae los mismos errores. Aquí limpias una vez y después solo actualizas.",
    ],
  },
  "Modelo y medidas en Power BI": {
    what: [
      "¿Qué es una medida?",
      "Es un cálculo que Power BI resuelve según los filtros que estén activos en ese momento.",
    ],
    how: [
      "¿Cómo se arma el modelo?",
      "Separa hechos y dimensiones",
      "Relaciónalos por su clave",
      "Escribe la medida en DAX",
      "Compruébala con un filtro",
    ],
    why: [
      "¿Por qué usar un modelo en estrella?",
      "Porque cada dato vive en un solo lugar, las relaciones son claras y las medidas dan resultados correctos.",
    ],
  },
  "Diseñar un dashboard que se use": {
    what: [
      "¿Qué es un dashboard?",
      "Es una pantalla que reúne los pocos datos que alguien necesita para tomar una decisión.",
    ],
    how: [
      "¿Cómo se diseña?",
      "Pregunta qué decisión apoya",
      "Pon lo principal arriba",
      "Agrega meta o comparación",
      "Pruébalo con quien lo va a usar",
    ],
    why: [
      "¿Por qué menos es mejor?",
      "Porque con veinte gráficos la persona no sabe dónde mirar y vuelve a pedir el dato por mensaje.",
    ],
  },
  "Analizar sin engañarse": {
    what: [
      "¿Qué puede engañarte en un análisis?",
      "Un promedio con valores extremos, una comparación injusta o dos cosas que cambian juntas sin que una cause la otra.",
    ],
    how: [
      "¿Cómo se evita?",
      "Mira media y mediana",
      "Compara grupos parecidos",
      "Busca otra explicación",
      "Anota qué datos faltan",
    ],
    why: [
      "¿Por qué dudar de tu resultado?",
      "Porque el error que confirma lo que querías creer es justo el que nadie revisa.",
    ],
  },
  "Del análisis a la recomendación": {
    what: [
      "¿Qué es una recomendación?",
      "Es decir qué hacer, a partir de un hallazgo y de los límites que tiene.",
    ],
    how: [
      "¿Cómo se construye?",
      "Resume el hallazgo en una frase",
      "Muestra la evidencia",
      "Di qué tan seguro estás",
      "Propón una acción con responsable",
    ],
    why: [
      "¿Por qué no basta mostrar el gráfico?",
      "Porque quien decide necesita saber qué cambia mañana. Si no lo dices tú, cada quien entiende algo distinto.",
    ],
  },
  "Variables y tipos de datos": {
    what: [
      "¿Qué es una variable en un análisis?",
      "Es una característica que cambia de un caso a otro, como el barrio, la edad o el valor de la compra.",
    ],
    how: [
      "¿Cómo se clasifica?",
      "Pregunta si es categoría o número",
      "Si es categoría, mira si tiene orden",
      "Si es número, mira si se cuenta o se mide",
      "Anótala en el diccionario",
    ],
    why: [
      "¿Por qué clasificarla?",
      "Porque el tipo decide qué puedes calcular: un teléfono es un número y promediarlo no significa nada.",
    ],
  },
  "Archivos CSV sin sorpresas": {
    what: [
      "¿Qué es un archivo CSV?",
      "Es una tabla guardada como texto, con un separador entre columnas y una línea por fila.",
    ],
    how: [
      "¿Cómo se abre sin dañarlo?",
      "Impórtalo, no lo abras con doble clic",
      "Elige separador y UTF-8",
      "Marca como texto los códigos",
      "Compara el número de filas",
    ],
    why: [
      "¿Por qué se usa tanto?",
      "Porque casi todos los programas lo leen. Su punto débil es que no dice de qué tipo es cada columna.",
    ],
  },
  "Python para datos: primeros pasos": {
    what: [
      "¿Qué es Python?",
      "Es un lenguaje de programación fácil de leer, muy usado para trabajar con datos.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Guarda valores en variables",
      "Agrúpalos en listas y diccionarios",
      "Recórrelos con `for`",
      "Reúne los pasos en una función",
    ],
    why: [
      "¿Por qué usarlo si ya hay Excel?",
      "Porque repite el mismo proceso con miles de filas o con cien archivos, y deja escrito cada paso.",
    ],
  },
  "Pandas: tablas con código": {
    what: [
      "¿Qué es Pandas?",
      "Es una biblioteca de Python que maneja tablas completas con pocas instrucciones.",
    ],
    how: [
      "¿Cómo se trabaja una tabla?",
      "Cárgala con `read_csv`",
      "Revísala con `head` e `info`",
      "Filtra y corrige",
      "Resume con `groupby`",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque una pregunta como «ventas por barrio» se responde en una línea que puedes volver a ejecutar mañana.",
    ],
  },
};

export default cores;
