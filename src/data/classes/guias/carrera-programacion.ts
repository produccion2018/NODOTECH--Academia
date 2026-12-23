import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  Algoritmos: {
    opening:
      'Pídele a alguien que prepare un tinto siguiendo tus instrucciones al pie de la letra. Si dices "ponle café", ¿cuánto? Hoy aprendes a no dejar huecos.',
    demo: [
      [
        "Pseudocódigo del parqueadero en un tablero",
        "Entrada: minutos. Salida: valor. En medio, pasos que no dejan nada a la imaginación. Todavía no hay lenguaje, solo orden.",
      ],
      [
        "Tabla de prueba de escritorio",
        "Me hago pasar por la computadora. Una columna por variable, una fila por paso. Con dos horas y diez minutos llego a siete mil.",
      ],
    ],
    realCase:
      "Las instrucciones para hacer la fila en una notaría son un algoritmo: toma turno, espera tu número, pasa a la ventanilla. Cuando falta un paso, todos preguntan lo mismo.",
    closing:
      "Entrada, proceso, salida y prueba a mano. Si no puedes explicarlo en papel, el código tampoco lo sabrá.",
    mistakes: [
      ["Empezar escribiendo código", "Escribe primero entrada, salida y pasos"],
      ["Probar solo el caso fácil", "Agrega vacío, cero, empate y el valor justo del límite"],
    ],
    practices: [
      "Usa verbos concretos en cada paso",
      "Pide a otra persona que lo siga",
      "Compara dos soluciones por cantidad de pasos",
    ],
    activity: {
      objective: "Describir procesos sin ambigüedad y comprobarlos a mano.",
      minutes: 45,
      resources: ["Papel y lápiz", "Una persona que siga tus pasos"],
      criteria: [
        "Entrada y salida están definidas en los cuatro",
        "Dos pruebas de escritorio incluyen límites",
        "Registra dónde dudó quien siguió los pasos",
      ],
      deliverable: "Fotos o documento con los cuatro algoritmos y las pruebas.",
      feedback:
        "Cada vez que tu ayudante adivinó, faltaba una instrucción. Esa lista de dudas es la mejor corrección que puedes recibir.",
    },
    review: [
      [
        "¿Qué es un algoritmo?",
        "Una secuencia finita de pasos precisos para resolver un problema",
        "Un lenguaje de programación",
        "Un computador rápido",
        "Una fórmula secreta",
      ],
      [
        '¿Qué describe la "salida" de un algoritmo?',
        "El resultado que debe entregar",
        "El último error",
        "Los datos que recibe",
        "El botón de cerrar",
      ],
      {
        open: "¿Qué es una prueba de escritorio?",
        expected:
          "Seguir los pasos a mano anotando el valor de cada variable para comprobar el resultado.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Constantes: {
    opening:
      "Abres un código de hace un año y encuentras un punto diecinueve suelto. ¿Descuento? ¿Impuesto? ¿Suerte? Hoy desaparecen los números misteriosos.",
    demo: [
      [
        "Cálculo con 0.19 y 8000 sueltos",
        "Funciona, pero nadie sabe qué significan. Les pongo nombre: IVA y TARIFA_BASE.",
      ],
      [
        "const con un array al que se le hace push",
        "Agrego un elemento y no hay error. Const protege la etiqueta, no lo que hay adentro.",
      ],
    ],
    realCase:
      "Cuando sube el pasaje, un sistema bien escrito cambia una línea. Uno mal escrito obliga a buscar el número viejo en cuarenta archivos, y siempre queda uno.",
    closing:
      "Const por defecto y nombres para los valores que tienen significado. Tu yo del futuro te lo va a agradecer.",
    mistakes: [
      ["Creer que const vuelve inmutable un objeto", "Solo impide reasignar; para copiar usa ..."],
      ["Nombrar constantes como OCHO_MIL", "Di qué es, no cuánto vale: TARIFA_BASE"],
    ],
    practices: [
      "Reúne las tarifas al comienzo del archivo",
      "Mayúsculas para valores fijos del negocio",
      "Incluye la unidad en el nombre: ESPERA_MS",
    ],
    activity: {
      objective: "Reemplazar números sueltos por nombres y medir la diferencia al cambiar tarifas.",
      minutes: 30,
      resources: ["Editor de código", "Las tarifas del enunciado"],
      criteria: [
        "No quedan números con significado sin nombre",
        "Compara cuántas líneas cambió en cada versión",
        "Justifica cada let",
      ],
      deliverable: "Las dos versiones del programa y la comparación.",
      feedback:
        "No todo número necesita constante. El 100 de un porcentaje se entiende solo; el 150.000 del envío gratis, no.",
    },
    review: [
      [
        "¿Qué error da reasignar una constante?",
        "TypeError: Assignment to constant variable",
        "Ninguno",
        "404",
        "SyntaxError en la línea del let",
      ],
      [
        "¿Cuál es el mejor nombre para 86400000?",
        "MILISEGUNDOS_POR_DIA",
        "NUMERO_GRANDE",
        "DATO",
        "OCHENTA_Y_SEIS",
      ],
      {
        open: "¿Qué es un número mágico y por qué se evita?",
        expected:
          "Un valor escrito directo en el código sin explicar qué es; dificulta entenderlo y cambiarlo.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Operadores: {
    opening:
      "Una propina de cero es una respuesta válida. Pero hay un operador que se niega a creerlo. Hoy sabrás cuál y cómo evitarlo.",
    demo: [
      [
        "Consola con % para repartir turnos",
        "Diez módulo tres da uno: sobra una persona. Con módulo dos sé si es par.",
      ],
      [
        'usuario?.nombre ?? "Invitado"',
        "Si no hay usuario no falla, y si no hay nombre pone uno. Dos operadores, un problema menos.",
      ],
    ],
    realCase:
      "En la cuenta de un restaurante entre siete, la división casi nunca es exacta. Alguien tiene que decidir quién pone los pesos que faltan. Ese detalle también se programa.",
    closing: "Convierte, compara con tres iguales y elige bien el valor por defecto.",
    mistakes: [
      ["Usar || para una propina opcional", "Con 0 elegiría el valor sugerido; usa ??"],
      ["Comparar decimales con ===", "Trabaja en pesos enteros o redondea"],
    ],
    practices: [
      "Agrupa con paréntesis para que se lea",
      "Un ternario, no tres",
      "Prueba siempre con cero",
    ],
    activity: {
      objective: "Dominar conversiones y operadores en una calculadora real.",
      minutes: 40,
      resources: ["Papel y consola", "Una factura de restaurante"],
      criteria: [
        "Las quince predicciones fueron escritas antes",
        "La propina 0 se respeta",
        "Rechaza cero personas con un mensaje",
      ],
      deliverable: "Tabla de predicciones y programa.",
      feedback:
        "Si divides $100.000 entre 3 y redondeas, sobran o faltan pesos. Mostrar la diferencia es más honesto que esconderla.",
    },
    review: [
      ["¿Qué operador calcula una potencia?", "**", "^", "%", "//"],
      ["¿Qué da `!true || true`?", "true", "false", "undefined", "Un error"],
      {
        open: "¿Cuál es la diferencia entre || y ???",
        expected:
          "|| reemplaza cualquier valor falso, incluido 0 y texto vacío; ?? solo null y undefined.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Objetos: {
    opening:
      "Un libro de la biblioteca tiene título, autora, temas y copias. Guardarlo en cinco variables sueltas es perderlo. Un objeto lo mantiene junto.",
    demo: [
      [
        "Object.entries sobre un conteo de temas",
        "Cada par sale como clave y valor. Así recorro un objeto como si fuera una lista.",
      ],
      [
        "Préstamo que devuelve una copia nueva",
        "Uso los tres puntos y cambio solo las copias disponibles. Muestro el original: sigue intacto.",
      ],
    ],
    realCase:
      'En una biblioteca, el sistema no guarda "El coronel no tiene quien le escriba, prestado a Marta" en un texto. Guarda un libro, una persona y un préstamo que los relaciona.',
    closing:
      "Junta lo que describe a una misma cosa, nombra bien y devuelve copias cuando no quieras sorpresas.",
    mistakes: [
      ["Comparar dos objetos con ===", "Compara sus propiedades o su identificador"],
      [
        "Copiar con ... un objeto con listas adentro y modificarlas",
        "Copia también la lista interna",
      ],
    ],
    practices: [
      "Dale un id a cada objeto",
      "Usa siempre las mismas propiedades",
      "Dibuja la estructura antes de escribirla",
    ],
    activity: {
      objective:
        "Representar una biblioteca y registrar préstamos sin alterar los datos originales.",
      minutes: 45,
      resources: ["Editor de código", "Papel para el diagrama"],
      criteria: [
        "Libros y préstamos se relacionan por identificador",
        "La función de préstamo devuelve una copia",
        "El conteo por tema es correcto",
      ],
      deliverable: "Archivo del modelo y diagrama.",
      feedback:
        "Si guardaste el nombre del libro dentro del préstamo, funciona hasta que haya dos con el mismo nombre. Usa el id.",
    },
    review: [
      ["¿Qué devuelve Object.keys({ a: 1, b: 2 })?", '["a", "b"]', "[1, 2]", "2", "{ a, b }"],
      [
        "¿Qué hace `delete libro.nota`?",
        "Elimina esa propiedad",
        "Borra el libro",
        "La pone en null",
        "Da error siempre",
      ],
      {
        open: "¿Por qué una función debería devolver una copia en vez de modificar el objeto recibido?",
        expected: "Para no cambiar por sorpresa datos que otra parte del programa está usando.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Resolución de problemas": {
    opening:
      "Pantalla en blanco, cursor titilando, nada en la cabeza. Le pasa a quien lleva una semana y a quien lleva veinte años. La diferencia es tener método.",
    demo: [
      [
        "Reto de los billetes dividido en versiones",
        "Versión uno: solo un billete de veinte mil. Versión dos: dos denominaciones. No resuelvo todo; resuelvo algo que funciona.",
      ],
      [
        "Depurador pausado con variables visibles",
        "Mi hipótesis era que el resto no se actualizaba. Lo veo aquí: tenía razón. Un solo cambio y pruebo.",
      ],
    ],
    realCase:
      "Quien arma un mueble no abre todas las bolsas a la vez. Separa piezas, arma una pata, comprueba que no cojea y sigue.",
    closing:
      "Ejemplos primero, versiones pequeñas después y un cambio a la vez. El bloqueo no se espera: se divide.",
    mistakes: [
      ["Cambiar varias cosas hasta que funcione", "Cambia una y anota qué pasó"],
      [
        'Pedir ayuda con "no me funciona"',
        "Muestra qué esperabas, qué ocurrió y un ejemplo mínimo",
      ],
    ],
    practices: [
      "Escribe tres ejemplos de entrada y salida antes de programar",
      "Guarda cada versión que funcione",
      "Explícaselo en voz alta a un objeto",
    ],
    activity: {
      objective: "Aplicar un método completo y dejar evidencia del proceso.",
      minutes: 60,
      resources: ["Editor y depurador", "Cuaderno para el diario"],
      criteria: [
        "Cada reto tiene tres ejemplos previos",
        "El diario incluye mensaje, hipótesis y solución",
        "Adjunta captura del depurador con variables",
      ],
      deliverable: "Diario y código de los tres retos.",
      feedback:
        "1900 no fue bisiesto y 2000 sí. Si tu programa falla ahí, revisa la regla de los siglos: divisible por 400.",
    },
    review: [
      [
        "¿Cuál es el primer paso ante un problema nuevo?",
        "Entender qué entra y qué debe salir",
        "Buscar código para copiar",
        "Elegir los colores",
        "Instalar una librería",
      ],
      [
        "¿Qué haces cuando un reto es muy grande?",
        "Lo divido en versiones pequeñas que funcionen",
        "Lo escribo todo de una vez",
        "Lo abandono",
        "Espero inspiración",
      ],
      {
        open: "¿Qué información das al pedir ayuda?",
        expected:
          "Qué esperaba, qué ocurrió, el mensaje exacto y un ejemplo mínimo que reproduzca el problema.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Manipulación de elementos": {
    opening:
      "Borras a una persona de la lista, y el teclado se pierde en la nada. Detalles así separan una página que funciona de una que se puede usar.",
    demo: [
      [
        "Botón eliminar con data-id",
        "Cada botón lleva el identificador de su fila. Con dataset lo leo y sé exactamente a quién quitar.",
      ],
      [
        "Foco que pasa al siguiente elemento",
        'Elimino y llevo el foco al que sigue. Con lector de pantalla, además, se escucha "quedan tres".',
      ],
    ],
    realCase:
      "En una lista de asistencia digital, si al borrar un nombre el cursor salta al inicio, quien usa teclado debe recorrer de nuevo cuarenta nombres. Una línea de código lo evita.",
    closing: "Dibuja desde datos, inserta como texto y cuida dónde queda el foco.",
    mistakes: [
      ["Buscar la fila por el nombre visible", "Usa un identificador en data-id"],
      ["No contemplar la lista vacía", "Muestra un mensaje con la siguiente acción"],
    ],
    practices: [
      "Una función que cree un elemento y otra que dibuje todos",
      "Agrupa cambios con un fragmento cuando sean muchos",
      "Colores en CSS, estados con clases",
    ],
    activity: {
      objective: "Construir una lista accesible que cambia sin recargar.",
      minutes: 50,
      resources: ["Editor y navegador", "Seis inscritos inventados"],
      criteria: [
        "Eliminar y cambiar estado funcionan por identificador",
        "El foco no se pierde al eliminar",
        "El nombre con etiquetas se ve literal",
      ],
      deliverable: "Página funcionando y video corto o capturas del uso con teclado.",
      feedback:
        'Prueba eliminar el último de la lista: no hay "siguiente". ¿A dónde va el foco? Al título es una buena respuesta.',
    },
    review: [
      [
        "¿Dónde se guarda un identificador en un elemento HTML propio?",
        "En un atributo data-id",
        "En el color",
        "En el alt",
        "En el comentario",
      ],
      [
        '¿Qué hace role="status"?',
        "Anuncia cambios a lectores de pantalla",
        "Cambia el estado del servidor",
        "Oculta el elemento",
        "Valida un formulario",
      ],
      {
        open: "¿Por qué mover el foco al eliminar un elemento?",
        expected:
          "Para que quien usa teclado o lector de pantalla continúe desde un lugar lógico y no se pierda.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Formularios en JavaScript": {
    opening:
      'Doble clic en "Enviar" y llegan dos inscripciones. Hoy vas a construir un formulario que sabe esperar, fallar y agradecer.',
    demo: [
      [
        "new FormData(formulario) en consola",
        "Tomo todo de una vez usando los name. El que no tenga name no aparece, y así descubro cuál olvidé.",
      ],
      [
        'Botón deshabilitado con el texto "Enviando…"',
        "Mientras espera no se puede enviar otra vez, y la persona sabe que algo ocurre.",
      ],
    ],
    realCase:
      "En la inscripción a un curso gratuito con cupo, un fallo de red borró todo lo escrito y la mitad no volvió a llenarlo. Conservar los datos valía media inscripción.",
    closing:
      "Escucha submit, convierte tipos, muestra cuatro estados y nunca borres lo que alguien escribió si algo falló.",
    mistakes: [
      ["Leer casillas con get", "Usa getAll para varias con el mismo nombre"],
      ["Limpiar el formulario antes de confirmar", "Límpialo solo cuando el envío funcione"],
    ],
    practices: [
      "Texto del botón que describa el estado",
      "Convierte edad y cantidades al leer",
      "Mensajes de éxito que digan qué sigue",
    ],
    activity: {
      objective: "Manejar el ciclo completo de envío, incluidas las fallas.",
      minutes: 50,
      resources: ["Editor y navegador", "Una promesa simulada que falle a veces"],
      criteria: [
        "Los cuatro estados se pueden observar",
        "El doble clic produce un solo envío",
        "Los datos se conservan al fallar",
      ],
      deliverable: "Página y tabla de esperado contra ocurrido.",
      feedback:
        "Si al presionar Enter se envía dos veces, estás escuchando el clic y el submit. Deja solo submit.",
    },
    review: [
      ["¿Qué método lee varias casillas con el mismo name?", "getAll", "get", "find", "value"],
      [
        "¿Qué haces con el botón mientras se envía?",
        "Lo deshabilito y muestro que está enviando",
        "Lo elimino",
        "Nada",
        "Cambio de página",
      ],
      {
        open: "¿Cuáles son los cuatro estados de un formulario al enviarse?",
        expected: "En reposo, enviando, éxito y error.",
      },
    ],
    reviewMode: "sin-ia",
  },
  JSON: {
    opening:
      "Dos programas que hablan idiomas distintos necesitan un traductor común. Ese traductor se llama JSON y cabe en una hoja.",
    demo: [
      [
        "stringify con sangría de dos espacios",
        "Le pido que lo escriba bonito. Sigue siendo texto: no puedo pedirle punto nombre.",
      ],
      [
        "Fecha antes y después del viaje",
        "Entró una fecha y salió un texto. La convierto otra vez con new Date.",
      ],
    ],
    realCase:
      "Cuando cambias de celular y exportas tus contactos, el archivo que viaja es texto con reglas estrictas. Si falta una comilla, el otro teléfono no entiende nada.",
    closing: "Texto para viajar, objeto para trabajar, y desconfianza de todo lo que llega.",
    mistakes: [
      [
        "Suponer que un JSON válido trae los campos correctos",
        "Comprueba nombre y teléfono después de leer",
      ],
      ["Enviar undefined y esperar que llegue", "Desaparece; usa null si importa"],
    ],
    practices: [
      "Rodea parse con try/catch",
      "Revive fechas de forma explícita",
      "No incluyas secretos: todo lo enviado se puede ver",
    ],
    activity: {
      objective: "Exportar e importar datos y resistir textos dañados.",
      minutes: 45,
      resources: ["Editor y navegador", "Contactos inventados"],
      criteria: [
        "Las cinco pruebas muestran mensajes distintos y claros",
        "Las fechas vuelven como Date",
        "Se rechazan contactos incompletos",
      ],
      deliverable: "Página de la agenda y tabla con las cinco pruebas.",
      feedback:
        'El texto vacío también falla: parse no lo considera un objeto vacío. Si tu mensaje dice "archivo dañado", quizá "no pegaste nada" ayude más.',
    },
    review: [
      ["¿Qué valor NO admite JSON?", "Una función", "Un número", "null", "Una lista"],
      [
        "¿Qué recibes al convertir una fecha con stringify y luego parse?",
        "Un texto",
        "Un objeto Date",
        "Un número",
        "null",
      ],
      {
        open: "¿Qué diferencia hay entre un objeto de JavaScript y un JSON?",
        expected:
          "El objeto vive en la memoria del programa; JSON es texto con reglas estrictas para guardar o enviar datos.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Fetch: {
    opening:
      'Escribes "ric" en un buscador y salen los resultados de "r". Llegaron tarde y pisaron a los buenos. Hoy arreglamos esa carrera.',
    demo: [
      [
        "Pestaña Red con tres búsquedas y dos canceladas",
        "Cada letra cancela la anterior con AbortController. Solo la última pinta la pantalla.",
      ],
      [
        "POST con cabecera Content-Type",
        "Sin esta cabecera el servidor recibe el cuerpo, pero no sabe que es JSON.",
      ],
    ],
    realCase:
      "En el bus, con señal que va y viene, una aplicación sin límite de tiempo se queda girando para siempre. Ocho segundos y un botón de reintentar devuelven el control.",
    closing:
      'Comprueba ok, limita la espera, cancela lo viejo y distingue "no hay resultados" de "no hay conexión".',
    mistakes: [
      ["Tratar todo error igual", "Separa sin resultados, sin conexión y falla del servidor"],
      ["Buscar en cada letra", "Espera unos milisegundos tras la última"],
    ],
    practices: [
      "Usa Promise.all si los pedidos no dependen entre sí",
      "Simula 3G antes de entregar",
      "Muestra algo útil mientras carga",
    ],
    activity: {
      objective: "Construir un buscador robusto frente a mala conexión.",
      minutes: 60,
      resources: ["API pública de Rick and Morty", "Simulación de red del navegador"],
      criteria: [
        "Las búsquedas viejas se cancelan",
        "Hay límite de ocho segundos",
        "La tabla cubre sin internet, 3G y sin resultados",
      ],
      deliverable: "Buscador funcionando y tabla de casos.",
      feedback:
        "Al cancelar, fetch lanza AbortError. Si ves un mensaje de error en pantalla cada vez que escribes, falta ignorar ese caso.",
    },
    review: [
      [
        "¿Qué propiedad dice si la respuesta fue exitosa?",
        "respuesta.ok",
        "respuesta.bien",
        "respuesta.json",
        "respuesta.fin",
      ],
      [
        "¿Con qué cancelas un fetch en curso?",
        "AbortController",
        "clearTimeout",
        "break",
        "return",
      ],
      {
        open: "¿Por qué un 404 no entra en catch?",
        expected:
          "Porque el servidor sí respondió; fetch solo falla si no se pudo completar la comunicación.",
      },
    ],
    reviewMode: "sin-ia",
  },
  APIs: {
    opening:
      "Un restaurante no te deja entrar a la cocina, pero te da una carta. Una API es esa carta: qué puedes pedir, cómo y con qué límites.",
    demo: [
      [
        "Documentación con URL base y un endpoint marcado",
        "Busco cuatro cosas: dirección, si pide clave, parámetros y límites. Todo lo demás puede esperar.",
      ],
      [
        "curl con parámetros y respuesta paginada",
        "Pedí cursos y me dio la página uno de tres. Si no reviso esto, creería que solo hay diez.",
      ],
    ],
    realCase:
      "La aplicación que te muestra dónde viene el bus no tiene buses: consulta la API de quien sí los tiene. Si pregunta cada segundo por millones de personas, la bloquean.",
    closing: "Lee antes de escribir, protege tu clave y respeta los límites.",
    mistakes: [
      [
        "Poner la clave secreta en el código de la página",
        "Guárdala en el servidor, en una variable de entorno",
      ],
      ["Reintentar sin parar ante un 429", "Espera lo que indique Retry-After"],
    ],
    practices: [
      "Prueba primero en la terminal",
      "Construye parámetros con URLSearchParams",
      "Lee las condiciones de uso",
    ],
    activity: {
      objective: "Investigar una API y consumirla con respeto por sus reglas.",
      minutes: 50,
      resources: ["Una API pública documentada", "Terminal o cliente de API"],
      criteria: [
        "La ficha tiene los ocho datos",
        "Provoca y explica un error",
        "La función se detiene en tres páginas",
      ],
      deliverable: "Ficha de la API y función, sin claves.",
      feedback:
        "Si no encontraste los límites en la documentación, anótalo como riesgo. Que no estén escritos no significa que no existan.",
    },
    review: [
      [
        "¿Qué es un endpoint?",
        "Una dirección concreta de la API para una operación",
        "El final del archivo",
        "Una contraseña",
        "El servidor completo",
      ],
      [
        "¿Qué significa que una respuesta esté paginada?",
        "Que llega por partes y hay que pedir las siguientes",
        "Que es un PDF",
        "Que tiene estilos",
        "Que está incompleta por error",
      ],
      {
        open: "¿Qué cuatro cosas buscas primero en la documentación de una API?",
        expected: "URL base, autenticación, parámetros del endpoint y límites de uso.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "TypeScript: tipos que avisan antes": {
    opening:
      'Escribiste "telfono" sin la e. JavaScript no dijo nada. El recibo salió con la palabra undefined y lo encontró tu cliente. Hoy contratas un corrector.',
    demo: [
      [
        "Editor que subraya cita.pacinete",
        "Ni siquiera ejecuté. Me dice que esa propiedad no existe y me sugiere la correcta.",
      ],
      [
        "Tipo Estado con tres opciones",
        'Escribo "confirmda" y se niega. Un texto libre lo habría aceptado feliz.',
      ],
    ],
    realCase:
      'El formulario de una aerolínea no te deja escribir "mañana" en la fecha: te ofrece un calendario. Un tipo hace eso con tu código, limita lo que puede entrar.',
    closing:
      "Empieza por tus datos y parámetros, usa uniones para los estados y valida aparte lo que llega de fuera.",
    summary: [
      "TypeScript revisa los tipos antes de ejecutar el programa.",
      "Una unión limita los valores que se aceptan.",
      "Los tipos desaparecen al ejecutar: lo que llega de fuera se valida aparte.",
    ],
    mistakes: [
      ["Poner any para que se calle", "Usa unknown y comprueba el tipo"],
      ["Confiar en los tipos para validar una API", "Valida al recibir, por ejemplo con Zod"],
    ],
    practices: [
      "Activa strict desde el primer día",
      "Deja que infiera lo evidente",
      "Lee la última línea del error",
    ],
    activity: {
      objective: "Convertir un programa y descubrir errores que estaban escondidos.",
      minutes: 50,
      resources: ["Un ejercicio en JavaScript", "Editor con TypeScript o el playground oficial"],
      criteria: [
        "No usa any",
        "Los estados son una unión",
        "Las tres líneas inválidas están comentadas con el mensaje que produjeron",
      ],
      deliverable: "Archivo .ts, lista de primeros errores y la explicación del error real.",
      feedback:
        "Si aparecieron cincuenta errores de golpe, no corras: define primero el tipo de tu dato principal y la mitad desaparecerá.",
    },
    review: [
      [
        "¿Qué escribes para que una función reciba solo números?",
        "(n: number)",
        "(number n)",
        "(n = number)",
        "(n as numero)",
      ],
      [
        "¿Qué es la inferencia de tipos?",
        "Que TypeScript deduce el tipo sin que lo escribas",
        "Que convierte textos en números",
        "Que borra errores",
        "Que adivina el futuro del código",
      ],
      {
        open: "¿Qué problema resuelve TypeScript y cuál no?",
        expected:
          "Detecta tipos y nombres equivocados antes de ejecutar; no valida los datos que llegan mientras el programa corre.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
