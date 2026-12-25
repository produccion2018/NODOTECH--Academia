import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "candado",
    hello:
      "En cuatro semanas tus cuentas, tu celular y tus fotos van a quedar mejor cuidados que hoy. No es teoría: cada módulo cambia algo tuyo.",
    hook: [
      "No te eligen a ti: eligen la puerta abierta",
      "La mayoría de los engaños se envían a miles de personas a la vez. No hace falta ser experto para salir de esa lista; hace falta cerrar unas cuantas puertas.",
    ],
    firstWeek: [
      "Haz una lista de tus cuentas importantes. Solo los nombres, nunca las claves",
      "Marca la que más daño causaría si alguien entrara",
      "Revisa si esa cuenta tiene verificación en dos pasos",
      "Cuéntale a una persona cercana que estás haciendo el curso: también le servirá",
    ],
    ai: "Un asistente puede explicarte un término o ayudarte a analizar un mensaje sospechoso, si antes le quitas nombres y números. Nunca le escribas contraseñas ni códigos.",
    doubts: [
      ["¿Voy a aprender a hackear?", "No. Aprendes a defenderte y a ayudar a otros a hacerlo"],
      [
        "¿Me van a pedir mis claves?",
        "Nunca. Si alguien te las pide en nombre del curso, es un engaño",
      ],
      ["¿Sirve si solo uso el celular?", "Sí. Casi todo el plan se aplica desde ahí"],
    ],
    closing:
      "Una advertencia antes de empezar: nadie de NODOTECH te pedirá contraseñas, códigos ni capturas donde se vean. En tus entregas, tápalos siempre.",
  },
  intro: {
    photo: "cerraduras",
    lead: "Seguridad digital es reducir la probabilidad de un problema y tener listo qué hacer si ocurre.",
    ideas: [
      [
        "Un robo de cuenta, paso a paso",
        {
          kind: "flujo",
          steps: [
            "Se filtra la clave de una tienda",
            "Prueban la misma en tu correo",
            "Entran",
            "Piden cambiar la clave del banco",
          ],
        },
        "Se corta en el segundo paso si cada cuenta tiene su propia contraseña.",
      ],
      [
        "Mucho efecto, poco esfuerzo",
        {
          kind: "tabla",
          headers: ["Acción", "Tiempo", "Qué frena"],
          rows: [
            ["Segundo paso en el correo", "5 min", "Que una clave robada alcance"],
            ["Actualizar el celular", "10 min", "Fallas ya conocidas"],
            ["Copia de las fotos", "30 min", "Perderlas con el equipo"],
          ],
        },
      ],
    ],
    tools: [
      ["Gestor de contraseñas", "Guardar claves largas y distintas"],
      ["Aplicación de códigos", "Segundo paso para entrar"],
      ["Disco o nube para copias", "Recuperar lo que importa"],
      ["Ajustes de seguridad de tus cuentas", "Ver quién y desde dónde entró"],
    ],
    closing:
      "Empieza por el correo principal. Quien lo controla puede cambiar la clave de casi todo lo demás.",
  },
  project: {
    brief:
      "Vas a escribir y aplicar tu plan de seguridad personal. No se evalúa cuánto sabes de amenazas, sino qué cambió: qué cuentas quedaron protegidas, qué copia puedes recuperar y qué harías en la primera hora de un incidente.",
    requirements: [
      "Inventario de cuentas y equipos, clasificados por importancia, sin claves",
      "Contraseña única y segundo paso en las cinco cuentas principales",
      "Copia de seguridad con una prueba de recuperación",
      "Equipos actualizados y con bloqueo de pantalla",
      "Hoja de emergencia con pasos y teléfonos oficiales",
      "Fecha de la próxima revisión",
    ],
    deliverables: [
      "Plan de dos a tres páginas",
      "Evidencias con los datos privados tapados",
      "Hoja de emergencia lista para imprimir",
    ],
    criteria: [
      "Cada medida responde a un riesgo tuyo",
      "La recuperación de la copia fue probada",
      "No se ve ningún dato privado en las evidencias",
      "Otra persona podría seguir la hoja de emergencia",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Inventario y cuentas protegidas",
      objective: "Asegurar primero lo que más daño haría perder.",
      steps: [
        "Entrega tu inventario clasificado en alta, media y baja importancia.",
        "Cambia la contraseña de las cinco principales con tu gestor.",
        "Activa el segundo paso y guarda los códigos de recuperación fuera del celular.",
        "Cierra las sesiones que no reconozcas y anota cuántas eran.",
      ],
      deliverable: "Inventario sin claves y lista de lo que cambiaste en cada cuenta",
      criteria: [
        "El correo principal está entre las protegidas",
        "Hay forma de entrar si se pierde el celular",
        "Los datos privados están tapados",
      ],
      feedback:
        "La pregunta que decide esta entrega: si mañana pierdes el celular, ¿puedes entrar a tu correo? Si la respuesta es no, resuelve eso antes de cualquier otra corrección.",
      days: 14,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "cadena",
      lead: "Conoces cómo piensan quienes engañan y aprendes a frenar a tiempo.",
      why: [
        "El engaño apunta a la prisa, no a la tecnología",
        "«Tu cuenta se cerrará hoy» funciona con cualquiera, incluso con expertos. La mejor defensa es una pausa y una llamada.",
      ],
      ideas: [
        [
          "Señales de un mensaje falso",
          {
            kind: "tabla",
            headers: ["Lo que dice", "Lo que busca"],
            rows: [
              ["«Último aviso»", "Que no pienses"],
              ["«No se lo cuentes a nadie»", "Que no te frenen"],
              ["«Dame el código que te llegó»", "Entrar en tu lugar"],
              ["«Ganaste»", "Que quieras creerlo"],
            ],
          },
        ],
        [
          "La regla del otro camino",
          {
            kind: "flujo",
            steps: [
              "Llega un aviso",
              "No toques el enlace",
              "Busca el número o la página oficial",
              "Pregunta por ese canal",
            ],
          },
          "Si era cierto, no pierdes nada. Si era falso, te salvaste.",
        ],
      ],
      before: [
        "Hiciste la lista de tus cuentas sin claves",
        "Tienes a mano el teléfono oficial de tu banco",
      ],
      project:
        "Clasificas tus cuentas por importancia y escribes los riesgos que de verdad te afectan.",
      check: [
        "¿Cuál de tus cuentas abre la puerta a las demás?",
        "¿Cómo comprobarías un mensaje de un familiar que pide dinero?",
        "¿Por qué un candado en la dirección no prueba que la página sea honesta?",
      ],
      guide: {
        title: "Tu mapa de riesgos",
        objective: "saber qué proteger primero y de qué.",
        minutes: 60,
        steps: [
          "Ordena tus cuentas en tres grupos según el daño que causaría perderlas.",
          "Escribe para cada una del grupo más importante qué podría hacer alguien desde adentro.",
          "Busca en tus mensajes tres intentos de engaño. No abras los enlaces.",
          "Marca en cada uno la señal que lo delata.",
          "Escribe tu regla personal para cuando alguien pida dinero o códigos, y compártela en tu casa.",
        ],
        deliverable: "Cuentas clasificadas, tres mensajes analizados y tu regla",
        criteria: [
          "El correo principal está donde corresponde",
          "Los mensajes no muestran datos de otros",
          "La regla cabe en una frase",
        ],
        feedback:
          "Si no encontraste mensajes falsos, revisa la carpeta de correo no deseado: es una buena escuela, siempre que no toques los enlaces.",
      },
    },
    "modulo-2": {
      photo: "cerraduras",
      lead: "Cambias las claves que se repiten por llaves únicas y les sumas un segundo cerrojo.",
      why: [
        "Una clave repetida es una llave maestra",
        "No importa lo ingeniosa que sea: si la usas en diez lugares y uno la pierde, las otras nueve quedan abiertas.",
      ],
      ideas: [
        [
          "Larga le gana a rara",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Corta y con símbolos",
                items: ["`P@ss1!`", "Difícil para ti, fácil para un programa"],
              },
              {
                title: "Cuatro palabras al azar",
                items: ["`lampara-rio-tenedor-lunes`", "Fácil para ti, muy larga para adivinar"],
              },
            ],
          },
          "No uses estos ejemplos: ya son públicos.",
        ],
        [
          "No todos los segundos pasos son iguales",
          {
            kind: "tabla",
            headers: ["Tipo", "Protección"],
            rows: [
              ["Mensaje de texto", "Mejor que nada; pueden robar la línea"],
              ["Aplicación de códigos", "Buena"],
              ["Llave de acceso o física", "La mejor contra páginas falsas"],
            ],
          },
        ],
      ],
      before: [
        "Sabes cuáles son tus cinco cuentas principales",
        "Puedes recibir códigos en tu celular",
      ],
      project: "Proteges las cinco cuentas principales. Es la preentrega.",
      check: [
        "¿Dónde guardaste los códigos de recuperación?",
        "¿Qué pasa si olvidas la clave maestra del gestor?",
        "¿Por qué no se dicta un código por teléfono aunque llamen «del banco»?",
      ],
      guide: {
        title: "Cinco cuentas en una tarde",
        objective: "dejar protegidas las cuentas que más importan.",
        minutes: 90,
        needs: ["Gestor de contraseñas instalado", "Papel para los códigos de recuperación"],
        steps: [
          "Crea una clave maestra larga que no uses en otro lugar.",
          "Empieza por el correo: clave nueva y segundo paso.",
          "Imprime o copia los códigos de recuperación y guárdalos donde guardas documentos.",
          "Repite con las otras cuatro.",
          "Prueba entrar desde otro equipo o una ventana privada para confirmar que todo funciona.",
        ],
        deliverable: "Lista de las cinco cuentas con lo que activaste en cada una",
        criteria: [
          "Las claves son distintas entre sí",
          "Probaste que puedes entrar",
          "Los códigos no están solo en el celular",
        ],
        feedback:
          "Si una cuenta no ofrece segundo paso, deja al menos una clave única y anótala como riesgo pendiente en tu plan.",
      },
    },
    "modulo-3": {
      photo: "respaldo",
      lead: "Cuidas los equipos, la conexión y las copias, y preparas la hoja que esperas no usar.",
      why: [
        "Algún día se pierde un celular",
        "Lo que decide si es una molestia o un desastre es lo que hiciste antes: una copia, un bloqueo y saber a quién llamar.",
      ],
      ideas: [
        [
          "La copia 3-2-1",
          {
            kind: "flujo",
            steps: ["3 copias de lo importante", "2 lugares distintos", "1 fuera de casa"],
          },
          "El original cuenta como una. Una copia que nunca se probó es una esperanza.",
        ],
        [
          "La primera hora",
          {
            kind: "tabla",
            headers: ["Minuto", "Haz"],
            rows: [
              ["0 a 10", "Cambia la clave desde un equipo seguro"],
              ["10 a 20", "Cierra las demás sesiones"],
              ["20 a 40", "Llama al banco si hay dinero en riesgo"],
              ["40 a 60", "Avisa a tus contactos y guarda pruebas"],
            ],
          },
        ],
      ],
      before: ["Tus cinco cuentas están protegidas", "Tienes dónde guardar una copia"],
      project: "Completas el plan con equipos, copias y la hoja de emergencia.",
      check: [
        "¿Cuándo recuperaste un archivo de tu copia por última vez?",
        "¿Qué no harías conectado a la red wifi de una cafetería?",
        "¿A qué número llamarías si te roban el celular ahora?",
      ],
      guide: {
        title: "Simulacro de una mala tarde",
        objective: "probar tu plan antes de necesitarlo.",
        minutes: 90,
        steps: [
          "Actualiza el celular y el computador, y activa el bloqueo de pantalla.",
          "Haz una copia de tus fotos y documentos importantes.",
          "Borra un archivo de prueba y recupéralo de la copia. Mide cuánto tardas.",
          "Imagina que perdiste el celular: escribe qué harías en la primera hora, en orden.",
          "Dale esa hoja a otra persona y pídele que la siga en voz alta. Corrige lo que no entienda.",
        ],
        deliverable: "Resultado de la recuperación y hoja de emergencia corregida",
        criteria: [
          "El archivo se recuperó",
          "Los teléfonos son oficiales y están verificados",
          "La hoja se entiende sin explicaciones",
        ],
        feedback:
          "Si no pudiste recuperar el archivo, la copia no estaba funcionando. Ese es el mejor momento para saberlo: arréglala y repite.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Ciberseguridad desde cero",
      questions: [
        opcion(
          "Llama alguien «del banco», sabe tu nombre y pide el código que acaba de llegarte. Lo correcto es",
          "colgar y llamar tú al número oficial",
          ["darlo, porque ya sabe tu nombre", "darle solo la mitad", "pedirle que llame más tarde"],
          "El código es la llave. Un banco no lo pide por teléfono.",
        ),
        opcion(
          "¿Qué cuenta conviene proteger primero?",
          "El correo principal",
          ["La de un juego", "La de una tienda que usaste una vez", "La de música"],
          "Desde el correo se puede restablecer la clave de las demás.",
        ),
        opcion(
          "La misma contraseña, muy difícil, en doce sitios es un problema porque",
          "si un sitio la filtra, quedan expuestos los otros once",
          ["se olvida más fácil", "los sitios la rechazan", "se vence antes"],
          "La reutilización convierte una filtración en doce.",
        ),
        vf(
          "El candado del navegador garantiza que la página pertenece a una empresa honesta.",
          false,
          "Indica que la conexión va cifrada. Una página falsa también puede tenerlo.",
        ),
        opcion(
          "De estas opciones para el segundo paso, ¿cuál resiste mejor una página falsa?",
          "Una llave de acceso o llave física",
          ["Un código por mensaje de texto", "La fecha de nacimiento", "Una pregunta secreta"],
          "Está ligada al sitio verdadero y no funciona en uno falso.",
        ),
        opcion(
          "Un compañero te escribe por WhatsApp desde un número nuevo y pide dinero urgente. Primero",
          "lo llamas a su número de siempre",
          [
            "transfieres una parte",
            "le pides una foto de su cédula",
            "respondes con otro mensaje al número nuevo",
          ],
          "Se confirma por un camino que no controla quien escribe.",
        ),
        opcion(
          "Abriste un archivo y el computador empieza a mostrar documentos con nombres raros. ¿Qué haces primero?",
          "Desconectarlo de la red",
          ["Reiniciarlo varias veces", "Conectar tu disco de copias", "Pagar rápido"],
          "Aislarlo limita el daño. Conectar la copia la pondría en riesgo.",
        ),
        opcion(
          "Tus fotos están en el celular y en una nube que borra lo que borras. Falta",
          "una copia separada que no se borre junto con el original",
          ["otro celular igual", "un antivirus", "más espacio en la nube"],
          "Sincronizar no es respaldar.",
        ),
        vf(
          "Una copia de seguridad se considera lista cuando el programa dice que terminó.",
          false,
          "Se considera lista cuando lograste recuperar algo de ella.",
        ),
        opcion(
          "Conectado a la wifi abierta de una terminal, lo más prudente es",
          "dejar los pagos para cuando uses tus datos móviles",
          [
            "apagar el bloqueo de pantalla",
            "aceptar cualquier aviso de certificado",
            "compartir la clave de tu casa",
          ],
          "No controlas esa red ni sabes quién más está en ella.",
        ),
      ],
    },
  },
});
