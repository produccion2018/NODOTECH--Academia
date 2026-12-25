import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué pregunta responde un gráfico": {
    uses: [
      ["El tablero del carro", "Cada indicador responde algo: velocidad, gasolina, temperatura."],
      ["Pedir un mapa", "Primero dices adónde vas; después sirve el mapa."],
      ["El marcador del partido", "Dos números bastan: no hace falta un gráfico."],
    ],
    think: [
      [
        "Te piden «un gráfico de ventas». ¿Qué preguntas antes de hacerlo?",
        "Quién lo va a leer y qué decisión va a tomar. Eso dice si necesita meses, productos o ciudades.",
      ],
      [
        "Vas a comunicar un solo número. ¿Tabla, gráfico o texto?",
        "Texto: escríbelo grande y con su contexto. Un gráfico de un solo dato no compara nada.",
      ],
    ],
  },
  "Barras, líneas, dispersión y cuándo usar cada uno": {
    uses: [
      ["Botellas llenas", "Se nota cuál tiene más por la altura: barras."],
      ["Tu peso en el año", "Lo que importa es el camino: una línea."],
      ["Estatura y talla de zapato", "Un punto por persona muestra si van juntas."],
    ],
    think: [
      [
        "Vas a comparar las ventas de ocho sucursales. ¿Qué eliges?",
        "Barras ordenadas de mayor a menor. Una línea sugeriría que una sucursal sigue a la otra.",
      ],
      [
        "En los meses con más helados hay más ahogados. ¿El helado es la causa?",
        "No. En los meses calurosos suben las dos cosas. Que se muevan juntas no prueba que una cause la otra.",
      ],
    ],
  },
  "Ejes, escalas y comparaciones justas": {
    uses: [
      ["Una foto desde abajo", "Cualquiera se ve más alto según el ángulo."],
      ["Dos ciudades", "La grande tiene más robos en total, pero quizá menos por habitante."],
      ["Diciembre contra enero", "No es justo comparar un mes de fiestas con uno normal."],
    ],
    think: [
      [
        "El desempleo pasó de 10 % a 12 %. ¿Subió 2 %?",
        "Subió 2 puntos. En proporción, creció 20 %. Son dos formas de decirlo y no se deben mezclar.",
      ],
      [
        "¿Es un error que una línea no empiece en cero?",
        "No siempre. La línea muestra el cambio. En las barras sí es un problema, porque comparamos su largo.",
      ],
    ],
  },
  "Color con propósito y accesible": {
    uses: [
      ["Una camiseta entre uniformes", "Un solo color distinto y todos miran ahí."],
      ["El mapa del clima", "De claro a oscuro se entiende de menos a más."],
      ["Un semáforo", "También se reconoce por la posición de la luz."],
    ],
    think: [
      [
        "Tu gráfico tiene diez barras de diez colores. ¿Qué mejorarías?",
        "Todas en gris y una en color: la que quieres que miren. Con diez colores no se destaca ninguna.",
      ],
      [
        "Marcaste lo bueno en verde y lo malo en rojo. ¿Quién puede no notarlo?",
        "Quien no distingue esos dos colores. Agrega un signo, una palabra o un azul y un naranja.",
      ],
    ],
  },
  "Títulos y etiquetas que explican": {
    uses: [
      ["El titular de un diario", "Te cuenta la noticia antes de leerla."],
      ["Una flecha en una foto", "«Aquí estoy yo» evita buscar entre todos."],
      ["La tapa de un frasco", "Sin la etiqueta no sabes si es azúcar o sal."],
    ],
    think: [
      [
        "«Ventas por mes» o «Las ventas caen desde junio». ¿Cuál es mejor título?",
        "El segundo, si es lo que muestran los datos. El primero dice qué hay; el segundo, qué ver.",
      ],
      [
        "Un gráfico dice 45. ¿Qué te falta para entenderlo?",
        "La unidad, la fecha y la fuente. 45 pueden ser personas, millones o porcentaje.",
      ],
    ],
  },
  "Indicadores clave": {
    uses: [
      ["Un chequeo médico", "Con pocos números se sabe si hay que mirar más."],
      ["La gasolina del carro", "Te dice cuándo parar."],
      ["Contar pasos", "Si solo importa el número, alguien sacude el celular."],
    ],
    think: [
      [
        "«Mejorar la atención». ¿Es un indicador?",
        "No, es un deseo. «Minutos hasta la primera respuesta» sí se puede medir y comparar.",
      ],
      [
        "Se premia responder rápido y llegan más reclamos. ¿Qué pasó?",
        "Se responde rápido y mal. Acompaña ese indicador con otro que cuide la calidad.",
      ],
    ],
  },
  "Un tablero en Power BI desde cero": {
    uses: [
      ["La cocina antes de servir", "Primero lavas y cortas; después emplatas."],
      ["Una vitrina", "Lo principal va arriba y a la vista."],
      ["Un control remoto", "Con un filtro cambias lo que muestra toda la página."],
    ],
    think: [
      [
        "¿Conviene limpiar los datos en Excel o en Power BI?",
        "En Power BI, si el archivo llega cada mes. Los pasos quedan guardados y se repiten solos.",
      ],
      [
        "¿Cuántos gráficos pondrías en una sola página?",
        "Los que ayuden a responder la pregunta, casi siempre pocos. Si alguno no cambia una decisión, sobra.",
      ],
    ],
  },
  "Contar la historia de los datos": {
    uses: [
      ["Un médico que explica", "Dice qué encontró, qué significa y qué sigue."],
      ["Un comentarista", "No lee el marcador: cuenta por qué va así."],
      ["Un ingrediente que falta", "Avisar qué no sabes también da confianza."],
    ],
    think: [
      [
        "«Bajaron las ventas porque no les gustó el empaque». ¿Qué es hecho y qué no?",
        "Que bajaron es un hecho. La razón es una interpretación: hay que mostrar en qué se apoya.",
      ],
      [
        "Tienes un minuto para presentar. ¿Con qué empiezas?",
        "Con la recomendación y el dato que la sostiene. El camino que hiciste queda para las preguntas.",
      ],
    ],
  },
};

export default rhythms;
