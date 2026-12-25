import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué pregunta responde un gráfico": {
    what: [
      "¿Para qué sirve un gráfico?",
      "Para responder una pregunta que en una tabla tardarías en contestar.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Escribe la pregunta",
      "Piensa quién va a leer",
      "Define qué va a decidir",
      "Elige tabla o gráfico",
    ],
    why: [
      "¿Por qué no graficar todo?",
      "Porque un gráfico sin pregunta adorna. El lector lo mira, no entiende qué hacer y pasa de largo.",
    ],
  },
  "Barras, líneas, dispersión y cuándo usar cada uno": {
    what: [
      "¿Qué tipo de gráfico conviene?",
      "El que hace fácil la comparación que buscas: barras para categorías, líneas para el tiempo.",
    ],
    how: [
      "¿Cómo se elige?",
      "Comparar grupos: barras",
      "Ver un cambio: líneas",
      "Relacionar dos números: dispersión",
      "Ver cómo se reparte: histograma",
    ],
    why: [
      "¿Por qué no usar tortas para todo?",
      "Porque el ojo compara mejor largos que ángulos: dos tajadas parecidas no se distinguen.",
    ],
  },
  "Ejes, escalas y comparaciones justas": {
    what: [
      "¿Qué es una comparación justa?",
      "Es la que mide a todos con la misma regla: misma escala, mismo periodo y tamaño comparable.",
    ],
    how: [
      "¿Cómo se logra?",
      "Empieza las barras en cero",
      "Usa tasas si los grupos son distintos",
      "Compara periodos iguales",
      "Distingue porcentaje y punto",
    ],
    why: [
      "¿Por qué usar tasas?",
      "Porque en un barrio grande siempre hay más casos. La tasa dice si hay más de lo esperado.",
    ],
  },
  "Color con propósito y accesible": {
    what: [
      "¿Para qué sirve el color?",
      "Para señalar algo: un orden, un grupo o el dato que importa.",
    ],
    how: [
      "¿Cómo se usa?",
      "Deja todo en gris",
      "Resalta un solo dato",
      "Elige la paleta según el dato",
      "Compruébala para daltonismo",
    ],
    why: [
      "¿Por qué usar pocos?",
      "Porque si todo tiene color, nada resalta, y la persona gasta el tiempo leyendo la leyenda.",
    ],
  },
  "Títulos y etiquetas que explican": {
    what: [
      "¿Qué es un título de conclusión?",
      "Es el que dice el hallazgo, no solo el tema: «Las ventas cayeron en marzo» y no «Ventas».",
    ],
    how: [
      "¿Cómo se rotula?",
      "Escribe el hallazgo arriba",
      "Pon el nombre junto a cada línea",
      "Anota lo que explica el cambio",
      "Cita unidad y fuente",
    ],
    why: [
      "¿Por qué tanto texto?",
      "Porque el gráfico viaja solo: lo reenvían sin ti, y debe entenderse igual.",
    ],
  },
  "Indicadores clave": {
    what: [
      "¿Qué es un indicador clave?",
      "Es la métrica que dice si vas camino a tu objetivo. Las demás ayudan a explicarla.",
    ],
    how: [
      "¿Cómo se define?",
      "Parte del objetivo",
      "Escribe la fórmula",
      "Ponle meta y comparación",
      "Nombra a un responsable",
    ],
    why: [
      "¿Por qué cuidar los efectos?",
      "Porque la gente trabaja para el número. Si solo mides rapidez, puede bajar la calidad.",
    ],
  },
  "Un tablero en Power BI desde cero": {
    what: [
      "¿Qué es Power BI?",
      "Es un programa de Microsoft que conecta tus datos y los muestra en un tablero interactivo.",
    ],
    how: [
      "¿Cómo se arma un tablero?",
      "Importa los datos",
      "Límpialos en Power Query",
      "Crea las medidas",
      "Diseña y compara con la tabla",
    ],
    why: [
      "¿Por qué verificar al final?",
      "Porque un tablero bonito con un total equivocado hace más daño que no tenerlo.",
    ],
  },
  "Contar la historia de los datos": {
    what: [
      "¿Qué es contar una historia con datos?",
      "Es ordenar los hallazgos para que se entienda qué pasó, por qué importa y qué hacer.",
    ],
    how: [
      "¿Cómo se cuenta?",
      "Abre con la situación",
      "Muestra el cambio",
      "Separa hecho e interpretación",
      "Cierra con una acción",
    ],
    why: [
      "¿Por qué decir también los límites?",
      "Porque quien decide merece saber qué tan firme es el dato. Eso te da más confianza, no menos.",
    ],
  },
};

export default cores;
