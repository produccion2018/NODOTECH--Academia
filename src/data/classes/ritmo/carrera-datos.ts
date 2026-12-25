import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué es un dato y qué puede responder": {
    uses: [
      ["38", "Solo es un número. «38 grados de fiebre» ya es información."],
      ["Una foto borrosa", "Hay imagen, pero no sirve para reconocer a nadie."],
      ["El recibo del mercado", "Dice qué compraste, no por qué."],
    ],
    think: [
      [
        "Tienes las ventas de cada día. ¿Puedes saber por qué bajaron el martes?",
        "No solo con eso. Sabes cuándo y cuánto. Para el porqué necesitas otros datos: clima, precios, horario.",
      ],
      [
        "La mitad de las edades está en blanco. ¿Calculas el promedio?",
        "Puedes, pero di que faltan la mitad. Quizá quienes no respondieron son distintos a los demás.",
      ],
    ],
  },
  "Limpiar datos en Excel": {
    uses: [
      ["Lavar la lechuga", "Nadie la sirve como llegó de la plaza."],
      ["Tres formas de decir Bogotá", "«bogota», «Bogotá D.C.» y «BOGOTÁ» son la misma."],
      ["Un cuaderno de cambios", "Anotas qué hiciste para poder repetirlo."],
    ],
    think: [
      [
        "Encuentras una edad de 230. ¿La corriges a 23?",
        "No adivines. Márcala, busca el dato original y, si no aparece, déjala vacía y anótalo.",
      ],
      [
        "Hay dos filas idénticas del mismo cliente y la misma fecha. ¿Borras una?",
        "Depende. Pudo comprar dos veces ese día. Mira el número de factura antes de decidir.",
      ],
    ],
  },
  "Power Query: limpiar una vez, repetir siempre": {
    uses: [
      ["Una receta grabada", "La siguiente vez solo cambias los ingredientes."],
      ["Una línea de lavado", "Cada carro pasa por los mismos pasos."],
      ["Doce carpetas en una", "Los archivos de cada mes quedan juntos."],
    ],
    think: [
      [
        "Cada mes borras las mismas columnas a mano. ¿Qué ganas con Power Query?",
        "Lo haces una vez y queda guardado como paso. El mes siguiente solo actualizas.",
      ],
      [
        "Este mes cambiaron el nombre de una columna y falló. ¿Se perdió todo?",
        "No. Busca el paso que la menciona y corrige el nombre. Los demás pasos siguen sirviendo.",
      ],
    ],
  },
  "Modelo y medidas en Power BI": {
    uses: [
      ["El sol y sus planetas", "Las ventas al centro; productos, fechas y clientes alrededor."],
      ["Un traductor de códigos", "La venta dice «P07» y la tabla de productos, «Café»."],
      ["Unas gafas de color", "El mismo total cambia según el filtro que tengas puesto."],
    ],
    think: [
      [
        "La medida «Total» muestra 100 arriba y 40 en la fila de Cali. ¿Está mal?",
        "No. En esa fila solo suma lo de Cali. La medida se calcula de nuevo en cada lugar.",
      ],
      [
        "Relacionas ventas y productos, y los totales salen inflados. ¿Qué revisas?",
        "Que cada producto aparezca una sola vez en su tabla. Si está repetido, sus ventas se cuentan de más.",
      ],
    ],
  },
  "Diseñar un dashboard que se use": {
    uses: [
      ["El tablero de un avión", "Lo urgente está frente al piloto."],
      ["Un cuarto de herramientas", "Lo que usas a diario queda a la mano."],
      ["Un control remoto con 60 botones", "Usas cinco."],
    ],
    think: [
      [
        "El tablero tiene 14 gráficos y nadie lo abre. ¿Qué preguntas?",
        "Qué decisión toma cada persona y cada cuánto. Deja lo que ayude con eso y quita el resto.",
      ],
      [
        "«Ventas: 48 millones». ¿Qué le agregas para que diga algo?",
        "La meta y el mes anterior. Con una comparación se sabe si hay que celebrar o actuar.",
      ],
    ],
  },
  "Analizar sin engañarse": {
    uses: [
      ["Un millonario en el bus", "El promedio de riqueza sube y nadie tiene un peso más."],
      ["Preguntar en un gimnasio", "Casi todos dirán que hacen ejercicio."],
      ["Cigüeñas y bebés", "Que dos cosas crezcan juntas no las hace causa."],
    ],
    think: [
      [
        "Sueldos en millones: 1, 1, 1, 1 y 16. ¿Cuál describe mejor al grupo, media o mediana?",
        "La mediana, que es 1. La media es 4 y nadie gana eso: la empuja un solo sueldo.",
      ],
      [
        "Los clientes que usan la aplicación compran más. ¿Ella causa las compras?",
        "No se sabe. Quizá la descargan los que ya compraban mucho. Haría falta una prueba con dos grupos.",
      ],
    ],
  },
  "Del análisis a la recomendación": {
    uses: [
      ["Un mecánico honesto", "Dice qué tiene el carro, qué haría y cuánto cuesta."],
      ["El pronóstico del clima", "«70 % de lluvia» ayuda más que «va a llover»."],
      ["Un abogado preparado", "Piensa las preguntas antes de que se las hagan."],
    ],
    think: [
      [
        "«Los datos son interesantes y hay que seguir analizando». ¿Es una recomendación?",
        "No. Di qué hacer, quién y cuándo, y qué resultado esperas ver.",
      ],
      [
        "Alguien pregunta algo que no puedes responder. ¿Qué dices?",
        "«No lo sé con estos datos; para saberlo necesitaría esto». Inventar te cuesta la confianza.",
      ],
    ],
  },
  "Variables y tipos de datos": {
    uses: [
      ["Un formulario médico", "El peso se mide, el tipo de sangre se escoge."],
      ["Talla S, M o L", "Tienen orden, pero no puedes restarlas."],
      ["El número de la camiseta", "Es un número y no sirve para sumar."],
    ],
    think: [
      [
        "¿El código postal es cuantitativo?",
        "No. Tiene cifras, pero es un nombre. El promedio de dos códigos postales no significa nada.",
      ],
      [
        "Una columna se llama «val2» y nadie recuerda qué es. ¿Qué faltó?",
        "Un diccionario de datos: nombre, significado, unidad y valores posibles de cada columna.",
      ],
    ],
  },
  "Archivos CSV sin sorpresas": {
    uses: [
      ["Una lista con comas", "Cada coma dice «aquí empieza otro dato»."],
      ["Una carta en otro alfabeto", "Si no usas el mismo, salen símbolos raros."],
      ["Un teléfono sin el cero", "Alguien creyó que era una cantidad."],
    ],
    think: [
      [
        "En lugar de «Bogotá» lees «BogotÃ¡». ¿Se dañó el archivo?",
        "No. Se abrió con otra codificación. Impórtalo de nuevo y escoge UTF-8.",
      ],
      [
        "¿En cuántas columnas queda la segunda fila?",
        'En tres, y el encabezado tiene dos: la coma del precio parte el dato. Debe ir entre comillas: `"4,5"`.',
        "producto,precio\ncafé,4,5",
      ],
    ],
  },
  "Python para datos: primeros pasos": {
    uses: [
      ["Una receta que se repite sola", "La escribes una vez y sirve para mil archivos."],
      ["Una lista de mercado", "En orden: una lista. Con nombre y precio: un diccionario."],
      ["Un ayudante incansable", "Revisa renglón por renglón sin distraerse."],
    ],
    think: [
      [
        "¿Qué muestra este código?",
        "Muestra 6000. Toma cada precio de la lista y lo va sumando al total.",
        "precios = [1000, 2000, 3000]\ntotal = 0\nfor precio in precios:\n    total += precio\nprint(total)",
      ],
      [
        "Python marca un error de espacios. ¿Qué revisas?",
        "El comienzo de cada línea. En Python, la sangría dice qué está dentro del ciclo o de la función.",
      ],
    ],
  },
  "Pandas: tablas con código": {
    uses: [
      ["Una hoja sin mouse", "Filtras y sumas escribiendo lo que quieres."],
      ["Mirar la olla", "`head` te muestra las primeras filas antes de seguir."],
      ["Separar la ropa", "Por color, y después cuentas cada montón."],
    ],
    think: [
      [
        "¿Qué filas quedan?",
        "Solo las de Cali. La condición revisa cada fila y conserva las que la cumplen.",
        'cali = ventas[ventas["ciudad"] == "Cali"]',
      ],
      [
        "Sumas la columna «precio» y sale un texto larguísimo. ¿Qué pasó?",
        "Llegó como texto y se pegó en lugar de sumar. Conviértela a número antes de calcular.",
      ],
    ],
  },
};

export default rhythms;
