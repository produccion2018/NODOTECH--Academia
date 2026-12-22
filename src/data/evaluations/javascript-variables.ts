import type { Activity, Evaluation } from "@/data/curriculum-types";

/** Práctica y evaluación de la clase de variables (borrador para revisión de los propietarios). */
export const javascriptVariablesActivity: Activity = {
  kind: "ejercicio",
  title: "Tu ficha en variables",
  instructions:
    "Crea un archivo ficha.js. Declara con const tu nombre y tu ciudad, y con let la cantidad de clases que llevas. Suma 1 a esa cantidad y muestra en la consola una frase con las tres variables usando comillas invertidas.",
};

export const javascriptVariablesEvaluation: Evaluation = {
  title: "Comprobación: variables y tipos de datos",
  attemptsAllowed: 3,
  passingGrade: 3,
  questions: [
    {
      id: "q1",
      kind: "opcion-multiple",
      prompt: "¿Qué pasa si ejecutas: const total = 5; total = 6;?",
      options: ["total pasa a valer 6", "Se produce un TypeError", "total sigue valiendo 5 sin error", "Se crea una variable nueva"],
      correctIndex: 1,
      points: 1,
      feedback: "Una const no se puede volver a asignar: JavaScript lanza TypeError.",
    },
    {
      id: "q2",
      kind: "opcion-multiple",
      prompt: "¿Qué devuelve typeof 42?",
      options: ['"string"', '"number"', '"boolean"', '"undefined"'],
      correctIndex: 1,
      points: 1,
      feedback: "42 es un número, así que typeof devuelve \"number\".",
    },
    {
      id: "q3",
      kind: "verdadero-falso",
      prompt: "nombre y Nombre son la misma variable.",
      correct: false,
      points: 1,
      feedback: "JavaScript distingue mayúsculas de minúsculas: son dos variables distintas.",
    },
  ],
};
