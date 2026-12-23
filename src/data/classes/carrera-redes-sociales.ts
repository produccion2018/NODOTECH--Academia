import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "El trabajo de community manager": clase({
    description:
      "Conoces las tareas reales del oficio, organizas la semana y acuerdas límites con quien te contrata.",
    durationMinutes: 35,
    objectives: [
      "Distinguir roles cercanos",
      "Planear una semana de trabajo",
      "Acordar alcance y accesos",
    ],
    topics: ["Funciones", "Rutina", "Acuerdos", "Bienestar"],
    concepts: [
      [
        "Community manager",
        "Persona que cuida la relación entre una marca y su comunidad en línea.",
      ],
      ["Social media manager", "Persona que define la estrategia de redes y sus metas."],
      ["Alcance del servicio", "Lista de lo que incluye y no incluye un contrato."],
      ["Escucha social", "Seguimiento de lo que se dice sobre una marca o un tema."],
    ],
    theory: `"¿Eres quien sube las fotos?" Subirlas es la parte visible. Detrás está escuchar, responder, prevenir problemas y llevar a la empresa lo que la gente dice y nadie más oye.

## Quién hace qué

El **social media manager** decide objetivos y canales. El **community manager** conversa y cuida a la comunidad. También hay quien diseña, edita video o maneja la pauta. En un negocio pequeño una sola persona hace todo; por eso conviene saber qué sombrero llevas en cada momento.

## Una semana posible

- Lunes: revisar métricas y mensajes pendientes.
- Martes y miércoles: producir por lotes.
- Jueves: programar y coordinar aprobaciones.
- Viernes: informe corto e ideas.
- Todos los días: dos bloques para responder.

Producir por lotes evita el "¿qué publico hoy?" de las seis de la tarde.

## Acuerdos por escrito

Cuántas piezas, en qué redes, cuántas rondas de cambios, en qué horario respondes, quién aprueba y en cuánto tiempo, qué pasa en una crisis. Escribe también lo que **no** incluye: fotografía, pauta, atención los domingos.

## Accesos

Nunca pidas ni compartas la contraseña personal del dueño. Usa permisos por rol en las herramientas de cada plataforma y verificación en dos pasos. Las cuentas y los contenidos son del cliente. Al terminar, se entregan y se retiran tus accesos.

## Cuidarte

Leerás insultos que no son para ti. Define un horario, silencia notificaciones y pide apoyo cuando el tema sea grave. Nadie puede estar disponible las 24 horas.`,
    example: `ACUERDO DE SERVICIO (resumen de ejemplo, no reemplaza un contrato)

Incluye        Instagram y Facebook · 12 piezas al mes · historias 3 días por semana
               respuestas lun a vie, 9 a 12 y 3 a 5 · informe mensual
No incluye     TikTok, fotografía profesional, pauta, fines de semana
Aprobación     Don Hernán, 48 horas. Sin respuesta, la pieza no se publica
Cambios        2 rondas por pieza
Urgencias      caída del servicio o denuncia: llamada, no mensaje
Accesos        rol de editor desde mi cuenta. Retiro al terminar
Propiedad      cuentas, archivos y textos son del negocio al pagar cada mes

SEMANA         Lu métricas · Ma-Mi producción · Ju programación · Vi informe`,
    exampleLanguage: "text",
    slidesTitle: "Más que publicar",
    slides: [
      {
        title: "Lo que no se ve",
        diagram: {
          kind: "flujo",
          steps: ["Escuchar", "Responder", "Prevenir", "Llevar la voz de la gente a la empresa"],
        },
      },
      {
        title: "Tres sombreros",
        diagram: {
          kind: "tabla",
          headers: ["Rol", "Pregunta que responde"],
          rows: [
            ["Social media manager", "¿Para qué estamos aquí?"],
            ["Community manager", "¿Cómo está la gente?"],
            ["Creación de contenido", "¿Cómo lo contamos?"],
          ],
        },
      },
      {
        title: "Una semana ordenada",
        diagram: {
          kind: "flujo",
          steps: [
            "Lunes: métricas",
            "Martes y miércoles: producir",
            "Jueves: programar",
            "Viernes: informe",
          ],
        },
      },
      {
        title: "Escríbelo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Incluye", items: ["12 piezas", "Respuestas en horario", "Informe"] },
            { title: "No incluye", items: ["Fotografía", "Pauta", "Domingos"] },
          ],
        },
      },
      {
        title: "Accesos sanos",
        points: [
          "Rol propio, nunca la clave del dueño.",
          "Verificación en dos pasos.",
          "Salida ordenada al terminar.",
        ],
      },
      {
        title: "Protege tu cabeza",
        points: [
          "Horario visible.",
          "Notificaciones apagadas al salir.",
          "Pide ayuda ante amenazas.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Cuidas relaciones, no solo un calendario.",
          "Lo no escrito se vuelve problema.",
          "Tu descanso es parte del trabajo.",
        ],
      },
    ],
    activity: {
      title: "Propuesta para tu primer cliente",
      instructions: `Elige un negocio cercano y observa sus redes durante tres días.

- Anota comentarios sin responder, tono y frecuencia.
- Escribe un acuerdo de una página con incluye, no incluye, aprobaciones y accesos.
- Diseña tu semana con horas reales y calcula el total.
- Usa ese total para estimar un precio y explica cómo lo obtuviste.
- Practica con alguien la conversación "¿y puedes responder el domingo?".

Entrega el acuerdo y lo que ajustaste después de la práctica.`,
    },
    questions: [
      opcion(
        "¿Cuál tarea define mejor el oficio?",
        "Cuidar la relación con la comunidad",
        ["Conseguir seguidores a cualquier precio", "Subir una foto diaria", "Diseñar el logotipo"],
        "Publicar es solo una parte de esa relación.",
      ),
      opcion(
        "El cliente te envía su contraseña personal por chat. ¿Qué propones?",
        "Que te asigne un rol desde tu propia cuenta",
        ["Guardarla en una nota", "Compartirla con tu equipo", "Cambiarla sin avisar"],
        "Así cada persona tiene su acceso y se puede retirar.",
      ),
      opcion(
        "¿Para qué producir por lotes?",
        "Para no improvisar cada día",
        ["Para publicar todo a la vez", "Para evitar aprobaciones", "Para no responder"],
        "Agrupa tareas parecidas y deja tiempo para conversar.",
      ),
      opcion(
        "Al terminar un contrato, ¿qué corresponde?",
        "Entregar todo y retirar tus accesos",
        ["Conservar la cuenta", "Borrar el contenido", "Cambiar el correo de recuperación"],
        "Las cuentas pertenecen al negocio.",
      ),
      vf(
        "Un acuerdo debe decir también lo que no incluye el servicio.",
        true,
        "Evita malentendidos y trabajo no pagado.",
      ),
    ],
    resources: [["Meta: roles y accesos de páginas", "https://www.facebook.com/business/help"]],
  }),

  "Instagram para marcas": clase({
    description:
      "Ordenas el perfil, usas cada formato para lo que sirve y conviertes visitas en conversaciones.",
    durationMinutes: 40,
    objectives: [
      "Escribir un perfil claro",
      "Elegir formato según el propósito",
      "Diseñar un carrusel útil",
    ],
    topics: ["Perfil", "Formatos", "Carrusel", "Conversación"],
    concepts: [
      [
        "Biografía",
        "Texto breve del perfil que explica qué haces, para quién y qué hacer después.",
      ],
      ["Carrusel", "Publicación con varias imágenes o videos que se deslizan."],
      ["Historia destacada", "Historia guardada en el perfil de forma permanente."],
      ["Contenido guardado", "Publicación que alguien conserva para volver a ella."],
    ],
    theory: `Alguien vio tu video y entra al perfil. Tienes unos segundos para responder tres preguntas: ¿qué es esto?, ¿es para mí?, ¿qué hago ahora?

## El perfil

- **Nombre**: incluye lo que haces. "Lina | Costura en Neiva" se encuentra mejor que "Lina ✨".
- **Biografía**: beneficio, público y ciudad. Sin frases como "amamos lo que hacemos".
- **Enlace**: uno que funcione y lleve a la acción principal.
- **Destacadas**: precios, cómo pedir, opiniones, ubicación.

Una cuenta profesional es gratuita y te muestra estadísticas.

## Cada formato, su trabajo

**Reels** para que te descubran personas nuevas. **Carrusel** para enseñar o comparar. **Historias** para la conversación diaria con quien ya te sigue: preguntas, encuestas, detrás de cámaras. **Directos** para resolver dudas.

## Un buen carrusel

Primera lámina: una promesa concreta. Después, una idea por lámina, con letra grande y márgenes, porque la aplicación recorta y cubre bordes. Última: un paso claro. "Guárdalo para tu próxima compra" pide algo útil; "dale like si estás de acuerdo" no aporta.

## Descubrimiento

El texto del nombre, la descripción y lo que se dice en el video ayudan a que te encuentren. Usa pocas etiquetas, precisas. Escribe texto alternativo en las imágenes y subtitula.

## Conversación

Responde los primeros comentarios con preguntas, no solo con un emoji. Muchas ventas pequeñas ocurren por mensaje directo: prepara respuestas breves, pero termina siempre como persona.`,
    example: `PERFIL ANTES                         PERFIL DESPUÉS
Lina Creaciones ✨                    Lina | Arreglos de ropa en Neiva
Amo lo que hago 💕                    Ajusto tu ropa en 3 días.
Hecho con amor                       Recojo en el barrio Altico, martes y viernes.
Enlace: página caída                 Enlace: pedir por WhatsApp

CARRUSEL "¿Se puede arreglar?"
1  Antes de botar ese pantalón, mira esto
2  Cintura grande: sí, hasta 2 tallas      (foto del marcado)
3  Bota larga: sí, conservando el doblez   (foto del detalle)
4  Cremallera dañada: sí
5  Tela desgastada en la entrepierna: depende (muestra dos casos)
6  Hombros de blazer: casi nunca vale la pena
7  Envíame una foto y te digo si se puede y cuánto cuesta`,
    exampleLanguage: "text",
    slidesTitle: "Instagram con intención",
    slides: [
      {
        title: "Tres preguntas en segundos",
        diagram: { kind: "flujo", steps: ["¿Qué es esto?", "¿Es para mí?", "¿Qué hago ahora?"] },
      },
      {
        title: "Una biografía que trabaja",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Adorno", items: ['"Amo lo que hago"'] },
            { title: "Información", items: ['"Ajusto tu ropa en 3 días, Neiva"'] },
          ],
        },
      },
      {
        title: "Formato según el trabajo",
        diagram: {
          kind: "tabla",
          headers: ["Quiero", "Uso"],
          rows: [
            ["Que me descubran", "Reel"],
            ["Enseñar", "Carrusel"],
            ["Conversar", "Historia"],
            ["Resolver dudas", "Directo"],
          ],
        },
      },
      {
        title: "Carrusel lámina a lámina",
        diagram: {
          kind: "flujo",
          steps: ["Promesa", "Una idea", "Una idea", "Excepción", "Paso siguiente"],
        },
      },
      {
        title: "Pide algo que sirva",
        points: [
          '"Guárdalo para tu próxima compra."',
          '"Envíaselo a quien cose en casa."',
          '"Mándame la foto y te digo."',
        ],
      },
      {
        title: "Que todos puedan leerlo",
        points: ["Letra grande.", "Contraste alto.", "Subtítulos.", "Texto alternativo."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "El perfil también vende.",
          "Un formato para cada tarea.",
          "Conversar es mejor que coleccionar corazones.",
        ],
      },
    ],
    activity: {
      title: "Renueva un perfil",
      instructions: `Trabaja con una cuenta propia o de un negocio que te autorice.

- Muestra el perfil cinco segundos a tres personas y pregunta qué ofrece.
- Reescribe nombre, biografía, enlace y cuatro destacadas.
- Diseña un carrusel de siete láminas con una excepción honesta.
- Prepara tres historias que inviten a responder.
- Repite la prueba con el perfil nuevo.

Entrega antes, después y qué entendieron las personas en cada caso.`,
    },
    questions: [
      opcion(
        "¿Cuál biografía informa mejor?",
        '"Reparo celulares en Pasto, revisión gratis"',
        ['"Soñadora y emprendedora"', '"Calidad y servicio"', '"Bienvenidos"'],
        "Dice qué hace, dónde y qué gana la persona.",
      ),
      opcion(
        "Quieres explicar cinco errores al comprar una bicicleta usada. ¿Qué formato encaja?",
        "Un carrusel",
        ["Una foto sin texto", "Un directo sin aviso", "Un cambio de logo"],
        "Permite avanzar por pasos y guardar la información.",
      ),
      opcion(
        "¿Para qué sirven sobre todo las historias?",
        "Conversar con quienes ya te siguen",
        ["Reemplazar el sitio web", "Guardar contraseñas", "Subir contratos"],
        "Las encuestas y preguntas abren diálogo.",
      ),
      opcion(
        "¿Qué va en la última lámina de un carrusel?",
        "Un paso siguiente claro",
        ["Diez etiquetas", "Una idea nueva sin explicar", "Nada"],
        "Orienta a quien llegó hasta el final.",
      ),
      vf(
        "Mientras más etiquetas pongas, aunque no tengan relación, mejor te encontrarán.",
        false,
        "Sirven pocas y precisas; las ajenas atraen a quien no busca eso.",
      ),
    ],
    resources: [["Instagram: centro de ayuda", "https://help.instagram.com/"]],
  }),

  "Facebook: páginas y grupos": clase({
    description:
      "Usas páginas, grupos, eventos y Marketplace con reglas claras para negocios y comunidades locales.",
    durationMinutes: 35,
    objectives: [
      "Diferenciar página, perfil y grupo",
      "Escribir reglas para un grupo",
      "Aprovechar eventos y reseñas",
    ],
    topics: ["Página y perfil", "Grupos", "Eventos y mercado local", "Seguridad"],
    concepts: [
      ["Página de Facebook", "Presencia pública de una organización, administrada con roles."],
      ["Grupo", "Espacio para que las personas conversen entre sí sobre un interés común."],
      [
        "Regla de comunidad",
        "Norma escrita que explica qué se permite y qué ocurre si se incumple.",
      ],
      ["Moderador", "Persona que cuida el cumplimiento de las reglas de un grupo."],
    ],
    theory: `Mucha gente dice que "ya nadie usa Facebook" mientras en su municipio el grupo de compra y venta tiene más movimiento que la emisora. Antes de descartar una red, mira dónde está **tu** público.

## Página, no perfil

Un negocio usa una **página**. El perfil es para personas: utilizarlo como negocio incumple las normas, limita estadísticas y mezcla tu vida privada. En la página asigna accesos a cada colaborador y completa horario, teléfono, dirección y servicios.

## Grupos

En una página habla la marca. En un **grupo** hablan los miembros. Funcionan cuando existe un interés que no eres tú: "Huertas en casa, Tunja" vive; "Clientes de Semillas Pérez" se apaga.

Escribe pocas reglas, con ejemplos: qué se puede vender y qué día, cero insultos, no publicar datos de terceros. Haz preguntas de ingreso y nombra moderadores. Responde primero a quien pide ayuda y agradece a quien ayuda.

## Lo local

Crea **eventos** para talleres y ferias: la gente confirma y recibe recordatorios. Marketplace sirve para vender artículos, con fotos propias y descripción honesta. Las **recomendaciones** pesan: pídelas a clientes reales, nunca las compres.

## Cuidado con las trampas

Las páginas reciben mensajes falsos: "Tu cuenta será eliminada, entra aquí". Facebook no pide tu contraseña por mensaje. Activa la verificación en dos pasos y ten al menos dos administradores de confianza. En compras locales, encuentros en lugar público y nunca anticipos a desconocidos.`,
    example: `GRUPO: Huertas en casa, Tunja   (ejemplo ficticio)

Para qué      ayudarnos a sembrar en balcones y patios de clima frío

Reglas
1  Respeto. Se corrige la planta, no a la persona.
2  Ventas solo los sábados, con precio y foto propia.
3  Nada de datos personales de otras personas.
4  Remedios caseros para la salud: no. Este grupo es de plantas.
Si se incumple: aviso, silencio de 7 días, retiro.

Preguntas de ingreso    ¿Qué quieres sembrar?  ¿Aceptas las reglas?

SEMANA
  Lunes      "¿Qué le pasa a mi planta?"  (foto y ayuda)
  Miércoles  una pregunta de la comunidad fijada
  Sábado     mercado
  Domingo    descanso: publicaciones con aprobación`,
    exampleLanguage: "text",
    slidesTitle: "Facebook, la plaza del barrio",
    slides: [
      {
        title: "¿Ya nadie lo usa?",
        diagram: {
          kind: "flujo",
          steps: [
            "Supuesto",
            "Mira grupos de tu ciudad",
            "Pregunta a clientes",
            "Decide con datos",
          ],
        },
      },
      {
        title: "Cada cosa en su lugar",
        diagram: {
          kind: "tabla",
          headers: ["Espacio", "Para"],
          rows: [
            ["Perfil", "Personas"],
            ["Página", "Organizaciones"],
            ["Grupo", "Conversación entre miembros"],
          ],
        },
      },
      {
        title: "Un grupo con vida propia",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Se apaga", items: ['"Clientes de Semillas Pérez"'] },
            { title: "Vive", items: ['"Huertas en casa, Tunja"'] },
          ],
        },
      },
      { title: "Reglas que se entienden", points: ["Pocas.", "Con ejemplo.", "Con consecuencia."] },
      {
        title: "Lo local pesa",
        diagram: {
          kind: "flujo",
          steps: ["Evento", "Recordatorio", "Asistencia", "Fotos con permiso", "Recomendación"],
        },
      },
      {
        title: "El mensaje que asusta",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Falso", items: ['"Borraremos tu página, entra aquí"'] },
            { title: "Qué haces", items: ["No entras", "Revisas en la aplicación", "Lo reportas"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Página para el negocio.",
          "Grupo para un interés común.",
          "Dos administradores y doble verificación.",
        ],
      },
    ],
    activity: {
      title: "Diseña una comunidad local",
      instructions: `Elige un interés que una a personas de tu municipio.

- Busca tres grupos parecidos y anota qué funciona y qué los daña.
- Escribe propósito, cinco reglas con ejemplo y tres preguntas de ingreso.
- Planea dos semanas de actividad donde hablen los miembros.
- Redacta respuestas para una venta fuera de día, una pelea y un rumor de salud.
- Define quiénes moderan y cómo se protege el acceso.

Entrega el documento. No necesitas crear el grupo; si lo haces, invita solo a quien quiera entrar.`,
    },
    questions: [
      opcion(
        "¿Qué debe usar una ferretería en Facebook?",
        "Una página",
        ["El perfil del dueño", "Un perfil con otro nombre", "Diez perfiles"],
        "Permite roles, estadísticas y datos del negocio.",
      ),
      opcion(
        "¿Qué nombre de grupo tiene más futuro?",
        '"Ciclistas de Ibagué"',
        ['"Fans de mi tienda"', '"Compren aquí"', '"Grupo 1"'],
        "Une a la gente por un interés propio.",
      ),
      opcion(
        'Llega un mensaje: "Tu página será borrada, confirma tu clave". ¿Qué haces?',
        "Ignorar el enlace y revisar desde la aplicación",
        ["Escribir la clave", "Reenviarlo a clientes", "Pagar"],
        "Es una suplantación para robar el acceso.",
      ),
      opcion(
        "¿Qué hace útil una regla de grupo?",
        "Que tenga ejemplo y consecuencia",
        ["Que sea muy larga", "Que sea secreta", "Que cambie a diario"],
        "Las personas saben qué esperar.",
      ),
      vf(
        "Conviene tener más de un administrador de confianza en una página.",
        true,
        "Si uno pierde el acceso, el otro puede recuperarla.",
      ),
    ],
    resources: [
      [
        "Facebook: normas comunitarias",
        "https://transparency.meta.com/es-la/policies/community-standards/",
      ],
    ],
  }),

  "TikTok: ideas y tendencias": clase({
    description:
      "Encuentras ideas en las preguntas de la gente, escribes ganchos honestos y aprendes de la retención.",
    durationMinutes: 40,
    objectives: [
      "Convertir preguntas en videos",
      "Adaptar una tendencia con criterio",
      "Leer la curva de retención",
    ],
    topics: ["Ideas", "Gancho", "Tendencias", "Retención"],
    concepts: [
      ["Gancho", "Primeros segundos que dan una razón para seguir mirando."],
      ["Retención", "Porcentaje de personas que siguen viendo en cada momento."],
      ["Tendencia", "Sonido, formato o tema que muchas cuentas usan al mismo tiempo."],
      ["Serie", "Conjunto de videos con un mismo formato y tema."],
    ],
    theory: `Aquí una cuenta nueva puede llegar a miles de personas, porque los videos se recomiendan según el interés y no solo según quién te sigue. También puede pasar que nadie lo vea. No es suerte pura: hay señales que puedes mejorar.

## De dónde salen las ideas

De las preguntas. Una veterinaria tiene cien ideas en su sala de espera: "¿puede comer mango?", "¿por qué se lame las patas?". Escribe cada pregunta tal como la dicen. Un video, una pregunta.

## El gancho

Muestra el problema o el resultado en los primeros segundos. "Esto que ves en su oreja no es suciedad" funciona mejor que "Hola, mi nombre es…". Y cumple: si prometes tres errores, da tres. El gancho falso consigue vistas y pierde confianza.

## Tendencias

Pregunta antes de subirte: ¿encaja con lo que hago?, ¿la entiende mi público?, ¿puedo aportar algo? Las cuentas de empresa deben usar **música con licencia comercial**; no todos los sonidos sirven. Evita retos peligrosos y burlas.

## Series

Un formato repetible, como "¿Puede comer esto?", reduce el esfuerzo y da motivo para volver.

## Leer la retención

La curva cuenta dónde se fueron. Caída al inicio: gancho débil. Caída en el medio: explicación larga. Un pico: repitieron algo, quizá un dato que merece su propio video.

## Cuidados

Etiqueta la publicidad y el contenido realista hecho con IA. No muestres menores sin permiso de sus responsables. Publica a un ritmo que puedas sostener: dos buenos por semana valen más que diez vacíos.`,
    example: `SERIE: "¿Puede comer esto?"   veterinaria (ficticia), 25 segundos

Seg    Se ve                          Se dice
0-2    Perro mira un mango            "¿Le puedes dar mango a tu perro?"
2-8    Mano retira semilla y cáscara  "Sí, un trozo pequeño. Sin semilla ni cáscara."
8-16   Semilla en primer plano        "La semilla puede atorarse."
16-22  Lista en pantalla              "Uvas y chocolate: nunca."
22-25  Perro come                     "¿Qué fruta reviso mañana?"

RETENCIÓN (ejemplo)
  0 s  100 %
  3 s   71 %    buen gancho
 10 s   58 %
 15 s   63 %    pico: vuelven a ver la semilla  → video propio
 25 s   41 %`,
    exampleLanguage: "text",
    slidesTitle: "TikTok sin copiar a todos",
    slides: [
      {
        title: "Ideas que ya tienes",
        diagram: {
          kind: "flujo",
          steps: [
            "Pregunta de un cliente",
            "Escríbela igual",
            "Un video",
            "Otra pregunta en los comentarios",
          ],
        },
      },
      {
        title: "Los primeros dos segundos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Se van", items: ['"Hola, bienvenidos a mi canal"'] },
            { title: "Se quedan", items: ['"Esto en su oreja no es suciedad"'] },
          ],
        },
      },
      {
        title: "¿Me subo a la tendencia?",
        points: [
          "¿Encaja conmigo?",
          "¿La entiende mi público?",
          "¿Aporto algo?",
          "¿Puedo usar ese sonido?",
        ],
      },
      {
        title: "Una serie ahorra energía",
        diagram: {
          kind: "tabla",
          headers: ["Serie", "Episodio"],
          rows: [
            ["¿Puede comer esto?", "Mango"],
            ["¿Puede comer esto?", "Queso"],
            ["Mitos de la sala", "Bañarlo cada semana"],
          ],
        },
      },
      {
        title: "Lee la curva",
        diagram: {
          kind: "barras",
          items: [
            { label: "0 s", value: 100 },
            { label: "3 s", value: 71 },
            { label: "10 s", value: 58 },
            { label: "25 s", value: 41 },
          ],
          unit: "% que sigue viendo (ejemplo)",
        },
      },
      {
        title: "No negociable",
        points: ["Publicidad marcada.", "Contenido con IA etiquetado.", "Menores, con permiso."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una pregunta, un video.",
          "El gancho promete y cumple.",
          "La retención te enseña a editar.",
        ],
      },
    ],
    activity: {
      title: "Mini serie de tres episodios",
      instructions: `Elige un oficio o tema que domines.

- Reúne veinte preguntas reales y escoge tres.
- Escribe un guion de 20 a 30 segundos para cada una con el mismo formato.
- Graba con celular, luz natural y subtítulos.
- Muéstralos a cinco personas y anota en qué segundo pierden interés.
- Edita uno y compara.

Entrega guiones, videos y qué cortaste. Publicarlos es opcional.`,
    },
    questions: [
      opcion(
        "¿Cuál es el mejor inicio para un video de cocina?",
        '"Si el arroz se te pega, mira esto"',
        ['"Hola, soy Juan y hoy…"', "Un logo de diez segundos", "Una pantalla negra"],
        "Presenta un problema que interesa de inmediato.",
      ),
      opcion(
        "La retención cae de 100 a 35 % en dos segundos. ¿Qué revisas?",
        "El gancho",
        ["El final", "La biografía", "El número de seguidores"],
        "Se fueron antes de entender por qué quedarse.",
      ),
      opcion(
        "Una empresa quiere usar una canción famosa. ¿Qué comprueba?",
        "Que tenga licencia para uso comercial",
        ["Que sea en inglés", "Que dure poco", "Que le guste al dueño"],
        "No todos los sonidos están autorizados para empresas.",
      ),
      opcion(
        "¿Qué ventaja tiene una serie?",
        "Un formato repetible que da motivo para volver",
        ["Garantiza millones de vistas", "Evita editar", "Oculta la publicidad"],
        "Reduce el esfuerzo y crea expectativa.",
      ),
      vf(
        "Un gancho exagerado que no se cumple es una buena estrategia a largo plazo.",
        false,
        "Atrae una vez y desgasta la confianza.",
      ),
    ],
    resources: [["TikTok: centro de ayuda", "https://support.tiktok.com/es"]],
  }),

  "YouTube: canal, títulos y miniaturas": clase({
    description:
      "Organizas un canal, escribes títulos y miniaturas honestas, y planeas videos que se encuentran por años.",
    durationMinutes: 45,
    objectives: [
      "Definir la promesa del canal",
      "Preparar título, miniatura y descripción",
      "Interpretar clics y retención",
    ],
    topics: [
      "Promesa del canal",
      "Título y miniatura",
      "Guion y capítulos",
      "Métricas y monetización",
    ],
    concepts: [
      ["Miniatura", "Imagen que representa el video antes de abrirlo."],
      [
        "Tasa de clics de impresiones",
        "Porcentaje de veces que mostrar el video terminó en un clic.",
      ],
      ["Capítulos", "Divisiones del video con tiempo y título."],
      ["Contenido perenne", "Material que sigue siendo útil mucho después de publicarse."],
    ],
    theory: `Una historia dura un día. Un video titulado "Cómo purgar los frenos de una moto" puede traer gente durante años. YouTube es a la vez red social y buscador.

## La promesa

Un canal responde: ¿para quién?, ¿qué obtiene?, ¿cada cuánto? "Mecánica básica para quien usa su moto para trabajar, un video cada jueves". Si un tema no cumple la promesa, va en otro lugar.

## Decide título y miniatura primero

Si no logras un título claro, quizá la idea todavía no lo es. El **título** dice el resultado o la pregunta. La **miniatura** añade algo distinto: el antes y después, la pieza gastada. Máximo tres o cuatro palabras, legibles en un celular. Sin caras de terror ante un tornillo: el engaño baja la retención.

## El video

Muestra pronto qué se logrará. Quita saludos largos. Usa **capítulos** para que cada quien vaya a lo suyo. Revisa los subtítulos automáticos: confunden nombres técnicos. En la descripción pon materiales, enlaces y advertencias.

## Dos números que se leen juntos

Muchas impresiones y pocos clics: título o miniatura. Muchos clics y poca retención: el video no cumple. Mira de dónde vienen: búsqueda, sugeridos, externo.

## Shorts y dinero

Los Shorts ayudan a que te descubran; enlázalos con el video largo. Los requisitos para ingresos por anuncios cambian: YouTube anunció que desde el 1 de febrero de 2027 los nuevos canales necesitarán 8.000 horas de reproducción en un año o 20 millones de vistas de Shorts en 90 días. Consulta las condiciones vigentes y no bases tu negocio solo en eso.

No pidas suscripciones a cambio de premios ni compres vistas: incumple las políticas.`,
    example: `VIDEO: purgar los frenos de una moto   (canal ficticio)

Título flojo        Mantenimiento #14 !!!
Título claro        Cómo purgar los frenos de tu moto en casa (paso a paso)
Miniatura           líquido oscuro y claro lado a lado · texto "CÁMBIALO"

Capítulos
0:00 Cómo saber si lo necesitas
0:40 Materiales y seguridad
1:50 Purgar el freno delantero
5:20 Prueba antes de salir
6:30 Cuándo ir al taller

Descripción   lista de materiales · "Si el freno queda esponjoso, no salgas."

A LOS 30 DÍAS (ejemplo)
  Impresiones 12.000 · clics 6 % = 720 vistas · ven en promedio el 52 %
  Origen: búsqueda 64 %, sugeridos 22 %, WhatsApp 14 %`,
    exampleLanguage: "text",
    slidesTitle: "YouTube, contenido que dura",
    slides: [
      {
        title: "Un video que trabaja años",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Historia", items: ["24 horas"] },
            { title: "Tutorial", items: ["Sigue apareciendo en búsquedas"] },
          ],
        },
      },
      {
        title: "La promesa del canal",
        diagram: { kind: "flujo", steps: ["¿Para quién?", "¿Qué obtiene?", "¿Cada cuánto?"] },
      },
      {
        title: "Título y miniatura se complementan",
        diagram: {
          kind: "tabla",
          headers: ["Título", "Miniatura"],
          rows: [
            ["Cómo purgar los frenos", "Líquido oscuro y claro"],
            ["¿Vale la pena reparar tu nevera?", "Precio y pieza dañada"],
          ],
        },
      },
      {
        title: "Capítulos que respetan el tiempo",
        code: {
          language: "text",
          source: `0:00 Cómo saber si lo necesitas
0:40 Materiales y seguridad
1:50 Purgar el freno`,
        },
      },
      {
        title: "Dos números juntos",
        diagram: {
          kind: "tabla",
          headers: ["Clics", "Retención", "Mejora"],
          rows: [
            ["Bajos", "Alta", "Título o miniatura"],
            ["Altos", "Baja", "El contenido"],
            ["Bajos", "Baja", "La idea"],
          ],
        },
      },
      {
        title: "Crecer sin trampas",
        points: [
          "Sin vistas compradas.",
          "Sin premios por suscribirse.",
          "Sin miniaturas engañosas.",
        ],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Primero el título, luego la cámara.",
          "Cumple lo que promete la miniatura.",
          "Lo útil dura más que lo viral.",
        ],
      },
    ],
    activity: {
      title: "Plan de un canal",
      instructions: `Define un canal para un oficio, institución o tema.

- Escribe la promesa en una frase y diez ideas de contenido perenne.
- Para tres, crea título y boceto de miniatura; muéstralos en tamaño pequeño a cinco personas.
- Escribe un guion con capítulos para el ganador.
- Graba al menos los primeros 60 segundos.
- Prepara descripción, materiales y advertencias.

Entrega la votación, el guion y el fragmento. Explica qué métrica mirarías primero.`,
    },
    questions: [
      opcion(
        "Un video tiene muchos clics, pero la gente se va rápido. ¿Qué revisas?",
        "Si cumple lo que prometen título y miniatura",
        ["El número de etiquetas", "El color del canal", "El correo de contacto"],
        "Atrajo, pero no respondió a la expectativa.",
      ),
      opcion(
        "10.000 impresiones y 5 % de clics. ¿Cuántas vistas salen de allí?",
        "500",
        ["50", "5.000", "2.000"],
        "El 5 % de 10.000 es 500.",
      ),
      opcion(
        "¿Cuál es contenido perenne?",
        "Cómo cambiar un empaque de llave",
        [
          "Resultados del partido de ayer",
          "Saludo de Navidad de este año",
          "Reacción al chisme de hoy",
        ],
        "Será útil dentro de varios años.",
      ),
      opcion(
        "¿Qué aporta la miniatura si el título ya explica el tema?",
        "Muestra algo que el título no dice",
        ["Repite el título completo", "Oculta el tema", "Pone diez frases"],
        "Juntos dan más información.",
      ),
      vf(
        "Ofrecer premios por suscribirse incumple las políticas de YouTube.",
        true,
        "Se considera interacción incentivada.",
      ),
    ],
    resources: [
      [
        "YouTube: cambios al Programa de Socios en 2027 (en inglés)",
        "https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/",
      ],
    ],
  }),

  "Editar videos cortos": clase({
    description:
      "Montas un video vertical desde el celular con cortes limpios, sonido claro, subtítulos y ritmo.",
    durationMinutes: 45,
    objectives: [
      "Ordenar un flujo de edición",
      "Mejorar sonido y subtítulos",
      "Exportar con márgenes seguros",
    ],
    topics: ["Selección", "Cortes", "Sonido y texto", "Exportar"],
    concepts: [
      ["Montaje", "Orden y duración que das a las tomas."],
      ["Corte en J", "El sonido de la toma siguiente empieza antes que su imagen."],
      ["Toma de apoyo", "Imagen que muestra detalles mientras alguien habla."],
      ["Zona segura", "Parte de la pantalla que los botones de la aplicación no cubren."],
    ],
    theory: `Grabaste cuatro minutos. La historia dura treinta segundos. Editar no es ponerle efectos: es decidir qué no hace falta.

## El orden que ahorra tiempo

1. **Mira** todo y marca lo bueno.
2. **Arma** la historia sin efectos.
3. **Recorta** silencios y repeticiones.
4. **Agrega** tomas de apoyo.
5. **Corrige** sonido.
6. **Texto**, color y música al final.

Si empiezas por las transiciones, terminarás borrando horas de trabajo.

## Ritmo

Corta cuando la idea termina, no cada segundo por costumbre. Cambia el tamaño del plano para disimular un corte: de medio a primer plano. Las **tomas de apoyo** muestran las manos o el producto y dan aire. Prueba el corte en J: suena la licuadora antes de verla.

## Sonido

La gente perdona una imagen regular, no un audio que no entiende. Graba cerca de la boca, lejos del ventilador. Baja la música cuando alguien habla y escucha el resultado en el altavoz del celular, no solo con audífonos.

## Texto

Genera subtítulos automáticos y **corrígelos**: "hacer" y "a ser" suenan igual. Dos líneas máximo, alto contraste. Deja libres la parte inferior y el borde derecho, donde van los botones: la **zona segura**.

## Exportar

Vertical 9:16, 1080 x 1920. Conserva una copia **sin** textos ni marca de agua para otras redes. Nombra bien: \`mango_v3_final\` no ayuda; \`2027-01-15_mango_tiktok\` sí. Revisa que tengas permiso para la música, las imágenes y las personas.`,
    example: `VIDEO: "Pan de bono en 30 segundos"     bruto 4:10  →  final 0:30

Tiempo   Imagen                      Sonido                   Texto
0-3      pan de bono que se abre     crujido, en primer plano "Crujiente por fuera"
3-7      ingredientes desde arriba   voz: "Solo cinco cosas"  lista de 5
7-15     manos mezclan, 3 cortes     voz + música baja        cantidades
15-18    horno (voz empieza antes)   voz: "20 minutos"        "20 min, 200 °C"
18-25    prueba de Marta             su reacción real         subtítulo
25-30    mesa servida                voz: "¿Con café o agua   "Guarda la receta"
                                     de panela?"

QUITADO: saludo (12 s), búsqueda de la cuchara (25 s), explicación repetida (40 s)
CORREGIDO: el subtítulo automático escribió "pan de abono"`,
    exampleLanguage: "text",
    slidesTitle: "Editar es elegir",
    slides: [
      {
        title: "Cuatro minutos, treinta segundos",
        diagram: {
          kind: "barras",
          items: [
            { label: "Grabado", value: 250 },
            { label: "Primer montaje", value: 70 },
            { label: "Final", value: 30 },
          ],
          unit: "segundos (ejemplo)",
        },
      },
      {
        title: "Orden de trabajo",
        diagram: {
          kind: "flujo",
          steps: ["Mirar", "Armar", "Recortar", "Apoyar", "Sonido", "Texto y color"],
        },
      },
      {
        title: "Esconde el corte",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Se nota", items: ["Mismo plano, salto de cabeza"] },
            { title: "Fluye", items: ["Plano medio, manos, primer plano"] },
          ],
        },
      },
      {
        title: "Primero que se entienda",
        points: [
          "Micrófono cerca.",
          "Sin ventilador.",
          "Música baja al hablar.",
          "Prueba en el altavoz.",
        ],
      },
      {
        title: "Revisa los subtítulos",
        diagram: {
          kind: "tabla",
          headers: ["Escribió", "Era"],
          rows: [
            ["pan de abono", "pan de bono"],
            ["a ser la masa", "hacer la masa"],
          ],
        },
      },
      {
        title: "Zona segura",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Libre", items: ["Parte inferior", "Borde derecho"] },
            { title: "Úsala", items: ["Centro", "Dos líneas"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: ["Quita antes de agregar.", "El sonido manda.", "Guarda una copia limpia."],
      },
    ],
    activity: {
      title: "Un minuto se vuelve veinte segundos",
      instructions: `Graba entre tres y cinco minutos de una actividad cotidiana.

- Escribe la historia en tres frases antes de editar.
- Sigue el orden de trabajo y guarda la versión sin efectos.
- Usa mínimo tres tomas de apoyo y un corte en J.
- Corrige subtítulos y respeta la zona segura.
- Muéstralo sin sonido a una persona y con sonido a otra.

Entrega la versión sin efectos, la final y la lista de lo que quitaste con su razón.`,
    },
    questions: [
      opcion(
        "¿Qué haces antes de poner transiciones?",
        "Armar la historia con las tomas elegidas",
        ["Elegir la música", "Exportar", "Poner el logo"],
        "Los efectos se agregan cuando el montaje ya funciona.",
      ),
      opcion(
        "¿Qué es un corte en J?",
        "Escuchar la siguiente toma antes de verla",
        ["Girar la cámara", "Cortar el video en dos", "Quitar el sonido"],
        "Hace que el cambio se sienta natural.",
      ),
      opcion(
        "Hay ruido de ventilador en la grabación. ¿Qué era mejor?",
        "Apagarlo o acercar el micrófono al grabar",
        ["Subir la música siempre", "Poner más texto", "Aumentar el brillo"],
        "Prevenir da mejor resultado que corregir.",
      ),
      opcion(
        "¿Dónde evitas poner texto en un video vertical?",
        "En la parte inferior y el borde derecho",
        ["En el centro", "Un poco arriba del centro", "En ninguna parte"],
        "Los botones y descripciones lo tapan.",
      ),
      vf(
        "Los subtítulos automáticos se pueden publicar sin leerlos.",
        false,
        "Confunden palabras y pueden cambiar el sentido.",
      ),
    ],
    resources: [["CapCut: centro de ayuda", "https://www.capcut.com/es-es/help/"]],
  }),

  "Cuidar una comunidad": clase({
    description:
      "Haces que las personas participen entre sí, moderas con justicia y reconoces a quienes aportan.",
    durationMinutes: 40,
    objectives: [
      "Distinguir audiencia y comunidad",
      "Diseñar rituales de participación",
      "Aplicar moderación proporcional",
    ],
    topics: ["Participación", "Rituales", "Moderación", "Reconocimiento"],
    concepts: [
      [
        "Comunidad",
        "Grupo de personas que se relacionan entre sí alrededor de algo que comparten.",
      ],
      ["Ritual", "Actividad que se repite y que la gente espera."],
      ["Moderación proporcional", "Respuesta acorde con la gravedad de la falta."],
      ["Regla 90-9-1", "Observación de que la mayoría mira, algunos comentan y muy pocos crean."],
    ],
    theory: `Una audiencia te mira a ti. Una comunidad se mira entre sí. Lo notas cuando alguien pregunta algo y otra persona responde antes que tú.

## La mayoría está en silencio

Suele citarse la regla **90-9-1**: casi todos miran, algunos comentan, pocos crean. Es una observación aproximada, no una ley. No desprecies a quien solo lee: ofrece maneras fáciles de entrar, como una encuesta, antes de pedir un video.

## Preguntas que se pueden contestar

"¿Qué opinan?" paraliza. "¿Té o café para estudiar de noche?" abre la puerta; "¿Qué te ayudó a no abandonar?" abre la conversación. Empieza por lo fácil.

## Rituales

El lunes de metas, el viernes de "muéstranos tu avance". Un ritual da un motivo para volver y no depende de tu inspiración. Dale cuatro semanas antes de juzgarlo.

## Moderar con justicia

Aplica las reglas igual a todos, también a quien más compra. Una escala ayuda: recordatorio en privado, eliminación con explicación, pausa, retiro. Ante amenazas, acoso o datos privados, actúa de inmediato y guarda evidencia. Discutir una idea no es atacar: no borres las críticas, respóndelas.

## Reconocer

Nombra a quien ayudó, cuenta una historia **con permiso**, invita a proponer. El reconocimiento sincero mueve más que un sorteo, que atrae a gente interesada solo en el premio.

## Llevar la voz

Reúne cada mes lo que la comunidad repite y llévalo a la empresa. Cuando algo cambie gracias a ellos, dilo: "Nos lo pidieron en marzo. Ya está". Esa frase construye más confianza que cien publicaciones.`,
    example: `COMUNIDAD DE UNA ESCUELA DE COSTURA (ficticia)

Rituales
  Lunes     "Esta semana voy a…"  metas pequeñas
  Miércoles duda fijada; se espera 2 horas antes de responder como escuela
  Viernes   fotos del avance, también de los errores

Escala
  Leve      promoción fuera de día      mensaje privado
  Media     burla a un trabajo          se retira y se explica
  Grave     amenaza o datos privados    retiro inmediato y evidencia

EN OCHO SEMANAS (ejemplo)
                                 Semana 1   Semana 8
  Publicaciones de la escuela        10          6
  Publicaciones de miembros           4         23
  Dudas resueltas por miembros        1         11
Voz de la comunidad: "los videos van muy rápido" → se agregó un botón de pausa por paso`,
    exampleLanguage: "text",
    slidesTitle: "De audiencia a comunidad",
    slides: [
      {
        title: "¿Audiencia o comunidad?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Audiencia", items: ["Te miran a ti", "Tú respondes"] },
            { title: "Comunidad", items: ["Se miran entre sí", "Se responden"] },
          ],
        },
      },
      {
        title: "Muchos leen, pocos escriben",
        diagram: {
          kind: "barras",
          items: [
            { label: "Miran", value: 90 },
            { label: "Comentan", value: 9 },
            { label: "Crean", value: 1 },
          ],
          unit: "% (regla aproximada)",
        },
      },
      {
        title: "Una escalera de participación",
        diagram: {
          kind: "flujo",
          steps: [
            "Encuesta",
            "Comentario corto",
            "Foto del avance",
            "Responder a otro",
            "Proponer",
          ],
        },
      },
      {
        title: "Un ritual por semana",
        diagram: {
          kind: "tabla",
          headers: ["Día", "Invitación"],
          rows: [
            ["Lunes", '"Esta semana voy a…"'],
            ["Miércoles", "Duda fijada"],
            ["Viernes", '"Muestra tu avance"'],
          ],
        },
      },
      {
        title: "Responde según la falta",
        diagram: {
          kind: "flujo",
          steps: ["Recordatorio", "Retirar y explicar", "Pausa", "Retiro"],
        },
        note: "Amenazas y datos privados: acción inmediata.",
      },
      {
        title: '"Nos lo pidieron. Ya está."',
        diagram: {
          kind: "flujo",
          steps: ["La gente repite algo", "Lo llevas a la empresa", "Cambia", "Lo cuentas"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Haz preguntas fáciles primero.",
          "Las reglas valen para todos.",
          "Cierra el ciclo: cuenta qué cambió.",
        ],
      },
    ],
    activity: {
      title: "Plan de cuatro semanas",
      instructions: `Elige un grupo existente: un curso, barrio, club o negocio.

- Observa una semana quién habla, quién ayuda y quién calla.
- Diseña dos rituales y una escalera de participación.
- Escribe tu escala de moderación y aplícala a cinco casos, incluido el de un cliente importante.
- Prueba un ritual durante dos semanas, si te autorizan.
- Resume lo que la gente repite en tres frases para la organización.

Entrega datos sin nombres, resultados y un ajuste.`,
    },
    questions: [
      opcion(
        "¿Qué señal muestra que existe una comunidad?",
        "Los miembros se ayudan entre sí",
        [
          "Hay muchos seguidores callados",
          "La marca publica cinco veces al día",
          "El logo es conocido",
        ],
        "La relación ya no pasa solo por la marca.",
      ),
      opcion(
        "¿Cuál pregunta facilita la primera participación?",
        '"¿Mañana o noche para estudiar?"',
        ['"Escribe un ensayo sobre tu vida"', '"¿Qué opinan de todo?"', '"Comenten algo"'],
        "Se responde en un segundo.",
      ),
      opcion(
        "Un cliente que compra mucho se burla de otra persona. ¿Qué haces?",
        "Aplicar la misma regla que a los demás",
        ["Ignorarlo", "Borrar a la persona afectada", "Darle un descuento"],
        "La justicia sostiene la confianza del grupo.",
      ),
      opcion(
        "Publican la dirección de una persona sin su permiso. ¿Qué haces primero?",
        "Retirarla de inmediato y guardar evidencia",
        ["Esperar al lunes", "Hacer una encuesta", "Compartirla"],
        "Puede poner en peligro a alguien.",
      ),
      vf(
        "Una crítica respetuosa al producto debe borrarse para cuidar la comunidad.",
        false,
        "Responderla demuestra que escuchas.",
      ),
    ],
    resources: [["Discord: guía de comunidades", "https://discord.com/community"]],
  }),

  "Atención al cliente en redes": clase({
    description:
      "Resuelves reclamos con empatía, tiempos claros y pasos concretos, sin exponer datos.",
    durationMinutes: 40,
    objectives: [
      "Estructurar una respuesta",
      "Decidir cuándo pasar a privado",
      "Priorizar y escalar casos",
    ],
    topics: ["Estructura", "Público y privado", "Prioridades", "Derechos"],
    concepts: [
      [
        "Tiempo de primera respuesta",
        "Lo que tarda alguien en recibir la primera contestación útil.",
      ],
      ["Escalar", "Pasar el caso a quien puede resolverlo, con el contexto completo."],
      ["Respuesta guardada", "Texto base que se adapta a cada persona."],
      ["Cierre del caso", "Confirmación de que el problema quedó resuelto."],
    ],
    theory: `"Hola, lamentamos los inconvenientes, escríbenos al privado." La persona ya lo hizo tres veces. Esa respuesta automática se lee como: no te leímos.

## Cuatro partes

1. **Nombra** el problema: "Veo que tu pedido debía llegar el martes".
2. **Reconoce** lo que causó: "y era para un cumpleaños".
3. **Di** qué harás y cuándo: "Hoy antes de las 4 te confirmo la ruta".
4. **Cumple** y vuelve, aunque no haya novedad.

Pedir perdón está bien. Prometer lo que no controlas, no.

## Público o privado

Responde primero donde te escribieron, para que los demás vean que atiendes. Pasa a privado cuando necesites datos: cédula, dirección, número de pedido. Nunca los pidas en un comentario. Luego vuelve al hilo público: "Gracias, Carlos, quedó resuelto".

## Qué va primero

Seguridad y salud; luego dinero; después retrasos; al final, dudas generales. Un comentario con pocas vistas sobre una alergia es más urgente que una queja viral por el color del empaque.

## Escalar

Lleva el caso con resumen, evidencia, lo que ya se prometió y la hora límite. Así el cliente no cuenta la historia de nuevo.

## Derechos

En Colombia el Estatuto del Consumidor, Ley 1480 de 2011, regula garantías, retracto en ventas a distancia y reversión de pagos. No niegues un derecho por desconocimiento: confirma con el área encargada.

## Cuando insultan

Separa el reclamo del insulto. Contesta el reclamo una vez, con calma. Si siguen las agresiones, aplica las reglas publicadas.`,
    example: `COMENTARIO   "Pésimos!! pagué el envío rápido y nada. Era para HOY"

FLOJA        "Hola! Lamentamos los inconvenientes 🙏 Escríbenos al DM"

MEJOR (pública, 14 min después)
  "Andrés, pagaste entrega para hoy y no ha llegado. Entiendo la molestia.
   Estoy revisando la ruta y te escribo por privado antes de las 3 p. m."

PRIVADO (2:40 p. m.)
  "El paquete quedó en la bodega de Soacha; no alcanza a llegar hoy.
   Puedes elegir: a) mañana antes de las 10 y devolvemos el envío,
   b) cancelar y devolvemos todo. ¿Cuál prefieres?"

ESCALADO A LOGÍSTICA
  Pedido 5531 · envío rápido pagado · prometido: respuesta antes de las 3
  Necesito: confirmar entrega 10 a. m. · autorizar devolución de $12.000

CIERRE (al día siguiente)   "¿Llegó bien? Ya salió la devolución del envío."`,
    exampleLanguage: "text",
    slidesTitle: "Responder bien, en público y en privado",
    slides: [
      {
        title: '"Escríbenos al privado"',
        diagram: {
          kind: "flujo",
          steps: ["Ya escribió 3 veces", "Respuesta automática", "Más enojo", "Captura compartida"],
        },
      },
      {
        title: "Una respuesta con cuatro partes",
        diagram: {
          kind: "flujo",
          steps: ["Nombrar", "Reconocer", "Decir qué y cuándo", "Cumplir"],
        },
      },
      {
        title: "¿Dónde respondo?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Público", items: ["Que te ocupas", "Cuándo respondes"] },
            { title: "Privado", items: ["Cédula", "Dirección", "Pedido"] },
          ],
        },
      },
      {
        title: "Qué va primero",
        diagram: {
          kind: "tabla",
          headers: ["Prioridad", "Caso"],
          rows: [
            ["1", "Salud y seguridad"],
            ["2", "Cobros"],
            ["3", "Retrasos"],
            ["4", "Dudas generales"],
          ],
        },
      },
      {
        title: "Escala con contexto",
        points: ["Qué pasó.", "Qué se prometió.", "Qué necesitas.", "Hora límite."],
      },
      {
        title: "Mide lo que importa",
        diagram: {
          kind: "barras",
          items: [
            { label: "Primera respuesta", value: 14 },
            { label: "Solución propuesta", value: 95 },
          ],
          unit: "minutos (ejemplo)",
        },
        note: "Responder rápido sin resolver no basta.",
      },
      {
        title: "Lo que te llevas",
        points: [
          "Demuestra que leíste.",
          "Datos personales, solo en privado.",
          "Vuelve hasta cerrar.",
        ],
      },
    ],
    activity: {
      title: "Banco de respuestas humanas",
      instructions: `Reúne ocho reclamos reales de redes de empresas, sin nombres.

- Ordénalos por prioridad y explica.
- Escribe la respuesta pública y privada de cuatro usando las cuatro partes.
- Prepara el mensaje para escalar uno.
- Crea tres respuestas guardadas con espacios para adaptar.
- Practica con alguien que haga de cliente molesto y mejora dos.

Entrega versiones y cambios. Consulta en la SIC qué derecho aplica a uno de los casos.`,
    },
    questions: [
      opcion(
        "Un cliente comenta que no llegó su pedido. ¿Cuál es la mejor respuesta pública?",
        "Nombrar el problema y decir cuándo tendrá respuesta",
        [
          '"Lamentamos los inconvenientes"',
          "Pedir su cédula en el comentario",
          "Borrar el comentario",
        ],
        "Muestra que leíste y compromete un tiempo.",
      ),
      opcion(
        "¿Qué comentario atiendes primero?",
        '"El producto me causó una alergia"',
        ['"No me gusta el empaque"', '"¿Tienen en azul?"', '"¿A qué hora abren?"'],
        "Hay un riesgo para la salud.",
      ),
      opcion(
        "Prometiste novedades a las 3 y no las tienes. ¿Qué haces?",
        "Escribir a las 3 y decir en qué va",
        ["Esperar a tener la solución", "Desaparecer", "Culpar al cliente"],
        "Cumplir el aviso sostiene la confianza.",
      ),
      opcion(
        "¿Qué debe llevar un caso que escalas?",
        "Resumen, compromiso y hora límite",
        ["Solo el nombre", "Una captura sin contexto", 'La palabra "urgente"'],
        "Quien recibe puede actuar sin volver a preguntar.",
      ),
      vf(
        "Después de resolver en privado conviene cerrar también el hilo público.",
        true,
        "Quienes leyeron el reclamo ven que se atendió.",
      ),
    ],
    resources: [
      ["SIC: Estatuto del Consumidor", "https://www.sic.gov.co/proteccion-del-consumidor"],
    ],
  }),

  "Crisis y reputación": clase({
    description:
      "Distingues una molestia de una crisis, sigues un plan de respuesta y aprendes después del incidente.",
    durationMinutes: 45,
    objectives: [
      "Clasificar la gravedad de una situación",
      "Redactar una primera declaración",
      "Preparar un plan antes de necesitarlo",
    ],
    topics: ["¿Es una crisis?", "Primera hora", "Declaración", "Después"],
    concepts: [
      [
        "Crisis de reputación",
        "Situación que amenaza de forma seria la confianza en una organización.",
      ],
      ["Vocero", "Persona autorizada para hablar en nombre de la organización."],
      [
        "Declaración inicial",
        "Mensaje breve que dice qué se sabe, qué se hace y cuándo habrá más información.",
      ],
      [
        "Registro de decisiones",
        "Lista con hora, hecho, decisión y responsable durante la crisis.",
      ],
    ],
    theory: `Son las 9 de la noche y un video con tu marca suma cincuenta mil vistas. Lo peor que puedes hacer es responder en dos minutos con rabia. Lo segundo peor, no responder hasta el lunes.

## ¿De verdad es una crisis?

Mira tres cosas: **daño** (¿hay alguien herido, estafado o discriminado?), **velocidad** y **responsabilidad**. Diez críticas al nuevo logo son ruido. Una intoxicación es una crisis aunque la mencione una sola persona.

## La primera hora

1. **Pausa** todo lo programado. Un chiste automático en medio de una tragedia empeora todo.
2. **Verifica**: qué pasó, cuándo, a quién.
3. **Avisa** al vocero y a quien decide.
4. **Registra** con hora y guarda evidencia.
5. **Publica** una declaración inicial.

## Qué decir

Lo que sabes, lo que no sabes todavía, qué estás haciendo y cuándo volverás. Primero las personas afectadas, después la empresa. Evita "si alguien se sintió ofendido": traslada la culpa. No acuses, no especules, no borres críticas. Si hubo error, reconócelo con apoyo legal, sin esconderte detrás de él.

## Los falsos

A veces es un rumor, un montaje o una cuenta suplantada. Muestra pruebas simples, en el mismo canal, sin amplificar de más la mentira.

## Después

Cumple lo prometido y cuéntalo. Reúne al equipo: ¿qué señal ignoramos?, ¿qué tardó?, ¿qué cambia? Nadie improvisa bien a las 9 de la noche: prepara contactos, niveles, plantillas y un simulacro cuando todo está tranquilo.`,
    example: `RESTAURANTE (caso ficticio): tres personas reportan malestar tras el almuerzo

20:50  llega el primer comentario · se pausa lo programado
21:00  segundo reporte · se avisa a la administradora (vocera)
21:10  se verifica: mismo plato, 40 vendidos · se retira y se conserva muestra
21:25  llamadas a las tres personas
21:35  DECLARACIÓN INICIAL
       "Tres personas nos informaron malestar después de almorzar hoy el pescado
        del menú. Ya hablamos con ellas. Retiramos el plato y conservamos muestras.
        Todavía no sabemos la causa. Si comiste aquí y te sientes mal, busca
        atención médica y escríbenos al 300 000 0000.
        Informaremos mañana a las 10 a. m."
10:00  se publica avance, se informa a la autoridad de salud y se responden dudas

DÍA 15  resultado, cambio de proveedor y registro de temperaturas publicado`,
    exampleLanguage: "text",
    slidesTitle: "Cuando todo arde",
    slides: [
      {
        title: "¿Molestia o crisis?",
        diagram: {
          kind: "tabla",
          headers: ["Señal", "Molestia", "Crisis"],
          rows: [
            ["Daño", "Disgusto", "Salud, dinero, dignidad"],
            ["Velocidad", "Días", "Minutos"],
            ["Responsabilidad", "Opinión", "Falla propia"],
          ],
        },
      },
      {
        title: "Primera hora",
        diagram: {
          kind: "flujo",
          steps: ["Pausar", "Verificar", "Avisar", "Registrar", "Declarar"],
        },
      },
      {
        title: "Una declaración honesta",
        points: ["Qué sabemos.", "Qué no sabemos.", "Qué hacemos.", "Cuándo volvemos."],
      },
      {
        title: "Frases que empeoran",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Evita", items: ['"Si alguien se ofendió"', '"Son casos aislados"'] },
            {
              title: "Prefiere",
              items: ['"Le fallamos a tres personas"', '"Esto cambia desde hoy"'],
            },
          ],
        },
      },
      {
        title: "¿Y si es falso?",
        diagram: {
          kind: "flujo",
          steps: ["Verificar", "Prueba sencilla", "Mismo canal", "Reportar la cuenta"],
        },
      },
      {
        title: "Prepáralo hoy",
        points: [
          "Quién decide y su teléfono.",
          "Tres niveles de gravedad.",
          "Plantilla inicial.",
          "Un simulacro al año.",
        ],
      },
      {
        title: "Cierre de la carrera",
        points: [
          "Escuchas antes de publicar.",
          "Cuidas a la gente antes que a la marca.",
          "Lleva este plan a tu proyecto final.",
        ],
      },
    ],
    activity: {
      title: "Simulacro y proyecto final",
      instructions: `Trabaja con la organización de tu **proyecto final**.

- Escribe tres situaciones posibles y clasifícalas.
- Prepara contactos, niveles, vocero y plantilla.
- Haz un simulacro de 45 minutos con dos personas que envíen comentarios.
- Registra decisiones con hora y evalúa la primera declaración.

Incluye el plan en la entrega final junto con perfil renovado, calendario de un mes, diez piezas, reglas de comunidad, banco de respuestas e informe de métricas. Preséntalo en diez minutos y señala qué es real y qué es simulado.`,
    },
    questions: [
      opcion(
        "¿Qué haces primero al detectar una crisis?",
        "Pausar lo programado y verificar los hechos",
        ["Discutir con quien publicó", "Borrar comentarios", "Cambiar el nombre de la cuenta"],
        "Evitas empeorar la situación y respondes con información.",
      ),
      opcion(
        "¿Cuál frase es adecuada en una declaración inicial?",
        '"Aún no sabemos la causa; informaremos a las 10"',
        ['"Es culpa del cliente"', '"Si alguien se sintió mal, lo sentimos"', '"No pasó nada"'],
        "Es honesta y compromete una hora.",
      ),
      opcion(
        "¿Cuál situación es más grave?",
        "Dos personas enfermas tras usar el producto",
        ["Cien burlas por el nuevo color", "Una queja por música alta", "Una falta de ortografía"],
        "Hay daño a la salud, aunque sean pocas menciones.",
      ),
      opcion(
        "Circula un comunicado falso con tu logo. ¿Qué conviene?",
        "Aclararlo con pruebas en el mismo canal y reportarlo",
        ["Ignorarlo una semana", "Publicar otro falso", "Insultar a quien lo creyó"],
        "Corriges donde circula sin agrandarlo de más.",
      ),
      vf(
        "Es mejor preparar el plan de crisis cuando no hay ninguna.",
        true,
        "Con calma se piensan mejor contactos, niveles y mensajes.",
      ),
    ],
    resources: [
      [
        "CDC: comunicación en emergencias y crisis (en inglés)",
        "https://www.cdc.gov/cerc/php/about/index.html",
      ],
    ],
  }),
  "Informe mensual de redes sociales": clase({
    description:
      "Reúnes datos de varias redes, los conectas con el objetivo de la cuenta y propones el mes siguiente.",
    durationMinutes: 35,
    objectives: [
      "Recoger datos comparables entre redes",
      "Combinar cifras y comentarios",
      "Proponer cambios para el siguiente calendario",
    ],
    topics: ["Recoger datos", "Comparar redes", "Escuchar comentarios", "Proponer"],
    concepts: [
      ["Tasa de interacción", "Interacciones divididas entre las personas alcanzadas, por cien."],
      ["Análisis cualitativo", "Lectura ordenada de comentarios y mensajes para encontrar temas."],
      ["Pieza destacada", "Publicación que superó claramente lo habitual de esa cuenta."],
      ["Aprendizaje", "Conclusión que cambia lo que harás después."],
    ],
    theory: `El video con más vistas del mes fue el del gato que entró a la biblioteca. ¿Conclusión: más gatos? Depende. La biblioteca quería que la gente se inscribiera al club de lectura, y el gato no trajo a nadie. Una publicación sencilla con horarios trajo catorce.

## Recoge siempre igual

Elige un día fijo y un período igual: del 1 al 30. Guarda en una hoja: fecha, red, tema, formato, alcance, interacciones, guardados, clics y resultado. No esperes: algunas plataformas dejan de mostrar datos antiguos.

## Compara lo comparable

Una "visualización" no significa lo mismo en todas las redes. No sumes vistas de TikTok con alcance de Instagram para lograr un total enorme. Compara cada red **consigo misma**, mes contra mes, y usa la **tasa de interacción** para no premiar solo a las piezas que llegaron a más gente. Declara la fórmula, porque hay varias.

## Lee, no solo cuentes

Agrupa los comentarios por tema: preguntas, elogios, quejas, ideas. Si doce personas preguntaron el horario, tu biografía no lo dice. Copia dos o tres frases textuales sin nombres.

## Busca patrones

Mira las tres mejores y las tres peores. ¿Qué comparten: tema, formato, primer segundo, hora? Con doce piezas al mes hay pistas, no certezas. Escribe "parece que" y pruébalo.

## Cierra con el próximo mes

Tres decisiones: algo que **mantienes**, algo que **dejas** y algo que **pruebas**. Muéstralas ya convertidas en publicaciones del calendario. Esa es la parte que tu cliente recordará.`,
    example: `BIBLIOTECA "LA CEIBA" · septiembre · objetivo: inscripciones al club (datos inventados)

RESULTADO: 21 inscripciones (agosto: 13; meta: 20)

 Pieza                         Red        Alcance   Interacción   Inscripciones
 El gato en la biblioteca      TikTok     18.400    6 %           0
 Horario y cómo inscribirse    Instagram   1.150    4 %           14
 "¿Qué libro prestarías?"      Facebook      890    11 %          5
 Afiche con mucho texto        Instagram     310    1 %           0

LO QUE NOS DIJERON (34 comentarios)
 12 preguntan el horario · 9 cuentan un recuerdo · 8 elogian · 5 piden club infantil

OCTUBRE
 Mantener   pregunta semanal en Facebook
 Dejar      afiches con texto largo
 Probar     video corto que termine en "así te inscribes", 2 veces
 Arreglar   horario en la biografía, hoy mismo`,
    exampleLanguage: "text",
    slidesTitle: "Lo que la comunidad te enseñó este mes",
    slides: [
      {
        title: "El gato y el horario",
        diagram: {
          kind: "barras",
          items: [
            { label: "Gato: inscripciones", value: 0 },
            { label: "Horario: inscripciones", value: 14 },
          ],
          unit: "personas (inventado)",
        },
      },
      {
        title: "Una hoja, cada mes igual",
        diagram: {
          kind: "tabla",
          headers: ["Guarda", "Para"],
          rows: [
            ["Tema y formato", "Buscar patrones"],
            ["Alcance e interacción", "Comparar"],
            ["Resultado", "Saber si sirvió"],
          ],
        },
      },
      {
        title: "No sumes peras con mangos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Error", items: ["Vistas de TikTok + alcance de Instagram"] },
            { title: "Mejor", items: ["Cada red contra su propio mes anterior"] },
          ],
        },
      },
      {
        title: "Interacción con fórmula visible",
        diagram: {
          kind: "flujo",
          steps: ["98 interacciones", "÷ 890 alcanzadas", "× 100", "11 %"],
        },
      },
      {
        title: "Doce personas preguntaron lo mismo",
        diagram: {
          kind: "flujo",
          steps: [
            "Agrupar comentarios",
            '"¿Qué horario?" × 12',
            "Falta en la biografía",
            "Corregir",
          ],
        },
      },
      {
        title: "Mejores y peores, lado a lado",
        points: ["¿Qué comparten?", "¿Es patrón o casualidad?", "¿Cómo lo pruebas?"],
      },
      {
        title: "Cierra con tres verbos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mantener", items: ["Lo que trae resultados"] },
            { title: "Dejar", items: ["Lo que cansa y no sirve"] },
            { title: "Probar", items: ["Una idea con medida"] },
          ],
        },
      },
    ],
    activity: {
      title: "Informe de una cuenta viva",
      instructions: `Trabaja con una cuenta tuya o de una organización que te dé permiso. Sin acceso, registra durante dos semanas los datos públicos de una cuenta.

- Arma la hoja con al menos diez publicaciones.
- Calcula la tasa de interacción y escribe la fórmula.
- Clasifica 20 comentarios por tema, sin copiar nombres.
- Compara tres mejores y tres peores.
- Presenta mantener, dejar y probar con tres publicaciones ya redactadas.`,
    },
    questions: [
      opcion(
        "Una pieza tuvo muchas vistas y ninguna inscripción, que era el objetivo. ¿Qué concluyes?",
        "Dio visibilidad, pero no ayudó al objetivo",
        ["Fue la mejor en todo", "Hay que borrar la cuenta", "Las inscripciones no importan"],
        "Se evalúa frente al objetivo de la cuenta.",
      ),
      opcion(
        "45 interacciones con 900 personas alcanzadas dan una tasa de…",
        "5 %",
        ["45 %", "20 %", "0,5 %"],
        "45 ÷ 900 × 100.",
      ),
      opcion(
        "¿Por qué no se suman las vistas de dos redes distintas?",
        "Cada red define la vista a su manera",
        ["Porque es ilegal", "Porque son muy pocas", "Porque Excel no puede"],
        "El total mezclaría cosas diferentes.",
      ),
      opcion(
        "Doce comentarios preguntan la dirección. ¿Cuál es la mejor acción?",
        "Ponerla en un lugar visible del perfil",
        ["Responder solo al primero", "Ocultar los comentarios", "Publicar un meme"],
        "El patrón muestra información que falta.",
      ),
      vf(
        "Con pocas publicaciones conviene hablar de pistas y volver a probar.",
        true,
        "Un resultado aislado puede ser casualidad.",
      ),
    ],
    resources: [
      ["Instagram: acerca de las estadísticas", "https://help.instagram.com/788388387972460"],
    ],
  }),
  "Programar publicaciones sin perder el control": clase({
    description:
      "Preparas, revisas y programas una semana de publicaciones, y sabes qué detener cuando algo cambia.",
    durationMinutes: 40,
    objectives: [
      "Organizar un flujo desde el borrador hasta lo publicado",
      "Revisar una pieza con una lista antes de programarla",
      "Definir quién puede pausar y en qué casos",
    ],
    topics: [
      "Flujo de publicación",
      "Lista de revisión",
      "Herramientas para programar",
      "Pausa y corrección",
    ],
    concepts: [
      ["Programar", "Dejar lista una publicación para que salga sola en una fecha y hora."],
      ["Cola de publicación", "Conjunto ordenado de piezas aprobadas que esperan su turno."],
      ["Zona horaria", "Referencia de hora que usa la cuenta; si está mal, todo sale a destiempo."],
      ["Botón de pausa", "Acuerdo de quién detiene lo programado y cómo lo hace."],
    ],
    theory: `Viernes, ocho de la noche. Hay una emergencia en la ciudad y tu cuenta publica: "¡Que nada te dañe la rumba!". Nadie fue malo. El texto llevaba dos semanas esperando su turno y nadie se acordó de él.

## Un camino con puertas

**Borrador**, **revisión**, **aprobada**, **programada**, **publicada**, **respondida**. Cada pieza está en un solo estado y pasa a la siguiente cuando alguien responde por ella. Si eres una sola persona, deja al menos unas horas entre escribir y revisar: con los ojos fríos aparecen los errores.

## Antes de tocar "programar"

- Fecha, hora y **zona horaria** correctas.
- Precio, dirección y enlace probados, no recordados.
- Permiso de quien aparece y licencia de imagen y música.
- Texto alternativo y subtítulos.
- La cuenta es la correcta. Mucha gente ha publicado su almuerzo en la cuenta del trabajo.

## Con qué se programa

Facebook e Instagram tienen herramientas propias en Meta Business Suite; YouTube permite elegir la fecha al subir el video. También existen gestores que reúnen varias redes. Antes de conectar uno, revisa qué permisos pide, quién lo administra y cómo se retira. Nunca entregues la contraseña: conecta la cuenta con el permiso oficial.

Las opciones cambian con el tiempo y según el tipo de cuenta, así que confirma en la ayuda oficial antes de prometer algo.

## Programado no es abandonado

La primera hora trae preguntas. Si programas a las seis de la mañana y contestas al mediodía, perdiste la conversación. Programa cuando alguien pueda estar pendiente.

## La pausa

Escribe tres situaciones que detienen todo: una emergencia, un error propio y una noticia que cambia el sentido de una pieza. Pon dos personas con acceso y ensáyalo. Si algo salió mal, corrige o retira, explica en una frase y anota qué puerta falló.`,
    example: `COLA DE LA SEMANA · Vivero Hoja Nueva (ejemplo inventado)
Zona horaria: Bogotá (UTC-5)

DÍA   HORA   PIEZA                         ESTADO       ATIENDE
Lun   12:10  Carrusel "riego de helechos"  Programada   Sara
Mié   18:30  Video "trasplante en 30 s"    Aprobada     Iván
Vie   12:10  Historia con pregunta         Borrador     Sara
Sáb   09:00  Horario del festivo           Revisión     Iván

REVISIÓN DEL MIÉRCOLES
  [x] Precio probado en la caja, no de memoria
  [x] La clienta firmó permiso
  [ ] Subtítulos: decía "mata" donde era "maceta"

PAUSA   Sara o Iván. Emergencia en la ciudad, error propio o cierre
        inesperado. Detener, avisar al otro, revisar toda la cola.`,
    exampleLanguage: "text",
    slidesTitle: "Lo que sale mientras duermes",
    slides: [
      {
        title: "La publicación que nadie detuvo",
        points: ["Se escribió hace dos semanas.", "Hoy significa otra cosa."],
      },
      {
        title: "Cada pieza, en un solo estado",
        diagram: {
          kind: "flujo",
          steps: ["Borrador", "Revisión", "Aprobada", "Programada", "Publicada", "Respondida"],
        },
      },
      {
        title: "Cinco preguntas antes de programar",
        points: [
          "¿Hora y zona horaria?",
          "¿Precio y enlace probados?",
          "¿Permisos y licencias?",
          "¿Subtítulos y texto alternativo?",
          "¿Es la cuenta correcta?",
        ],
      },
      {
        title: "Dónde programar",
        diagram: {
          kind: "tabla",
          headers: ["Lugar", "Cuida"],
          rows: [
            ["Meta Business Suite", "Página y cuenta correctas"],
            ["YouTube", "Fecha y visibilidad"],
            ["Gestor externo", "Permisos y cómo retirarlo"],
          ],
        },
        note: "Las opciones cambian: confirma en la ayuda oficial.",
      },
      {
        title: "No programes si nadie va a contestar",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "6:00 a. m., nadie atiende",
              items: ["Preguntas sin respuesta", "La conversación se enfría"],
            },
            {
              title: "12:10, Sara atiende",
              items: ["Respuestas en minutos", "Se resuelven dudas de compra"],
            },
          ],
        },
      },
      {
        title: "Tres razones para pausar todo",
        points: ["Una emergencia.", "Un error propio.", "Una noticia que cambia el sentido."],
      },
      {
        title: "Si ya salió mal",
        diagram: {
          kind: "flujo",
          steps: [
            "Detener",
            "Corregir o retirar",
            "Explicar en una frase",
            "Revisar la cola",
            "Arreglar la puerta que falló",
          ],
        },
      },
    ],
    activity: {
      title: "Una semana lista y un simulacro de pausa",
      instructions: `Usa cinco piezas tuyas o inventa cinco para un negocio cercano.

- Arma la cola con día, hora, estado y persona que atiende.
- Pasa cada pieza por la lista de revisión y corrige al menos dos errores reales.
- Programa una publicación de prueba en una cuenta tuya, compruébala y cancélala antes de que salga. Si no tienes cuenta, hazlo en una tabla.
- Pide a alguien que te escriba "pausa" en un momento inesperado y cronometra cuánto tardas en detener todo.
- Explica qué cambiarías para tardar la mitad.`,
    },
    questions: [
      opcion(
        "Hay una emergencia en la ciudad y tienes cuatro piezas programadas. ¿Qué haces primero?",
        "Pausar la cola y revisarla",
        ["Dejar que salgan para no perder alcance", "Cambiar los colores", "Esperar comentarios"],
        "Primero se detiene; después se decide qué sigue siendo adecuado.",
      ),
      opcion(
        "Todas tus publicaciones salen dos horas tarde. ¿Qué revisas?",
        "La zona horaria de la cuenta o la herramienta",
        ["El número de seguidores", "La paleta de colores", "La velocidad del celular"],
        "Una diferencia constante suele venir de la hora configurada.",
      ),
      opcion(
        "Un gestor externo te pide la contraseña por correo. ¿Qué haces?",
        "No la entregas y usas solo la conexión oficial",
        ["La envías y luego la cambias", "La publicas en el grupo", "Creas una más corta"],
        "Las herramientas serias se conectan con permisos que puedes retirar.",
      ),
      opcion(
        "¿Por qué dejar unas horas entre escribir y revisar?",
        "Porque con distancia se notan mejor los errores",
        ["Porque la red lo exige", "Porque sube el alcance", "Porque el texto se corrige solo"],
        "Recién escrito, lees lo que quisiste decir y no lo que dice.",
      ),
      vf(
        "Programar una publicación significa que ya no hay que estar pendiente de ella.",
        false,
        "Falta atender comentarios y comprobar que siga siendo adecuada.",
      ),
    ],
    resources: [
      [
        "YouTube: programar la publicación de un video",
        "https://support.google.com/youtube/answer/1270709?hl=es",
      ],
    ],
  }),

  "Reputación digital: escuchar lo que dicen de ti": clase({
    description:
      "Revisas qué encuentra alguien al buscar una marca, respondes reseñas y construyes confianza sin trampas.",
    durationMinutes: 40,
    objectives: [
      "Hacer una auditoría de reputación con fuentes y fecha",
      "Responder reseñas positivas, negativas y falsas",
      "Definir señales que avisan de un problema a tiempo",
    ],
    topics: [
      "Qué forma la reputación",
      "Escucha digital",
      "Responder reseñas",
      "Señales de alerta",
    ],
    concepts: [
      [
        "Reputación digital",
        "Idea que alguien se forma de una persona o marca con lo que encuentra en internet.",
      ],
      [
        "Escucha digital",
        "Revisión ordenada y periódica de lo que se dice, aunque no te etiqueten.",
      ],
      [
        "Reseña",
        "Opinión pública de alguien sobre su experiencia, normalmente con una calificación.",
      ],
      ["Tiempo de respuesta", "Lo que pasa entre un comentario y la primera contestación útil."],
    ],
    theory: `Vas a llevar a tu perro a una guardería. Buscas el nombre. Hay cuarenta reseñas buenas y una mala que dice "no contestaron en todo el día". ¿Cuál lees? La mala. ¿Y qué miras después? Si alguien respondió. Ahí se decide todo.

## Lo que ven los demás

La reputación se arma con pedazos: resultados del buscador, reseñas, comentarios viejos, fotos de clientes y respuestas tuyas. No la controlas, pero sí puedes conocerla. Búscate en ventana privada, como si no supieras nada, y mira la primera página completa.

## Escuchar con método

Haz una lista corta: nombre, nombre mal escrito, producto principal y nombre del dueño si es público. Revisa siempre el mismo día y anota **fuente, fecha, tema y tono**. Un comentario es una anécdota; cinco sobre lo mismo son un problema de operación, no de redes.

Escuchar no es espiar. Trabaja con lo que es público y no guardes datos personales que no necesitas.

## Responder reseñas

- **Buena**: agradece algo concreto. "Gracias por contarlo, a Bruno también le gustó la piscina".
- **Mala y cierta**: reconoce, di qué hiciste y ofrece un canal privado.
- **Mala y dudosa**: no acuses. "No encuentro tu visita; ¿me escribes la fecha?".
- **Falsa u ofensiva**: guarda evidencia y repórtala en la plataforma. No publiques datos de quien la escribió.

Quien lee tu respuesta es, sobre todo, el siguiente cliente.

## Lo que no se hace

Comprar reseñas, escribirlas tú con otro nombre o regalar algo solo a quien ponga cinco estrellas. Engaña a la gente, incumple las reglas de las plataformas y, cuando se descubre, cuesta más que cien críticas. Lo que sí puedes hacer: pedir a **todos** los clientes que cuenten su experiencia, sin condiciones.

## Señales de alerta

Define números antes: tres quejas del mismo tema en una semana, una sobre seguridad, o un tiempo de respuesta que se duplica. Cada señal tiene dueño y siguiente paso. Así la crisis te encuentra despierto.`,
    example: `AUDITORÍA · Guardería canina "Patio Feliz" (ejemplo inventado)
Fecha: 10 de marzo · Ventana privada · Bogotá

DÓNDE              QUÉ APARECE                       TONO      ACCIÓN
Buscador, puesto 1 Página propia, horario viejo      Neutro    Corregir hoy
Mapa               4,6 con 41 reseñas                Bueno     Responder 9 pendientes
Reseña de febrero  "No contestaron en todo el día"   Malo      Responder y revisar turnos
Red social         Foto de clienta con su perro      Bueno     Agradecer y pedir permiso

TEMAS EN 41 RESEÑAS   trato 22 · espacio 11 · no contestan 6 · precio 2

RESPUESTA A LA RESEÑA MALA
  "Tienes razón, ese viernes nadie quedó encargado del teléfono.
   Desde el lunes hay una persona fija de 7 a 6. Si nos escribes
   por privado, revisamos tu caso hoy."

ALERTA   Tres menciones de "no contestan" en siete días:
         Paula revisa los turnos ese mismo día.`,
    exampleLanguage: "text",
    slidesTitle: "Lo que aparece cuando te buscan",
    slides: [
      {
        title: "Cuarenta buenas y una mala",
        points: ["Lees la mala.", "Después buscas si alguien respondió."],
      },
      {
        title: "¿De qué está hecha tu reputación?",
        points: [
          "Resultados del buscador.",
          "Reseñas y calificaciones.",
          "Comentarios viejos.",
          "Fotos de clientes.",
          "Tus propias respuestas.",
        ],
      },
      {
        title: "Escuchar siempre igual",
        diagram: {
          kind: "flujo",
          steps: [
            "Buscar",
            "Anotar fuente y fecha",
            "Agrupar por tema",
            "Decidir",
            "Volver el próximo mes",
          ],
        },
      },
      {
        title: "¿De qué se quejan?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Trato, bueno", value: 22 },
            { label: "Espacio, bueno", value: 11 },
            { label: "No contestan", value: 6 },
            { label: "Precio", value: 2 },
          ],
        },
        note: "Datos inventados. Seis quejas iguales piden cambiar turnos, no textos.",
      },
      {
        title: "Una respuesta para cada caso",
        diagram: {
          kind: "tabla",
          headers: ["Reseña", "Responde"],
          rows: [
            ["Buena", "Gracias por algo concreto"],
            ["Mala y cierta", "Reconoce, qué hiciste, canal privado"],
            ["Dudosa", "Pide la fecha sin acusar"],
            ["Falsa", "Evidencia y reporte"],
          ],
        },
      },
      {
        title: "Dos formas de crecer",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Trampa",
              items: [
                "Comprar estrellas",
                "Escribirte con otro nombre",
                "Premiar solo las de cinco",
              ],
            },
            {
              title: "Trabajo",
              items: ["Pedir opinión a todos", "Arreglar lo que se repite", "Contestar a tiempo"],
            },
          ],
        },
      },
      {
        title: "Avisos antes de la crisis",
        points: [
          "Tres quejas iguales en una semana.",
          "Una sola sobre seguridad.",
          "El doble de tiempo para contestar.",
        ],
      },
    ],
    activity: {
      title: "Auditoría de una marca que no es la tuya",
      instructions: `Escoge un negocio pequeño con reseñas públicas. Trabaja solo con lo público y no publiques nombres de clientes.

- Busca en ventana privada y registra la primera página de resultados.
- Clasifica veinte reseñas por tema y tono, con fecha.
- Escribe respuestas para una buena, una mala y una dudosa. No las publiques.
- Encuentra el tema que más se repite y propón un cambio en la operación, no en el texto.
- Define dos señales de alerta con número, responsable y siguiente paso.`,
    },
    questions: [
      opcion(
        "Seis reseñas dicen que nadie contesta el teléfono. ¿Qué conviene cambiar?",
        "Los turnos para atender el teléfono",
        ["El color de la página", "La foto de perfil", "El texto de la biografía"],
        "Una queja repetida señala un problema de operación.",
      ),
      opcion(
        "Recibes una reseña de alguien que no encuentras en tus registros. ¿Qué respondes?",
        "Pides la fecha de la visita para revisar, sin acusar",
        ['"Usted miente"', "Publicas su teléfono", "No respondes jamás"],
        "Puede haber usado otro nombre; los demás están leyendo cómo tratas a la gente.",
      ),
      opcion(
        "¿Cuál forma de pedir reseñas es honesta?",
        "Invitar a todos los clientes a contar su experiencia",
        [
          "Dar descuento solo por cinco estrellas",
          "Pedir a primos que inventen visitas",
          "Comprar un paquete de opiniones",
        ],
        "No condiciona ni selecciona las opiniones.",
      ),
      opcion(
        "¿Para qué se busca el nombre en una ventana privada?",
        "Para ver resultados menos influidos por tu historial",
        ["Para que nadie sepa que existes", "Para borrar reseñas", "Para subir en el buscador"],
        "Se acerca más a lo que encontraría alguien que no te conoce.",
      ),
      vf(
        "Quien más aprovecha tu respuesta a una reseña suele ser el próximo cliente que la lee.",
        true,
        "La respuesta es pública y muestra cómo resuelves.",
      ),
    ],
    resources: [
      [
        "Google: responder a las reseñas de tu perfil de empresa",
        "https://support.google.com/business/answer/3474050?hl=es",
      ],
    ],
  }),
};

export default content;
