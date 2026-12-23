import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué buscan los atacantes": clase({
    description:
      "Entiendes por qué cualquier persona puede ser objetivo y haces el inventario de lo que tienes que proteger.",
    objectives: [
      "Identificar qué gana un atacante con una cuenta común",
      "Reconocer los tres pilares: confidencialidad, integridad y disponibilidad",
      "Hacer un inventario de activos digitales",
      "Ordenar riesgos por impacto y probabilidad",
    ],
    topics: ["Motivos de los atacantes", "Tres pilares", "Inventario", "Riesgo"],
    concepts: [
      [
        "Activo",
        "Lo que vale la pena proteger: una cuenta, un teléfono, fotos, dinero, reputación.",
      ],
      ["Amenaza", "Lo que puede causar daño: un estafador, un robo, un disco que falla."],
      [
        "Vulnerabilidad",
        "Debilidad que la amenaza aprovecha: una clave repetida, un equipo sin actualizar.",
      ],
      ["Riesgo", "Combinación de qué tan probable es algo y cuánto daño haría."],
    ],
    theory: `"¿Quién me va a atacar a mí?" Casi nadie te elige por tu nombre. Los ataques comunes son masivos: el mismo mensaje llega a miles de personas y basta con que respondan unas pocas. No necesitan que seas importante, solo que estés disponible.

## Qué ganan

- **Dinero directo**: transferencias, compras, préstamos a tu nombre.
- **Tu confianza**: con tu WhatsApp le piden plata a tus contactos.
- **Tus datos**: documento, dirección y clave se venden o se usan en otra estafa.
- **Tu equipo**: puede enviar correo basura o servir para atacar a otros.

Tu correo es el activo más valioso. Desde él se restablecen las claves de casi todo lo demás. Quien lo controla puede entrar al resto.

## Tres pilares

Proteger información significa cuidar tres cosas. **Confidencialidad**: que solo la vea quien debe. **Integridad**: que nadie la cambie sin permiso. **Disponibilidad**: que puedas usarla cuando la necesitas. Un teléfono que cae al agua es un problema de seguridad aunque no haya ningún delincuente: perdiste la disponibilidad.

## Pensar en riesgos

No se puede proteger todo por igual. Para cada activo pregunta qué tan probable es que algo pase y cuánto daño haría. Repetir la clave del correo en una tienda en línea es probable y muy grave: va primero. Que alguien descubra tu lista de películas favoritas puede esperar.

La seguridad no es llegar a cero riesgo, sino reducir primero los que más duelen. En este curso construirás un plan con ese orden.

Una regla para todo el curso: practica únicamente con tus cuentas y equipos. En Colombia, entrar sin permiso a un sistema ajeno es delito según la Ley 1273 de 2009.`,
    example: `Inventario de Rosa, dueña de una tienda de barrio

Activo            Si lo pierdo              Probab.  Impacto  Orden
Correo principal  Restablecen todo          Media    Alto     1
WhatsApp          Estafan a mis clientes    Alta     Alto     1
App del banco     Pierdo dinero             Media    Alto     1
Fotos familiares  No se recuperan           Media    Alto     2
Lista de precios  La vuelvo a hacer         Media    Bajo     3

Primera acción: verificación en dos pasos en correo y WhatsApp.`,
    exampleLanguage: "text",
    slidesTitle: "Qué buscan los atacantes",
    slides: [
      {
        title: '"¿Quién me va a atacar a mí?"',
        points: [
          "Los ataques comunes son masivos.",
          "No buscan a alguien importante.",
          "Buscan a alguien disponible.",
        ],
      },
      {
        title: "Qué ganan contigo",
        diagram: {
          kind: "tabla",
          headers: ["Tienen", "Hacen"],
          rows: [
            ["Tu WhatsApp", "Piden dinero a tus contactos"],
            ["Tu correo", "Restablecen tus otras claves"],
            ["Tu documento", "Intentan pedir créditos"],
            ["Tu equipo", "Envían correo basura"],
          ],
        },
      },
      {
        title: "El correo abre las demás puertas",
        diagram: {
          kind: "flujo",
          steps: [
            "Entran a tu correo",
            '"Olvidé mi contraseña"',
            "Llega el enlace",
            "Entran a banco, redes y compras",
          ],
        },
      },
      {
        title: "Tres pilares",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Confidencialidad", items: ["Solo la ve quien debe"] },
            { title: "Integridad", items: ["Nadie la cambia sin permiso"] },
            { title: "Disponibilidad", items: ["Está cuando la necesitas"] },
          ],
        },
      },
      {
        title: "Hablemos con precisión",
        diagram: {
          kind: "tabla",
          headers: ["Palabra", "Ejemplo con una casa"],
          rows: [
            ["Activo", "Lo que hay adentro"],
            ["Amenaza", "Un ladrón"],
            ["Vulnerabilidad", "Una ventana sin seguro"],
            ["Riesgo", "Que entre por ahí y se lleve algo"],
          ],
        },
      },
      {
        title: "¿Qué protejo primero?",
        diagram: {
          kind: "tabla",
          headers: ["", "Impacto bajo", "Impacto alto"],
          rows: [
            ["Probable", "Después", "Primero"],
            ["Poco probable", "Puede esperar", "Planear"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Protege primero el correo.",
          "Riesgo es probabilidad más daño.",
          "Practica solo con lo tuyo.",
        ],
      },
    ],
    activity: {
      title: "Inventario personal",
      instructions: `Haz una tabla con al menos diez activos: cuentas, equipos, archivos y dinero digital. Para cada uno anota:

- Qué pasaría si lo pierdes o alguien lo controla.
- Pilar afectado.
- Probabilidad e impacto: bajo, medio o alto.
- Qué protección tiene hoy.

Marca los tres primeros en orden. No escribas claves, números de tarjeta ni códigos en este documento. Guárdalo: será la primera página de tu plan de seguridad personal.`,
    },
    questions: [
      opcion(
        "¿Por qué el correo principal es tan valioso para un atacante?",
        "Porque permite restablecer las claves de otras cuentas",
        [
          "Porque tiene muchos mensajes viejos",
          "Porque es gratuito",
          "Porque no se puede proteger",
        ],
        'El enlace de "olvidé mi contraseña" llega allí.',
      ),
      opcion(
        "Se daña tu disco y pierdes el trabajo de un año. ¿Qué pilar falló?",
        "Disponibilidad",
        ["Confidencialidad", "Integridad", "Ninguno, porque no hubo atacante"],
        "La información ya no está cuando la necesitas. Los accidentes también cuentan.",
      ),
      opcion(
        "Usar la misma clave en todas partes es una…",
        "Vulnerabilidad",
        ["Amenaza", "Copia de seguridad", "Medida de protección"],
        "Es una debilidad que una amenaza puede aprovechar.",
      ),
      opcion(
        "¿Qué riesgo atiendes primero?",
        "Uno probable y de alto impacto",
        [
          "Uno improbable y de bajo impacto",
          "El más fácil de explicar",
          "El que salió en una película",
        ],
        "El orden sale de combinar probabilidad y daño.",
      ),
      vf(
        "Solo las personas famosas o con mucho dinero son atacadas.",
        false,
        "La mayoría de ataques son masivos y automáticos.",
      ),
    ],
    resources: [
      [
        "Función Pública: Ley 1273 de 2009, delitos informáticos",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=34492",
      ],
    ],
  }),

  "Phishing: cómo reconocerlo": clase({
    description: "Aprendes a leer un mensaje sospechoso y a comprobarlo sin tocar sus enlaces.",
    objectives: [
      "Reconocer las señales de un mensaje falso",
      "Leer el dominio real de un enlace",
      "Verificar por un canal independiente",
      "Actuar rápido si ya diste un dato",
    ],
    topics: ["Señales", "Leer un dominio", "Verificar aparte", "Si ya hiciste clic"],
    concepts: [
      [
        "Phishing",
        "Mensaje que se hace pasar por alguien de confianza para obtener datos, dinero o acceso.",
      ],
      ["Dominio", "Parte de la dirección que identifica al dueño del sitio, como `nodotech.co`."],
      ["Smishing y vishing", "Phishing por mensaje de texto y por llamada."],
      ["Código QR malicioso", "QR que lleva a una página falsa. No se puede leer a simple vista."],
    ],
    theory: `"Su cuenta será bloqueada hoy. Verifique aquí". El mensaje junta tres ingredientes: alguien conocido, una urgencia y un enlace. El objetivo es que actúes antes de pensar.

Antes la mala ortografía delataba la estafa. Ya no: hoy muchos mensajes falsos están muy bien escritos y con logos perfectos. Fíjate en lo que piden, no en cómo se ven.

## Señales

- Urgencia, amenaza o premio.
- Piden claves, códigos o datos de tarjeta.
- El remitente no coincide con la entidad.
- Un archivo o cobro que no esperabas.
- Te piden mantenerlo en secreto.

## Leer una dirección

Busca el primer \`/\` después de \`https://\` y lee hacia la izquierda. En \`https://mibanco.com.verificar-hoy.net/entrar\`, el dominio es \`verificar-hoy.net\`, no \`mibanco.com\`. Lo que va antes lo puede escribir cualquiera. También hay letras parecidas: \`rnibanco\` con erre y ene imita a \`mibanco\`.

El candado solo indica que la conexión está cifrada. Una página falsa también puede tenerlo.

En el computador, pasa el mouse sobre el enlace sin hacer clic. En el celular, mantenlo presionado para ver la dirección.

## Verifica por otro camino

No respondas ni uses el teléfono que trae el mensaje. Abre tú la aplicación oficial, escribe la dirección o llama al número de tu tarjeta. Si el problema es real, también aparecerá ahí.

## Si ya caíste

Sin vergüenza y rápido. Si diste una clave, cámbiala desde la página real y en cualquier otro sitio donde la uses, y cierra las sesiones abiertas. Si diste datos bancarios, llama al banco de inmediato. Si instalaste algo, desconecta el equipo de internet y revísalo. Guarda capturas para denunciar.`,
    example: `MENSAJE DE EJEMPLO (inventado)
De:      Soporte Banco <alertas@seguridad-clientes-hoy.example>
Asunto:  URGENTE: su cuenta será bloqueada en 2 horas
Texto:   Estimado cliente, confirme su clave y el código que
         le llegará por SMS.
Enlace:  https://mibanco.example.verificar-hoy.example/entrar

Señales
1. Remitente distinto a la entidad
2. Plazo de dos horas
3. Pide clave y código: ninguna entidad lo hace
4. El dominio termina en verificar-hoy.example

Qué hacer: no abrir. Entrar a la app del banco y revisar allí.`,
    exampleLanguage: "text",
    slidesTitle: "Phishing: cómo reconocerlo",
    slides: [
      {
        title: "La receta",
        diagram: {
          kind: "flujo",
          steps: ["Alguien conocido", "Una urgencia", "Un enlace", "Actúas sin pensar"],
        },
      },
      {
        title: "Mira qué pide",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Ya no basta con", items: ["Mala ortografía", "Logo borroso"] },
            {
              title: "Fíjate en",
              items: ["Urgencia", "Claves o códigos", "Pago inesperado", "Secreto"],
            },
          ],
        },
      },
      {
        title: "¿De quién es este enlace?",
        code: {
          language: "text",
          source: `https://mibanco.com.verificar-hoy.net/entrar
                    └───────────────┘
                    este es el dueño`,
        },
        note: "Busca el primer / y lee hacia la izquierda.",
      },
      {
        title: "Letras que engañan",
        diagram: {
          kind: "tabla",
          headers: ["Real", "Imitación"],
          rows: [
            ["mibanco", "rnibanco"],
            ["nodotech", "nod0tech"],
            ["tienda.co", "tienda-ofertas.co"],
          ],
        },
      },
      {
        title: "El candado no es garantía",
        points: ["Dice que la conexión va cifrada.", "No dice quién está del otro lado."],
      },
      {
        title: "Cambia de canal",
        diagram: {
          kind: "flujo",
          steps: [
            "Llega el mensaje",
            "No toques nada",
            "Abre tú la app oficial",
            "¿Aparece el aviso allí?",
          ],
        },
      },
      {
        title: "Si ya diste algo",
        diagram: {
          kind: "tabla",
          headers: ["Entregaste", "Haz ahora"],
          rows: [
            ["Una clave", "Cámbiala y cierra sesiones"],
            ["Datos bancarios", "Llama al banco"],
            ["Un código de WhatsApp", "Vuelve a registrar tu número"],
            ["Instalaste un archivo", "Desconecta y revisa el equipo"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "La urgencia es la señal principal.",
          "El dominio se lee hacia la izquierda del primer /.",
          "Verifica siempre por otro camino.",
        ],
      },
    ],
    activity: {
      title: "Analiza sin hacer clic",
      instructions: `Analiza mensajes sospechosos sin abrir ningún enlace.

- Reúne tres que tengas en correo, SMS o WhatsApp. Si no tienes, escribe ejemplos inventados con dominios terminados en \`.example\`.
- Haz una tabla con remitente, pedido, señales, dominio real y forma segura de verificar.
- Tapa los datos personales en las capturas.
- Escribe un mensaje de cuatro líneas para enseñarle a un familiar a reconocer estos engaños.

No envíes mensajes falsos a otras personas para "probarlas".`,
    },
    questions: [
      opcion(
        "¿Cuál es el dominio de `https://mibanco.com.clientes-hoy.net/entrar`?",
        "clientes-hoy.net",
        ["mibanco.com", "entrar", "com.clientes"],
        "Se lee justo a la izquierda del primer /. Lo anterior es decorado.",
      ),
      opcion(
        "Te llega un aviso del banco por SMS. ¿Cómo lo compruebas?",
        "Abro la aplicación oficial por mi cuenta",
        [
          "Llamo al número del mensaje",
          "Respondo preguntando si es real",
          "Abro el enlace en modo incógnito",
        ],
        "Si usas los datos del mensaje, hablarás con quien lo envió.",
      ),
      opcion(
        "Una página tiene candado. ¿Qué sabes con certeza?",
        "Que la conexión está cifrada",
        ["Que la empresa es legal", "Que no puede ser falsa", "Que el banco la aprobó"],
        "Los sitios falsos también pueden usar conexión cifrada.",
      ),
      opcion(
        "Escribiste tu clave en una página falsa. ¿Qué haces primero?",
        "La cambio desde la página real y cierro las sesiones",
        ["Espero a ver si pasa algo", "Borro el mensaje y ya", "Apago la pantalla"],
        "Cada minuto cuenta, también en otros sitios con la misma clave.",
      ),
      vf(
        "Un mensaje sin errores de ortografía seguramente es legítimo.",
        false,
        "Los mensajes falsos actuales pueden estar muy bien escritos.",
      ),
    ],
    resources: [
      [
        "Policía Nacional: CAI Virtual, orientación y reportes",
        "https://caivirtual.policia.gov.co",
      ],
      ["INCIBE (España): qué es el phishing y cómo evitarlo", "https://www.incibe.es/ciudadania"],
    ],
  }),

  "Ingeniería social": clase({
    description:
      "Reconoces las presiones que usan los estafadores y preparas respuestas para no decidir bajo tensión.",
    objectives: [
      "Identificar autoridad, urgencia, miedo, ayuda y premio como palancas",
      "Reconocer estafas frecuentes por llamada y chat",
      "Acordar una forma de verificar con familia y equipo",
    ],
    topics: [
      "Palancas emocionales",
      "Casos frecuentes",
      "Voces y videos falsos",
      "Protocolo de verificación",
    ],
    concepts: [
      ["Ingeniería social", "Manipular a una persona para que haga algo que facilita un ataque."],
      ["Pretexto", 'Historia inventada que justifica el pedido: "soy del área técnica".'],
      ["Suplantación", "Hacerse pasar por otra persona o entidad."],
      [
        "Palabra de seguridad",
        "Frase acordada en familia para confirmar identidad en una emergencia.",
      ],
    ],
    theory: `Romper una buena clave es difícil. Pedirla con una buena historia es más fácil. La ingeniería social ataca costumbres sanas: ayudar, obedecer a una autoridad, responder rápido. Caer no significa ser ingenuo; significa que la historia llegó en un mal momento.

## Las palancas

- **Autoridad**: "Llamo de la Fiscalía".
- **Urgencia**: "Solo quedan diez minutos".
- **Miedo**: "Su hijo tuvo un accidente".
- **Ayuda**: "Me equivoqué y te envié un código, ¿me lo reenvías?".
- **Premio**: "Ganó un bono; pague el envío".
- **Confianza**: semanas de conversación amable antes de pedir dinero.

Cuando sientas una de estas junto a un pedido de dinero, códigos o acceso, detente. La emoción es la señal.

## Casos comunes

El código que te piden reenviar es el de registro de tu WhatsApp. El "técnico" que solicita instalar una aplicación de acceso remoto quiere manejar tu equipo. El "proveedor" que cambia de cuenta bancaria por correo espera que pagues sin llamar. La oferta de empleo que cobra por el examen médico no es un empleo.

## La voz ya no prueba nada

Con unos segundos de audio se puede imitar una voz, y existen videos falsos convincentes. Que suene como tu hermana no basta. Cuelga y llama tú al número que ya tenías guardado.

Acuerden en casa una palabra de seguridad que no esté en redes. En el trabajo, una regla: ningún cambio de cuenta ni pago urgente se aprueba sin una segunda persona y una llamada a un número conocido.

## Frases para salir

Tener la respuesta preparada ayuda: "No doy datos por teléfono, yo llamo a la entidad". Quien tiene un motivo legítimo aceptará esperar. Quien presiona para que no cuelgues acaba de responderte.`,
    example: `LLAMADA INVENTADA
- Tía, soy yo, cambié de número. Tuve un accidente.
- ¿Andrés?
- Sí, Andrés. Necesito 800 mil ya, no le digas a mi mamá.

Qué pasó
  "¿Andrés?"            La víctima le regaló el nombre
  "ya"                  Urgencia
  "no le digas"         Aislamiento
  "cambié de número"    Evita que verifiquen

Respuesta preparada
  "Dime la palabra de la familia."
  "Cuelgo y te llamo a tu número de siempre."`,
    exampleLanguage: "text",
    slidesTitle: "Ingeniería social",
    slides: [
      {
        title: "Más fácil que romper la clave",
        points: [
          "Pedirla con una buena historia.",
          "Aprovecha costumbres sanas: ayudar, obedecer, responder.",
        ],
      },
      {
        title: "Seis palancas",
        diagram: {
          kind: "tabla",
          headers: ["Palanca", "Suena así"],
          rows: [
            ["Autoridad", '"Llamo de la Fiscalía"'],
            ["Urgencia", '"Quedan diez minutos"'],
            ["Miedo", '"Tu hijo tuvo un accidente"'],
            ["Ayuda", '"Te envié un código por error"'],
            ["Premio", '"Ganó un bono"'],
            ["Confianza", "Semanas de charla y luego dinero"],
          ],
        },
      },
      {
        title: 'El código "por error"',
        diagram: {
          kind: "flujo",
          steps: [
            "Ponen tu número en otro teléfono",
            "Te llega el código",
            "Te piden reenviarlo",
            "Pierdes tu WhatsApp",
          ],
        },
      },
      {
        title: "Una voz conocida no basta",
        points: [
          "Se puede imitar con poco audio.",
          "También hay videos falsos.",
          "Cuelga y llama al número que ya tenías.",
        ],
      },
      {
        title: "Tu protocolo",
        diagram: {
          kind: "flujo",
          steps: ["Siento presión", "Paro", "Verifico por otro canal", "Decido con alguien más"],
        },
      },
      {
        title: "En el trabajo",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Riesgo",
              items: ["Un correo cambia la cuenta de pago", "Una persona aprueba sola"],
            },
            { title: "Protección", items: ["Llamada a número conocido", "Dos personas aprueban"] },
          ],
        },
      },
      {
        title: "Frases para salir",
        points: [
          '"No doy datos por teléfono."',
          '"Yo llamo a la entidad."',
          '"Lo consulto y te respondo."',
        ],
        note: "Quien tiene un motivo real acepta esperar.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "La emoción fuerte es una alerta.",
          "Los códigos nunca se reenvían.",
          "Una palabra de seguridad por familia.",
        ],
      },
    ],
    activity: {
      title: "Guion y protocolo",
      instructions: `Escribe tres diálogos inventados y cortos: uno familiar, uno laboral y uno de soporte técnico. En cada uno marca las palancas y reescribe la respuesta de la víctima para que salga bien.

Después crea tu protocolo de una página:

- A quién consultas antes de enviar dinero.
- Qué números de contacto oficiales tienes guardados.
- Qué frase usas para colgar.
- Cómo y dónde acordarán la palabra de seguridad. No la escribas en la entrega.

Practica un diálogo en voz alta con alguien que haya aceptado participar.`,
    },
    questions: [
      opcion(
        "Un desconocido dice que te envió un código por error y pide que se lo reenvíes. ¿Qué busca?",
        "Tomar el control de una de tus cuentas",
        ["Corregir su número", "Probar tu señal", "Regalarte datos"],
        "Es el código que confirma tu identidad. No se comparte con nadie.",
      ),
      opcion(
        "Te llama tu primo con voz angustiada desde un número nuevo. ¿Qué haces?",
        "Cuelgo y lo llamo al número que ya tenía",
        [
          "Transfiero porque reconozco la voz",
          "Le pregunto si de verdad es él",
          "Le envío una parte",
        ],
        "La voz se puede imitar. Verificar por otro canal corta el engaño.",
      ),
      opcion(
        '"No le cuentes a nadie" es una señal de…',
        "Aislamiento, para que nadie te advierta",
        ["Cortesía", "Protección de datos", "Un trámite normal"],
        "Hablar con otra persona suele bastar para descubrir la estafa.",
      ),
      opcion(
        "Un proveedor avisa por correo que cambió de cuenta bancaria. ¿Qué paso falta antes de pagar?",
        "Confirmar llamando al número que ya estaba registrado",
        ["Responder el mismo correo", "Pagar la mitad", "Buscar la cuenta en redes"],
        "Si su correo fue tomado, la respuesta la dará el atacante.",
      ),
      vf(
        "Un técnico inesperado que pide instalar acceso remoto es una situación de riesgo.",
        true,
        "Esa aplicación permite manejar tu equipo, incluso tus sesiones abiertas.",
      ),
    ],
    resources: [["Policía Nacional: CAI Virtual", "https://caivirtual.policia.gov.co"]],
  }),

  "Contraseñas fuertes y gestor de contraseñas": clase({
    description:
      "Dejas de memorizar decenas de claves: usas una distinta por sitio y un gestor que las recuerda por ti.",
    objectives: [
      "Explicar por qué la longitud pesa más que los símbolos",
      "Entender cómo se aprovecha una clave repetida",
      "Crear una frase de contraseña",
      "Configurar un gestor de forma segura",
    ],
    topics: ["Longitud", "Claves repetidas", "Gestor de contraseñas", "Llaves de acceso"],
    concepts: [
      ["Frase de contraseña", "Clave larga hecha de varias palabras elegidas al azar."],
      [
        "Relleno de credenciales",
        "Ataque que prueba en muchos sitios las claves filtradas de otro.",
      ],
      [
        "Gestor de contraseñas",
        "Programa que genera y guarda claves cifradas detrás de una clave maestra.",
      ],
      [
        "Llave de acceso (passkey)",
        "Forma de entrar con la huella, el rostro o el PIN del dispositivo, sin escribir una clave.",
      ],
    ],
    theory: `\`Cartagena2026*\` cumple todas las reglas: mayúscula, número y símbolo. También es de las primeras que un programa intentaría, porque combina una ciudad, el año y un signo al final. Las reglas complicadas producen claves previsibles.

## Larga y al azar

Lo que más ayuda es la longitud. La guía vigente del NIST, la entidad de estándares de Estados Unidos, pide al menos 15 caracteres cuando la clave es la única protección. También desaconseja obligar a mezclar símbolos y cambiarla cada cierto tiempo sin motivo. Se cambia cuando hay señales de que se filtró.

Una frase de cuatro o cinco palabras al azar es larga y se recuerda: \`lluvia-tractor-mango-violín-seis\`. "Al azar" es la parte importante; una frase de canción o el nombre de tu perro no sirven.

## El problema de repetir

Cuando se filtran las claves de una tienda, los atacantes prueban cada correo y clave en bancos, redes y correos. Lo hacen programas, en minutos. Si repites, la tienda menos cuidadosa decide la seguridad de tu correo.

## Que lo recuerde un programa

Nadie memoriza ochenta claves distintas. El gestor las genera, las guarda cifradas y las completa. Además no llena los datos en una página falsa, porque el dominio no coincide: si no aparece la sugerencia, sospecha.

Tu navegador o tu teléfono ya incluyen uno. También hay independientes, como Bitwarden o KeePassXC. Cualquiera es mejor que repetir. Protégelo con una frase maestra que no uses en ningún otro lugar y con verificación en dos pasos. Escribe esa frase en papel y guárdala en un sitio seguro de tu casa.

## Llaves de acceso

Cada vez más servicios permiten entrar con la huella o el PIN del dispositivo. No hay clave que robar ni que escribir en una página falsa. Si un servicio te la ofrece, actívala.`,
    example: `Clave                             Largo   Opinión
Cartagena2026*                    14      Previsible
P@ssw0rd!                          9      De las primeras en probarse
lluvia-tractor-mango-violín-seis  32      Larga y fácil de recordar
(generada por el gestor)          20      Ideal: no la memorizas

No uses las claves de esta tabla: ya son públicas.

Reparto razonable
  De memoria:  la del gestor y la del correo principal
  En papel:    copia de la maestra, guardada en casa
  En el gestor: todas las demás`,
    exampleLanguage: "text",
    slidesTitle: "Contraseñas fuertes y gestor",
    slides: [
      {
        title: "Cumple las reglas, y es mala",
        code: {
          language: "text",
          source: `Cartagena2026*

ciudad + año + símbolo al final`,
        },
        note: "Es un patrón que los programas prueban temprano.",
      },
      {
        title: "Largo gana a complicado",
        diagram: {
          kind: "barras",
          items: [
            { label: "P@ssw0rd!", value: 9 },
            { label: "Cartagena2026*", value: 14 },
            { label: "Cinco palabras al azar", value: 32 },
          ],
          unit: "caracteres",
        },
      },
      {
        title: "Una filtración, muchas cuentas",
        diagram: {
          kind: "flujo",
          steps: [
            "Se filtra la tienda X",
            "Prueban tu correo y clave en otros sitios",
            "Si repites, entran",
          ],
        },
      },
      {
        title: "Cuándo cambiarla",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Sí",
              items: [
                "Apareció en una filtración",
                "La escribiste en un sitio falso",
                "La compartiste",
              ],
            },
            { title: "No hace falta", items: ["Porque pasaron 90 días"] },
          ],
        },
      },
      {
        title: "Un gestor trabaja por ti",
        points: [
          "Genera claves únicas.",
          "Las guarda cifradas.",
          "No las completa en un dominio falso.",
        ],
      },
      {
        title: "Qué queda en tu memoria",
        diagram: {
          kind: "tabla",
          headers: ["Dónde", "Qué"],
          rows: [
            ["Memoria", "Clave maestra y correo"],
            ["Papel en casa", "Copia de la maestra"],
            ["Gestor", "Todo lo demás"],
          ],
        },
      },
      {
        title: "Entrar sin clave",
        diagram: { kind: "flujo", steps: ["Abres el sitio", "Huella o PIN del equipo", "Entras"] },
        note: "Las llaves de acceso no se pueden escribir en una página falsa.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "15 caracteres o más.",
          "Una distinta por sitio.",
          "Gestor con frase maestra única.",
        ],
      },
    ],
    activity: {
      title: "Migra tus cinco cuentas críticas",
      instructions: `Elige un gestor, crea una frase maestra al azar y activa la verificación en dos pasos del propio gestor si la ofrece.

- Cambia las claves de tus cinco cuentas más importantes, empezando por el correo.
- Comprueba que puedes entrar desde tu celular y tu computador.
- Consulta en Have I Been Pwned si tu correo aparece en filtraciones y anota qué cambiarás.

Entrega una lista con el nombre de cada servicio y la fecha del cambio. No escribas ninguna clave, ni siquiera antigua. Explica cómo recuperarías el gestor si pierdes el teléfono.`,
    },
    questions: [
      opcion(
        "¿Cuál es la mejor opción para una clave que debes recordar?",
        "Cinco palabras elegidas al azar",
        [
          "Tu ciudad, el año y un símbolo",
          "El nombre de tu mascota con números",
          "La misma de siempre, más larga",
        ],
        "Es larga y no sigue un patrón personal.",
      ),
      opcion(
        "Se filtró la clave de una tienda y la usabas también en tu correo. ¿Qué haces?",
        "Cambio ambas y dejo una distinta en cada sitio",
        ["Cambio solo la de la tienda", "Espero 90 días", "Agrego un símbolo a las dos"],
        "Los programas prueban las claves filtradas en muchos servicios.",
      ),
      opcion(
        "El gestor no sugiere tu clave en la página del banco. ¿Qué piensas?",
        "Que el dominio puede no ser el verdadero",
        [
          "Que el gestor se dañó y debo pegarla",
          "Que el banco cambió de color",
          "Que mi clave venció",
        ],
        "El gestor compara el dominio real. Revisa la dirección antes de escribir.",
      ),
      opcion(
        "¿Cuándo es necesario cambiar una clave única y larga?",
        "Cuando hay señales de que se conoció",
        ["Cada lunes", "Cada mes, siempre", "Nunca, pase lo que pase"],
        "Cambiarla sin motivo lleva a variantes previsibles.",
      ),
      vf(
        "Agregar un 1 al final hace segura una clave repetida.",
        false,
        "Los programas prueban esas variaciones automáticamente.",
      ),
    ],
    resources: [
      [
        "NIST SP 800-63B: guía de autenticación (en inglés)",
        "https://pages.nist.gov/800-63-4/sp800-63b.html",
      ],
      [
        "Have I Been Pwned: consulta filtraciones con tu correo (en inglés)",
        "https://haveibeenpwned.com",
      ],
    ],
  }),

  "Verificación en dos pasos": clase({
    description:
      "Agregas una segunda barrera a tus cuentas y te aseguras de no quedarte por fuera si pierdes el teléfono.",
    objectives: [
      "Explicar qué añade un segundo factor",
      "Comparar SMS, aplicación y llave de seguridad",
      "Guardar códigos de respaldo",
      "Responder a solicitudes de acceso que no hiciste",
    ],
    topics: ["Factores", "Métodos", "Códigos de respaldo", "Fatiga de avisos"],
    concepts: [
      [
        "Factor de autenticación",
        "Tipo de prueba: algo que sabes, algo que tienes o algo que eres.",
      ],
      [
        "Aplicación de autenticación",
        "App que genera códigos que cambian cada 30 segundos, sin necesitar señal.",
      ],
      [
        "Llave de seguridad",
        "Dispositivo físico, o el propio teléfono, que confirma el acceso y verifica el sitio.",
      ],
      ["Códigos de respaldo", "Códigos de un solo uso para entrar si pierdes el segundo factor."],
    ],
    theory: `Una clave se puede robar desde otro país. Tu teléfono, no tan fácil. La verificación en dos pasos pide las dos cosas: algo que sabes y algo que tienes. Aunque alguien consiga tu clave, se queda en la puerta.

Dos claves no son dos factores. Son dos cosas del mismo tipo, y se roban de la misma manera.

## No todos los métodos valen lo mismo

- **SMS**: mejor que nada. Su debilidad es que pueden sacar un duplicado de tu SIM con engaños al operador.
- **Aplicación**: Google Authenticator, Microsoft Authenticator u otras. Funciona sin señal y no depende de tu línea.
- **Llave de seguridad o llave de acceso**: la más resistente, porque comprueba el sitio real y no entrega nada a una página falsa.

Con SMS o aplicación todavía puedes caer si escribes el código en una página falsa. El código tampoco se dicta por teléfono, a nadie.

## Prepárate para perder el teléfono

Al activarla, el servicio entrega códigos de respaldo. Imprímelos o cópialos en papel y guárdalos en casa. Dejarlos en una captura dentro del mismo teléfono no ayuda si lo pierdes. Registra también un segundo método si puedes.

En WhatsApp se llama verificación en dos pasos y es un PIN de seis dígitos. Impide registrar tu número en otro equipo solo con el SMS.

## Avisos que no pediste

Si aparece "¿Intentas iniciar sesión?" y no eres tú, alguien ya tiene tu clave. Toca **No**, cambia la clave y revisa las sesiones. Algunos atacantes envían decenas de avisos de madrugada esperando que aceptes por cansancio. Nunca apruebes para que deje de sonar.

Empieza por el correo, sigue con WhatsApp, el banco y las redes.`,
    example: `Activar en una cuenta de Google (los nombres pueden variar)
1. Cuenta de Google → Seguridad
2. Verificación en dos pasos → Comenzar
3. Agregar llave de acceso o aplicación de autenticación
4. Códigos de respaldo → imprimir
5. Cerrar sesión y probar que puedes entrar

WhatsApp
1. Ajustes → Cuenta → Verificación en dos pasos
2. PIN de seis dígitos (no tu fecha de nacimiento)
3. Correo de recuperación`,
    exampleLanguage: "text",
    slidesTitle: "Verificación en dos pasos",
    slides: [
      {
        title: "Dos pruebas distintas",
        diagram: {
          kind: "flujo",
          steps: ["Algo que sabes: la clave", "Algo que tienes: el teléfono", "Entras"],
        },
        note: "Dos claves no cuentan: son la misma clase de prueba.",
      },
      {
        title: "Tres tipos de factor",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Ejemplos"],
          rows: [
            ["Sabes", "Clave, PIN"],
            ["Tienes", "Teléfono, llave física"],
            ["Eres", "Huella, rostro"],
          ],
        },
      },
      {
        title: "De bueno a mejor",
        diagram: {
          kind: "tabla",
          headers: ["Método", "Ventaja", "Debilidad"],
          rows: [
            ["SMS", "Fácil", "Duplicado de SIM"],
            ["Aplicación", "Sin señal", "Página falsa en vivo"],
            ["Llave", "Verifica el sitio", "Hay que tener respaldo"],
          ],
        },
      },
      {
        title: "¿Y si pierdo el teléfono?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No ayuda", items: ["Captura en el mismo teléfono"] },
            { title: "Ayuda", items: ["Códigos en papel", "Segundo método registrado"] },
          ],
        },
      },
      {
        title: "WhatsApp también",
        points: [
          "PIN de seis dígitos.",
          "Correo de recuperación.",
          "No es tu fecha de nacimiento.",
        ],
      },
      {
        title: '"¿Eres tú?" y no eres tú',
        diagram: {
          kind: "flujo",
          steps: ["Toca No", "Cambia la clave", "Cierra sesiones", "Revisa datos de recuperación"],
        },
        note: "Alguien ya conoce tu clave.",
      },
      {
        title: "Por dónde empezar",
        diagram: { kind: "flujo", steps: ["Correo", "WhatsApp", "Banco", "Redes", "Lo demás"] },
      },
      {
        title: "Lo que te llevas",
        points: [
          "SMS es mejor que nada; una llave, mejor que todo.",
          "Respaldo fuera del teléfono.",
          "Nunca apruebes algo que no iniciaste.",
        ],
      },
    ],
    activity: {
      title: "Segunda barrera en tus cuentas",
      instructions: `Activa la verificación en dos pasos en tu correo principal, WhatsApp y otra cuenta importante. Para cada una registra:

- Método elegido y por qué.
- Dónde quedó el respaldo, sin escribir los códigos.
- Resultado de la prueba: cerrar sesión y volver a entrar.

Escribe qué harías si pierdes hoy el teléfono: qué cuentas podrías abrir, con qué y en qué orden. Si encuentras una a la que no podrías entrar, resuélvelo ahora. No incluyas capturas con códigos QR ni códigos visibles.`,
    },
    questions: [
      opcion(
        "¿Cuál combinación usa dos factores distintos?",
        "Clave y código de una aplicación",
        ["Dos claves diferentes", "Clave y pregunta secreta", "PIN y clave"],
        "Una es algo que sabes y la otra, algo que tienes.",
      ),
      opcion(
        "¿Cuál método resiste mejor una página falsa?",
        "Una llave de seguridad o de acceso",
        ["SMS", "Aplicación con códigos", "Código por llamada"],
        "Comprueba el sitio real antes de responder.",
      ),
      opcion(
        "¿Dónde guardas los códigos de respaldo?",
        "En papel, en un lugar seguro de la casa",
        [
          "En una captura del mismo teléfono",
          "En un estado de WhatsApp",
          "En ningún lado, porque se memorizan",
        ],
        "Deben estar disponibles justo cuando el teléfono no lo está.",
      ),
      opcion(
        "Te llega de madrugada una solicitud para aprobar un acceso. ¿Qué indica?",
        "Que alguien probablemente conoce tu clave",
        [
          "Que el sistema se actualiza",
          "Que debes aceptar para detenerla",
          "Que tu teléfono está dañado",
        ],
        "Rechaza, cambia la clave y revisa las sesiones abiertas.",
      ),
      vf(
        "Como el SMS tiene debilidades, es mejor no activar nada si es la única opción.",
        false,
        "Con SMS estás mucho mejor que solo con la clave.",
      ),
    ],
    resources: [
      [
        "Google: activar la verificación en dos pasos",
        "https://support.google.com/accounts/answer/185839?hl=es",
      ],
      [
        "WhatsApp: verificación en dos pasos",
        "https://faq.whatsapp.com/1920866721452534/?locale=es_LA",
      ],
    ],
  }),

  "Actualizaciones y antivirus": clase({
    description:
      "Cierras las puertas que los programas dejan abiertas y mantienes tus equipos limpios sin instalar de más.",
    objectives: [
      "Explicar por qué las actualizaciones corrigen riesgos",
      "Configurar actualizaciones automáticas",
      "Reconocer señales de un programa malicioso",
      "Revisar permisos y aplicaciones instaladas",
    ],
    topics: ["Parches", "Tipos de programas maliciosos", "Antivirus incluido", "Permisos"],
    concepts: [
      ["Parche", "Cambio que corrige un error, muchas veces de seguridad."],
      ["Malware", "Programa hecho para dañar, espiar o robar."],
      ["Ransomware", "Malware que cifra tus archivos y pide dinero por devolverlos."],
      [
        "Fin de soporte",
        "Fecha desde la cual un fabricante deja de corregir errores de un sistema.",
      ],
    ],
    theory: `Cuando un fabricante publica una actualización de seguridad, también le cuenta al mundo dónde estaba la falla. Desde ese día, quienes no actualizan tienen una puerta señalada. Por eso "recordar mañana" durante un mes es un riesgo real.

## Automático

Activa las actualizaciones automáticas del sistema, el navegador y las aplicaciones. El navegador es el más urgente, porque abre contenido de cualquier parte. Reinícialo cuando lo pida: muchas veces el parche está descargado pero sin aplicar. No olvides el router.

Averigua hasta cuándo recibe soporte tu equipo. Windows 10 terminó su soporte general el 14 de octubre de 2025. Un teléfono sin parches desde hace años no es un buen lugar para la aplicación del banco.

## Qué evita el antivirus

Windows incluye Microsoft Defender y, para la mayoría de personas, es suficiente si está activo. En Android, Play Protect revisa las aplicaciones. Tener dos antivirus a la vez causa conflictos. Y ninguno detecta todo: no te protege si tú entregas la clave.

Desconfía de la ventana del navegador que grita "¡37 virus encontrados!". Una página web no puede revisar tu equipo. Cierra la pestaña.

## De dónde instalas

El programa pirata "gratis" es una forma muy común de infectarse, porque pide desactivar el antivirus para funcionar. Instala desde la tienda oficial o el sitio del fabricante. No aceptes un archivo APK enviado por chat.

## Permisos

Una linterna no necesita tus contactos. Revisa cada cierto tiempo los permisos y elimina lo que no usas; cada aplicación menos es una puerta menos. En Android, vigila sobre todo el permiso de accesibilidad, que permite leer la pantalla y tocar por ti.

## Señales

Batería que se agota de repente, anuncios fuera del navegador, programas que no instalaste o cuentas que envían mensajes solas. No prueban una infección, pero justifican una revisión.`,
    example: `REVISIÓN DE 15 MINUTOS

Celular
[ ] Versión y fecha del último parche de seguridad
[ ] Actualización automática activa en la tienda
[ ] Aplicaciones que no reconozco o no uso
[ ] Permisos de cámara, micrófono, ubicación y accesibilidad

Computador
[ ] Actualizaciones pendientes y reinicio
[ ] Antivirus activo, última revisión
[ ] Navegador al día y extensiones que no uso
[ ] ¿Hasta cuándo tiene soporte el sistema?`,
    exampleLanguage: "text",
    slidesTitle: "Actualizaciones y antivirus",
    slides: [
      {
        title: "El parche también avisa",
        diagram: {
          kind: "flujo",
          steps: [
            "Se descubre la falla",
            "Sale el parche",
            "Todos saben dónde estaba",
            "Atacan a quien no actualizó",
          ],
        },
      },
      {
        title: "Orden de urgencia",
        diagram: {
          kind: "tabla",
          headers: ["Qué", "Por qué"],
          rows: [
            ["Navegador", "Abre contenido de todas partes"],
            ["Sistema", "Sostiene todo lo demás"],
            ["Banco y mensajería", "Manejan dinero y códigos"],
            ["Router", "Conecta toda la casa"],
          ],
        },
      },
      {
        title: "¿Tiene soporte?",
        points: [
          "Un sistema sin soporte no recibe correcciones.",
          "Windows 10: soporte general hasta el 14 de octubre de 2025.",
        ],
        note: "Averigua la fecha de tu teléfono en la página del fabricante.",
      },
      {
        title: "Tipos de malware",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Qué hace"],
          rows: [
            ["Ransomware", "Cifra tus archivos"],
            ["Espía", "Roba claves y mensajes"],
            ["Troyano", "Se disfraza de algo útil"],
            ["Adware", "Llena de anuncios"],
          ],
        },
      },
      {
        title: "Antivirus: sí, pero",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Ayuda con", items: ["Archivos conocidos", "Descargas dañinas"] },
            { title: "No evita", items: ["Que entregues tu clave", "Todo lo nuevo"] },
          ],
        },
        note: "Uno solo y activo. Dos se estorban.",
      },
      {
        title: '"¡37 virus encontrados!"',
        points: [
          "Una página web no puede revisar tu equipo.",
          "No llames al número. No descargues nada.",
          "Cierra la pestaña.",
        ],
      },
      {
        title: "Permisos con sentido",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Normal", items: ["Mapa: ubicación", "Videollamada: cámara"] },
            { title: "Sospechoso", items: ["Linterna: contactos", "Juego: accesibilidad"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Actualización automática y reinicio.",
          "Instala desde fuentes oficiales.",
          "Lo que no usas, se elimina.",
        ],
      },
    ],
    activity: {
      title: "Mantenimiento de tus equipos",
      instructions: `Aplica la lista de 15 minutos a tu celular y a un computador propio o prestado con permiso. Registra:

- Versión del sistema, fecha del parche y estado del soporte.
- Actualizaciones instaladas.
- Aplicaciones y extensiones eliminadas.
- Tres permisos que cambiaste y la razón.
- Resultado de una revisión completa del antivirus.

Agenda un recordatorio mensual. Si tu equipo ya no recibe parches, escribe qué tareas dejarás de hacer en él y cuál es tu alternativa.`,
    },
    questions: [
      opcion(
        "¿Por qué aumenta el riesgo después de publicarse un parche?",
        "Porque se conoce la falla y buscan equipos sin actualizar",
        [
          "Porque el parche trae virus",
          "Porque la batería dura menos",
          "Porque se borran las claves",
        ],
        "El arreglo señala dónde estaba el problema.",
      ),
      opcion(
        "Una página dice que encontró 37 virus en tu equipo. ¿Qué haces?",
        "Cierro la pestaña sin descargar nada",
        ["Llamo al número que aparece", "Instalo el limpiador", "Doy mis datos para el soporte"],
        "Una página no puede analizar tu equipo. Es un engaño frecuente.",
      ),
      opcion(
        "¿Qué permiso es extraño para una aplicación de linterna?",
        "Leer los contactos",
        ["Usar la luz de la cámara", "Mostrar un botón", "Funcionar sin internet"],
        "No lo necesita para hacer su trabajo.",
      ),
      opcion(
        "¿Qué hace el ransomware?",
        "Cifra los archivos y pide un pago",
        ["Acelera el equipo", "Actualiza el navegador", "Bloquea anuncios"],
        "Por eso son tan importantes las copias de seguridad.",
      ),
      vf(
        "Instalar dos antivirus al mismo tiempo da el doble de protección.",
        false,
        "Suelen entrar en conflicto y hacer lento el equipo. Basta uno activo.",
      ),
    ],
    resources: [
      [
        "Microsoft: Seguridad de Windows",
        "https://support.microsoft.com/es-ES/Windows/Security/Windows-Security/stay-protected-with-the-windows-security-app",
      ],
      [
        "Google Play Protect: cómo ayuda a proteger tu equipo",
        "https://support.google.com/googleplay/answer/2812853?hl=es",
      ],
    ],
  }),

  "Redes wifi públicas": clase({
    description:
      "Usas el wifi de un café o un aeropuerto sabiendo qué riesgos quedan y cuáles son más mito que realidad.",
    objectives: [
      "Explicar qué protege HTTPS y qué no",
      "Reconocer redes y portales falsos",
      "Decidir cuándo usar datos móviles o VPN",
      "Configurar el equipo antes de conectarse",
    ],
    topics: ["HTTPS", "Redes gemelas", "VPN", "Ajustes del equipo"],
    concepts: [
      ["HTTPS", "Conexión cifrada entre tu navegador y el sitio. La red no ve el contenido."],
      ["Red gemela", "Punto de wifi falso con el nombre de uno conocido."],
      ["Portal cautivo", "Página que pide aceptar condiciones o un dato antes de dar internet."],
      [
        "VPN",
        "Servicio que cifra tu tráfico hasta su servidor. Ese proveedor pasa a ver los sitios que visitas.",
      ],
    ],
    theory: `Durante años se dijo que en un wifi público cualquiera puede leer todo. Era más cierto cuando la mayoría de sitios no cifraba. Hoy, con HTTPS, la persona de la mesa del lado no puede ver tu clave ni tus mensajes. Sí se puede saber, muchas veces, a qué sitios te conectas.

Los riesgos que quedan tienen que ver con engaños y descuidos.

## La red equivocada

Cualquiera puede crear una red llamada \`Aeropuerto_Gratis\`. Tu teléfono no distingue la verdadera por el nombre. Pregunta al personal cómo se llama y desactiva la conexión automática a redes abiertas.

El portal de entrada también puede ser falso. Es normal que pida aceptar condiciones; no lo es que pida la clave de tu correo o los datos de una tarjeta para "verificar tu edad". Tampoco instales un certificado o una aplicación para poder navegar.

## Avisos que no se ignoran

Si el navegador dice que la conexión no es privada, no sigas. En una red pública, ese aviso puede significar que alguien está en medio.

## Datos móviles y VPN

Para el banco, usa tus datos móviles: es la solución simple. Compartir internet desde tu teléfono también sirve para el computador.

Una VPN oculta tu tráfico a la red local, pero lo pasa al proveedor de la VPN. No te hace anónimo ni evita el phishing. Las gratuitas de origen dudoso pueden ganar dinero con tus datos. Úsala si tu trabajo te la entrega o si confías en quien la ofrece.

## Antes de conectarte

- Equipo actualizado.
- En Windows, marca la red como pública para no quedar visible.
- Apaga la función de compartir archivos.
- Al terminar, elige "Olvidar esta red".

Y cuida lo físico: alguien que mira tu pantalla o se lleva el portátil es más probable que un ataque técnico.`,
    example: `En el aeropuerto aparecen tres redes
  Aeropuerto_WiFi
  Aeropuerto_WiFi_Gratis
  AEROPUERTO FREE 5G

Decisión
1. Pregunto en información: la oficial es "Aeropuerto_WiFi"
2. El portal pide aceptar condiciones: normal
3. Leo noticias y reviso el vuelo: por el wifi
4. Entro al banco: apago wifi y uso datos
5. Al irme: Olvidar esta red

Si el portal pidiera la clave de mi correo, me desconecto.`,
    exampleLanguage: "text",
    slidesTitle: "Redes wifi públicas",
    slides: [
      {
        title: "Mito y realidad",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Con HTTPS, no ven", items: ["Tu clave", "Tus mensajes", "Lo que escribes"] },
            {
              title: "Todavía pueden",
              items: ["Saber a qué sitios vas", "Crear una red falsa", "Mirar tu pantalla"],
            },
          ],
        },
      },
      {
        title: "¿Cuál es la verdadera?",
        diagram: {
          kind: "tabla",
          headers: ["Red", "¿Quién la creó?"],
          rows: [
            ["Aeropuerto_WiFi", "No se sabe por el nombre"],
            ["Aeropuerto_WiFi_Gratis", "No se sabe por el nombre"],
          ],
        },
        note: "Pregunta al personal. El nombre lo escribe cualquiera.",
      },
      {
        title: "El portal de entrada",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Normal", items: ["Aceptar condiciones", "Un correo de contacto"] },
            {
              title: "Desconéctate",
              items: ["Clave de tu correo", "Datos de tarjeta", "Instalar un certificado"],
            },
          ],
        },
      },
      {
        title: '"La conexión no es privada"',
        points: ["No continúes.", "Cambia a datos móviles.", "Intenta de nuevo desde otra red."],
      },
      {
        title: "Qué hace una VPN",
        diagram: {
          kind: "flujo",
          steps: ["Tu equipo", "Túnel cifrado", "Proveedor de la VPN", "Internet"],
        },
        note: "La cafetería ya no ve tus sitios. El proveedor de la VPN, sí.",
      },
      {
        title: "Qué red uso",
        diagram: {
          kind: "tabla",
          headers: ["Actividad", "Opción"],
          rows: [
            ["Noticias, mapas", "Wifi público"],
            ["Banco, trámites", "Datos móviles"],
            ["Trabajo", "Lo que indique la empresa"],
          ],
        },
      },
      {
        title: "Al terminar",
        diagram: {
          kind: "flujo",
          steps: [
            "Cierra sesiones en equipos prestados",
            "Olvida la red",
            "Desactiva conexión automática",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "HTTPS protege el contenido.",
          "El engaño es el riesgo principal.",
          "Para el banco, tus datos.",
        ],
      },
    ],
    activity: {
      title: "Guía de bolsillo para salir de casa",
      instructions: `Revisa tu celular y tu computador:

- Elimina redes guardadas que no reconoces.
- Desactiva la conexión automática a redes abiertas.
- Verifica que en Windows las redes de fuera queden como públicas.
- Comprueba que puedes compartir internet desde tu teléfono con una clave fuerte.

Escribe una guía de una página con tres situaciones: café, aeropuerto y hotel. Para cada una indica cómo identificas la red, qué haces en ella y qué dejas para tus datos móviles. No intentes capturar el tráfico de otras personas ni crear redes falsas.`,
    },
    questions: [
      opcion(
        "Estás en el wifi de un café y el sitio usa HTTPS. ¿Qué puede ver otra persona de la red?",
        "Como mucho, a qué sitio te conectas",
        ["Tu clave", "El texto de tus mensajes", "Tus fotos guardadas"],
        "El contenido viaja cifrado.",
      ),
      opcion(
        "¿Cómo sabes cuál es la red oficial del hotel?",
        "Preguntando en recepción",
        ["Es la de mejor señal", "Es la que no pide clave", 'Es la que dice "Free"'],
        "El nombre y la intensidad no prueban quién la creó.",
      ),
      opcion(
        "El navegador avisa que la conexión no es privada. ¿Qué haces?",
        "Me detengo y cambio a datos móviles",
        ["Continúo porque tengo prisa", "Desactivo los avisos", "Escribo la clave rápido"],
        "Puede haber alguien interceptando la conexión.",
      ),
      opcion(
        "¿Qué hace una VPN?",
        "Cifra tu tráfico hasta el servidor del proveedor",
        ["Te hace anónimo por completo", "Elimina virus", "Impide que caigas en phishing"],
        "Trasladas la confianza de la red local al proveedor.",
      ),
      vf(
        "Es una alerta que un portal wifi pida la clave de tu correo.",
        true,
        "Para dar internet no la necesita. Lo más probable es que quieran robarla.",
      ),
    ],
    resources: [
      [
        "Google: usar redes wifi públicas de forma segura en Android",
        "https://support.google.com/android/answer/9075847?hl=es",
      ],
    ],
  }),

  "Copias de seguridad": clase({
    description:
      "Organizas copias que de verdad puedas recuperar después de un robo, un daño o un secuestro de archivos.",
    objectives: [
      "Aplicar la regla 3-2-1 a tu caso",
      "Diferenciar sincronizar y respaldar",
      "Programar copias automáticas",
      "Probar una restauración",
    ],
    topics: ["Regla 3-2-1", "Sincronizar no es respaldar", "Automatizar", "Restaurar"],
    concepts: [
      ["Copia de seguridad (backup)", "Duplicado separado del original que permite recuperarlo."],
      ["Sincronización", "Mantener iguales varios lugares. Si borras en uno, se borra en todos."],
      ["Restaurar", "Recuperar archivos desde una copia."],
      ["Regla 3-2-1", "Tres copias, en dos medios distintos, una fuera de casa."],
    ],
    theory: `Los discos fallan, los teléfonos se pierden y los niños derraman jugo. La pregunta no es si vas a perder un archivo, sino cuántos días de trabajo perderás ese día.

## 3-2-1

**Tres** copias de lo importante, contando el original. En **dos** medios distintos, por ejemplo computador y disco externo. **Una** en otro lugar, como la nube, para que un robo o una inundación no se lleven todas.

El disco externo que vive conectado al computador cae con él: si un ransomware cifra el equipo, también cifra el disco. Conéctalo, copia y guárdalo.

## La trampa de la nube

Google Drive, OneDrive o iCloud sincronizan. Si borras una carpeta en el computador, desaparece también en la nube. Muchos servicios guardan versiones anteriores o una papelera por unas semanas, lo que ayuda, pero tiene plazo. Averigua cuál es el tuyo.

## Qué copiar

No todo merece respaldo. Los programas se descargan otra vez. Prioriza lo irrepetible: fotos, documentos, trabajos, contactos, contabilidad. Piensa también en lo que no parece archivo: los códigos de respaldo de tus cuentas y la copia de tus chats. En WhatsApp puedes activar la copia cifrada de extremo a extremo.

Define la frecuencia según lo que estás dispuesto a perder. Si aceptas perder un día, copia cada día.

## Automático y probado

Si depende de tu memoria, no ocurrirá. Usa Historial de archivos en Windows, Time Machine en Mac o la copia automática del celular.

Una copia que nunca has restaurado es una esperanza. Cada tres meses elige un archivo, recupéralo en otra carpeta y ábrelo. Allí se descubre que la copia dejó de funcionar en marzo.

Si la copia tiene datos sensibles, cífrala con clave y guarda esa clave en tu gestor.`,
    example: `Plan de Rosa

Qué              Original    Copia 1            Copia 2 (fuera)   Cada
Fotos familia    Celular     Disco externo      Nube              Semana
Contabilidad     Portátil    Disco externo      Nube              Día
Contactos        Celular     Cuenta de Google   Archivo exportado Mes
Programas        Portátil    No se copian       -                 -

Prueba de restauración: 1 de cada trimestre
Última prueba: 05/10/2026, "ventas-septiembre.xlsx", abrió bien`,
    exampleLanguage: "text",
    slidesTitle: "Copias de seguridad",
    slides: [
      {
        title: "No es si, es cuándo",
        points: ["Se daña.", "Se pierde.", "Lo borras tú.", "Lo secuestran."],
      },
      {
        title: "3-2-1",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "3 copias", items: ["Original y dos más"] },
            { title: "2 medios", items: ["Computador y disco externo"] },
            { title: "1 fuera", items: ["Nube u otra casa"] },
          ],
        },
      },
      {
        title: "Conecta, copia, desconecta",
        diagram: {
          kind: "flujo",
          steps: ["Conectar el disco", "Copiar", "Expulsar", "Guardar aparte"],
        },
        note: "Un disco siempre conectado se cifra junto con el equipo.",
      },
      {
        title: "Sincronizar no es respaldar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sincronizar", items: ["Borras aquí", "Se borra allá"] },
            { title: "Respaldar", items: ["Borras aquí", "La copia sigue"] },
          ],
        },
        note: "La papelera de la nube ayuda, pero tiene plazo.",
      },
      {
        title: "Copia lo irrepetible",
        diagram: {
          kind: "tabla",
          headers: ["Sí", "No hace falta"],
          rows: [
            ["Fotos y documentos", "Programas"],
            ["Contabilidad", "Películas descargadas"],
            ["Contactos", "Archivos temporales"],
          ],
        },
      },
      {
        title: "¿Cada cuánto?",
        diagram: {
          kind: "flujo",
          steps: ["¿Cuánto trabajo puedo perder?", "Un día", "Copia diaria y automática"],
        },
      },
      {
        title: "La prueba que casi nadie hace",
        diagram: {
          kind: "flujo",
          steps: ["Elige un archivo", "Restáuralo en otra carpeta", "Ábrelo", "Anota la fecha"],
        },
      },
      {
        title: "Lo que te llevas",
        points: ["3-2-1 para lo irrepetible.", "Automática.", "Probada cada trimestre."],
      },
    ],
    activity: {
      title: "Tu plan 3-2-1",
      instructions: `Haz una tabla con lo que quieres conservar, dónde está el original, sus dos copias y la frecuencia. Después:

- Configura una copia automática.
- Haz una segunda copia en otro medio.
- Averigua cuántos días conserva tu nube los archivos borrados y versiones anteriores.
- Borra un archivo de prueba y recupéralo. Mide cuánto tardaste.

Entrega la tabla y el resultado de la restauración. Si no puedes comprar un disco, propone una alternativa sin costo y explica su límite.`,
    },
    questions: [
      opcion(
        "¿Qué significa el 1 en la regla 3-2-1?",
        "Una copia guardada en otro lugar",
        ["Un solo archivo", "Una copia al año", "Una clave para todo"],
        "Protege contra robo, incendio o inundación.",
      ),
      opcion(
        "Borras por error una carpeta sincronizada con la nube. ¿Qué pasa?",
        "También desaparece de la nube, aunque quizá quede un tiempo en la papelera",
        ["La nube la conserva para siempre", "Se duplica", "Nada, porque la nube es una copia"],
        "Sincronizar mantiene ambos lados iguales.",
      ),
      opcion(
        "¿Por qué no dejar el disco externo conectado siempre?",
        "Porque un ransomware podría cifrarlo también",
        ["Porque gasta internet", "Porque pierde capacidad", "Porque Windows lo borra"],
        "Separado del equipo, queda fuera de su alcance.",
      ),
      opcion(
        "Solo puedes perder un día de trabajo. ¿Cada cuánto copias?",
        "Al menos cada día",
        ["Cada mes", "Cada año", "Cuando me acuerde"],
        "La frecuencia define cuánto pierdes en el peor caso.",
      ),
      vf(
        'Si el programa dice "copia completada", no hace falta probar la restauración.',
        false,
        "Solo al recuperar y abrir un archivo sabes que la copia sirve.",
      ),
    ],
    resources: [
      [
        "Microsoft: hacer copias de seguridad en Windows",
        "https://support.microsoft.com/es-mx/help/4521035/choose-a-backup-solution-in-windows-10",
      ],
      ["Apple: copia de seguridad con Time Machine", "https://support.apple.com/es-co/104984"],
    ],
  }),

  "Qué hacer si te hackean una cuenta": clase({
    description:
      "Sigues un orden claro para recuperar el control, avisar y denunciar, y terminas tu plan de seguridad personal.",
    objectives: [
      "Contener el daño en los primeros minutos",
      "Recuperar una cuenta por los canales oficiales",
      "Conservar pruebas y denunciar",
      "Completar un plan de respuesta personal",
    ],
    topics: ["Primeros minutos", "Recuperar y limpiar", "Avisar", "Denunciar"],
    concepts: [
      ["Contener", "Detener el daño antes de investigar qué pasó."],
      ["Sesión activa", "Dispositivo que sigue conectado a tu cuenta, aunque cambies de equipo."],
      ["Evidencia", "Capturas, fechas, números y enlaces que muestran lo ocurrido."],
      ["Plan de respuesta", "Pasos escritos antes de un problema para no improvisar."],
    ],
    theory: `Te escriben tres amigos: "¿de verdad necesitas plata?". Tu cuenta está enviando mensajes. En ese momento cuesta pensar, y por eso el orden se prepara antes.

## 1. Contener

Usa un equipo que consideres limpio. Si todavía puedes entrar, cambia la clave y cierra todas las sesiones. Si hay dinero en riesgo, llama primero al banco para bloquear tarjetas y accesos. Si perdiste el teléfono, pide a tu operador bloquear la línea.

## 2. Recuperar

Empieza por el correo, porque controla lo demás. Usa solo la página oficial de recuperación, escrita por ti. En redes aparecerán "expertos" que prometen devolver tu cuenta por un pago: es una segunda estafa.

Para WhatsApp, vuelve a registrar tu número con el código que te llega por SMS. Eso cierra la sesión del otro equipo. Si pide un PIN que no pusiste, podrías tener que esperar siete días; aun así, el otro ya quedó fuera.

## 3. Limpiar

El atacante suele dejar una puerta. Revisa:

- Correo y teléfono de recuperación.
- Reglas de reenvío en el correo.
- Aplicaciones conectadas y dispositivos.
- Claves repetidas en otros sitios.

Después activa la verificación en dos pasos.

## 4. Avisar

Cuéntales a tus contactos por otro medio, cuanto antes: "Mi cuenta fue tomada. No envíen dinero ni códigos". Si administras datos de clientes, avisa también a la empresa: la Ley 1581 de 2012 protege los datos personales.

## 5. Denunciar

Antes de borrar, guarda capturas con fecha, números y comprobantes. En Colombia, el CAI Virtual de la Policía orienta en línea y la denuncia formal se presenta ante la Fiscalía. El banco también puede pedirte la denuncia.

Para cerrar, una pregunta sin culpa: ¿por dónde entraron? La respuesta mejora tu plan.`,
    example: `MI PLAN DE RESPUESTA (en papel)

Si toman mi correo
1. Página oficial de recuperación, desde el portátil de casa
2. Clave nueva, cerrar sesiones
3. Revisar recuperación, reenvíos y aplicaciones
4. Cambiar banco y redes

Si pierdo el teléfono
1. Bloquear línea con el operador
2. Localizar o borrar a distancia
3. Llamar al banco
4. Entrar con códigos de respaldo

Contactos: banco (número de la tarjeta), operador, persona de apoyo
Mensaje listo: "Mi cuenta fue tomada. No envíen dinero ni códigos."`,
    exampleLanguage: "text",
    slidesTitle: "Qué hacer si te hackean una cuenta",
    slides: [
      {
        title: "Cinco pasos en orden",
        diagram: {
          kind: "flujo",
          steps: ["Contener", "Recuperar", "Limpiar", "Avisar", "Denunciar"],
        },
      },
      {
        title: "Primeros minutos",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Primer paso"],
          rows: [
            ["Dinero en riesgo", "Llamar al banco"],
            ["Aún puedo entrar", "Cambiar clave y cerrar sesiones"],
            ["Perdí el teléfono", "Bloquear la línea"],
            ["Equipo infectado", "Usar otro equipo"],
          ],
        },
      },
      {
        title: "Primero el correo",
        diagram: {
          kind: "flujo",
          steps: [
            "Recuperas el correo",
            "Restableces las redes",
            "Restableces las compras",
            "Revisas lo demás",
          ],
        },
      },
      {
        title: "La segunda estafa",
        points: [
          '"Yo recupero tu cuenta por 100 mil."',
          "Nadie externo puede hacerlo.",
          "Solo la página oficial.",
        ],
      },
      {
        title: "¿Dejaron una puerta?",
        points: [
          "Correo y teléfono de recuperación.",
          "Reenvío automático.",
          "Aplicaciones conectadas.",
          "Dispositivos que no reconoces.",
        ],
      },
      {
        title: "Avisa por otro medio",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Di", items: ["Mi cuenta fue tomada", "No envíen dinero ni códigos"] },
            {
              title: "No hagas",
              items: ["Callar por vergüenza", "Avisar solo desde la cuenta tomada"],
            },
          ],
        },
      },
      {
        title: "Guarda antes de borrar",
        diagram: {
          kind: "flujo",
          steps: [
            "Capturas con fecha",
            "Números y enlaces",
            "Comprobantes",
            "CAI Virtual y Fiscalía",
          ],
        },
      },
      {
        title: "Tu plan cabe en una hoja",
        points: ["Qué protejo.", "Cómo lo protejo.", "Qué hago si falla."],
        note: "Imprímelo. No sirve si está solo en el teléfono perdido.",
      },
    ],
    activity: {
      title: "Proyecto: plan de seguridad personal",
      instructions: `Reúne lo que hiciste en el curso en un documento de máximo tres páginas:

- Inventario con tus activos y los tres riesgos principales.
- Lista de verificación de claves, dos pasos, actualizaciones, permisos, redes y copias, con estado y fecha.
- Protocolo contra estafas para tu familia.
- Plan de respuesta para tres casos: correo tomado, teléfono perdido y WhatsApp suplantado.
- Calendario de revisión cada tres meses.

Haz un simulacro: cuenta cuántos minutos tardas en encontrar los contactos y explicar los pasos. Corrige lo que te trabó. No incluyas claves, códigos ni números completos de documentos o tarjetas.`,
    },
    questions: [
      opcion(
        "Tomaron tu correo y tus redes. ¿Por dónde empiezas a recuperar?",
        "Por el correo",
        ["Por la red con más seguidores", "Por los juegos", "Por cualquiera, da igual"],
        "Con el correo puedes restablecer las demás. Con dinero en riesgo, llama antes al banco.",
      ),
      opcion(
        "Alguien en redes ofrece recuperar tu cuenta por un pago. ¿Qué es?",
        "Casi seguro, otra estafa",
        ["Un servicio oficial", "La forma más rápida", "Un requisito legal"],
        "La recuperación se hace solo en la página oficial del servicio.",
      ),
      opcion(
        "Ya cambiaste la clave del correo, pero alguien sigue leyendo tus mensajes. ¿Qué revisas?",
        "Reenvíos automáticos, sesiones y aplicaciones conectadas",
        ["El color del tema", "El espacio disponible", "La firma del correo"],
        "Son puertas que quedan abiertas después del cambio de clave.",
      ),
      opcion(
        "¿Qué haces antes de borrar los mensajes de la estafa?",
        "Guardar capturas, números y fechas",
        ["Responderle al atacante", "Apagar el router", "Nada"],
        "Son la evidencia para el banco y la denuncia.",
      ),
      vf(
        "El plan de respuesta debe existir también fuera del teléfono.",
        true,
        "Si lo pierdes, necesitas poder consultar los pasos y contactos.",
      ),
    ],
    resources: [
      ["Policía Nacional: CAI Virtual", "https://caivirtual.policia.gov.co"],
      ["Fiscalía General de la Nación: canales de denuncia", "https://www.fiscalia.gov.co"],
      ["Google: recuperar una cuenta", "https://support.google.com/accounts/answer/7682439?hl=es"],
    ],
  }),
  "Malware: reconocerlo y contenerlo": clase({
    description:
      "Distingues los tipos de programas dañinos, reconoces cómo entran y sabes qué hacer en la primera hora.",
    objectives: [
      "Diferenciar tipos de malware",
      "Reconocer vías de entrada y señales",
      "Aislar un equipo sin empeorar el daño",
    ],
    topics: ["Tipos", "Vías de entrada", "Señales", "Primera respuesta"],
    concepts: [
      ["Malware", "Programa creado para causar daño, robar o tomar control."],
      ["Ransomware", "Malware que cifra archivos y exige un pago."],
      ["Troyano", "Programa que aparenta ser útil y esconde una función dañina."],
      ["Programa espía", "Malware que recoge información sin permiso."],
    ],
    theory: `Alguien descarga un "editor de video gratis, versión completa". Abre, funciona y hasta gusta. Mientras tanto, copia las contraseñas guardadas en el navegador. No apareció ninguna calavera en la pantalla. El **malware** moderno suele preferir el silencio.

## Tipos por lo que hacen

- **Troyano**: finge ser algo útil.
- **Programa espía**: mira y copia; algunos registran lo que escribes.
- **Ransomware**: cifra tus archivos y pide rescate.
- **Gusano**: se propaga solo por la red.
- **Virus**: se pega a otros archivos.
- **Publicidad invasiva**: cambia tu buscador y llena de avisos.

Un mismo ataque puede combinar varios.

## Cómo entra

Adjuntos y enlaces, programas piratas, aplicaciones de sitios desconocidos, extensiones, memorias USB y equipos sin actualizar. También una página que te pide "copiar y pegar este texto para demostrar que eres humano": si te piden abrir una ventana de comandos, es trampa.

## Señales, no pruebas

Lentitud, ventanas raras, antivirus apagado, archivos que cambian de nombre, mensajes que tú no enviaste. Una sola puede tener otra causa; varias juntas ameritan revisar.

## La primera hora

- **Desconecta** wifi y cable, sin conectar memorias.
- No pagues ni borres pruebas: toma fotos de la pantalla.
- Avisa a la persona encargada.
- Desde **otro** equipo limpio cambia claves, empezando por el correo.
- Analiza con una herramienta confiable; si hay duda, reinstala.
- Recupera desde una copia anterior al problema.

Pagar un rescate no garantiza recuperar nada y financia el siguiente ataque. Nunca descargues muestras "para ver qué hacen".`,
    example: `BITÁCORA · panadería con un equipo infectado (caso inventado)

 08:12  Los archivos terminan en ".bloqueado" y hay una nota pidiendo dinero
 08:14  Se desconecta el cable de red. El equipo NO se formatea.
 08:16  Foto de la nota con el celular
 08:20  Se revisa el otro computador: está bien; se desconecta por precaución
 08:35  Llamada al técnico y a la dueña
 09:00  Desde un celular limpio: nueva clave del correo y del banco
 10:30  Causa probable: "factura.zip" abierto ayer a las 16:40
 12:00  Reinstalación completa
 15:00  Se restaura la copia externa del domingo. Se pierden dos días de datos.

CAMBIOS
 Copia diaria y desconectada · usuario sin permisos de administrador
 Regla: las facturas se confirman por teléfono con el proveedor`,
    exampleLanguage: "text",
    slidesTitle: "El programa que no pediste",
    slides: [
      {
        title: "No apareció una calavera",
        diagram: {
          kind: "flujo",
          steps: ['"Editor gratis completo"', "Funciona", "Copia contraseñas", "Nadie lo nota"],
        },
      },
      {
        title: "¿Qué hace cada uno?",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Hace"],
          rows: [
            ["Troyano", "Finge ser útil"],
            ["Espía", "Copia información"],
            ["Ransomware", "Cifra y pide rescate"],
            ["Gusano", "Se propaga solo"],
          ],
        },
      },
      {
        title: "Puertas de entrada",
        points: [
          "Adjuntos y enlaces.",
          "Programas piratas.",
          "Extensiones y memorias USB.",
          "Equipos sin actualizar.",
        ],
      },
      {
        title: '"Pega esto para demostrar que eres humano"',
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Verificación real", items: ["Marcar una casilla", "Elegir imágenes"] },
            { title: "Trampa", items: ["Abrir una ventana de comandos y pegar texto"] },
          ],
        },
      },
      {
        title: "Los primeros minutos",
        diagram: {
          kind: "flujo",
          steps: ["Desconectar", "Fotografiar", "Avisar", "Cambiar claves desde otro equipo"],
        },
      },
      {
        title: "Lo que empeora todo",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "No hagas",
              items: ["Pagar de inmediato", "Conectar tu memoria USB", "Seguir trabajando"],
            },
            { title: "Haz", items: ["Aislar", "Documentar", "Restaurar copia limpia"] },
          ],
        },
      },
      {
        title: "Prevención que sí se nota",
        points: [
          "Actualizar.",
          "Descargar de sitios oficiales.",
          "Cuenta sin permisos de administrador.",
          "Copia desconectada.",
        ],
      },
    ],
    activity: {
      title: "Simulacro de la primera hora",
      instructions: `Haz un simulacro en papel con tu familia, equipo o grupo de estudio. No uses archivos sospechosos reales.

- Lee en voz alta la situación: "los archivos no abren y hay una nota".
- Cronometra qué haría cada persona y anota los errores.
- Escribe una tarjeta de seis pasos con teléfonos y la ubicación de la copia.
- Revisa programas y extensiones instalados y retira dos que no uses.
- Comprueba que una copia de seguridad se puede abrir.`,
    },
    questions: [
      opcion(
        "Un programa útil esconde una función que roba claves. ¿Qué es?",
        "Un troyano",
        ["Una copia de seguridad", "Un cortafuegos", "Un parche"],
        "Se presenta como algo inofensivo.",
      ),
      opcion(
        "Sospechas de ransomware. ¿Qué haces primero?",
        "Desconectar el equipo de la red",
        ["Pagar", "Conectar el disco de respaldo", "Seguir trabajando"],
        "Reduce la posibilidad de que alcance otros equipos.",
      ),
      opcion(
        "¿Por qué cambiar las claves desde otro equipo?",
        "El infectado podría registrar las nuevas",
        ["Es más rápido", "El correo lo exige", "Para ahorrar batería"],
        "Un programa espía seguiría copiando lo que escribes.",
      ),
      opcion(
        'Un sitio pide pegar un texto en una ventana de comandos "para verificarte". ¿Qué haces?',
        "Cierro la página y no pego nada",
        ["Lo pego rápido", "Lo pego en el equipo de otra persona", "Apago la pantalla"],
        "Es una técnica para que tú mismo ejecutes el malware.",
      ),
      vf(
        "Pagar el rescate garantiza la recuperación de los archivos.",
        false,
        "No hay garantía y financia nuevos ataques.",
      ),
    ],
    resources: [
      [
        "Cloudflare: qué es el malware",
        "https://www.cloudflare.com/learning/ddos/glossary/malware/",
      ],
    ],
  }),
};

export default content;
