import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Pensar en componentes": {
    what: [
      "¿Qué es pensar en componentes?",
      "Es mirar una pantalla y dividirla en piezas, cada una con un solo trabajo.",
    ],
    how: [
      "¿Cómo se divide?",
      "Encierra cada pieza en un recuadro",
      "Ponle nombre",
      "Dibuja el árbol",
      "Arma primero la versión sin movimiento",
    ],
    why: [
      "¿Por qué dibujar antes de programar?",
      "Porque mover un recuadro en papel toma segundos, y mover un componente ya conectado, una tarde.",
    ],
  },
  Hooks: {
    what: [
      "¿Qué es un hook?",
      "Es una función de React que empieza por `use` y le da a un componente memoria, referencias o datos compartidos.",
    ],
    how: [
      "¿Cómo se usa?",
      "Llámalo al inicio del componente",
      "Nunca dentro de un `if` o un ciclo",
      "Elige `useRef` o `useContext` según el caso",
      "Extrae el tuyo si se repite",
    ],
    why: [
      "¿Por qué existen sus reglas?",
      "Porque React los reconoce por el orden en que se llaman. Si ese orden cambia, mezcla los datos.",
    ],
  },
  "Arquitectura de componentes": {
    what: [
      "¿Qué es la arquitectura de componentes?",
      "Es decidir dónde vive cada dato y qué parte se encarga de pedirlo, calcularlo o mostrarlo.",
    ],
    how: [
      "¿Cómo se decide?",
      "Busca quién usa el dato",
      "Súbelo al padre común más cercano",
      "Separa pedir datos de mostrarlos",
      "Agrupa las carpetas por función",
    ],
    why: [
      "¿Por qué no subir todo arriba?",
      "Porque cada cambio volvería a dibujar media aplicación y nadie sabría de quién es cada dato.",
    ],
  },
};

export default cores;
