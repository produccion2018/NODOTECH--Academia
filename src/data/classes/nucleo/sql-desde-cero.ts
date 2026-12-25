import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Tablas, filas, columnas y claves": {
    what: [
      "¿Qué es una base de datos relacional?",
      "Es un conjunto de tablas conectadas entre sí por claves.",
    ],
    how: [
      "¿Cómo se organiza?",
      "Una tabla por cada cosa",
      "Una fila por registro",
      "Una clave primaria que no se repite",
      "Una clave foránea para unirlas",
    ],
    why: [
      "¿Por qué no usar una sola hoja?",
      "Porque repetirías el teléfono del cliente en cada compra, y al cambiarlo quedarían copias viejas.",
    ],
  },
  "Preparar el entorno y cargar datos de práctica": {
    what: [
      "¿Qué es SQLite?",
      "Es una base de datos completa que vive en un solo archivo, sin instalar un servidor.",
    ],
    how: [
      "¿Cómo se prepara la práctica?",
      "Instala DB Browser",
      "Ejecuta el script que crea las tablas",
      "Carga los datos",
      "Cuenta las filas para comprobar",
    ],
    why: [
      "¿Por qué poner reglas en las tablas?",
      "Porque `NOT NULL` y `CHECK` rechazan el dato malo al entrar, y no cuando ya dañó un informe.",
    ],
  },
  "SELECT y WHERE": {
    what: [
      "¿Qué es una consulta?",
      "Es una pregunta que le haces a la base. `SELECT` dice qué columnas y `WHERE` qué filas.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Elige las columnas en `SELECT`",
      "Di la tabla en `FROM`",
      "Filtra con `WHERE`",
      "Usa paréntesis si mezclas AND y OR",
    ],
    why: [
      "¿Por qué no pedir todo con asterisco?",
      "Porque traes datos que no necesitas, y la respuesta se vuelve más lenta y difícil de leer.",
    ],
  },
  "ORDER BY y LIMIT": {
    what: [
      "¿Qué hace ORDER BY?",
      "Ordena el resultado. Sin él, la base puede devolver las filas en cualquier orden.",
    ],
    how: [
      "¿Cómo se piden los tres mayores?",
      "Ordena con `ORDER BY`",
      "Agrega `DESC`",
      "Limita con `LIMIT 3`",
      "Define cómo se rompe un empate",
    ],
    why: [
      "¿Por qué pensar en el empate?",
      "Porque si el tercero y el cuarto tienen el mismo valor, uno desaparece sin que nadie lo sepa.",
    ],
  },
  "Funciones de agregación y GROUP BY": {
    what: [
      "¿Qué hace GROUP BY?",
      "Junta las filas que comparten un valor y calcula un resultado para cada grupo.",
    ],
    how: [
      "¿Cómo se usa?",
      "Filtra filas con `WHERE`",
      "Agrupa por la columna",
      "Calcula con `SUM` o `COUNT`",
      "Filtra grupos con `HAVING`",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque convierte miles de ventas en la respuesta que buscas: cuánto vendió cada barrio.",
    ],
  },
  "JOIN entre tablas": {
    what: ["¿Qué es un JOIN?", "Es unir filas de dos tablas que comparten una clave."],
    how: [
      "¿Cómo se escribe?",
      "Elige la tabla principal",
      "Une la otra con `JOIN`",
      "Di la clave en `ON`",
      "Usa `LEFT JOIN` para no perder filas",
    ],
    why: [
      "¿Por qué revisar cuántas filas salen?",
      "Porque una unión mal hecha repite registros, y tus totales crecen sin que haya un error a la vista.",
    ],
  },
  "INSERT, UPDATE y DELETE con cuidado": {
    what: [
      "¿Cómo se cambian los datos?",
      "`INSERT` agrega, `UPDATE` corrige y `DELETE` borra. Los tres cambian la base de verdad.",
    ],
    how: [
      "¿Cómo se hace sin susto?",
      "Prueba el filtro con `SELECT`",
      "Abre una transacción",
      "Haz el cambio y cuenta las filas",
      "Confirma o deshaz",
    ],
    why: [
      "¿Por qué tanto cuidado?",
      "Porque un `UPDATE` sin `WHERE` cambia todas las filas de la tabla, y la base no te pregunta.",
    ],
  },
  "Buenas prácticas y errores frecuentes": {
    what: [
      "¿Qué es una buena consulta?",
      "Es la que da el resultado correcto y otra persona entiende al leerla.",
    ],
    how: [
      "¿Cómo se construye?",
      "Escríbela por pasos con `WITH`",
      "Da nombres claros",
      "Comenta la regla del negocio",
      "Comprueba con un caso conocido",
    ],
    why: [
      "¿Por qué comprobar si no dio error?",
      "Porque SQL no avisa si preguntaste mal: responde bien una pregunta que no era la tuya.",
    ],
  },
};

export default cores;
