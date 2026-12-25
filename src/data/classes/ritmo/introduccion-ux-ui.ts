import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué es UX y qué es UI": {
    uses: [
      ["Un restaurante", "El plato bonito es la interfaz; toda la visita es la experiencia."],
      ["Una puerta con manija", "Si dice «empuje» y tiene manija, todos halan."],
      ["Una silla hermosa", "Si te duele la espalda, no sirve para trabajar."],
    ],
    think: [
      [
        "Una aplicación se ve preciosa y tardas diez minutos en pagar. ¿Qué falla?",
        "La experiencia. La interfaz puede ser linda, pero la persona no logra lo que vino a hacer.",
      ],
      [
        "¿Quién decide si un diseño es fácil: tú o quien lo usa?",
        "Quien lo usa. Tú ya sabes dónde está todo, por eso no notas lo que confunde.",
      ],
    ],
  },
  "Entrevistas y observación": {
    uses: [
      ["Un médico", "Pregunta qué sientes antes de recetar."],
      ["Mirar cocinar", "Ves trucos que nadie menciona al contar la receta."],
      ["Un regalo a ciegas", "Preguntar «¿te gusta?» casi siempre trae un sí por educación."],
    ],
    think: [
      [
        "«¿Usarías una aplicación para pagar recibos?». ¿Qué tiene de malo?",
        "Pide adivinar el futuro. Pregunta por el pasado: «Cuéntame cómo pagaste el último recibo».",
      ],
      [
        "La persona dice que nunca se demora, pero la ves buscar cinco minutos. ¿A qué le crees?",
        "A lo que viste, sin discutírselo. Mucha gente no nota sus propios rodeos.",
      ],
    ],
  },
  "Problema y objetivo del diseño": {
    uses: [
      ["Una llanta pinchada", "El problema es llegar tarde; cambiarla es una solución."],
      ["Un blanco pintado", "Sin él, cualquier flecha parece acertar."],
      ["Una maleta pequeña", "No cabe todo: escoges lo que más vas a usar."],
    ],
    think: [
      [
        "«Los usuarios necesitan un botón de chat». ¿Es un problema?",
        "No, es una solución. El problema puede ser que no saben si su pedido salió.",
      ],
      [
        "¿Cómo sabrás que tu diseño funcionó?",
        "Con una señal acordada antes: por ejemplo, que cuatro de cinco personas terminen sin ayuda.",
      ],
    ],
  },
  "Flujos y arquitectura de información": {
    uses: [
      ["Un aeropuerto", "Los letreros te llevan paso a paso hasta la puerta."],
      ["Los cajones de la cocina", "Cada familia los ordena a su manera, pero con lógica."],
      ["Un desvío en la vía", "También hay que señalar el camino cuando algo falla."],
    ],
    think: [
      [
        "Tu flujo solo muestra cuando todo sale bien. ¿Qué falta?",
        "Lo que pasa si no hay cupo, si el pago falla o si la persona se arrepiente.",
      ],
      [
        "En la prueba, la gente busca «Cambiar clave» en «Mi cuenta» y tú la pusiste en «Ayuda». ¿Qué haces?",
        "La mueves a «Mi cuenta». El menú sigue la lógica de quien lo usa, no la tuya.",
      ],
    ],
  },
  "Wireframes en papel y en Figma": {
    uses: [
      ["El plano de una casa", "Decides dónde va la puerta antes de escoger la pintura."],
      ["Un borrador", "Nadie llora por botar una hoja."],
      ["Una maqueta de cartón", "Barata, rápida y suficiente para discutir."],
    ],
    think: [
      [
        "¿Por qué no poner colores desde el primer boceto?",
        "Porque la conversación se va al color. Primero se decide qué va, en qué orden y para qué.",
      ],
      [
        "Llenaste la pantalla con «Lorem ipsum». ¿Qué problema aparece después?",
        "El texto real es más largo o más corto y se desordena todo. Usa contenido de verdad desde el comienzo.",
      ],
    ],
  },
  "Tipografía, color y espaciado": {
    uses: [
      ["Una carta de restaurante", "El nombre del plato grande, los ingredientes pequeños."],
      ["Un semáforo", "El mismo color significa siempre lo mismo."],
      ["Muebles en la sala", "El espacio entre ellos te deja caminar."],
    ],
    think: [
      [
        "Usas verde en los botones y también en los errores. ¿Qué pasa?",
        "La persona no sabe si algo salió bien. Cada color debe tener un trabajo y conservarlo.",
      ],
      [
        "La pantalla se siente apretada. ¿Achicas la letra?",
        "Prueba primero con más espacio y menos elementos. Una letra más pequeña solo la hace más difícil de leer.",
      ],
    ],
  },
  "Prototipo navegable": {
    uses: [
      ["Un ensayo de teatro", "Se prueba la obra antes de abrir el telón."],
      ["La casa modelo", "La recorres aunque las llaves de agua no funcionen."],
      ["Un camino marcado", "Preparas la ruta que vas a mostrar, no todo el bosque."],
    ],
    think: [
      [
        "¿Tienes que conectar todas las pantallas?",
        "No. Conecta las que necesita la tarea que vas a probar. Lo demás te quita tiempo sin enseñarte nada.",
      ],
      [
        "La persona toca un botón y no pasa nada. ¿Qué te dice?",
        "Que esperaba algo ahí. Anótalo: puede ser un enlace que faltó o un elemento que parece botón y no lo es.",
      ],
    ],
  },
  "Prueba de usabilidad con cinco personas": {
    uses: [
      ["Ver a alguien armar un mueble", "Descubres qué paso del manual confunde."],
      ["Enseñar a montar en bicicleta", "Si no sueltas, no sabes si puede sola."],
      ["Una piedra en el camino", "Si tres tropiezan con ella, no es torpeza."],
    ],
    think: [
      [
        "La persona se queda bloqueada y te mira. ¿Le dices dónde está el botón?",
        "Todavía no. Pregúntale qué esperaba encontrar. Ese silencio te muestra lo que hay que arreglar.",
      ],
      [
        "Una persona pidió otro color y cuatro no pudieron pagar. ¿Qué arreglas primero?",
        "El pago. Impide terminar la tarea y le pasó a casi todos. El color es una preferencia.",
      ],
    ],
  },
  "Accesibilidad básica": {
    uses: [
      ["Subtítulos", "Sirven a quien no oye y a quien va en un bus lleno."],
      ["Leer al sol", "Un gris claro sobre blanco desaparece."],
      ["Una mano ocupada", "Con un bebé en brazos, todos necesitan botones grandes."],
    ],
    think: [
      [
        "Un campo con error solo se pone rojo. ¿Quién se queda sin saberlo?",
        "Quien no distingue el rojo y quien usa lector de pantalla. Agrega un texto que diga qué corregir.",
      ],
      [
        "¿La accesibilidad se revisa al final del proyecto?",
        "Mejor desde el comienzo. Cambiar un color en el boceto toma un minuto; en el producto terminado, días.",
      ],
    ],
  },
};

export default rhythms;
