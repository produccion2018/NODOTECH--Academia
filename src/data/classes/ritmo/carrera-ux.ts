import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Jerarquía, alineación y contraste": {
    uses: [
      ["La primera página de un diario", "El titular grande te dice por dónde empezar."],
      ["Cubiertos en un cajón", "Lo que va junto se guarda junto."],
      ["Un cuadro torcido", "Lo notas aunque no sepas explicar por qué."],
    ],
    think: [
      [
        "Todo el texto está en negrita. ¿Qué es lo importante?",
        "No se sabe. Si todo grita, nada se oye. Escoge un solo punto de entrada.",
      ],
      [
        "«No me gusta». ¿Cómo conviertes esa opinión en una crítica útil?",
        "Di qué ves, a quién afecta y por qué: «El botón se parece al fondo; quien compra puede no encontrarlo».",
      ],
    ],
  },
  "Componentes y estados de una interfaz": {
    uses: [
      ["Un interruptor", "Sabes si está encendido con solo mirarlo."],
      ["El botón del ascensor", "Se ilumina para decirte que te oyó."],
      ["Un tiquete agotado", "Te avisan antes de hacer la fila."],
    ],
    think: [
      [
        "El botón «Enviar» no cambia al tocarlo. ¿Qué hace la gente?",
        "Lo toca otra vez, y pueden salir dos envíos. Muestra que está en proceso y después el resultado.",
      ],
      [
        "«Error 5021». ¿Cómo lo escribirías?",
        "Qué pasó y qué hacer: «No pudimos guardar tu foto porque pesa más de 5 MB. Elige una más pequeña».",
      ],
    ],
  },
  "Personas basadas en evidencia": {
    uses: [
      ["Un retrato hablado", "Se arma con lo que dijeron los testigos."],
      ["Un personaje de novela", "Es interesante, pero alguien lo inventó."],
      ["Un par de zapatos", "Escoges pensando en quien los va a usar."],
    ],
    think: [
      [
        "La ficha dice «Marta, 34, ama los gatos». ¿De qué te sirve?",
        "De nada si no cambia una decisión. Escribe qué intenta lograr, qué la detiene y cómo lo sabes.",
      ],
      [
        "Hiciste el perfil sin entrevistar a nadie. ¿Lo usas?",
        "Solo si lo marcas como suposición y planeas comprobarlo. Un perfil inventado se ve igual de convincente.",
      ],
    ],
  },
  "Mapa del recorrido del usuario": {
    uses: [
      ["Un viaje en avión", "Empieza al comprar el boleto, no al despegar."],
      ["La línea de la vida", "Tiene subidas y bajadas, y las bajadas enseñan."],
      ["Las paradas de un bus", "En cada una alguien sube, baja o se cansa."],
    ],
    think: [
      [
        "Tu mapa termina cuando la persona paga. ¿Qué dejaste por fuera?",
        "La espera, la entrega y el reclamo. Muchas malas experiencias ocurren después de pagar.",
      ],
      [
        "La mayor frustración está en la espera del pedido. ¿Qué diseñas?",
        "Avisos claros de cada estado. No puedes acortar siempre el camino, pero sí quitar la duda.",
      ],
    ],
  },
  "Diseñar para varias pantallas": {
    uses: [
      ["Mudarte a un apartamento pequeño", "Decides qué mueble se queda."],
      ["Una mano en el bus", "El pulgar alcanza abajo, no la esquina de arriba."],
      ["Las instrucciones de un mueble", "Dicen qué hacer, no solo cómo se ve al final."],
    ],
    think: [
      [
        "Escondiste información en el celular porque no cabía. ¿Qué te preguntas?",
        "Si era necesaria. Si lo era, también la necesita quien usa el celular. Si no, sobra en todas partes.",
      ],
      [
        "Entregas tres dibujos: celular, tableta y computador. ¿Qué falta?",
        "Qué pasa entre uno y otro. Escribe la regla: qué crece, qué baja de renglón y desde qué ancho.",
      ],
    ],
  },
  "Tipografía para pantallas": {
    uses: [
      ["Una voz", "Hay letras serias, alegres y cansadas."],
      ["Caminar en renglones", "Si son muy largos, te pierdes al volver."],
      ["Una escalera", "Los tamaños suben en pasos parejos."],
    ],
    think: [
      [
        "El texto ocupa todo el ancho de un monitor grande. ¿Qué cambias?",
        "Limita el renglón a unas 65 letras. El ojo encuentra mejor el comienzo del siguiente.",
        "p {\n  max-width: 65ch;\n  line-height: 1.5;\n}",
      ],
      [
        "Descargas una letra gratis para un cliente. ¿Qué lees antes?",
        "La licencia. «Gratis» puede ser solo para uso personal. Revisa también que tenga tildes y la ñ.",
      ],
    ],
  },
  "Color en interfaces": {
    uses: [
      ["Las llaves del agua", "Rojo caliente, azul fría: ya lo aprendiste."],
      ["Leer de noche", "Un fondo blanco intenso cansa la vista."],
      ["Un equipo de fútbol", "Pocos colores y todos los reconocen."],
    ],
    think: [
      [
        "¿Cuántos colores necesita una interfaz sencilla?",
        "Menos de los que parece: un color principal, varios grises y los de aviso. Cada uno con su función.",
      ],
      [
        "El rojo de la marca es igual al de los errores. ¿Qué haces?",
        "Separa las funciones: un rojo distinto para los errores, siempre con un ícono y un texto.",
      ],
    ],
  },
  "Sistemas de diseño": {
    uses: [
      ["Un juego de bloques", "Con pocas piezas armas muchas cosas que combinan."],
      ["Un diccionario", "Todos llaman igual a la misma cosa."],
      ["Las reglas de la casa", "Alguien las cuida y también se pueden cambiar."],
    ],
    think: [
      [
        "Encuentras 14 grises casi iguales en el producto. ¿Qué te dice?",
        "Que nadie los decidió. Haz el inventario, quédate con unos pocos y ponles nombre según su uso.",
      ],
      [
        "El sistema quedó perfecto y nadie lo usa. ¿Qué pudo faltar?",
        "Hablar con el equipo, ejemplos claros y alguien que responda dudas. Un sistema también se atiende.",
      ],
    ],
  },
  "Figma: auto layout, componentes y entrega": {
    uses: [
      ["Una camiseta elástica", "Se ajusta al cuerpo sin rehacerla."],
      ["Un sello y sus copias", "Cambias el sello y cambian todas."],
      ["Una caja bien rotulada", "Quien la abre no tiene que llamarte."],
    ],
    think: [
      [
        "Cambias el texto del botón y se sale del borde. ¿Qué le falta?",
        "Auto layout. Con él, el botón crece con el texto y conserva el espacio de los lados.",
      ],
      [
        "Copiaste un botón 40 veces y ahora cambia de color. ¿Cómo lo evitas?",
        "Con un componente: lo editas una vez y se actualizan los 40.",
      ],
    ],
  },
  "Contar tu caso de diseño": {
    uses: [
      ["Una película", "Importa el conflicto, no solo la escena final."],
      ["Una receta con errores", "«Primero se quemó» muestra que aprendiste."],
      ["Un trabajo en equipo", "Dices qué hiciste tú y qué hicieron los demás."],
    ],
    think: [
      [
        "Tu portafolio muestra diez pantallas bonitas. ¿Qué no se sabe?",
        "Qué problema resolviste, qué decidiste y por qué. Eso es lo que quieren conocer de ti.",
      ],
      [
        "El proyecto no se llegó a publicar. ¿Lo escondes?",
        "No. Cuéntalo, con lo que probaste y lo que harías distinto. Inventar un resultado sí te perjudica.",
      ],
    ],
  },
  "Usabilidad: que se pueda usar sin pensar": {
    uses: [
      ["Una llave de agua", "Nadie lee un manual para lavarse las manos."],
      ["El botón de deshacer", "Te da valor para probar."],
      ["Una puerta de vidrio", "Si muchos se golpean, el problema es la puerta."],
    ],
    think: [
      [
        "«El menú es feo». ¿Es un problema de usabilidad?",
        "Así dicho, es un gusto. Sería un problema si la gente no encuentra lo que busca y puedes mostrarlo.",
      ],
      [
        "Encontraste 30 problemas y hay tiempo para cinco. ¿Cómo eliges?",
        "Por gravedad: cuántos lo sufren, cada cuánto y si impide terminar la tarea.",
      ],
    ],
  },
  "Diseño centrado en las personas": {
    uses: [
      ["Cocinar para otros", "Preguntas qué comen y si tienen alergias."],
      ["Un sastre", "Mide, cose, prueba y vuelve a coser."],
      ["Una rampa en la entrada", "Pensar en unos termina ayudando a todos."],
    ],
    think: [
      [
        "El gerente dice «yo soy el usuario». ¿Qué respondes?",
        "Que su experiencia cuenta y no basta. Propón observar a tres clientes; suele cambiar la conversación.",
      ],
      [
        "La prueba salió mal y la entrega es el viernes. ¿Sigues igual?",
        "Vuelve al paso que falló. Arreglar un boceto cuesta horas; arreglar el producto, semanas.",
      ],
    ],
  },
  "Grillas y espaciado": {
    uses: [
      ["Un cuaderno cuadriculado", "Las líneas te guían y nadie las ve al final."],
      ["Mesas de un restaurante", "El espacio dice quién está con quién."],
      ["Notas musicales", "Se usan pocas, siempre las mismas."],
    ],
    think: [
      [
        "El título está a la misma distancia del texto de arriba y del de abajo. ¿Cuál es el suyo?",
        "No se sabe. Acércalo al texto que presenta y aléjalo del anterior.",
      ],
      [
        "¿Qué ganas al usar estos valores y no 13, 17 o 22?",
        "Decides más rápido y todo combina, porque los espacios salen siempre de la misma lista.",
        ":root {\n  --e1: 8px;\n  --e2: 16px;\n  --e3: 32px;\n}",
      ],
    ],
  },
  "Entrega a desarrollo (handoff)": {
    uses: [
      ["Un relevo en la pista", "Corres junto al otro antes de soltar el testigo."],
      ["El plano y el albañil", "Si falta una medida, él la decide por ti."],
      ["Probarse el vestido", "Lo revisas puesto, no solo en el dibujo."],
    ],
    think: [
      [
        "Entregaste la pantalla llena de datos. ¿Qué te van a preguntar?",
        "Qué pasa si no hay datos, si carga lento, si falla o si el nombre es muy largo. Diséñalo antes.",
      ],
      [
        "Lo construido quedó distinto a tu diseño. ¿Qué haces primero?",
        "Conversar. Quizá había una razón técnica. Muestren juntos la diferencia y decidan qué se ajusta.",
      ],
    ],
  },
};

export default rhythms;
