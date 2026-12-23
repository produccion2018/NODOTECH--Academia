import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Jerarquía, alineación y contraste": {
    opening:
      "Un afiche del barrio: BINGO, sábado, premios, gallina, cerveza, dirección. Todo en rojo y gigante. ¿A qué hora era? Nadie sabe. Todo gritaba.",
    demo: [
      [
        "Números sobre el afiche",
        "Uno, los premios. Dos, la gallina. Siete, la hora. El orden de los ojos no coincide con el orden de lo importante.",
      ],
      [
        "Precio a mitad de camino",
        "Está igual de lejos de los dos panes. ¿De cuál es? Lo muevo ocho píxeles y ya no hay discusión.",
      ],
    ],
    realCase:
      "Cuando ordenas ropa en la cama por montones, nadie te pregunta qué montón es de quién. Lo cerca que están las cosas ya lo dice.",
    closing:
      "Un protagonista, lo relacionado junto, diferencias que se noten y aire alrededor. Y para criticar, habla de lo que se logra, no de lo que te gusta.",
    mistakes: [
      ["Resaltar todo", "Escoge una sola cosa"],
      ["Diferencias tímidas, como 16 y 17", "Hazlas claras o no las hagas"],
      ['Criticar con "no me convence"', "Di qué se dificulta y para quién"],
    ],
    practices: [
      "Entrecierra los ojos",
      "Alinea a un mismo borde",
      "Quita un elemento antes de agregar otro",
    ],
    activity: {
      objective: "Rediseñar un aviso para que se entienda de un vistazo.",
      minutes: 90,
      resources: ["Foto de un aviso", "Papel, Figma o Canva", "Dos personas"],
      criteria: [
        "El orden de lectura está numerado",
        "Solo tres niveles visuales",
        "Cuatro cambios explicados con un principio",
      ],
      deliverable: "Antes, después y explicación.",
      feedback:
        "Tapa la parte de arriba de tu versión. ¿Sigue claro cuándo y dónde? Si no, el dato útil todavía está subordinado al adorno.",
    },
    review: [
      [
        "¿Qué comunica poner dos elementos muy cerca?",
        "Que tienen relación",
        "Que son iguales de importantes",
        "Que hay un error",
        "Que uno sobra",
      ],
      [
        "¿Para qué se entrecierran los ojos ante un diseño?",
        "Para ver qué destaca sin leer",
        "Para descansar",
        "Para medir colores",
        "Para ver errores de ortografía",
      ],
      {
        open: "¿Qué estructura tiene una crítica útil?",
        expected:
          "Señala qué se observa, qué efecto tiene sobre la persona u objetivo y propone una pregunta o una alternativa.",
      },
    ],
    reviewMode: "practica",
  },
  "Componentes y estados de una interfaz": {
    opening:
      'Tocaste "pagar". No pasó nada. ¿Tocas otra vez? Ahí está el terror de un botón que no dice que está trabajando.',
    demo: [
      [
        "Un botón y sus seis caras",
        "Normal, foco, presionado, cargando, éxito, error. Si solo diseñé la primera, las otras las inventará alguien un viernes.",
      ],
      [
        '"¿Seguro?" "Sí / No"',
        '¿Sí qué? Cambio por "Cancelar cita" y "Conservar cita". Ya no hay que releer la pregunta.',
      ],
    ],
    realCase:
      "El botón del ascensor se enciende. No llega más rápido, pero dejas de oprimirlo. Esa lucecita es un estado.",
    closing:
      "El control que corresponde, todas sus caras, respuesta inmediata y palabras que digan qué va a pasar.",
    mistakes: [
      ["Usar una lista desplegable para dos opciones", "Muéstralas de una vez"],
      ["Señalar el error solo con rojo", "Explica con texto y dónde está"],
      ['Escribir "Aceptar" en todo', "Nombra la acción"],
    ],
    practices: [
      "Diseña sin horarios disponibles",
      "Conserva lo escrito si algo falla",
      "Recorre la pantalla con el teclado",
    ],
    activity: {
      objective: "Diseñar un formulario completo, con todo lo que puede pasar.",
      minutes: 110,
      resources: ["Papel o Figma", "Una persona que lea los errores"],
      criteria: [
        "Cada control tiene su razón",
        "Están los seis estados",
        "Los tres errores dicen cómo resolverlos",
      ],
      deliverable: "Lámina con estados y textos corregidos.",
      feedback:
        "Lee solo los textos de los botones, sin ver la pantalla. ¿Se entiende qué hace cada uno? Los que no, renómbralos.",
    },
    review: [
      [
        "¿Qué es el estado de foco?",
        "La señal de qué elemento recibirá el teclado",
        "Una foto nítida",
        "El botón más grande",
        "La página inicial",
      ],
      [
        "¿Qué control usarías para aceptar varias opciones a la vez?",
        "Casillas de verificación",
        "Botones de opción",
        "Un interruptor de luz",
        "Un enlace",
      ],
      {
        open: "¿Qué debe decir un buen mensaje de error?",
        expected:
          "Qué pasó, en palabras simples, y qué puede hacer la persona para resolverlo, sin culparla.",
      },
    ],
    reviewMode: "practica",
  },
  "Personas basadas en evidencia": {
    opening:
      '"Camila, 28 años, ama el café y los atardeceres." ¿Y eso en qué cambia tu pantalla de citas? En nada. Camila es un horóscopo.',
    demo: [
      [
        "Tarjetas agrupadas por lo que hacen",
        "Cinco piden citas para otra persona. Tienen 24, 41 y 67 años. La edad no los une; cuidar a alguien, sí.",
      ],
      [
        "Una característica con su consecuencia",
        '"Pide la cita para su mamá" lleva a "poder guardar varios pacientes". Si no lleva a nada, sale.',
      ],
    ],
    realCase:
      'En la tienda no te conocen por la edad. Eres "el que paga con billetes de cincuenta a las siete de la mañana". Y con eso se preparan.',
    closing:
      "Hechos primero, patrones por comportamiento, consecuencias de diseño y una línea honesta con lo que no sabemos.",
    mistakes: [
      ["Inventar la persona en una reunión", "Llámala hipótesis hasta investigar"],
      ["Usar estereotipos de género o estrato", "Describe conductas observadas"],
      ["Guardarla en un cajón", "Úsala para decidir en cada discusión"],
    ],
    practices: [
      "Escribe cuántas personas apoyan cada patrón",
      "Usa un nombre neutral",
      "Actualízala cuando aprendas algo",
    ],
    activity: {
      objective: "Construir un perfil que ayude a resolver decisiones.",
      minutes: 120,
      resources: ["Cinco entrevistas", "Tarjetas"],
      criteria: [
        "Los patrones son de comportamiento",
        "Se distinguen hechos y vacíos",
        "El perfil resolvió tres decisiones",
      ],
      deliverable: "Tarjetas anónimas, persona y decisiones.",
      feedback:
        "Borra el nombre y la foto. Si lo que queda todavía te sirve para decidir, tienes una persona. Si no, tenías un personaje.",
    },
    review: [
      [
        "¿De dónde sale una persona de diseño confiable?",
        "De patrones vistos en la investigación",
        "De la imaginación del equipo",
        "De una red social",
        "De una plantilla llena",
      ],
      [
        "¿Cómo se llama un perfil hecho sin investigar?",
        "Provisional, porque son supuestos por comprobar",
        "Final",
        "Estadístico",
        "Universal",
      ],
      {
        open: "¿Qué son las implicaciones en una ficha de persona?",
        expected:
          "Lo que cada hallazgo exige del diseño, como permitir pedir una cita a nombre de un familiar.",
      },
    ],
    reviewMode: "practica",
  },
  "Mapa del recorrido del usuario": {
    opening:
      "La app del laboratorio tiene cinco estrellas. La señora llegó a las seis en ayunas y le dijeron que faltaba un papel. ¿Cuántas estrellas le pones a su mañana?",
    demo: [
      [
        "Curva de emociones que se hunde",
        "Aquí, en la ventanilla, cae todo. No es una pantalla. Pero desde una pantalla pude haberle avisado anoche.",
      ],
      [
        "Capa de lo que pasa detrás",
        "El correo no salió porque alguien lo envía a mano a las diez. Ahí está la causa. El dolor está adelante; la raíz, atrás.",
      ],
    ],
    realCase:
      "Un paseo no empieza en la playa. Empieza cuando alguien pregunta quién lleva el hielo.",
    closing:
      "Un actor, un objetivo, un inicio y un final; cinco capas con evidencia; el punto más bajo y una oportunidad que se pueda probar.",
    mistakes: [
      ["Empezar el mapa en la pantalla de inicio", "Empieza cuando nace la necesidad"],
      ["Inventar emociones", "Usa frases que alguien dijo"],
      ["Mapear todos los casos en uno", "Una persona y un objetivo por mapa"],
    ],
    practices: [
      "Hazlo con quienes atienden",
      "Señala lo que no comprobaste",
      "Marca un solo punto como prioridad",
    ],
    activity: {
      objective: "Encontrar el peor momento de un servicio y probar una mejora barata.",
      minutes: 240,
      resources: ["Un servicio que puedas acompañar", "Tres personas", "Papel grande"],
      criteria: [
        "Las cinco capas tienen evidencia",
        "El punto más bajo está justificado",
        "La prueba se puede hacer con poco dinero",
      ],
      deliverable: "Mapa, oportunidades y resultado o plan de prueba.",
      feedback:
        "Revisa tu oportunidad: ¿empieza con lo que necesita la persona o con una pantalla nueva? Si es lo segundo, retrocede un paso.",
    },
    review: [
      [
        "¿Qué muestra un mapa de recorrido?",
        "Lo que la persona hace, piensa y siente a lo largo del tiempo",
        "Las calles de la ciudad",
        "Los servidores",
        "El organigrama",
      ],
      [
        "¿Dónde suele convenir intervenir primero?",
        "En el momento que más daña la experiencia y se puede mejorar",
        "En el más bonito",
        "En el último siempre",
        "En el que propone el jefe",
      ],
      {
        open: "¿Por qué invitar a personas de atención a construir el mapa?",
        expected:
          "Porque conocen problemas y pasos internos que ni el diseñador ni el usuario pueden ver.",
      },
    ],
    reviewMode: "practica",
  },
  "Diseñar para varias pantallas": {
    opening:
      "Tu diseño se ve increíble en tu monitor de 27 pulgadas. Lo van a abrir en un celular con la pantalla rota, parados en un bus. ¿Empezamos por ahí?",
    demo: [
      [
        "Prioridad en 360 píxeles",
        "Solo cabe una columna, así que toca decidir. ¿Qué va primero? Fecha y cupos. El video de bienvenida puede esperar.",
      ],
      [
        "Arrastro el borde hasta que se rompe",
        'A los 712 la tarjeta se ve apretada. Ahí pongo el quiebre. No en "tablet": donde el contenido lo pide.',
      ],
    ],
    realCase:
      "El agua no lleva instrucciones para cada vaso. Tiene una sola regla y sirve en todos.",
    closing:
      "Contenido en orden, reglas en vez de dibujos, quiebres donde se rompe y dedos de tamaño real.",
    mistakes: [
      ["Esconder información en el celular", "Reorganízala; quien la necesita está ahí"],
      ["Diseñar por modelo de teléfono", "Diseña por el espacio que necesita el contenido"],
      ["Entregar tres imágenes sin explicación", "Escribe qué crece y qué se queda fijo"],
    ],
    practices: [
      "Prueba con el teclado del celular abierto",
      "Limita el ancho del texto en pantallas grandes",
      "Mira 320 y también 1920",
    ],
    activity: {
      objective: "Diseñar una pantalla que se adapte con reglas claras.",
      minutes: 150,
      resources: ["Figma o papel", "Un celular real"],
      criteria: [
        "El contenido está priorizado",
        "Hay cuatro anchos y una tabla de reglas",
        "Dos extremos corregidos",
      ],
      deliverable: "Diseños, reglas y capturas de los problemas.",
      feedback:
        "Entrega solo la tabla de reglas a otra persona y pídele dibujar 900 píxeles. Lo que dude es la regla que te falta.",
    },
    review: [
      [
        "¿Qué es un punto de quiebre?",
        "El ancho en que cambia la organización de la pantalla",
        "Una grieta",
        "El borde del celular",
        "Un error de código",
      ],
      [
        "¿Qué se pierde al ocultar contenido en el celular?",
        "Información que quien solo usa celular también necesita",
        "Batería",
        "Velocidad de internet",
        "Nada",
      ],
      {
        open: "¿Qué ventaja tiene empezar por la pantalla pequeña?",
        expected: "Obliga a decidir qué es lo más importante antes de tener espacio para adornos.",
      },
    ],
    reviewMode: "practica",
  },
  "Tipografía para pantallas": {
    opening:
      "Lees la mitad de un párrafo, saltas de línea y caes en la que ya habías leído. No estás cansado. La línea era demasiado larga.",
    demo: [
      [
        '"Ñandú, 1lI0O, ¿qué?" en tres fuentes',
        "En la segunda, la ele y el uno son gemelos. Para mostrar códigos de turno, descartada. Con razones, no con gustos.",
      ],
      [
        "Interlineado de 1.2 a 1.6",
        "Muevo el número y el párrafo respira. No cambié ni una palabra. Cambió cuánta gente llegará al final.",
      ],
    ],
    realCase:
      "Una carretera sin rayas se puede recorrer. Con rayas llegas menos cansado. El espacio entre líneas son esas rayas.",
    closing:
      "Fuente con tildes y permiso, pocos tamaños, líneas de largo cómodo, interlineado generoso y la prueba con alguien leyendo.",
    mistakes: [
      ["Poner cuatro familias", "Con una o dos alcanza"],
      ["Fijar el tamaño en píxeles", "Usa rem para respetar la preferencia de la persona"],
      ["Usar letra muy delgada en texto pequeño", "Sube el peso o el tamaño"],
    ],
    practices: [
      "Prueba tildes, eñes y números",
      "Guarda la licencia",
      "Carga solo los pesos que usas",
    ],
    activity: {
      objective: "Maquetar un texto cómodo y demostrarlo con lectores.",
      minutes: 110,
      resources: ["Texto de 400 palabras", "Tres fuentes con licencia", "Dos personas"],
      criteria: [
        "Una fuente se descartó con argumentos",
        "La escala tiene cinco tamaños",
        "Hay tiempos y recuerdos de lectura",
      ],
      deliverable: "Dos versiones, resultados y tabla de reglas.",
      feedback:
        "Con dos personas no demuestras nada en general. Escribe qué te sugieren sus lecturas y qué probarías con más gente.",
    },
    review: [
      [
        "¿Qué longitud de línea resulta cómoda para leer?",
        "Entre unos 45 y 75 caracteres",
        "Unos 150",
        "Diez",
        "La que quepa",
      ],
      [
        "¿Qué es el interlineado?",
        "El espacio vertical entre líneas de texto",
        "El espacio entre letras",
        "El margen de la página",
        "El grosor",
      ],
      {
        open: "¿Qué se revisa en la licencia de una fuente?",
        expected:
          "Si permite uso web y comercial, en cuántos sitios o visitas y si exige alguna condición.",
      },
    ],
    reviewMode: "practica",
  },
  "Color en interfaces": {
    opening:
      'En la aplicación, el rojo significa "error". También "oferta". También "nuevo". Ahora llega un error de verdad y parece una promoción.',
    demo: [
      [
        '"teal-600" contra "acción-principal"',
        "El día que cambie la marca, el primero mentirá. El segundo dice para qué sirve y seguirá siendo cierto.",
      ],
      [
        "Pantalla en grises",
        "Le quito el color. El campo con error quedó igualito al correcto. Le falta un texto y un ícono.",
      ],
    ],
    realCase:
      "En el semáforo, el rojo siempre está arriba. Quien no distingue el color mira la posición. Alguien pensó en dos señales.",
    closing:
      "Colores con función, contraste medido, nunca color solo y un modo oscuro construido, no invertido.",
    mistakes: [
      ["Invertir los colores para el modo oscuro", "Elige tonos nuevos y vuelve a medir"],
      ["Usar un mismo color para dos significados", "Una función, un color"],
      ["Medir solo el texto principal", "Mide botones, ayudas y bordes de campos"],
    ],
    practices: [
      "Nombra por función",
      "Prueba con simulador de daltonismo",
      "Mira el celular con poco brillo",
    ],
    activity: {
      objective: "Construir una paleta funcional en claro y oscuro.",
      minutes: 120,
      resources: ["Figma", "Verificador de contraste", "Simulador de daltonismo"],
      criteria: [
        "Ocho funciones con dos versiones",
        "Seis combinaciones medidas",
        "El error se reconoce sin color",
      ],
      deliverable: "Tabla, pantalla en dos modos y color abandonado.",
      feedback:
        "Cuenta por qué abandonaste ese color. Si fue por contraste, guarda el número: algún día alguien pedirá que vuelva.",
    },
    review: [
      [
        "¿Qué es un token de color semántico?",
        "Un nombre que dice para qué se usa el color",
        "Una moneda",
        "Un código al azar",
        "Un filtro",
      ],
      [
        "¿Qué contraste mínimo se pide para bordes de controles e íconos que informan?",
        "3 a 1",
        "1 a 1",
        "10 a 1",
        "No se mide",
      ],
      {
        open: "¿Por qué no basta el color para comunicar un estado?",
        expected:
          "Porque algunas personas no lo distinguen y hay pantallas o luces que lo alteran; se acompaña con texto o ícono.",
      },
    ],
    reviewMode: "practica",
  },
  "Sistemas de diseño": {
    opening:
      "Buscaste los botones de la aplicación y encontraste veintitrés. Nadie decidió tener veintitrés. Simplemente, nadie decidió.",
    demo: [
      [
        "Inventario pegado en la pared",
        "Tres verdes casi iguales, siete radios distintos. No critico a nadie: cuento. El conteo convence más que un discurso.",
      ],
      [
        'Ficha con "así no"',
        'Muestro el botón rojo usado para "guardar". Un ejemplo de lo incorrecto ahorra diez preguntas.',
      ],
    ],
    realCase:
      "La cocina del restaurante tiene recetas con medidas. No porque el chef no sepa, sino para que el plato del martes sepa igual al del sábado.",
    closing:
      "Contar, dar nombre por función, documentar con ejemplos malos, cuidar a quienes lo usan y saber cuándo no hace falta.",
    mistakes: [
      ["Empezar por hacer un catálogo gigante", "Empieza con lo que más se repite"],
      ["Borrar una variante de golpe", "Avisa, ofrece reemplazo y da fecha"],
      ["Copiar el sistema de otra empresa sin adaptarlo", "Parte de tus problemas"],
    ],
    practices: [
      "Escribe quién decide los cambios",
      "Publica qué cambió en cada versión",
      "Observa a alguien usándolo",
    ],
    activity: {
      objective: "Crear un sistema pequeño y probar si otra persona puede usarlo.",
      minutes: 240,
      resources: ["Un producto existente o tu proyecto", "Figma"],
      criteria: [
        "El inventario tiene conteo",
        "Doce tokens nombrados por función",
        "Una persona construyó una pantalla con la guía",
      ],
      deliverable: "Archivo, fichas, tabla de variantes y dudas.",
      feedback:
        "Lee las dudas de quien usó tu guía. Cada una es una frase que falta, no una persona que no entendió.",
    },
    review: [
      [
        "¿Qué contiene un sistema de diseño además de componentes?",
        "Reglas, tokens y documentación de uso",
        "Solo logotipos",
        "Facturas",
        "Fotos del equipo",
      ],
      [
        "¿Qué relación hay entre un token base y uno semántico?",
        "El semántico dice la función y apunta al valor base",
        "Son lo mismo",
        "El base usa al semántico",
        "Ninguna",
      ],
      {
        open: "¿Cuándo no vale la pena crear un sistema completo?",
        expected:
          "Cuando el producto es pequeño o temporal y mantenerlo cuesta más que el orden que aporta; bastan unos estilos.",
      },
    ],
    reviewMode: "practica",
  },
  "Figma: auto layout, componentes y entrega": {
    opening:
      'Cambiaste "Enviar" por "Enviar solicitud de inscripción". El texto se salió del botón. ¿Lo vas a estirar a mano en cuarenta pantallas?',
    demo: [
      [
        "Auto layout en vivo",
        "Escribo más y el botón crece solo. Escribo menos y se encoge. Ya no dibujo tamaños: defino comportamientos.",
      ],
      [
        "Componente principal e instancias",
        "Cambio el radio aquí y miren allá: doce tarjetas al tiempo. Esta que no cambió no era instancia; era una copia suelta.",
      ],
    ],
    realCase:
      "El sello de caucho y las hojas selladas. Si corriges el sello, las hojas viejas no cambian. En Figma, sí. Por eso es mejor que un sello.",
    closing:
      "Comportamiento en vez de tamaños, piezas conectadas, nombres claros y un archivo que otra persona entienda.",
    mistakes: [
      ["Usar posiciones fijas para todo", "Aplica auto layout de adentro hacia afuera"],
      ["Separar instancias para cambios pequeños", "Usa propiedades"],
      ['Llamar a las capas "Frame 214"', "Nómbralas por su función"],
    ],
    practices: [
      "Prueba con textos largos y vacíos",
      "Separa exploración de versión lista",
      "Comparte en modo lectura",
    ],
    activity: {
      objective: "Convertir una maqueta en un archivo que resista cambios.",
      minutes: 130,
      resources: ["Figma", "Una pantalla propia", "Otra persona"],
      criteria: [
        "Tres piezas usan auto layout",
        "La pantalla solo tiene instancias",
        "El texto de 60 caracteres no rompe nada",
      ],
      deliverable: "Enlace de solo lectura y preguntas recibidas.",
      feedback:
        "Compara las preguntas que te hicieron con tu lista de entrega. Las que se repitan deberían estar escritas en el archivo.",
    },
    review: [
      [
        "¿Qué hace la opción de llenar el contenedor en auto layout?",
        "El elemento ocupa el espacio disponible",
        "Lo pinta",
        "Lo borra",
        "Lo bloquea",
      ],
      [
        "En Figma, ¿qué es una instancia de un botón?",
        "Una copia conectada al componente principal",
        "Una captura",
        "Un archivo nuevo",
        "Un comentario",
      ],
      {
        open: "¿Qué se incluye en una lista de entrega en Figma?",
        expected:
          "Versión lista, estados, medidas o variables, textos, comportamiento en varios anchos y notas de accesibilidad.",
      },
    ],
    reviewMode: "practica",
  },
  "Contar tu caso de diseño": {
    opening:
      'Tu portafolio muestra doce pantallas perfectas. La persona que entrevista pregunta: "¿y por qué está ahí ese botón?". Silencio. Ese silencio es lo que vamos a llenar.',
    demo: [
      [
        "Una idea descartada en primer plano",
        '"Esto parecía mejor y falló con cuatro de cinco." En una frase mostré que pruebo, que escucho y que cambio.',
      ],
      [
        "Resultado sin adornos",
        'No se lanzó. Lo digo. "En la segunda prueba, cinco completaron la tarea; en la primera, dos." Eso sí lo vi.',
      ],
    ],
    realCase:
      "Cuando un amigo te cuenta cómo se perdió en la carretera, lo bueno no es que llegó. Es la parte del desvío.",
    closing:
      "Problema, decisión, desvío, evidencia y límites. Treinta segundos primero, diez minutos después. Con esto terminas la carrera.",
    summary: [
      "Un caso cuenta problema, decisiones, evidencia y resultado.",
      "El proceso con sus desvíos convence más que la pantalla final.",
      "Se dice qué hiciste tú, qué hizo el equipo y qué no se pudo medir.",
    ],
    mistakes: [
      ["Contar el proceso como receta perfecta", "Muestra dónde cambió de rumbo"],
      ['Decir "aumentó las ventas 40 %" sin medir', "Cuenta solo lo que comprobaste"],
      ["Esconder el trabajo de otros", "Nombra tu parte y la del equipo"],
    ],
    practices: [
      "Escribe primero el resumen",
      "Pide permiso para mostrar material ajeno",
      "Ensaya con alguien que no diseñe",
    ],
    activity: {
      objective: "Entregar y defender el proyecto final de la carrera.",
      minutes: 1200,
      resources: ["Todo tu proyecto", "Diez participantes en dos rondas", "Un lugar para publicar"],
      criteria: [
        "Dos rondas con cambios entre ellas",
        "Funciona en 360 y 1440",
        "El caso dice qué no se comprobó",
      ],
      deliverable: "Prototipo, sistema, investigación, caso y presentación.",
      feedback:
        "Cuéntale el resumen de treinta segundos a alguien de tu familia. Si te hace una pregunta sobre el problema y no sobre los colores, funcionó.",
    },
    review: [
      [
        "¿Qué debe entenderse en el resumen de un caso?",
        "Qué problema era, qué hiciste y qué cambió",
        "Qué programas usas",
        "Tu color favorito",
        "Cuántas pantallas hay",
      ],
      [
        "¿Qué haces con información confidencial de un proyecto?",
        "Pedir permiso, ocultarla o no publicarla",
        "Publicarla en pequeño",
        "Ponerla al final",
        "Cambiarle el título",
      ],
      {
        open: "¿Por qué contar una alternativa que descartaste?",
        expected: "Porque muestra el criterio y la evidencia con que tomas decisiones.",
      },
    ],
    reviewMode: "practica",
  },
  "Usabilidad: que se pueda usar sin pensar": {
    opening:
      '"Es que la gente no lee." No. La gente llegó con afán, un bebé en brazos y dos rayas de señal. El que no leyó la situación fuiste tú.',
    demo: [
      [
        "Hallazgo flojo contra hallazgo útil",
        '"El menú es confuso" no sirve. "Cancelar está dentro de Ayuda; hay que abrir tres pantallas" ya tiene pantalla, hecho y efecto.',
      ],
      [
        "Escala de gravedad aplicada",
        "Un botón torcido, uno. Pagar dos veces, cuatro. Empiezo por el cuatro, aunque el torcido me quite el sueño.",
      ],
    ],
    realCase:
      'Nadie necesita manual para usar un balde. Si a tu balde hay que pegarle un letrero que diga "agarre aquí", revisa el balde.',
    closing:
      "Principios para mirar, hallazgos con evidencia, gravedad para ordenar y personas reales para confirmar.",
    summary: [
      "La interfaz muestra qué pasa, habla claro y deja deshacer.",
      "Una revisión usa principios, no gustos.",
      "La gravedad ordena qué se corrige primero.",
    ],
    mistakes: [
      ["Escribir opiniones como hallazgos", "Di pantalla, hecho y consecuencia"],
      ["Mandar datos falsos en un trámite real", "Detente antes de enviar"],
      ["Arreglar lo fácil primero", "Ordena por gravedad"],
    ],
    practices: [
      "Revisa a solas y después compara",
      "Mira también los mensajes de espera",
      "Señala lo que funciona bien",
    ],
    activity: {
      objective: "Auditar un trámite y defender qué se arregla primero.",
      minutes: 90,
      resources: ["Un trámite digital real", "La tabla de la clase"],
      criteria: [
        "Seis hallazgos con captura",
        "La gravedad está justificada",
        "Se dice cómo comprobar la mejora",
      ],
      deliverable: "Tabla, capturas sin datos y solución dibujada.",
      feedback:
        "Pide a otra persona que ordene tus seis hallazgos sin ver tu orden. Donde no coincidan, falta explicar el daño.",
    },
    review: [
      [
        "¿Qué es una revisión heurística?",
        "Comparar una interfaz con principios de usabilidad conocidos",
        "Una encuesta masiva",
        "Una prueba de velocidad",
        "Un rediseño completo",
      ],
      [
        "¿Qué datos ayudan a decidir la gravedad de un problema?",
        "Cuánto daña la tarea, a cuántos afecta y si se repite",
        "El tamaño del ícono",
        "La antigüedad del sitio",
        "El navegador",
      ],
      {
        open: "¿Qué quiere decir que el sistema muestre su estado?",
        expected:
          "Que siempre informa qué está pasando, por ejemplo cargando, guardado o fallido, sin que la persona tenga que adivinar.",
      },
    ],
    reviewMode: "practica",
  },
  "Diseño centrado en las personas": {
    opening:
      "Un equipo pone una foto de usuarios sonriendo en la pared y diseña lo que ya había decidido. La foto, eso sí, quedó muy centrada.",
    demo: [
      [
        "Ocho afirmaciones, dos colores",
        "Verde lo que vi. Naranja lo que supongo. Hay siete naranjas. No es un fracaso: es la lista de lo que debo averiguar.",
      ],
      [
        "Flecha que se devuelve",
        "Probamos y nadie entendió para qué servía. No toca cambiar el botón. Toca volver a entender la necesidad.",
      ],
    ],
    realCase:
      "Una abuela que cose no corta la tela en la fecha programada. Mide, prueba con alfileres, vuelve a medir. Y luego corta.",
    closing:
      "Entender el contexto, definir lo necesario, crear y evaluar, volviendo cuantas veces haga falta. Con las personas, no solo para ellas.",
    summary: [
      "Son cuatro actividades: entender, definir, crear y evaluar.",
      "Toda idea empieza como un supuesto que se comprueba.",
      "También importa quién quedó por fuera de la investigación.",
    ],
    mistakes: [
      ["Hacer todo lo que piden", "Busca la necesidad detrás del pedido"],
      ["Consultar cuando ya está todo decidido", "Invita al comienzo"],
      ["Diseñar solo para quien es fácil de contactar", "Pregunta quién falta"],
    ],
    practices: [
      "Marca los supuestos con un color",
      "Comprueba primero el más peligroso",
      "Cuenta a los participantes qué cambió",
    ],
    activity: {
      objective: "Separar lo que sabes de lo que supones sobre las personas.",
      minutes: 100,
      resources: ["Una idea de servicio", "Dos personas o un lugar para observar"],
      criteria: [
        "Ocho afirmaciones clasificadas",
        "Se eligieron las dos más peligrosas",
        "La comprobación cambió algo o lo confirmó con evidencia",
      ],
      deliverable: "Mapa de supuestos y relato del cambio.",
      feedback:
        "Mira a quién consultaste. ¿Quién quedaría por fuera si el servicio saliera mañana? Esa es la siguiente conversación.",
    },
    review: [
      [
        "¿Por qué el diseño centrado en las personas es iterativo?",
        "Porque lo aprendido al evaluar obliga a revisar pasos anteriores",
        "Porque es más caro",
        "Porque nunca termina nada",
        "Porque lo pide el cliente",
      ],
      [
        "¿Qué es un supuesto?",
        "Algo que creemos cierto y no hemos comprobado",
        "Un requisito legal",
        "Un dato medido",
        "Una pantalla",
      ],
      {
        open: "¿Qué diferencia hay entre lo que alguien pide y lo que necesita?",
        expected:
          "Lo que pide es su idea de solución; la necesidad es lo que intenta lograr, y puede resolverse de otras formas.",
      },
    ],
    reviewMode: "practica",
  },
  "Grillas y espaciado": {
    opening:
      "Mira esta pantalla borrosa. No lees nada, pero ya sabes cuántos grupos hay. Eso lo hizo el espacio. Las letras todavía no han trabajado.",
    demo: [
      [
        "Etiqueta huérfana",
        "Está a 16 del campo de arriba y a 16 del suyo. La acerco a 6. Encontró a su familia.",
      ],
      [
        "Medidas anotadas: 13, 18, 21, 25",
        "Nadie las eligió, se fueron quedando. Las llevo a 12, 16, 24 y 32. La misma pantalla, peinada.",
      ],
    ],
    realCase:
      "En un parqueadero sin rayas caben los mismos carros. Solo que cada uno decide, y al mediodía nadie sale.",
    closing:
      "Columnas para alinear, espacio para agrupar, pocas medidas y densidad según el uso. Primero mueve, después dibuja líneas.",
    summary: [
      "Las columnas alinean; el espacio agrupa.",
      "Lo relacionado va cerca y lo distinto va lejos.",
      "Una escala corta de medidas mantiene el orden.",
    ],
    mistakes: [
      ["Meter cajas para separar", "Prueba primero con espacio"],
      ["Dejar un párrafo de lado a lado", "Limita su ancho"],
      ["Seguir la grilla aunque estorbe", "Es una ayuda; sáltala con una razón"],
    ],
    practices: [
      "Más espacio entre grupos que dentro de ellos",
      "Guarda las medidas como variables",
      "Mira la pantalla borrosa",
    ],
    activity: {
      objective: "Mejorar una pantalla usando únicamente espacio y alineación.",
      minutes: 90,
      resources: ["Una pantalla existente", "Figma o papel", "Dos personas"],
      criteria: [
        "Seis medidas iniciales anotadas",
        "La escala nueva se respeta",
        "No hay líneas ni cajas nuevas",
      ],
      deliverable: "Antes, después, medidas y grupos que vieron.",
      feedback:
        "¿Vieron los grupos que planeaste? Si vieron uno menos, busca dos bloques con demasiado poco aire entre ellos.",
    },
    review: [
      [
        "¿Qué son los márgenes en una grilla?",
        "El espacio entre el contenido y los bordes de la pantalla",
        "Las columnas del centro",
        "Las líneas de color",
        "Los títulos",
      ],
      [
        "¿Cuándo conviene una pantalla más densa?",
        "Cuando alguien compara muchos datos y la usa todos los días",
        "En una portada",
        "En un aviso",
        "Nunca",
      ],
      {
        open: "¿Cómo agrupa el espacio sin usar líneas?",
        expected: "Dejando cerca lo que va junto y separando más lo que pertenece a otro grupo.",
      },
    ],
    reviewMode: "practica",
  },
  "Entrega a desarrollo (handoff)": {
    opening:
      '"Está todo en Figma." Seis palabras que han costado meses de trabajo. ¿Qué pasa si la lista está vacía? ¿Y si el nombre tiene 45 letras? No estaba todo en Figma.',
    demo: [
      [
        "Lista de estados junto a la pantalla",
        "Vacío, cargando, error, un elemento, doscientos. Dibujo los cinco. Si no los dibujo yo, alguien los inventará a medianoche.",
      ],
      [
        "Comentario sobre lo construido",
        '"Se ve raro" no sirve. "El espacio entre título y texto es 12 y debe ser 24, en celular" se arregla en un minuto.',
      ],
    ],
    realCase:
      'Cuando dejas a tu perro con un vecino, no dices "es un perro". Dices a qué hora come, qué le asusta y qué hacer si no come.',
    closing:
      "Invita temprano a quien construye, entrega comportamientos, cubre los extremos y revisa juntos hasta verlo funcionando.",
    summary: [
      "La entrega empieza cuando se invita a quien va a construir.",
      "El archivo muestra estados, medidas, textos reales y reglas.",
      "Se termina al revisar juntos la versión que ya funciona.",
    ],
    mistakes: [
      ["Mostrar el diseño cuando ya es definitivo", "Conversa desde los bocetos"],
      ["Entregar solo medidas", "Explica qué pasa cuando cambia el contenido"],
      ["Desaparecer después del enlace", "Revisa lo construido en un celular real"],
    ],
    practices: [
      "Marca qué está listo y qué no",
      "Escribe el orden del teclado",
      "Acepta que la solución técnica mejore tu idea",
    ],
    activity: {
      objective: "Preparar una entrega que otra persona entienda sin ti.",
      minutes: 120,
      resources: ["Una pantalla de tu proyecto", "Alguien que la describa o construya"],
      criteria: [
        "Cinco estados y dos reglas de contenido",
        "Soporta 45 letras y cero datos",
        "Cada duda generó una corrección",
      ],
      deliverable: "Archivo corregido, dudas y cambios.",
      feedback:
        "¿Cuántas dudas fueron de medidas y cuántas de comportamiento? Casi siempre ganan las segundas, y casi siempre faltan en el archivo.",
    },
    review: [
      [
        "¿Qué es el handoff?",
        "La entrega y el acompañamiento del diseño a quienes lo construyen",
        "Un archivo de respaldo",
        "La venta del producto",
        "Una reunión de ventas",
      ],
      [
        "¿Qué necesita saber quien programa además de medidas?",
        "Cómo se comporta con otros datos, anchos y errores",
        "La historia del logotipo",
        "Tus bocetos descartados",
        "Tu horario de almuerzo",
      ],
      {
        open: "¿Por qué hablar con desarrollo antes de terminar?",
        expected:
          "Porque pueden señalar límites, costos y mejores opciones cuando todavía es barato cambiar.",
      },
    ],
    reviewMode: "practica",
  },
};

export default guides;
