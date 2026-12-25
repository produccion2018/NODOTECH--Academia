import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Tareas repetitivas y su costo de tiempo": {
    what: [
      "¿Qué es automatizar?",
      "Es dejar que un programa haga una tarea repetida, siempre con las mismas reglas.",
    ],
    how: [
      "¿Cómo se elige la tarea?",
      "Anota lo que repites",
      "Calcula minutos por semana",
      "Elimina o simplifica primero",
      "Dibuja los pasos que quedan",
    ],
    why: [
      "¿Por qué simplificar antes?",
      "Porque automatizar un proceso desordenado solo produce desorden más rápido.",
    ],
  },
  "Disparadores, acciones y datos": {
    what: [
      "¿Qué es un disparador?",
      "Es el hecho que arranca el flujo, como un formulario enviado. Las acciones son lo que pasa después.",
    ],
    how: [
      "¿Cómo se conectan?",
      "Elige el hecho que inicia",
      "Agrega la acción",
      "Une cada dato con su campo",
      "Da solo el permiso necesario",
    ],
    why: [
      "¿Por qué cuidar el mapeo?",
      "Porque si el teléfono cae en la columna del nombre, el flujo no falla: guarda mal en silencio.",
    ],
  },
  "Primer flujo: formulario a hoja de cálculo": {
    what: [
      "¿Qué hace nuestro primer flujo?",
      "Toma cada respuesta de un formulario y la guarda sola en una hoja de cálculo.",
    ],
    how: [
      "¿Cómo se construye?",
      "Prepara formulario y hoja",
      "Crea el escenario en Make",
      "Prueba con una respuesta",
      "Actívalo y revisa al día siguiente",
    ],
    why: [
      "¿Por qué empezar por uno pequeño?",
      "Porque con dos pasos ves completo el camino del dato. Todo lo demás son más pasos iguales.",
    ],
  },
  "Avisos por correo y condiciones": {
    what: [
      "¿Qué es una condición en un flujo?",
      "Es una pregunta que decide por qué camino sigue cada dato.",
    ],
    how: [
      "¿Cómo se arma un aviso?",
      "Escribe el correo con campos variables",
      "Filtra cuándo enviarlo",
      "Crea una ruta por caso",
      "Deja una ruta por defecto",
    ],
    why: [
      "¿Por qué no avisar todo?",
      "Porque si llegan cuarenta avisos al día, nadie lee el que era urgente.",
    ],
  },
  "Pruebas y manejo de errores": {
    what: [
      "¿Qué es un caso extremo?",
      "Es una entrada rara pero posible: un campo vacío, una tilde, un envío repetido.",
    ],
    how: [
      "¿Cómo se prueba un flujo?",
      "Escribe los casos antes",
      "Prueba normal, vacío y repetido",
      "Decide qué se reintenta",
      "Haz que avise si falla",
    ],
    why: [
      "¿Por qué probar lo raro?",
      "Porque lo normal ya funciona. Lo que daña los datos un viernes en la noche es lo que nadie probó.",
    ],
  },
  "Documentar el flujo para otras personas": {
    what: [
      "¿Qué es documentar un flujo?",
      "Es escribir qué hace, qué usa y a quién llamar si se detiene.",
    ],
    how: [
      "¿Cómo se hace?",
      "Llena una ficha de una página",
      "Nombra cada paso con claridad",
      "Anota los cambios",
      "Pide a otra persona que la siga",
    ],
    why: [
      "¿Por qué si solo lo uso yo?",
      "Porque en seis meses tú también serás otra persona y no recordarás por qué pusiste ese filtro.",
    ],
  },
  "Permisos y datos personales": {
    what: [
      "¿Qué es un dato personal?",
      "Es cualquier información que permite identificar a alguien: nombre, teléfono, correo o documento.",
    ],
    how: [
      "¿Cómo se cuida en un flujo?",
      "Pide solo lo que vas a usar",
      "Informa para qué es",
      "Limita quién lo ve",
      "Borra cuando ya no haga falta",
    ],
    why: [
      "¿Por qué te toca a ti?",
      "Porque quien recoge el dato responde por él. En Colombia lo exige la Ley 1581 de 2012.",
    ],
  },
};

export default cores;
