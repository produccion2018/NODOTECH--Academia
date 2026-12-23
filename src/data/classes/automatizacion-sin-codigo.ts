import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Tareas repetitivas y su costo de tiempo": clase({
    description:
      "Aprendes a encontrar las tareas que vale la pena automatizar y a calcular cuánto tiempo te devolverían.",
    objectives: [
      "Registrar tareas repetitivas durante una semana",
      "Calcular el tiempo que consume una tarea al mes",
      "Decidir si conviene automatizar, simplificar o eliminar",
      "Describir una tarea paso a paso",
    ],
    topics: [
      "Señales de una tarea automatizable",
      "Cálculo de tiempo",
      "Eliminar, simplificar, automatizar",
      "Mapa del proceso",
    ],
    concepts: [
      [
        "Automatización",
        "Hacer que un programa ejecute los pasos de una tarea cuando se cumple una condición.",
      ],
      ["Proceso", "Serie de pasos que se repite para lograr un resultado."],
      [
        "Tiempo de recuperación",
        "Tiempo que tarda una automatización en devolverte lo que invertiste en crearla.",
      ],
      ["Excepción", "Caso que no sigue los pasos habituales y necesita una decisión humana."],
    ],
    theory: `Copiar respuestas de un formulario a una hoja. Reenviar el mismo correo con otro nombre. Descargar un archivo cada lunes y guardarlo en una carpeta. Cada tarea toma pocos minutos, y por eso nadie nota que juntas ocupan una tarde a la semana.

## Encontrarlas

Durante cinco días anota lo que hagas más de una vez: qué, cuánto tardas y cada cuánto. Una tarea es buena candidata si se repite con frecuencia, sigue siempre los mismos pasos, usa datos que ya están en formato digital y no exige interpretar matices.

Responder un reclamo delicado no cumple lo último. Avisar que el reclamo llegó, sí.

## Calcular

Multiplica minutos por repeticiones. Una tarea de 6 minutos, 5 veces al día, 20 días al mes, son 600 minutos: 10 horas. Si crear el flujo te toma 4 horas y mantenerlo media hora mensual, se paga antes de terminar el primer mes. Si la tarea ocurre dos veces al año, quizá no valga la pena.

El tiempo no es la única razón. Copiar a mano produce errores, y un pedido mal escrito puede costar más que las horas.

## Antes de automatizar

Pregúntate en este orden: ¿se puede eliminar?, ¿se puede simplificar?, ¿se puede automatizar? Automatizar un informe que nadie lee solo produce basura más rápido.

## Describir el proceso

Escribe los pasos como si se los explicaras a alguien nuevo. Incluye qué pasa cuando falta un dato o llega algo raro. Esos casos especiales son los que después dañan los flujos. Si no puedes escribir los pasos con claridad, todavía no es momento de automatizar.`,
    example: `**Caso: academia de baile (ejemplo inventado)**

- Tarea: pasar inscripciones del formulario a la hoja y avisar a la profesora.
- Duración: 6 minutos.
- Frecuencia: 5 veces al día, 20 días al mes.
- Total: 6 x 5 x 20 = 600 minutos, es decir, 10 horas al mes.

**Costo de automatizar:** 4 horas de creación y 0,5 horas de mantenimiento mensual.

**Primer mes:** ahorra 10 − 4 − 0,5 = 5,5 horas. **Desde el segundo:** 9,5 horas al mes.

**Excepción detectada:** cuando se inscribe un menor de edad, alguien debe llamar a la familia. Ese paso sigue siendo humano.`,
    slidesTitle: "Tareas repetitivas y su costo de tiempo",
    slides: [
      {
        title: "Cinco minutos no parecen nada",
        points: [
          "Copiar datos de un formulario.",
          "Reenviar el mismo correo.",
          "Guardar archivos en la misma carpeta.",
        ],
        note: "Juntas pueden ocupar una tarde completa cada semana.",
      },
      {
        title: "Buena candidata",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Se repite mucho", "Pasos fijos", "Datos digitales"] },
            {
              title: "No",
              items: ["Ocurre dos veces al año", "Exige criterio", "Cada caso es distinto"],
            },
          ],
        },
      },
      {
        title: "Haz la cuenta",
        diagram: {
          kind: "flujo",
          steps: ["6 minutos", "x 5 veces al día", "x 20 días", "600 minutos", "10 horas al mes"],
        },
      },
      {
        title: "¿Dónde se va el tiempo?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Pasar inscripciones", value: 600 },
            { label: "Enviar recordatorios", value: 320 },
            { label: "Armar el informe semanal", value: 180 },
            { label: "Renombrar archivos", value: 60 },
          ],
          unit: "min al mes",
        },
        note: "Datos de ejemplo. Empieza por la barra más larga, no por la más fácil.",
      },
      {
        title: "Tres preguntas en orden",
        diagram: {
          kind: "flujo",
          steps: ["¿Se puede eliminar?", "¿Se puede simplificar?", "¿Se puede automatizar?"],
        },
        note: "Automatizar un informe que nadie lee es producir basura más rápido.",
      },
      {
        title: "Escribe los pasos",
        code: {
          language: "text",
          source: `1. Llega una respuesta al formulario.
2. Reviso que tenga teléfono.
   → Si falta: escribo un correo para pedirlo.
3. Copio nombre, teléfono y grupo a la hoja.
4. Aviso a la profesora del grupo.`,
        },
      },
      {
        title: "Las excepciones importan",
        points: [
          "¿Qué pasa si falta un dato?",
          "¿Y si llega dos veces?",
          "¿Y si es un menor de edad?",
        ],
        note: "Decide qué casos seguirá atendiendo una persona.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Registra una semana antes de decidir.",
          "Minutos por repeticiones: ese es el costo.",
          "Si no lo puedes describir, no lo automatices todavía.",
        ],
      },
    ],
    activity: {
      title: "Tu semana en una tabla",
      instructions: `Durante cinco días registra tus tareas repetidas de estudio, trabajo o casa. Si no puedes esperar, reconstruye la semana pasada.

- Tabla con tarea, minutos, veces al mes, total mensual y errores frecuentes.
- Marca cada una: eliminar, simplificar, automatizar o dejar igual.
- Elige la que usarás como proyecto del curso y escribe sus pasos con al menos dos excepciones.

Calcula en cuánto tiempo recuperarías una inversión de cuatro horas.`,
    },
    questions: [
      opcion(
        "Una tarea toma 10 minutos, 3 veces al día, 20 días al mes. ¿Cuántas horas son?",
        "10",
        ["6", "30", "600"],
        "10 x 3 x 20 = 600 minutos, que son 10 horas.",
      ),
      opcion(
        "¿Cuál es la mejor candidata para automatizar?",
        "Copiar cada pedido de un formulario a una hoja",
        [
          "Resolver un conflicto con un cliente",
          "Decidir a quién contratar",
          "Diseñar un logo nuevo",
        ],
        "Es frecuente, tiene pasos fijos y usa datos digitales.",
      ),
      opcion(
        "Nadie lee el informe semanal que preparas. ¿Qué haces primero?",
        "Proponer eliminarlo",
        ["Automatizarlo", "Hacerlo más bonito", "Enviarlo dos veces"],
        "Antes de automatizar se pregunta si la tarea hace falta.",
      ),
      vf(
        "Los casos especiales deben identificarse antes de construir el flujo.",
        true,
        "Son la causa más común de fallas, y algunos conviene dejarlos a una persona.",
      ),
      opcion(
        "Si no logras escribir los pasos de una tarea, ¿qué significa?",
        "Que el proceso aún no está claro para automatizarlo",
        [
          "Que la herramienta es mala",
          "Que debes automatizar de inmediato",
          "Que la tarea no existe",
        ],
        "Un programa necesita instrucciones precisas. Primero se ordena el proceso.",
      ),
    ],
    resources: [
      ["Make Academy: cursos gratuitos", "https://academy.make.com/"],
      ["n8n: documentación", "https://docs.n8n.io/"],
    ],
  }),

  "Disparadores, acciones y datos": clase({
    description:
      "Aprendes el lenguaje común de todas las herramientas de automatización para diseñar un flujo antes de abrir ninguna.",
    objectives: [
      "Identificar disparador, acciones y datos de un flujo",
      "Seguir el recorrido de un dato entre aplicaciones",
      "Diferenciar ejecución instantánea y programada",
      "Diseñar un flujo en papel",
    ],
    topics: [
      "Disparador y acciones",
      "Campos y mapeo de datos",
      "Revisión programada y aviso instantáneo",
      "Conexiones y permisos",
    ],
    concepts: [
      [
        "Disparador (trigger)",
        "Suceso que inicia el flujo: llega un correo, se envía un formulario, son las 8:00.",
      ],
      ["Acción", "Paso que el flujo ejecuta: crear una fila, enviar un mensaje."],
      ["Mapeo", "Indicar qué dato del paso anterior va en cada campo del siguiente."],
      [
        "Webhook",
        "Dirección a la que una aplicación envía un aviso en el momento en que algo ocurre.",
      ],
    ],
    theory: `Make, n8n, Zapier y Power Automate se ven distintas, pero todas dicen lo mismo: **cuando pase esto, haz aquello con estos datos**. Si entiendes esa frase, puedes cambiar de herramienta sin empezar de cero.

## El disparador

Todo flujo empieza con un suceso. Hay dos maneras de enterarse. En la revisión programada, la herramienta pregunta cada cierto tiempo si hay algo nuevo. Es sencilla, pero introduce una demora y puede gastar ejecuciones aunque no haya novedades. En el aviso instantáneo, la aplicación avisa por su cuenta mediante un webhook. También hay disparadores por horario, como "todos los lunes a las 7".

## Las acciones

Cada paso hace una cosa: buscar, crear, actualizar, enviar. Se ejecutan en orden y cada uno puede usar lo que produjeron los anteriores.

## Los datos

Lo que viaja entre pasos son paquetes de campos con nombre y valor: \`nombre: Luisa\`, \`grupo: Salsa\`. Mapear es decidir que el \`nombre\` del formulario vaya a la columna A de la hoja. La mayoría de los problemas aparece aquí: una fecha que llega como texto, un teléfono que pierde el cero, un campo vacío.

## Las conexiones

Para actuar en tu nombre, la herramienta te pide permiso sobre tus cuentas. Autorizas desde la página oficial del servicio y no necesitas entregar tu contraseña a la herramienta. Lee qué permisos pide y conecta solo lo que usarás.

## Primero en papel

Dibuja una caja por paso y escribe debajo qué datos entran y salen. Es más rápido corregir un dibujo que un flujo ya construido, y te obliga a notar qué dato te falta.`,
    example: `**En una frase:** cuando alguien envía el formulario de inscripción, agrega una fila a la hoja y avisa a la profesora.

**Disparador:** nueva respuesta en el formulario. Sale: nombre, teléfono, grupo, fecha.

**Acción 1:** crear una fila. Entra: nombre en la columna A, teléfono en la B, grupo en la C, fecha en la D. Sale: número de fila.

**Acción 2:** enviar un correo. Entra: el correo de la profesora, el nombre y el grupo.

**Dato que falta:** el formulario no dice quién es la profesora de cada grupo. Se necesita una lista que relacione grupo y correo. En el papel se descubre en un minuto.`,
    slidesTitle: "Disparadores, acciones y datos",
    slides: [
      {
        title: "Una sola frase para todas las herramientas",
        points: ["**Cuando** pase esto,", "**haz** aquello", "**con** estos datos."],
      },
      {
        title: "Un flujo de ejemplo",
        diagram: {
          kind: "flujo",
          steps: [
            "Nueva respuesta en el formulario",
            "Crear fila en la hoja",
            "Enviar correo a la profesora",
          ],
        },
        note: "El primero es el disparador. Los demás son acciones.",
      },
      {
        title: "¿Cómo se entera el flujo?",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Cómo funciona", "Ejemplo"],
          rows: [
            ["Revisión programada", "Pregunta cada cierto tiempo", "Cada 15 minutos"],
            ["Aviso instantáneo", "La aplicación avisa (webhook)", "Al enviar el formulario"],
            ["Horario", "Se ejecuta a una hora fija", "Lunes, 7:00"],
          ],
        },
      },
      {
        title: "Los datos viajan en paquetes",
        code: {
          language: "json",
          source: `{
  "nombre": "Luisa",
  "telefono": "3001234567",
  "grupo": "Salsa"
}`,
        },
        note: "Cada campo tiene un nombre y un valor.",
      },
      {
        title: "Mapear es repartir",
        diagram: {
          kind: "tabla",
          headers: ["Campo del formulario", "Columna de la hoja"],
          rows: [
            ["nombre", "A"],
            ["telefono", "B"],
            ["grupo", "C"],
          ],
        },
      },
      {
        title: "Donde más se falla",
        points: [
          "Un teléfono que pierde el cero inicial.",
          "Una fecha con día y mes invertidos.",
          "Un campo que llegó vacío.",
        ],
      },
      {
        title: "Conectar una cuenta",
        points: [
          "Autorizas desde la página oficial del servicio.",
          "Lee qué permisos pide.",
          "Conecta solo lo necesario.",
        ],
        note: "Usa una cuenta de trabajo o de pruebas, no la personal, cuando el flujo sea de un equipo.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Disparador, acciones, datos.",
          "Dibuja antes de construir.",
          "El papel muestra el dato que falta.",
        ],
      },
    ],
    activity: {
      title: "Tres flujos en papel",
      instructions: `Escribe y dibuja tres flujos distintos, uno de cada tipo de disparador: por aviso, por revisión y por horario. Uno debe ser el de tu proyecto.

- Formula cada uno con "cuando… haz… con…".
- Dibuja una caja por paso y anota qué datos entran y salen.
- Marca con rojo los datos que faltan y propón de dónde sacarlos.
- Lista qué cuentas habría que conectar y qué permiso necesita cada una.

Intercambia un dibujo con otra persona: ¿lo entiende sin que se lo expliques?`,
    },
    questions: [
      opcion(
        'En "cuando llega un correo con factura, guarda el adjunto en Drive", ¿cuál es el disparador?',
        "La llegada del correo con factura",
        ["Guardar el adjunto", "Drive", "La factura en PDF"],
        "El disparador es el suceso que inicia todo. Guardar es la acción.",
      ),
      opcion(
        "¿Qué es mapear?",
        "Indicar a qué campo va cada dato del paso anterior",
        ["Dibujar un mapa de la oficina", "Conectar una cuenta", "Programar un horario"],
        "Sin mapeo, la herramienta no sabe qué va en cada columna o mensaje.",
      ),
      opcion(
        "Necesitas que el aviso salga apenas se envía el formulario. ¿Qué conviene?",
        "Un disparador instantáneo con webhook",
        ["Una revisión cada 12 horas", "Un horario semanal", "Hacerlo a mano"],
        "El webhook avisa en el momento. La revisión programada introduce una demora.",
      ),
      vf(
        "Para conectar tu correo debes escribirle tu contraseña a la herramienta en un mensaje.",
        false,
        "La autorización se hace en la página oficial del servicio, que entrega un permiso limitado.",
      ),
      opcion(
        "Un teléfono 0345… aparece en la hoja como 345…. ¿Qué pasó?",
        "Se guardó como número y perdió el cero inicial",
        ["La persona escribió mal", "El flujo se ejecutó dos veces", "La hoja está llena"],
        "Los teléfonos y documentos se tratan como texto, porque no son cantidades.",
      ),
    ],
    resources: [
      ["n8n: qué son los disparadores", "https://docs.n8n.io/integrations/builtin/trigger-nodes/"],
      ["Make: centro de ayuda", "https://help.make.com/"],
    ],
  }),

  "Primer flujo: formulario a hoja de cálculo": clase({
    description:
      "Construyes un flujo real que toma cada respuesta de un formulario y la ordena en tu propia hoja.",
    objectives: [
      "Preparar un formulario y una hoja pensados para automatizar",
      "Conectar las cuentas y configurar el disparador",
      "Mapear los campos y probar con datos ficticios",
      "Activar el flujo y comprobar su historial",
    ],
    topics: [
      "Preparar formulario y hoja",
      "Crear el escenario en Make",
      "Probar con un caso",
      "Activar y revisar",
    ],
    concepts: [
      ["Escenario", "Nombre que Make da a un flujo: módulos conectados que se ejecutan en orden."],
      ["Módulo", "Cada paso de un escenario. Uno observa el formulario y otro escribe en la hoja."],
      ["Crédito", "Unidad con la que Make mide el uso. Cada plan incluye una cantidad mensual."],
      [
        "Datos de prueba",
        "Información inventada que imita la real para comprobar el flujo sin riesgos.",
      ],
    ],
    theory: `Usaremos Google Forms, Google Sheets y Make, porque los tres tienen una opción gratuita. Al momento de escribir esta clase, el plan gratis de Make incluye 1.000 créditos al mes; confirma las condiciones actuales en su página de precios.

Google Forms ya puede guardar respuestas en una hoja por su cuenta. ¿Por qué usar otra herramienta? Porque a partir de aquí podrás avisar, filtrar, dar formato y conectar otras aplicaciones. Este primer flujo es el cimiento.

## Preparar

Crea el formulario con preguntas cortas y marca como obligatorias las que el flujo necesita. Usa listas desplegables donde puedas: "Salsa", "salsa" y "SALSA " son tres textos distintos para una máquina.

En la hoja, la primera fila lleva los encabezados: Fecha, Nombre, Teléfono, Grupo, Estado. No la cambies después sin revisar el flujo, porque el mapeo depende de ella. Da formato de texto a la columna de teléfono.

## Construir

En Make creas un escenario nuevo. El primer módulo es Google Forms, con la opción que observa respuestas. Conectas tu cuenta y eliges el formulario. El segundo es Google Sheets, con la opción de agregar una fila. Eliges la hoja y aparecen tus encabezados; en cada uno colocas el dato del formulario. En Estado escribes un valor fijo: "Nueva".

## Probar

Envía una respuesta ficticia y ejecuta el escenario una vez a mano. Haz clic en cada módulo para ver qué recibió y qué entregó. Cuando algo sale mal, ahí está la explicación.

Prueba también con tildes, un campo opcional vacío y un nombre muy largo.

## Activar

Mientras no lo actives, solo se ejecuta cuando tú lo pides. Al activarlo, elige cada cuánto debe revisar. Vuelve al día siguiente y mira el historial.`,
    example: `**Mapeo del módulo "agregar una fila"**

- Fecha: marca de tiempo de la respuesta.
- Nombre: respuesta a "Nombre completo".
- Teléfono: respuesta a "Celular", como texto.
- Grupo: respuesta a "¿Qué grupo te interesa?".
- Estado: el texto fijo Nueva.

**Fila esperada:** 22/12/2026 10:15, Prueba Ñandú, 0300 000 0000, Salsa, Nueva.

**Comprobación:** el nombre conserva la eñe y la tilde, el teléfono conserva el cero y no hay columnas corridas.`,
    slidesTitle: "Primer flujo: formulario a hoja de cálculo",
    slides: [
      {
        title: "Lo que vas a construir",
        diagram: {
          kind: "flujo",
          steps: ["Google Forms: nueva respuesta", "Make", "Google Sheets: agregar fila"],
        },
      },
      {
        title: "Un formulario fácil de procesar",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Difícil", items: ['Texto libre: "salsa", "SALSA", "slsa"'] },
            { title: "Fácil", items: ["Lista: Salsa, Bachata, Champeta"] },
          ],
        },
        note: "Lo que la persona elige siempre llega escrito igual.",
      },
      {
        title: "La hoja, lista antes del flujo",
        diagram: {
          kind: "tabla",
          headers: ["Fecha", "Nombre", "Teléfono", "Grupo", "Estado"],
          rows: [["22/12/2026", "Prueba Uno", "0300 000 0000", "Salsa", "Nueva"]],
        },
        note: "Encabezados en la primera fila. Teléfono con formato de texto.",
      },
      {
        title: "Construir en Make",
        diagram: {
          kind: "flujo",
          steps: [
            "Crear escenario",
            "Módulo Google Forms",
            "Módulo Google Sheets",
            "Mapear campos",
          ],
        },
        note: 'Los nombres exactos de los botones pueden cambiar. Busca "observar respuestas" y "agregar una fila".',
      },
      {
        title: "Prueba con datos inventados",
        points: [
          "Una respuesta normal.",
          "Un nombre con tildes y eñe.",
          "Un campo opcional vacío.",
          "Un texto muy largo.",
        ],
      },
      {
        title: "Mira qué entró y qué salió",
        code: {
          language: "text",
          source: `Módulo 1  Google Forms
  salida   nombre = "Prueba Uno", grupo = "Salsa"

Módulo 2  Google Sheets
  entrada  A = 22/12/2026, B = "Prueba Uno", D = "Salsa"
  salida   fila = 2`,
        },
        note: "Cada módulo muestra los datos de su última ejecución.",
      },
      {
        title: "Activar",
        points: [
          "Elige cada cuánto revisar.",
          "Más frecuencia consume más créditos.",
          "Vuelve mañana y mira el historial.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Prepara primero formulario y hoja.",
          "Listas en lugar de texto libre.",
          "Prueba, revisa y después activa.",
        ],
      },
    ],
    activity: {
      title: "Tu primer flujo funcionando",
      instructions: `Construye el flujo de tu proyecto en su versión más simple: un formulario y una hoja.

- Formulario con cuatro a seis preguntas, al menos una de lista.
- Hoja con encabezados y una columna Estado.
- Cinco pruebas con datos ficticios: normal, con tildes, con vacío, texto largo y dos envíos seguidos.
- Una tabla con cada prueba, el resultado esperado y el obtenido.

Actívalo, envía una respuesta desde el celular y entrega una captura del historial. No uses datos reales de personas.`,
    },
    questions: [
      opcion(
        "¿Por qué conviene una lista en vez de texto libre para el grupo?",
        "Porque el valor siempre llega escrito igual",
        ["Porque se ve más colorida", "Porque Make no acepta texto", "Porque evita usar una hoja"],
        'Una máquina ve "salsa" y "SALSA " como valores distintos.',
      ),
      opcion(
        "Cambiaste un encabezado de la hoja y los datos dejaron de llegar bien. ¿Qué revisas?",
        "El mapeo del módulo de la hoja",
        ["La conexión del celular", "El color de la hoja", "El idioma del formulario"],
        "El mapeo depende de los encabezados. Si cambian, hay que actualizarlo.",
      ),
      opcion(
        "¿Cómo averiguas en qué paso se perdió un dato?",
        "Revisando la entrada y la salida de cada módulo",
        ["Borrando el flujo", "Enviando el formulario diez veces", "Cambiando de herramienta"],
        "La ejecución muestra qué recibió y qué entregó cada paso.",
      ),
      vf(
        "Un escenario recién creado se ejecuta solo aunque no lo actives.",
        false,
        "Hasta activarlo, solo se ejecuta cuando lo pides manualmente.",
      ),
      opcion(
        "¿Qué datos usas para probar?",
        "Datos inventados parecidos a los reales",
        [
          "La lista completa de clientes",
          "La cédula de un familiar",
          "Ninguno, se prueba con clientes",
        ],
        "Permiten encontrar errores sin exponer ni molestar a nadie.",
      ),
    ],
    resources: [
      [
        "Make: integración de Google Forms y Google Sheets",
        "https://www.make.com/en/integrations/google-forms/google-sheets",
      ],
      ["Make: precios vigentes", "https://www.make.com/en/pricing"],
    ],
  }),

  "Avisos por correo y condiciones": clase({
    description:
      "Haces que tu flujo avise a la persona correcta y tome caminos distintos según los datos.",
    objectives: [
      "Enviar correos con datos del formulario",
      "Usar filtros y rutas para decidir",
      "Escribir avisos breves y accionables",
      "Evitar avisos duplicados o excesivos",
    ],
    topics: [
      "Correo con campos variables",
      "Filtros",
      "Rutas y caso por defecto",
      "Fatiga de avisos",
    ],
    concepts: [
      ["Filtro", "Condición entre dos pasos. Si no se cumple, el flujo no continúa por ahí."],
      ["Ruta", "Rama del flujo. Permite acciones distintas según el dato."],
      ["Ruta por defecto", "Rama que se usa cuando ninguna otra condición se cumple."],
      ["Fatiga de avisos", "Costumbre de ignorar mensajes porque llegan demasiados."],
    ],
    theory: `Una fila nueva no sirve si nadie la mira. El siguiente paso es avisar, y hacerlo bien.

## Un correo que ayuda

El asunto debe decir qué pasó: "Nueva inscripción: Salsa, Luisa M." es mejor que "Notificación del sistema". En el cuerpo pon lo necesario para actuar: quién, qué quiere, cómo contactarla y un enlace a la hoja. Los datos variables se insertan igual que en el mapeo.

Envía el aviso al equipo a una dirección fija que controles. Si además escribes a la persona inscrita, revisa dos veces el campo del destinatario: un error de mapeo puede enviar los datos de alguien a otra persona.

## Filtros

Un filtro es una pregunta entre dos pasos: ¿el grupo es igual a "Salsa"? Si la respuesta es no, esa rama se detiene. Los filtros comparan textos, números y fechas, y también comprueban si un campo existe o está vacío.

Atención con las comparaciones. "Salsa" y "salsa" pueden no ser iguales; busca la opción que ignora mayúsculas. Y "10" como texto puede ser menor que "9", porque compara carácter por carácter.

## Rutas

Con un enrutador, el flujo se divide. La ruta A avisa a la profesora de salsa; la B, a la de bachata. Agrega siempre una ruta por defecto para lo que no encaje. Sin ella, el día que alguien agregue el grupo Merengue al formulario, esas inscripciones desaparecerán sin que nadie lo note.

## No abuses

Si llegan cincuenta correos al día, el importante se pierde. Pregunta quién necesita saberlo, qué hará con el aviso y si puede esperar. Para lo que no es urgente, un resumen diario funciona mejor que un mensaje por cada caso.`,
    example: `**Asunto:** Nueva inscripción: {{grupo}}, {{nombre}}

**Mensaje:**

"Hola, equipo.

{{nombre}} quiere entrar al grupo de {{grupo}}.
Teléfono: {{telefono}}

Siguiente paso: llamar antes de 24 horas y cambiar el estado a Contactada en la hoja."

**Rutas:**

- Grupo igual a Salsa: correo a la profesora de salsa.
- Grupo igual a Bachata: correo a la profesora de bachata.
- Por defecto: correo a coordinación con el asunto "Grupo sin asignar".`,
    slidesTitle: "Avisos por correo y condiciones",
    slides: [
      {
        title: "Una fila que nadie mira no sirve",
        diagram: {
          kind: "flujo",
          steps: ["Nueva respuesta", "Fila en la hoja", "Aviso a quien debe actuar"],
        },
      },
      {
        title: "Un asunto que se entiende",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "No ayuda", items: ['"Notificación del sistema"'] },
            { title: "Ayuda", items: ['"Nueva inscripción: Salsa, Luisa M."'] },
          ],
        },
      },
      {
        title: "El cuerpo: qué pasó y qué hacer",
        code: {
          language: "text",
          source: `{{nombre}} quiere entrar a {{grupo}}.
Teléfono: {{telefono}}

Siguiente paso: llamar antes de 24 horas.`,
        },
        note: "Los campos entre llaves se reemplazan con los datos de cada respuesta.",
      },
      {
        title: "Un filtro es una pregunta",
        diagram: { kind: "flujo", steps: ["Fila creada", "¿Grupo = Salsa?", "Sí: enviar correo"] },
        note: "Si la respuesta es no, esa rama se detiene.",
      },
      {
        title: "Rutas: un camino para cada caso",
        code: {
          language: "text",
          source: `                ┌─ Salsa    → profesora A
respuesta ──────┼─ Bachata  → profesora B
                └─ otro     → coordinación`,
        },
        note: "La última ruta es la red de seguridad.",
      },
      {
        title: "Comparaciones con trampa",
        diagram: {
          kind: "tabla",
          headers: ["Comparas", "Resultado inesperado"],
          rows: [
            ['"Salsa" con "salsa"', "Pueden ser distintos"],
            ['"10" con "9" como texto', '"10" va antes'],
            ["Un campo vacío", "Puede no existir"],
          ],
        },
      },
      {
        title: "Menos avisos, más atención",
        points: [
          "¿Quién necesita saberlo?",
          "¿Qué va a hacer?",
          "¿Puede esperar a un resumen diario?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Asunto claro y siguiente paso.",
          "Siempre una ruta por defecto.",
          "Revisa dos veces el destinatario.",
        ],
      },
    ],
    activity: {
      title: "Avisos con tres caminos",
      instructions: `Amplía tu flujo.

- Agrega un correo con asunto específico, datos variables y siguiente paso. Usa tu propia dirección como destinatario durante las pruebas.
- Crea al menos dos rutas con filtro y una por defecto.
- Prueba cada ruta y también un valor inesperado.
- Escribe una regla: ¿qué casos avisan al instante y cuáles van a un resumen?

Muestra un aviso a alguien que no conozca el proyecto y pregúntale qué haría al recibirlo. Ajusta el texto según su respuesta.`,
    },
    questions: [
      opcion(
        "¿Cuál es el mejor asunto?",
        "Nuevo pedido #45: entrega mañana en Manga",
        ["Notificación automática", "Importante", "Hola"],
        "Dice qué pasó y qué tan urgente es sin abrir el correo.",
      ),
      opcion(
        "¿Para qué sirve la ruta por defecto?",
        "Para atender los valores que ninguna condición contempló",
        ["Para enviar todo dos veces", "Para detener el flujo siempre", "Para ahorrar créditos"],
        "Sin ella, un caso nuevo se pierde en silencio.",
      ),
      opcion(
        'Un filtro compara el texto "10" con "9" y dice que "10" es menor. ¿Por qué?',
        "Porque compara textos carácter por carácter",
        [
          "Porque la herramienta no sabe contar",
          "Porque 9 es un número primo",
          "Porque falta un correo",
        ],
        "Para comparar cantidades hay que usar la condición numérica.",
      ),
      opcion(
        "El equipo ignora los avisos porque llegan sesenta al día. ¿Qué propones?",
        "Un resumen diario y avisos inmediatos solo para lo urgente",
        ["Enviar dos copias de cada uno", "Escribir en mayúsculas", "Eliminar la hoja"],
        "Menos mensajes y mejor elegidos recuperan la atención.",
      ),
      vf(
        "Un error en el campo del destinatario puede exponer datos personales.",
        true,
        "La información de una persona podría llegarle a otra. Por eso se prueba primero con tu propio correo.",
      ),
    ],
    resources: [
      ["Make: filtros", "https://help.make.com/filtering"],
      ["Make: enrutador", "https://help.make.com/router"],
    ],
  }),

  "Pruebas y manejo de errores": clase({
    description: "Preparas tu flujo para lo que sale mal, porque tarde o temprano algo saldrá mal.",
    objectives: [
      "Diseñar un plan de pruebas con casos normales y extremos",
      "Clasificar los errores por su causa",
      "Evitar registros duplicados",
      "Configurar un aviso cuando el flujo falle",
    ],
    topics: ["Plan de pruebas", "Tipos de errores", "Duplicados y reintentos", "Avisos de falla"],
    concepts: [
      [
        "Caso extremo",
        "Entrada poco común pero posible: vacía, muy larga, repetida o con símbolos.",
      ],
      [
        "Error temporal",
        "Falla que se resuelve sola, como un servicio caído unos minutos. Se arregla reintentando.",
      ],
      [
        "Idempotencia",
        "Propiedad de un proceso que da el mismo resultado aunque se ejecute dos veces con el mismo dato.",
      ],
      [
        "Historial de ejecuciones",
        "Registro de cada vez que corrió el flujo, con sus datos y errores.",
      ],
    ],
    theory: `Un flujo que funciona en la demostración no está terminado. Está terminado cuando sabes qué hará ante un dato raro, un servicio caído o un envío repetido.

## Planear las pruebas

Escribe una tabla con el caso, lo que esperas y lo que ocurrió. Incluye el camino normal y luego intenta romperlo: campos vacíos, tildes, emojis, un texto de dos mil caracteres, un correo mal escrito, dos envíos en el mismo segundo. Si no anotas lo esperado antes de probar, es fácil convencerse de que cualquier resultado estaba bien.

## Tres clases de errores

- **De datos**: falta un campo o llegó con otro formato. Se corrige en el formulario o con un filtro.
- **De permiso**: la conexión venció o alguien cambió la contraseña. Se corrige volviendo a autorizar.
- **Temporales**: el servicio no responde o recibió demasiadas peticiones. Se reintenta más tarde.

Reintentar no arregla un error de datos: fallará igual cien veces.

## El peligro de los duplicados

Supón que el flujo crea la fila, falla al enviar el correo y lo ejecutas de nuevo. Ahora hay dos filas. La solución es revisar antes de crear: buscar en la hoja si ya existe ese identificador. Por eso conviene que cada registro tenga uno único, como la marca de tiempo más el correo.

## Enterarse

El peor error es el silencioso. Activa los avisos de falla de la herramienta y dirígelos a un correo que alguien lea. Agrega un control simple: una vez por semana compara cuántas respuestas tiene el formulario y cuántas filas tiene la hoja. Si no coinciden, algo se perdió.

Ten también un plan manual. Si el flujo se detiene un viernes, ¿quién copia los datos mientras se arregla?`,
    example: `**Plan de pruebas del flujo de inscripciones**

- Respuesta completa. Esperado: una fila y un correo. Obtenido: correcto.
- Sin teléfono. Esperado: fila con estado "Falta dato". Obtenido: el flujo se detuvo. Corrección: campo obligatorio en el formulario y ruta para vacíos.
- Nombre "José Ñáñez 🎵". Esperado: se conserva. Obtenido: correcto.
- La misma persona envía dos veces. Esperado: una fila. Obtenido: dos filas. Corrección: buscar el correo antes de crear.
- Conexión con la hoja desactivada. Esperado: aviso de falla. Obtenido: no llegó. Corrección: activar notificaciones.

Tres de cinco pruebas encontraron un problema antes que los usuarios.`,
    slidesTitle: "Pruebas y manejo de errores",
    slides: [
      {
        title: "Funciona no es lo mismo que terminado",
        points: [
          "¿Qué hace con un dato vacío?",
          "¿Y si el servicio está caído?",
          "¿Y si llega dos veces?",
        ],
      },
      {
        title: "Un plan de pruebas",
        diagram: {
          kind: "tabla",
          headers: ["Caso", "Espero", "Obtuve"],
          rows: [
            ["Completo", "1 fila, 1 correo", "✓"],
            ["Sin teléfono", 'Fila "Falta dato"', "Se detuvo"],
            ["Envío repetido", "1 fila", "2 filas"],
          ],
        },
        note: "Escribe lo que esperas antes de probar.",
      },
      {
        title: "Tres clases de errores",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "De datos", items: ["Campo vacío", "Formato distinto", "Corrige la entrada"] },
            { title: "De permiso", items: ["Conexión vencida", "Vuelve a autorizar"] },
            { title: "Temporales", items: ["Servicio caído", "Reintenta después"] },
          ],
        },
      },
      {
        title: "Reintentar no siempre ayuda",
        points: [
          "Un error temporal se resuelve esperando.",
          "Un dato mal escrito fallará las cien veces.",
        ],
      },
      {
        title: "Cómo nace un duplicado",
        diagram: {
          kind: "flujo",
          steps: ["Crea la fila", "Falla el correo", "Ejecutas de nuevo", "Segunda fila igual"],
        },
      },
      {
        title: "Revisar antes de crear",
        diagram: {
          kind: "flujo",
          steps: [
            "Llega el registro",
            "¿Ya existe su identificador?",
            "Sí: actualizar",
            "No: crear",
          ],
        },
        note: "El identificador puede ser el correo más la fecha de envío.",
      },
      {
        title: "El peor error es el silencioso",
        points: [
          "Activa los avisos de falla.",
          "Envíalos a un correo que alguien lea.",
          "Cada semana compara: respuestas del formulario y filas de la hoja.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Intenta romperlo antes que los demás.",
          "Identifica la causa antes de reintentar.",
          "Ten un plan manual para el día que se detenga.",
        ],
      },
    ],
    activity: {
      title: "Intenta romper tu flujo",
      instructions: `Haz una tabla con diez casos de prueba: tres normales, cinco extremos y dos de falla, como desactivar una conexión o renombrar una columna.

- Escribe el resultado esperado antes de ejecutar.
- Clasifica cada falla: de datos, de permiso o temporal.
- Corrige al menos tres y repite la prueba.
- Agrega la comprobación de duplicados.
- Activa el aviso de falla y provócalo para confirmar que llega.

Escribe el plan manual en cuatro líneas: quién, qué, dónde y cada cuánto.`,
    },
    questions: [
      opcion(
        "Un registro falla porque el correo está mal escrito. ¿Qué sirve?",
        "Corregir el dato o validarlo en el formulario",
        ["Reintentar cada minuto", "Volver a autorizar la cuenta", "Esperar a que pase"],
        "Es un error de datos: reintentar repite el mismo resultado.",
      ),
      opcion(
        "¿Cómo evitas filas duplicadas al reintentar?",
        "Buscando el identificador antes de crear",
        ["Borrando la hoja cada noche", "Pidiendo que nadie envíe dos veces", "Usando otro color"],
        "Si ya existe, se actualiza o se ignora en vez de crear otro.",
      ),
      opcion(
        "El flujo dejó de funcionar el día que cambiaste la contraseña de la cuenta. ¿Qué tipo de error es?",
        "De permiso",
        ["De datos", "Temporal", "De ortografía"],
        "La conexión perdió validez. Se arregla autorizando de nuevo.",
      ),
      vf(
        "Conviene escribir el resultado esperado antes de hacer la prueba.",
        true,
        "Evita aceptar como correcto cualquier cosa que aparezca.",
      ),
      opcion(
        "¿Qué control detecta registros perdidos sin que haya ningún aviso?",
        "Comparar respuestas del formulario con filas de la hoja",
        [
          "Mirar el logo de la herramienta",
          "Reiniciar el computador",
          "Leer solo el último correo",
        ],
        "Si las cantidades no coinciden, algo se quedó en el camino.",
      ),
    ],
    resources: [
      ["Make: manejo de errores", "https://help.make.com/overview-of-error-handling"],
      ["n8n: manejo de errores", "https://docs.n8n.io/flow-logic/error-handling/"],
    ],
  }),

  "Documentar el flujo para otras personas": clase({
    description:
      "Dejas por escrito lo necesario para que otra persona entienda, use y repare tu automatización.",
    objectives: [
      "Escribir una ficha de una página",
      "Nombrar flujos y pasos con claridad",
      "Registrar cambios",
      "Comprobar la documentación con otra persona",
    ],
    topics: ["Ficha del flujo", "Nombres claros", "Registro de cambios", "Prueba con otra persona"],
    concepts: [
      [
        "Documentación",
        "Información escrita que permite usar y mantener algo sin preguntarle a quien lo hizo.",
      ],
      ["Responsable", "Persona que responde por el flujo y recibe sus avisos."],
      ["Registro de cambios", "Lista con fecha, cambio, motivo y autor."],
      [
        "Dependencia externa",
        "Cuenta, archivo o servicio del que depende el flujo y que puede dejar de funcionar.",
      ],
    ],
    theory: `Hoy recuerdas por qué pusiste ese filtro. En seis meses no. Y si cambias de trabajo, quien quede a cargo tendrá un dibujo con doce cajas y ninguna explicación. Muchas automatizaciones se abandonan no porque fallen, sino porque nadie se atreve a tocarlas.

## Una página basta

Una ficha útil responde:

- Qué hace, en una frase y sin nombres técnicos.
- Quién responde por el flujo y quién lo reemplaza.
- Qué lo inicia y con qué frecuencia.
- Qué cuentas, archivos y hojas usa, con enlaces.
- Qué hacer si falla y cómo seguir a mano.
- Qué no se debe tocar: por ejemplo, los encabezados de la hoja.

Nunca escribas contraseñas en la ficha. Indica en qué cuenta está la conexión y quién administra el acceso.

## Nombres que explican

"Escenario 3 copia final" no dice nada. "Inscripciones: formulario a hoja y aviso" sí. Cambia también el nombre de cada paso: "Google Sheets 4" se vuelve "Buscar inscripción por correo". Si la herramienta permite notas, explica el porqué de las decisiones, no lo evidente.

## Registrar cambios

Una tabla corta con fecha, qué cambió, por qué y quién. Cuando algo deja de funcionar un martes, lo primero que preguntarás es qué se modificó el lunes.

## La prueba verdadera

Pide a alguien que no participó que lea la ficha y resuelva una tarea, como agregar un grupo nuevo. No lo ayudes. Cada pregunta que haga señala un vacío del documento. Corrige y guarda la ficha donde el equipo la encuentre, con un enlace desde el propio flujo.`,
    example: `**Ficha: Inscripciones, formulario a hoja y aviso**

- **Qué hace:** registra cada inscripción y avisa a la profesora del grupo.
- **Responsable:** coordinación académica. Reemplazo: secretaría.
- **Se inicia:** cada 15 minutos, si hay respuestas nuevas.
- **Usa:** formulario "Inscripción 2027", hoja "Inscripciones", cuenta de correo de la academia.
- **No tocar:** los encabezados de la fila 1 ni el nombre de la hoja.
- **Si falla:** revisar el historial; si dice "permiso", volver a conectar la cuenta. Mientras tanto, copiar las respuestas a mano a las 9:00 y a las 16:00.

**Cambios:** 10/01/2027, se agregó el grupo Merengue y su ruta, porque se abrió un horario nuevo. Hecho por coordinación.`,
    slidesTitle: "Documentar el flujo para otras personas",
    slides: [
      {
        title: "Seis meses después",
        points: [
          "¿Por qué puse este filtro?",
          "¿De quién es esta cuenta?",
          "¿Puedo borrar esta columna?",
        ],
        note: "Muchos flujos se abandonan porque nadie se atreve a tocarlos.",
      },
      {
        title: "Una página con seis respuestas",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Ejemplo"],
          rows: [
            ["¿Qué hace?", "Registra inscripciones y avisa"],
            ["¿Quién responde?", "Coordinación"],
            ["¿Qué lo inicia?", "Respuesta nueva, cada 15 min"],
            ["¿Qué usa?", "Formulario, hoja, correo"],
            ["¿Qué no se toca?", "Encabezados"],
            ["¿Y si falla?", "Pasos y plan manual"],
          ],
        },
      },
      {
        title: "Nombres que explican",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Antes", items: ["Escenario 3 copia final", "Google Sheets 4"] },
            {
              title: "Después",
              items: ["Inscripciones: formulario a hoja y aviso", "Buscar inscripción por correo"],
            },
          ],
        },
      },
      {
        title: "Explica el porqué",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Evidente", items: ['"Este paso envía un correo"'] },
            {
              title: "Útil",
              items: [
                '"Se envía a coordinación porque la profesora no revisa el correo los lunes"',
              ],
            },
          ],
        },
      },
      {
        title: "Registro de cambios",
        diagram: {
          kind: "tabla",
          headers: ["Fecha", "Cambio", "Motivo"],
          rows: [
            ["10/01", "Ruta para Merengue", "Grupo nuevo"],
            ["02/02", "Revisión cada hora", "Ahorrar créditos"],
          ],
        },
        note: "Cuando algo falle, mira primero el último cambio.",
      },
      {
        title: "Nunca en la ficha",
        points: ["Contraseñas.", "Claves de acceso.", "Datos de clientes en las capturas."],
        note: "Escribe quién administra el acceso, no el acceso.",
      },
      {
        title: "La prueba verdadera",
        diagram: {
          kind: "flujo",
          steps: [
            "Alguien nuevo lee la ficha",
            "Intenta una tarea",
            "Anotas sus preguntas",
            "Corriges el documento",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una página, seis respuestas.",
          "Nombres claros en cada paso.",
          "Si alguien pregunta, falta escribirlo.",
        ],
      },
    ],
    activity: {
      title: "Ficha y relevo",
      instructions: `Documenta tu flujo.

- Escribe la ficha de una página con las seis respuestas.
- Cambia el nombre del flujo y de todos los pasos.
- Inicia el registro de cambios con al menos dos entradas reales.
- Revisa que las capturas no muestren datos personales.

Entrégasela a otra persona y pídele que agregue una opción nueva al formulario y su ruta, sin tu ayuda. Anota cada duda y mejora el documento. Entrega la versión inicial y la corregida.`,
    },
    questions: [
      opcion(
        "¿Qué dato no debe aparecer en la ficha?",
        "La contraseña de la cuenta conectada",
        ["El nombre del responsable", "El enlace a la hoja", "El plan manual"],
        "Se indica quién administra el acceso, nunca la clave.",
      ),
      opcion(
        "¿Cuál es el mejor nombre para un paso?",
        "Buscar inscripción por correo",
        ["Módulo 7", "Google Sheets (copia)", "Paso importante"],
        "Dice qué hace sin tener que abrirlo.",
      ),
      opcion(
        "El flujo falló hoy y ayer funcionaba. ¿Qué parte de la documentación miras primero?",
        "El registro de cambios",
        ["El logo de la empresa", "La fecha de creación", "La lista de cursos"],
        "Un cambio reciente suele ser la causa.",
      ),
      vf(
        "La documentación está lista cuando quien creó el flujo la entiende.",
        false,
        "Debe entenderla quien no participó. Por eso se prueba con otra persona.",
      ),
      opcion(
        "¿Qué nota aporta más dentro de un flujo?",
        "Se espera un minuto porque la hoja tarda en actualizarse",
        ["Este es un módulo de correo", "Aquí hay un filtro", "Paso número 5"],
        "Explica el motivo de una decisión que no se ve a simple vista.",
      ),
    ],
    resources: [
      ["Make: notas y organización de escenarios", "https://help.make.com/"],
      ["n8n: notas adhesivas", "https://docs.n8n.io/workflows/components/sticky-notes/"],
    ],
  }),

  "Permisos y datos personales": clase({
    description:
      "Revisas quién puede ver qué, reduces los datos que manejas y cierras el proyecto cumpliendo con la ley.",
    objectives: [
      "Aplicar el principio de mínimo privilegio",
      "Pedir solo los datos necesarios y con autorización",
      "Definir cuánto tiempo se conservan los datos",
      "Revisar conexiones y accesos periódicamente",
    ],
    topics: [
      "Mínimo privilegio",
      "Recolección mínima y autorización",
      "Conservación y eliminación",
      "Revisión de accesos",
    ],
    concepts: [
      [
        "Mínimo privilegio",
        "Dar a cada persona o herramienta solo el acceso que necesita para su tarea.",
      ],
      [
        "Autorización del titular",
        "Permiso previo e informado que da una persona para usar sus datos.",
      ],
      ["Finalidad", "Para qué se recogen los datos. No se deben usar para otra cosa sin permiso."],
      ["Retención", "Tiempo durante el cual se guardan los datos antes de borrarlos."],
    ],
    theory: `Un flujo mueve datos de personas reales sin que nadie los vea pasar. Un error manual afecta un caso; uno automático se repite en todos.

## Recoge menos

Cada dato que no pides es un dato que no se puede filtrar. Si el taller es para adultos, basta preguntar "¿eres mayor de edad?" en lugar de la fecha de nacimiento. Revisa pregunta por pregunta: ¿qué decisión tomo con esto? Si no hay respuesta, elimínala.

## Pide permiso

En Colombia, la Ley 1581 de 2012 exige una autorización previa e informada. El formulario debe decir quién recoge los datos, para qué, qué derechos tiene la persona y dónde ejercerlos, con un enlace a la política de tratamiento. La casilla no debe venir marcada. Los datos de menores y los de salud tienen exigencias mayores: consulta con quien asesore a tu organización antes de recogerlos.

Si autorizaron el uso para la inscripción, no puedes usarlo después para enviar publicidad. Eso sería otra finalidad.

## Limita el acceso

La hoja no se comparte con "cualquiera que tenga el enlace". Da permiso a cada persona y solo de lectura si no va a editar. Con las herramientas pasa igual: conecta una cuenta del equipo creada para eso, no la personal de alguien que un día se irá.

Recuerda que la herramienta de automatización también ve los datos y los conserva en su historial. Revisa cuánto tiempo.

## Borra a tiempo

Decide desde el inicio cuándo se eliminan los registros. "Seis meses después de terminar el curso" es una regla; "algún día" no.

## Revisa

Cada tres meses comprueba quién tiene acceso, qué conexiones siguen activas y qué flujos ya nadie usa. Apagar un flujo viejo también es mantenimiento.`,
    example: `**Antes:** el formulario pide nombre, cédula, fecha de nacimiento, dirección, estado civil, teléfono y correo. La hoja está abierta a cualquiera con el enlace.

**Revisión, dato por dato:**

- Cédula: no se usa para inscribir. Se elimina.
- Fecha de nacimiento: cambia por "¿eres mayor de edad?".
- Dirección y estado civil: ninguna decisión depende de ellos. Se eliminan.
- Teléfono y correo: basta uno. La persona elige.

**Después:** tres preguntas, casilla de autorización sin marcar con enlace a la política, hoja compartida solo con dos personas y borrado seis meses después del curso.`,
    slidesTitle: "Permisos y datos personales",
    slides: [
      {
        title: "Un error automático se repite",
        points: ["A mano: afecta un caso.", "Automatizado: afecta a todos."],
      },
      {
        title: "Pide menos",
        diagram: {
          kind: "tabla",
          headers: ["Pedías", "Necesitas"],
          rows: [
            ["Fecha de nacimiento", '"¿Eres mayor de edad?"'],
            ["Dirección completa", "Barrio, o nada"],
            ["Teléfono y correo", "Uno de los dos"],
          ],
        },
        note: "Pregúntate: ¿qué decisión tomo con este dato?",
      },
      {
        title: "Pide permiso con claridad",
        code: {
          language: "text",
          source: `☐ Autorizo a [ORGANIZACIÓN] a usar mis datos para
  gestionar mi inscripción. Conozco mis derechos y la
  política de tratamiento: [ENLACE]`,
        },
        note: "Sin marcar por defecto. Ley 1581 de 2012. Es un ejemplo: revísalo con quien asesore a tu organización.",
      },
      {
        title: "Una finalidad, no todas",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Autorizado",
              items: ["Confirmar la inscripción", "Avisar un cambio de horario"],
            },
            {
              title: "Necesita otro permiso",
              items: ["Enviar publicidad", "Entregar la lista a un aliado"],
            },
          ],
        },
      },
      {
        title: "Mínimo privilegio",
        diagram: {
          kind: "tabla",
          headers: ["Quién", "Acceso a la hoja"],
          rows: [
            ["Coordinación", "Editar"],
            ["Profesora", "Ver solo su grupo"],
            ["Cualquiera con el enlace", "Ninguno"],
          ],
        },
      },
      {
        title: "¿Quién más ve los datos?",
        diagram: {
          kind: "flujo",
          steps: ["Formulario", "Herramienta de automatización", "Hoja", "Correo"],
        },
        note: "Cada parada guarda una copia. Revisa el historial de ejecuciones y cuánto dura.",
      },
      {
        title: "Revisión cada tres meses",
        points: [
          "¿Quién tiene acceso y ya no lo necesita?",
          "¿Qué conexiones siguen activas?",
          "¿Qué registros ya deberían borrarse?",
          "¿Qué flujos nadie usa?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "El dato que no pides no se filtra.",
          "Permiso claro y una sola finalidad.",
          "Accesos justos, borrado con fecha.",
        ],
      },
    ],
    activity: {
      title: "Cierra el proyecto con responsabilidad",
      instructions: `Entrega tu flujo completo: recibe solicitudes, las registra y avisa a la persona responsable. Incluye:

- Revisión de cada pregunta del formulario, con el motivo para conservarla o quitarla.
- Texto de autorización y un borrador de la finalidad.
- Tabla de accesos: persona o herramienta, permiso y motivo.
- Regla de borrado con fecha.
- La ficha, el plan de pruebas y el cálculo de horas ahorradas de las clases anteriores.

Haz una demostración de tres minutos con datos ficticios y muestra también una falla y cómo se resuelve.`,
    },
    questions: [
      opcion(
        "Para un taller solo para adultos, ¿qué dato mínimo pides?",
        "Confirmar si es mayor de edad",
        ["Foto de la cédula", "Fecha y lugar de nacimiento", "Nombre de los padres"],
        "Responde a la única decisión necesaria con el menor riesgo.",
      ),
      opcion(
        "Tienes autorización para gestionar inscripciones y quieres enviar promociones. ¿Qué haces?",
        "Pedir otra autorización para esa finalidad",
        [
          "Enviarlas, ya tienes el correo",
          "Enviarlas solo una vez",
          "Pasar la lista a otra empresa",
        ],
        "El permiso vale para la finalidad que se informó.",
      ),
      opcion(
        "¿Cómo compartes la hoja con una profesora que solo consulta?",
        "Con su cuenta y permiso de lectura",
        ["Con un enlace público de edición", "Con tu contraseña", "Publicándola en la web"],
        "Es el mínimo acceso que necesita para su tarea.",
      ),
      vf(
        "La herramienta de automatización también puede conservar copias de los datos en su historial.",
        true,
        "Hay que revisar cuánto tiempo los guarda y quién puede verlos.",
      ),
      opcion(
        "¿Cuál es una buena regla de conservación?",
        "Borrar los registros seis meses después de terminar el curso",
        ["Guardar todo para siempre", "Borrar cuando alguien se acuerde", "No pensar en eso"],
        "Tiene un plazo definido, así que se puede cumplir y comprobar.",
      ),
    ],
    resources: [
      [
        "Ley 1581 de 2012, protección de datos personales",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",
      ],
      [
        "Superintendencia de Industria y Comercio: protección de datos",
        "https://www.sic.gov.co/tema/proteccion-de-datos-personales",
      ],
    ],
  }),
};

export default content;
