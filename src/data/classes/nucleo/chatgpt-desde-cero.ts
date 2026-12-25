import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué es un asistente de IA y qué no es": {
    what: [
      "¿Qué es un asistente de IA?",
      "Es un programa que responde en lenguaje natural usando un modelo que aprendió patrones de muchos textos.",
    ],
    how: [
      "¿Cómo se usa con criterio?",
      "Pídele borradores, ideas y explicaciones",
      "No lo uses como fuente",
      "Verifica fechas y cifras",
      "Decide tú al final",
    ],
    why: [
      "¿Por qué no es un buscador?",
      "Porque no siempre consulta páginas: puede armar una respuesta que suena bien y no es cierta.",
    ],
  },
  "Primer uso: conversación, historial y ajustes": {
    what: [
      "¿Qué es un prompt?",
      "Es lo que le escribes al asistente: una pregunta, una orden o un texto con instrucciones.",
    ],
    how: [
      "¿Cómo se empieza?",
      "Crea la cuenta y protégela",
      "Abre una conversación por tema",
      "Revisa el historial",
      "Ajusta los controles de datos",
    ],
    why: [
      "¿Por qué una conversación por tema?",
      "Porque el asistente tiene en cuenta lo anterior, y mezclar temas confunde sus respuestas.",
    ],
  },
  "Contexto, objetivo y formato de la respuesta": {
    what: [
      "¿Qué tiene una buena instrucción?",
      "Contexto, tarea, formato y límites: quién eres, qué quieres, cómo lo quieres y qué evitar.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Cuenta la situación",
      "Pide una acción concreta",
      "Di el formato y el largo",
      "Muestra un ejemplo",
    ],
    why: [
      "¿Por qué dar tantos datos?",
      "Porque lo que no dices, el asistente lo supone, y casi siempre supone lo más común.",
    ],
  },
  "Iterar: corregir y pedir mejoras": {
    what: [
      "¿Qué es iterar?",
      "Es mejorar una respuesta por partes, diciendo exactamente qué cambiar.",
    ],
    how: [
      "¿Cómo se corrige?",
      "Señala qué parte no sirve",
      "Di cómo la quieres",
      "Pide dos o tres opciones",
      "Empieza de cero si se enreda",
    ],
    why: [
      "¿Por qué no decir solo «hazlo mejor»?",
      "Porque «mejor» no dice nada. «Más corto y sin tecnicismos» sí.",
    ],
  },
  "Resumir, explicar y estudiar con IA": {
    what: [
      "¿Cómo ayuda la IA a estudiar?",
      "Explica de otra forma, resume tu material y te hace preguntas para practicar.",
    ],
    how: [
      "¿Cómo se estudia con ella?",
      "Pega tu propio texto",
      "Pide la explicación por niveles",
      "Responde sin mirar",
      "Compara y corrige",
    ],
    why: [
      "¿Por qué no pedirle la tarea hecha?",
      "Porque entregas algo, pero no aprendes. En el parcial, el que responde eres tú.",
    ],
  },
  "Verificar datos y detectar errores": {
    what: [
      "¿Qué es verificar?",
      "Es comprobar un dato en una fuente confiable antes de usarlo o compartirlo.",
    ],
    how: [
      "¿Cómo se hace?",
      "Subraya nombres, cifras y citas",
      "Busca la fuente original",
      "Compara con otra independiente",
      "Repite tú los cálculos",
    ],
    why: [
      "¿Por qué si suena seguro?",
      "Porque el tono seguro es parte de cómo escribe. No mide qué tan cierto es.",
    ],
  },
  "Privacidad: qué no compartir": {
    what: [
      "¿Qué no debes compartir?",
      "Datos que identifiquen a alguien, claves, salud, dinero e información reservada de tu trabajo.",
    ],
    how: [
      "¿Cómo se pide ayuda sin exponer?",
      "Quita nombres y números",
      "Cambia detalles que delaten",
      "Deja solo lo necesario",
      "Revisa la regla de tu empresa",
    ],
    why: [
      "¿Por qué cuidarse si es un chat?",
      "Porque lo que envías sale de tu equipo y ya no controlas quién lo guarda ni por cuánto tiempo.",
    ],
  },
};

export default cores;
