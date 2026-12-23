import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  Repositorios: {
    opening:
      "Trabajo final, trabajo final 2, trabajo final definitivo, trabajo final este sí. Todos hemos tenido esa carpeta. Hoy la reemplazas por una sola, con memoria.",
    demo: [
      [
        "Terminal con git init en una carpeta",
        "Aparece una carpeta oculta llamada .git. Ahí vive toda la historia; mis archivos siguen siendo los mismos.",
      ],
      [
        "Archivo .env y git status",
        "Lo creo y Git lo ve. Lo agrego a .gitignore y desaparece de la lista. El archivo sigue en mi equipo, pero no viajará.",
      ],
    ],
    realCase:
      "En una notaría hay un libro donde queda cada escritura con fecha y firma. Puedes sacar copias, pero el registro no se reescribe a escondidas. Un repositorio cumple ese papel para tu código.",
    closing:
      "Git guarda la historia en tu equipo y GitHub la comparte. Un buen comienzo es un README, un .gitignore y ninguna clave adentro.",
    mistakes: [
      ["Hacer git init en la carpeta de usuario", "Entra primero a la carpeta del proyecto"],
      ["Agregar .gitignore después de guardar node_modules", "Créalo antes del primer commit"],
      ["Poner tu correo personal sin saberlo", "Usa la dirección privada que ofrece GitHub"],
    ],
    practices: [
      "Escribe el README el primer día",
      "Un repositorio por proyecto",
      "Revisa git status antes de cada paso",
    ],
    activity: {
      objective: "Crear un repositorio local bien configurado y conectarlo con GitHub.",
      minutes: 45,
      resources: ["Git instalado", "Cuenta de GitHub", "Una página sencilla"],
      criteria: [
        "git status no muestra el archivo .env",
        "git remote -v muestra tu repositorio",
        "El README dice qué es y cómo abrirlo",
      ],
      deliverable: "README y captura de los dos comandos.",
      feedback:
        "Pídele a alguien que lea solo tu README. Si no puede decir qué hace el proyecto, falta la primera frase.",
    },
    review: [
      [
        "¿Qué hace git init?",
        "Convierte la carpeta actual en un repositorio",
        "Crea una cuenta en GitHub",
        "Descarga un proyecto",
        "Borra la historia",
      ],
      [
        "¿Para qué sirve el archivo .gitignore?",
        "Para indicar qué archivos no debe seguir Git",
        "Para borrar archivos",
        "Para guardar contraseñas",
        "Para nombrar ramas",
      ],
      {
        open: "¿Qué es origin en un repositorio?",
        expected: "El nombre habitual de la copia remota, por ejemplo la que está en GitHub.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Commits: {
    opening:
      'Lees el historial de un proyecto: "cambios", "más cambios", "ahora sí". Hay un error desde el martes y no tienes idea de cuál de esos lo trajo. Hoy escribes una historia que ayuda.',
    demo: [
      [
        "Dos archivos modificados y uno en preparación",
        "Agrego solo los estilos. git diff staged me muestra exactamente lo que va a entrar. El otro archivo espera su turno.",
      ],
      [
        "git revert sobre un commit publicado",
        "No borro el pasado: creo un commit nuevo que lo deshace. Quien ya lo descargó no se entera de ningún susto.",
      ],
    ],
    realCase:
      'Un contador no anota "varios gastos: 480.000". Anota cada compra con fecha y concepto. El día de la revisión, esa diferencia ahorra horas.',
    closing:
      'Modificar, preparar y guardar. Un commit, una idea, y un mensaje que complete la frase "este cambio va a…".',
    mistakes: [
      ["Usar git add . sin mirar", "Revisa git status y git diff --staged antes"],
      ["Corregir con --amend algo ya publicado", "Usa un commit nuevo o git revert"],
      ["Guardar todo al final del día", "Haz un commit cada vez que termines una idea"],
    ],
    practices: [
      "Empieza el mensaje con un verbo",
      "Explica el porqué cuando no es evidente",
      "Lee tu propio git log una vez por semana",
    ],
    activity: {
      objective: "Construir un historial legible y deshacer un cambio sin borrar el pasado.",
      minutes: 50,
      resources: ["Tu portafolio con Git", "Alguien que lea tu historial"],
      criteria: [
        "Hay seis commits con una idea cada uno",
        "Uno deja fuera un archivo modificado",
        "El cambio publicado se deshizo con revert",
      ],
      deliverable: "Salida de git log --oneline y el párrafo sobre el mensaje peor entendido.",
      feedback:
        'El mensaje que tu lector entendió peor suele contener "cambios" o "arreglos". Cambia la palabra por lo que cambió.',
    },
    review: [
      [
        "¿Qué hace git add archivo?",
        "Lo pone en el área de preparación",
        "Lo sube a GitHub",
        "Lo guarda en la historia",
        "Lo crea vacío",
      ],
      [
        "¿Qué comando muestra la lista de commits en una línea cada uno?",
        "git log --oneline",
        "git status",
        "git list",
        "git show --all",
      ],
      {
        open: "¿Por qué conviene que cada commit tenga una sola idea?",
        expected: "Porque se entiende, se revisa y se deshace sin arrastrar otros cambios.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Branches: {
    opening:
      "Estás a mitad de un rediseño y te avisan que el teléfono de la página está mal. ¿Publicas el rediseño a medias o dejas el teléfono malo? Con ramas, ninguna de las dos.",
    demo: [
      [
        "git switch -c mejora/oscuro",
        "Creo la rama, hago un commit y vuelvo a main. El archivo cambia frente a mis ojos: cada rama muestra su versión.",
      ],
      [
        "Una urgencia con stash",
        "Guardo lo que estaba a medias, corrijo el teléfono en otra rama y regreso. Recupero mi trabajo tal como estaba.",
      ],
    ],
    realCase:
      "Una modista no corta el vestido original para probar otra manga. Hace una prueba en otra tela y, si gusta, la pasa al vestido.",
    closing:
      "Una rama es una etiqueta barata que apunta a un commit. Créala para cada idea, mantenla corta y bórrala cuando se integre.",
    mistakes: [
      ["Trabajar directo en main", "Crea la rama antes de tocar el primer archivo"],
      ["Crear la rama desde otra rama vieja", "Vuelve a main y actualízala primero"],
      ["Olvidar lo guardado en stash", "Revisa git stash list y ponle mensaje"],
    ],
    practices: [
      "Nombra con tipo y tema: error/telefono",
      "Trae los cambios de main con frecuencia",
      "Borra las ramas ya integradas",
    ],
    activity: {
      objective: "Trabajar dos ideas a la vez y atender una urgencia sin mezclarlas.",
      minutes: 50,
      resources: ["Tu portafolio con Git", "Papel para el gráfico"],
      criteria: [
        "Cada rama tiene al menos dos commits",
        "La urgencia se corrigió en una tercera rama",
        "Tu dibujo coincide con el gráfico de Git",
      ],
      deliverable: "Salida del comando con --graph y tu dibujo.",
      feedback:
        "Si tu dibujo no coincide, busca desde dónde salió cada rama. Casi siempre una nació de otra y no de main.",
    },
    review: [
      [
        "¿Qué es una rama en Git?",
        "Una etiqueta que apunta a un commit y avanza contigo",
        "Una copia completa del disco",
        "Una carpeta nueva",
        "Una cuenta distinta",
      ],
      [
        "¿Qué comando te devuelve a la rama principal?",
        "git switch main",
        "git back",
        "git home",
        "git init main",
      ],
      {
        open: "¿Para qué sirve git stash?",
        expected:
          "Para guardar temporalmente cambios sin terminar y dejar limpia la carpeta de trabajo.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Merge: {
    opening:
      "Aparecen flechas, signos igual y la palabra CONFLICT en mayúsculas. Parece grave. En realidad Git te está haciendo una pregunta muy educada: ¿cuál de los dos quiso decir la verdad?",
    demo: [
      [
        "Archivo con marcas de conflicto",
        "Arriba está lo mío, abajo lo que llega. No tengo que elegir uno: puedo escribir la versión que respeta a los dos.",
      ],
      [
        "git merge --abort",
        "Me enredé. Cancelo y todo vuelve a como estaba antes de unir. Nada se perdió y empiezo de nuevo.",
      ],
    ],
    realCase:
      "Dos hermanos editan la lista del mercado. Uno cambió arroz por pasta y el otro subió el arroz a dos libras. Ningún programa puede decidir eso: toca preguntarles.",
    closing:
      "Un conflicto no es un error, es una decisión pendiente. Entiende la intención de cada lado, escribe el resultado y pruébalo.",
    mistakes: [
      [
        "Aceptar todo lo propio para salir rápido",
        "Lee ambos lados; puedes estar borrando trabajo ajeno",
      ],
      ["Dejar una marca ======= en el archivo", "Busca las marcas antes de guardar el commit"],
      ["Hacer rebase de una rama compartida", "Úsalo solo en ramas que nadie más tiene"],
    ],
    practices: [
      "Pregunta a quien escribió el otro cambio",
      "Ejecuta el proyecto después de resolver",
      "Integra seguido: los conflictos pequeños son amables",
    ],
    activity: {
      objective: "Perderle el miedo a los conflictos resolviendo tres distintos.",
      minutes: 60,
      resources: ["Un repositorio de práctica", "Editor de código"],
      criteria: [
        "Los tres conflictos quedan resueltos sin marcas",
        "El menú conserva ambos enlaces",
        "Cancelaste y repetiste el segundo",
      ],
      deliverable: "Historial con --graph y una frase por conflicto.",
      feedback:
        "Tu frase debe decir por qué quedó así, no qué botón oprimiste. Si no puedes explicarlo, vuelve a leer los dos lados.",
    },
    review: [
      [
        "¿Cuándo ocurre un conflicto?",
        "Cuando dos ramas cambian la misma parte de forma distinta",
        "Cuando hay muchas ramas",
        "Cuando falta internet",
        "Cuando el archivo es grande",
      ],
      [
        "¿Qué indica <<<<<<< HEAD?",
        "El comienzo de la versión de tu rama actual",
        "El final del archivo",
        "Un comentario de HTML",
        "Un error de escritura",
      ],
      {
        open: "¿Qué haces después de resolver las marcas y antes de guardar?",
        expected: "Probar el proyecto, porque un archivo sin marcas todavía puede estar mal.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Pull requests": {
    opening:
      'Terminaste tu cambio y funciona. Se lo mandas a un compañero por chat y te responde "¿qué es lo que tengo que mirar?". Un pull request contesta esa pregunta antes de que la hagan.',
    demo: [
      [
        "Descripción con qué, por qué y cómo probar",
        "Lleno las tres partes y agrego una captura del antes y el después. Quien revisa ya sabe por dónde empezar.",
      ],
      [
        "Comentario sobre una línea",
        'En vez de "esto está mal" escribo "si la lista llega vacía, aquí falla; ¿mostramos un mensaje?". Mismo problema, otra conversación.',
      ],
    ],
    realCase:
      'Un arquitecto no llega a la obra a decir "cambié unas cosas". Lleva el plano, marca lo que cambió y explica por qué. Los demás pueden opinar antes de levantar el muro.',
    closing:
      "Pequeño, explicado y probado. Se revisa el código, no a la persona, y las preguntas valen tanto como las correcciones.",
    mistakes: [
      ["Abrir uno con cuarenta archivos", "Divide por tema; menos de 200 líneas se revisa bien"],
      ["Dejar vacía la descripción", "Escribe qué cambia, por qué y cómo probarlo"],
      ["Responder a la defensiva", "Agradece, pregunta o explica con un ejemplo"],
    ],
    practices: [
      "Revisa tú primero tu propio cambio",
      "Señala también lo que quedó bien",
      "Distingue lo obligatorio de lo que es gusto",
    ],
    activity: {
      objective: "Presentar un cambio pequeño y revisar el de otra persona con respeto.",
      minutes: 60,
      resources: ["Un repositorio en GitHub", "Un compañero o dos ramas tuyas"],
      criteria: [
        "La descripción permite probar sin preguntarte",
        "Hay un posible error, una pregunta y algo positivo",
        "Cada comentario tiene respuesta",
      ],
      deliverable: "Enlace a tu pull request y al que leíste, con el resumen.",
      feedback:
        "Mira cuántas veces te preguntaron algo que ya sabías. Esa información pertenecía a la descripción.",
    },
    review: [
      [
        "¿Qué es un pull request?",
        "Una propuesta para integrar los cambios de una rama con revisión previa",
        "Una descarga de archivos",
        "Una copia de seguridad",
        "Un tipo de commit",
      ],
      [
        "¿Qué tamaño facilita más una buena revisión?",
        "Pocas líneas sobre un solo tema",
        "Todo el trabajo del mes",
        "Muchos temas pequeños juntos",
        "El tamaño no influye",
      ],
      {
        open: "¿Qué hace la opción squash al unir?",
        expected: "Junta todos los commits de la rama en uno solo dentro de main.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "GitHub Pages": {
    opening:
      "Tu página se ve perfecta en tu computador. La publicas y aparece sin estilos y sin fotos. Hoy aprendes por qué pasa y cómo descubrirlo en un minuto.",
    demo: [
      [
        "Ajustes de Pages con la rama main",
        "Elijo la rama, guardo y espero un par de minutos. Aparece la dirección con mi usuario y el nombre del repositorio.",
      ],
      [
        "Pestaña Red con un 404 en rojo",
        "El navegador busca /css en la raíz, pero mi sitio vive en una subcarpeta. Quito la barra inicial y carga.",
      ],
    ],
    realCase:
      "Una foto llamada Fachada.JPG y escrita fachada.jpg en el código se ve en Windows y no en línea. El servidor distingue mayúsculas, igual que una cerradura distingue llaves parecidas.",
    closing:
      "Rutas relativas, nombres en minúscula, index.html en la raíz y la pestaña Red para averiguar qué falta. Tu trabajo ya tiene dirección.",
    mistakes: [
      ["Escribir /img/foto.jpg en un sitio con subcarpeta", "Usa img/foto.jpg o configura la base"],
      ["Nombrar la portada inicio.html", "Debe llamarse index.html"],
      [
        "Publicar un archivo con datos privados",
        "Todo lo publicado se puede abrir, aunque no tenga enlace",
      ],
    ],
    practices: [
      "Nombra archivos en minúscula y sin espacios",
      "Prueba en un celular con datos móviles",
      "Pon el enlace en la descripción del repositorio",
    ],
    activity: {
      objective: "Publicar un portafolio y diagnosticar los tres tropiezos típicos.",
      minutes: 60,
      resources: ["Tu portafolio en GitHub", "Un celular"],
      criteria: [
        "El sitio abre en un celular fuera de tu red",
        "Provocaste y corregiste los tres errores",
        "El enlace está en el README",
      ],
      deliverable: "Dirección pública y tabla de error, síntoma y solución.",
      feedback:
        "Tu tabla sirve si alguien que no estuvo contigo reconoce el síntoma. Describe lo que se ve, no solo la causa.",
    },
    review: [
      [
        "¿Qué tipo de sitio publica GitHub Pages?",
        "Estático: HTML, CSS y JavaScript del navegador",
        "Con base de datos propia",
        "Con PHP",
        "Con servidor de Node",
      ],
      [
        "¿Dónde ves qué archivo no cargó?",
        "En la pestaña Red, con código 404",
        "En el README",
        "En el correo",
        "En git log",
      ],
      {
        open: "¿Por qué un sitio de proyecto necesita rutas relativas?",
        expected:
          "Porque vive en una subcarpeta con el nombre del repositorio, no en la raíz del dominio.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Trabajo colaborativo": {
    opening:
      "Tres personas hicieron el mismo formulario y nadie hizo el menú. No faltaron ganas: faltó escribir quién hacía qué. Hoy organizas un equipo.",
    demo: [
      [
        "Issue con criterios de aceptación",
        'Cambio "arreglar menú" por "en celular, el menú se cierra al elegir una opción". Ahora se puede saber si está terminado.',
      ],
      [
        "Regla que protege main",
        "Intento subir directo y GitHub me detiene. No es desconfianza: es un cinturón de seguridad para todos.",
      ],
    ],
    realCase:
      "En una minga cada quien llega sabiendo si carga, cocina o pinta. Cuando no se reparte, hay ocho personas en la cocina y la pared sigue sin pintar.",
    closing:
      "Tareas claras, un responsable por tarea, main protegida y decisiones por escrito. Lo demás es conversar a tiempo.",
    mistakes: [
      ["Asignar una tarea a todo el equipo", "Un responsable; los demás ayudan"],
      ["Decidir en una llamada y no anotarlo", "Escribe el acuerdo en la tarea"],
      ["Compartir una cuenta", "Invita a cada persona con el permiso que necesita"],
    ],
    practices: [
      "Escribe cómo se sabrá que está terminado",
      "Avisa pronto cuando te atasques",
      "Cierra cada semana con un acuerdo nuevo",
    ],
    activity: {
      objective: "Organizar tareas, reglas y revisiones para un proyecto corto en equipo.",
      minutes: 120,
      resources: ["Repositorio en GitHub", "Tablero de proyectos", "De una a cuatro personas"],
      criteria: [
        "Ocho tareas con criterios y responsable",
        "Tres completadas con revisión",
        "CONTRIBUTING.md explica el flujo en media página",
      ],
      deliverable: "Enlace al repositorio y acta de la reunión de cierre.",
      feedback:
        "Lee el acta como si no hubieras estado. Si no se entiende qué cambiarán, el acuerdo todavía es un deseo.",
    },
    review: [
      [
        "¿Qué son los criterios de aceptación?",
        "Las condiciones que permiten decir que una tarea está terminada",
        "Las reglas de la empresa",
        "Los permisos de GitHub",
        "Los errores conocidos",
      ],
      [
        "¿Para qué sirve CONTRIBUTING.md?",
        "Para explicar cómo se trabaja en el proyecto",
        "Para guardar claves",
        "Para listar los precios",
        "Para reemplazar al README",
      ],
      {
        open: "¿Qué pasos sigue GitHub Flow?",
        expected: "Rama desde main, commits, pull request, revisión, integración y publicación.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
