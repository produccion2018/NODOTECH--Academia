import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Tablas, filas, columnas y claves": {
    uses: [
      ["Un archivador", "Cada cajón guarda un solo tipo de ficha."],
      ["Tu número de documento", "Hay muchas personas con tu nombre, pero un solo número."],
      ["Una factura", "Guarda el código del cliente, no toda su vida."],
    ],
    think: [
      [
        "Un cliente cambia de teléfono y lo tienes escrito en 40 pedidos. ¿Cómo lo evitas?",
        "Guarda el teléfono una sola vez en la tabla de clientes. Cada pedido solo guarda la clave de ese cliente.",
      ],
      [
        "¿Sirve el nombre como clave primaria de los clientes?",
        "No, porque puede repetirse o cambiar. Una clave identifica a uno solo y se mantiene igual.",
      ],
    ],
  },
  "Preparar el entorno y cargar datos de práctica": {
    uses: [
      ["Montar una cocina", "Preparas la estufa y los ingredientes antes de cocinar."],
      ["Un formulario estricto", "No te deja seguir si falta un dato obligatorio."],
      ["Contar al recibir", "Pediste 20 cajas: verificas que llegaron 20."],
    ],
    think: [
      [
        "¿Qué pasa al guardar un producto con precio -500?",
        "La base lo rechaza, porque no cumple la regla `CHECK`. El error se detiene antes de entrar.",
        "CREATE TABLE productos (\n  nombre TEXT NOT NULL,\n  precio INTEGER CHECK (precio > 0)\n);",
      ],
      [
        "Terminaste de cargar los datos. ¿Cómo sabes que están completos?",
        "Cuenta las filas de cada tabla y compáralas con las que esperabas. Que no salga error no basta.",
      ],
    ],
  },
  "SELECT y WHERE": {
    uses: [
      ["Un mesero", "Le dices qué quieres y cuál mesa eres."],
      ["Buscar un apartamento", "Dos cuartos y menos de cierto precio."],
      ["Una lista de invitados", "Entran solo los que cumplen la condición."],
    ],
    think: [
      [
        "¿Qué productos aparecen?",
        "Los que cuestan menos de 5000. Uno de 5000 exactos queda por fuera, porque < no lo incluye.",
        "SELECT nombre\nFROM productos\nWHERE precio < 5000;",
      ],
      [
        "Quieres los clientes sin correo y `correo = NULL` no trae nada. ¿Qué escribes?",
        "`correo IS NULL`. Un dato vacío no es igual a nada, ni siquiera a otro vacío.",
      ],
    ],
  },
  "ORDER BY y LIMIT": {
    uses: [
      ["Un podio", "Ordenas por tiempo y miras los tres primeros."],
      ["La lista del colegio", "Por apellido y, si coincide, por nombre."],
      ["Páginas de resultados", "Primero ves diez y después los diez siguientes."],
    ],
    think: [
      [
        "¿Qué responde esta consulta?",
        "Los dos productos más caros. `DESC` ordena de mayor a menor y `LIMIT` se queda con dos.",
        "SELECT nombre, precio\nFROM productos\nORDER BY precio DESC\nLIMIT 2;",
      ],
      [
        "Hay tres productos con el mismo precio en el segundo lugar. ¿Qué hace `LIMIT 2`?",
        "Trae solo uno de los tres y no avisa. Agrega otra columna al orden para decidir cuál va primero.",
      ],
    ],
  },
  "Funciones de agregación y GROUP BY": {
    uses: [
      ["El cierre de caja", "De todas las ventas del día sale un solo total."],
      ["Votos por mesa", "Se cuentan por separado y queda un renglón por mesa."],
      ["Grupos con mínimo", "Solo abren los cursos con diez o más inscritos."],
    ],
    think: [
      [
        "Hay ventas en Cali, Cali y Pasto. ¿Cuántas filas devuelve?",
        "Dos: una para Cali y otra para Pasto. `GROUP BY` deja una fila por cada valor distinto.",
        "SELECT ciudad, COUNT(*)\nFROM ventas\nGROUP BY ciudad;",
      ],
      [
        "Quieres solo las ciudades con más de 10 ventas. ¿`WHERE` o `HAVING`?",
        "`HAVING`, porque el conteo existe después de agrupar. `WHERE` filtra las filas antes.",
      ],
    ],
  },
  "JOIN entre tablas": {
    uses: [
      ["Unir dos listas", "En una está el pedido y en la otra, el nombre del cliente."],
      ["Pares de medias", "Unas encuentran su pareja y otras quedan solas."],
      ["Tu carné y tu ficha", "El mismo código une los dos documentos."],
    ],
    think: [
      [
        "Un cliente nunca ha comprado. ¿Aparece aquí?",
        "No. `JOIN` trae solo los que tienen pareja. Con `LEFT JOIN` aparecería, con el pedido vacío.",
        "SELECT clientes.nombre, pedidos.fecha\nFROM clientes\nJOIN pedidos ON pedidos.cliente_id = clientes.id;",
      ],
      [
        "Uniste dos tablas de 10 filas y salieron 100. ¿Qué faltó?",
        "La condición de unión. Sin `ON`, cada fila se combinó con todas las de la otra tabla.",
      ],
    ],
  },
  "INSERT, UPDATE y DELETE con cuidado": {
    uses: [
      ["Escribir con marcador", "Antes de tachar, miras bien el renglón."],
      ["Un borrador", "Pruebas el cambio y después decides si queda."],
      ["Archivar una carpeta", "La sacas de la vista sin destruirla."],
    ],
    think: [
      [
        "¿Cuántos precios cambia esta instrucción?",
        "Todos los de la tabla, porque no tiene `WHERE`. Escribe primero un `SELECT` con la misma condición.",
        "UPDATE productos\nSET precio = 9000;",
      ],
      [
        "Un cliente se retira. ¿Lo borras o lo marcas como inactivo?",
        "Márcalo. Si lo borras, sus compras anteriores quedan sin dueño y tus informes ya no cuadran.",
      ],
    ],
  },
  "Buenas prácticas y errores frecuentes": {
    uses: [
      ["Letra clara", "Mañana la lee otra persona, o tú mismo."],
      ["Una cuenta por partes", "Es más fácil encontrar el error en un paso corto."],
      ["El índice de un libro", "Llegas al tema sin pasar todas las páginas."],
    ],
    think: [
      [
        "El promedio de edad da 212. ¿Es un error de SQL?",
        "La consulta puede estar bien y el dato, mal. Mira el valor más alto y el más bajo antes de creerle al resultado.",
      ],
      [
        "Un programa arma la consulta pegando lo que escribe la persona. ¿Qué riesgo hay?",
        "Que alguien escriba SQL en ese campo y lo ejecute. Se evita con parámetros, que tratan todo como dato.",
      ],
    ],
  },
};

export default rhythms;
