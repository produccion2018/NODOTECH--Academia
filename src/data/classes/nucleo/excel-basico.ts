import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Libro, hojas, celdas y rangos": {
    what: [
      "¿Qué son libro, hoja y celda?",
      "El libro es el archivo, la hoja es cada pestaña y la celda es el cruce de una columna y una fila.",
    ],
    how: [
      "¿Cómo se organiza una tabla?",
      "Pon un encabezado por columna",
      "Una fila por registro",
      "Sin filas vacías ni celdas combinadas",
      "Selecciona con el teclado",
    ],
    why: [
      "¿Por qué tanto orden?",
      "Porque ordenar, filtrar y calcular solo funcionan bien si Excel entiende dónde empieza y termina la tabla.",
    ],
  },
  "Formato de números, fechas y tablas": {
    what: [
      "¿Qué es el formato de una celda?",
      "Es cómo se muestra un valor, sin cambiar el valor que está guardado.",
    ],
    how: [
      "¿Cómo se aplica?",
      "Escribe el dato sin símbolos",
      "Elige número, moneda o fecha",
      "Convierte el rango en Tabla",
      "Valida lo que se puede escribir",
    ],
    why: [
      "¿Por qué no escribir el signo de pesos?",
      "Porque con un texto alrededor Excel puede dejar de ver un número, y entonces no lo suma.",
    ],
  },
  "Ordenar y filtrar": {
    what: [
      "¿Qué diferencia hay entre ordenar y filtrar?",
      "Ordenar cambia la posición de las filas. Filtrar esconde las que no cumplen, sin borrarlas.",
    ],
    how: [
      "¿Cómo se hace?",
      "Selecciona una celda de la tabla",
      "Ordena por uno o más niveles",
      "Activa los filtros",
      "Suma lo visible con `SUBTOTALES`",
    ],
    why: [
      "¿Por qué seleccionar la tabla completa?",
      "Porque si ordenas una sola columna, cada nombre queda junto al teléfono de otra persona.",
    ],
  },
  "Operaciones y referencias relativas y absolutas": {
    what: [
      "¿Qué es una fórmula?",
      "Es una operación que empieza con `=` y usa otras celdas para calcular.",
    ],
    how: [
      "¿Cómo se copia sin dañarla?",
      "Escribe la primera",
      "Decide qué celda no debe moverse",
      "Fíjala con `$`",
      "Arrastra y revisa la última",
    ],
    why: [
      "¿Por qué fijar una referencia?",
      "Porque al copiar, Excel mueve las celdas. El IVA está en una sola, y todas deben mirar ahí.",
    ],
  },
  "SUMA, PROMEDIO, CONTAR y SI": {
    what: [
      "¿Qué es una función?",
      "Es un cálculo que Excel ya trae con nombre: tú le das los datos y devuelve el resultado.",
    ],
    how: [
      "¿Cómo se usa?",
      "Escribe `=` y el nombre",
      "Abre paréntesis y elige el rango",
      "Agrega la condición si la pide",
      "Comprueba con un caso a mano",
    ],
    why: [
      "¿Por qué usarla en vez de sumar celdas?",
      "Porque si agregas filas dentro del rango, el total se actualiza solo y no olvidas ninguna.",
    ],
  },
  "BUSCARX para cruzar datos": {
    what: [
      "¿Qué hace BUSCARX?",
      "Busca un dato en una columna y trae el que está en la misma fila de otra.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Indica qué buscas",
      "Dónde buscarlo",
      "Qué columna traer",
      "Qué mostrar si no aparece",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque el precio se guarda en un solo lugar y las demás tablas lo consultan, sin copiarlo a mano.",
    ],
  },
  "Tablas dinámicas": {
    what: [
      "¿Qué es una tabla dinámica?",
      "Es un resumen que agrupa y calcula miles de filas sin escribir fórmulas.",
    ],
    how: [
      "¿Cómo se crea?",
      "Selecciona la tabla",
      "Lleva la categoría a Filas",
      "Lleva el número a Valores",
      "Actualiza cuando cambien los datos",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque cambias la pregunta arrastrando un campo: por barrio, por mes o por vendedor, en segundos.",
    ],
  },
  "Gráficos simples": {
    what: [
      "¿Qué hace un buen gráfico?",
      "Muestra una comparación o un cambio que en la tabla tardarías en ver.",
    ],
    how: [
      "¿Cómo se elige?",
      "Columnas para comparar",
      "Líneas para el tiempo",
      "Un título que diga el hallazgo",
      "Quita lo que no ayude",
    ],
    why: [
      "¿Por qué empezar el eje en cero?",
      "Porque en columnas comparamos alturas: si el eje empieza en 90, una diferencia mínima parece enorme.",
    ],
  },
};

export default cores;
