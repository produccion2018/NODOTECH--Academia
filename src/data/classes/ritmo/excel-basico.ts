import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Libro, hojas, celdas y rangos": {
    uses: [
      ["Un cuaderno", "El libro es el cuaderno y cada hoja es una página."],
      ["Batalla naval", "Una letra y un número señalan un solo lugar: B3."],
      ["Los puestos de un bus", "«De la fila 2 a la 5» es un rango."],
    ],
    think: [
      ["¿Cuántas celdas hay en el rango A1:B3?", "Seis: dos columnas por tres filas."],
      [
        "Tienes nombre y teléfono en la misma celda. ¿Qué problema vas a tener?",
        "No podrás ordenar ni buscar por teléfono. Un dato por columna y una persona por fila.",
      ],
    ],
  },
  "Formato de números, fechas y tablas": {
    uses: [
      ["Un disfraz", "Cambia cómo se ve la persona, no quién es."],
      ["Un calendario numerado", "Excel cuenta los días para poder restar fechas."],
      ["Una lista cerrada", "Solo puedes elegir entre las opciones que hay."],
    ],
    think: [
      [
        "Una celda muestra 5 y por dentro vale 4,8. ¿Con cuál calcula Excel?",
        "Con 4,8. El formato cambia lo que ves, no el valor guardado.",
      ],
      [
        "Escribes una fecha y queda pegada a la izquierda de la celda. ¿Qué te indica?",
        "Que Excel la tomó como texto. Con texto no puedes restar días ni agrupar por mes.",
      ],
    ],
  },
  "Ordenar y filtrar": {
    uses: [
      ["Una fila por estatura", "Todos siguen ahí; cambia el orden."],
      ["Un colador", "Deja a la vista lo que te interesa y aparta lo demás."],
      ["Mirar por una ventana", "Lo que no ves no desapareció."],
    ],
    think: [
      [
        "Filtras por «Cartagena» y las demás filas no están. ¿Se borraron?",
        "No. Están ocultas. Al quitar el filtro vuelven a aparecer.",
      ],
      [
        "Ordenaste solo la columna de precios. ¿Qué pasó con los productos?",
        "Quedaron con precios que no son suyos. Deshaz y ordena la tabla completa.",
      ],
    ],
  },
  "Operaciones y referencias relativas y absolutas": {
    uses: [
      ["Una dirección relativa", "«La casa de al lado» cambia según dónde estés."],
      ["Una dirección fija", "«Calle 10 número 5» es la misma desde cualquier lugar."],
      ["Una receta para más personas", "La cuenta se repite; cambian las cantidades."],
    ],
    think: [
      [
        "En C2 escribes `=A2*B2` y copias a C3. ¿Qué queda en C3?",
        "`=A3*B3`. Al bajar una fila, las dos referencias bajan con ella.",
      ],
      [
        "El IVA está en F1 y al copiar la fórmula da cero. ¿Qué falta?",
        "Fijar la celda con `$F$1`. Sin los signos, la referencia baja y apunta a celdas vacías.",
      ],
    ],
  },
  "SUMA, PROMEDIO, CONTAR y SI": {
    uses: [
      ["La cuenta del mercado", "Sumas todo sin escribir cada precio."],
      ["El promedio del colegio", "Una nota baja mueve el resultado."],
      ["Un portero", "Si tienes boleta, pasas. Si no, esperas."],
    ],
    think: [
      [
        '¿Qué muestra `=SI(8>=6;"Aprobó";"Repite")`?',
        "Muestra «Aprobó», porque la condición se cumple. Si tu Excel usa comas, cambia los puntos y comas.",
      ],
      [
        "Una columna tiene 10 nombres y `CONTAR` da 0. ¿Está dañada?",
        "No. `CONTAR` cuenta solo números. Para contar celdas con algo escrito usa `CONTARA`.",
      ],
    ],
  },
  "BUSCARX para cruzar datos": {
    uses: [
      ["Un directorio", "Buscas el nombre y lees el teléfono de al lado."],
      ["El precio en la caja", "El código del producto trae su nombre y su valor."],
      ["Guardar un abrigo", "Con el número de la ficha te devuelven el tuyo."],
    ],
    think: [
      [
        "`BUSCARX` no encuentra «Ana », pero la ves en la tabla. ¿Qué pasa?",
        "Hay un espacio al final. Para Excel son dos textos distintos. Límpialos con `ESPACIOS`.",
      ],
      [
        "Dos clientes se llaman igual. ¿Buscas por nombre?",
        "Mejor no: `BUSCARX` trae el primero que encuentra. Usa un dato que no se repita, como un código.",
      ],
    ],
  },
  "Tablas dinámicas": {
    uses: [
      ["Ordenar monedas", "Las agrupas por valor y cuentas cada montón."],
      ["Un resumen del mes", "De cien ventas sacas cinco renglones que dicen algo."],
      ["Girar una foto", "Los mismos datos, vistos desde otro lado."],
    ],
    think: [
      [
        "Quieres el total vendido por ciudad. ¿Qué va en filas y qué en valores?",
        "Ciudad en filas y venta en valores. Excel hace una fila por ciudad y suma sus ventas.",
      ],
      [
        "Agregaste ventas nuevas y el resumen no cambió. ¿Qué haces?",
        "Actualizar. La tabla dinámica no se recalcula sola. Revisa también que el rango incluya las filas nuevas.",
      ],
    ],
  },
  "Gráficos simples": {
    uses: [
      ["Comparar estaturas", "Una barra más alta se entiende sin leer números."],
      ["La fiebre de un paciente", "Una línea muestra si sube o baja con las horas."],
      ["Un letrero en la calle", "Si tiene demasiado texto, nadie alcanza a leerlo."],
    ],
    think: [
      [
        "Quieres mostrar las ventas mes a mes durante un año. ¿Barras o torta?",
        "Barras, o una línea. La torta muestra partes de un total, no lo que cambia en el tiempo.",
      ],
      [
        "El eje empieza en 95 y una barra parece el doble de otra. ¿Qué haces?",
        "Empezar en cero. Con barras, el tamaño es el mensaje, y así exageraba la diferencia.",
      ],
    ],
  },
};

export default rhythms;
