import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  Repositorios: clase({
    description: "Instalas Git, creas tu primer repositorio y lo conectas con GitHub.",
    durationMinutes: 35,
    objectives: [
      "Explicar para qué sirve el control de versiones",
      "Crear y clonar un repositorio",
      "Decidir qué archivos no se guardan",
    ],
    topics: ["Control de versiones", "Local y remoto", ".gitignore", "README"],
    concepts: [
      ["Git", "Programa que registra la historia de los cambios de una carpeta."],
      [
        "GitHub",
        "Servicio en internet que guarda repositorios de Git y facilita trabajar en equipo.",
      ],
      ["Repositorio", "Carpeta de proyecto junto con toda su historia."],
      ["Remoto", "Copia del repositorio en otro lugar. El principal suele llamarse `origin`."],
    ],
    theory: `\`final.zip\`, \`final2.zip\`, \`final_ahora_si.zip\`. Si alguna vez guardaste así un trabajo, ya necesitabas control de versiones. Git guarda cada etapa con fecha, autor y motivo, y te deja volver.

## Git no es GitHub

**Git** es el programa de tu computador y funciona sin internet. **GitHub** es un sitio donde publicas una copia. Podrías usar Git toda la vida sin GitHub, o cambiar a GitLab sin perder la historia.

## Primera vez

Instala Git desde git-scm.com y dile quién eres con \`git config --global user.name\` y \`user.email\`. Ese correo queda visible en cada cambio; GitHub ofrece una dirección privada en su configuración si prefieres no mostrar el tuyo.

## Dos formas de empezar

- \`git init\` convierte en repositorio una carpeta que ya tienes.
- \`git clone <dirección>\` descarga uno existente con toda su historia.

Git crea una carpeta oculta \`.git\`. Ahí vive todo: si la borras, pierdes la historia.

## Lo que no se guarda

El archivo \`.gitignore\` lista lo que Git debe pasar por alto: \`node_modules\`, que se vuelve a instalar; \`dist\`, que se genera; y \`.env\`, que tiene claves. Créalo **antes** del primer guardado: ignorar un archivo que ya está en la historia no lo borra de ella.

## La portada

El \`README.md\` es lo primero que ve quien llega. Responde qué es, cómo se instala, cómo se usa y con qué está hecho. Un reclutador lee eso antes que tu código.`,
    example: `git config --global user.name "Sofía Pérez"
git config --global user.email "sofia@example.com"
git config --global init.defaultBranch main

mkdir mi-portafolio && cd mi-portafolio
git init

# lo que Git debe pasar por alto
printf "node_modules/\\ndist/\\n.env\\n" > .gitignore

git status

# conectar con un repositorio vacío creado en GitHub
git remote add origin https://github.com/usuario/mi-portafolio.git
git remote -v`,
    exampleLanguage: "bash",
    slidesTitle: "Repositorios: la memoria del proyecto",
    slides: [
      {
        title: "¿Te suena?",
        code: {
          language: "text",
          source: `trabajo_final.zip
trabajo_final2.zip
trabajo_final_AHORA_SI.zip`,
        },
        note: "Eso es control de versiones hecho a mano. Hay algo mejor.",
      },
      {
        title: "Git y GitHub no son lo mismo",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Git", items: ["Programa", "En tu computador", "Sin internet"] },
            { title: "GitHub", items: ["Servicio web", "Guarda una copia", "Facilita el equipo"] },
          ],
        },
      },
      {
        title: "Dos puertas de entrada",
        diagram: {
          kind: "tabla",
          headers: ["Tengo", "Comando"],
          rows: [
            ["Una carpeta propia", "`git init`"],
            ["Un proyecto en internet", "`git clone <dirección>`"],
          ],
        },
      },
      {
        title: "Local y remoto",
        diagram: {
          kind: "flujo",
          steps: ["Tu carpeta", "Repositorio local (.git)", "origin en GitHub"],
        },
      },
      {
        title: "Lo que nunca entra",
        diagram: {
          kind: "tabla",
          headers: ["Archivo", "Motivo"],
          rows: [
            ["`node_modules/`", "Se vuelve a instalar"],
            ["`dist/`", "Se genera"],
            ["`.env`", "Contiene claves"],
          ],
        },
      },
      {
        title: "Un README que ayuda",
        points: ["Qué es y para quién.", "Cómo se instala y se usa.", "Una captura y el enlace."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Git recuerda por ti.",
          "`.gitignore` antes del primer guardado.",
          "El README es tu portada.",
        ],
      },
    ],
    activity: {
      title: "Tu primer repositorio",
      instructions: `Crea un repositorio local para tu portafolio con una página sencilla, \`.gitignore\` y README.

- Configura nombre y correo; decide si usarás la dirección privada de GitHub.
- Crea en GitHub un repositorio vacío y agrégalo como \`origin\`.
- Clona aparte un repositorio público pequeño y anota cuántas ramas y autores tiene.
- Crea un \`.env\` con un valor ficticio y demuestra con \`git status\` que Git no lo ve.

Entrega el README y una captura de \`git status\` y \`git remote -v\`.`,
    },
    questions: [
      opcion(
        "¿Cuál afirmación describe la relación entre Git y GitHub?",
        "Git registra la historia; GitHub aloja una copia",
        [
          "Son dos nombres del mismo programa",
          "GitHub funciona sin internet",
          "Git solo sirve si pagas GitHub",
        ],
        "Son independientes y se complementan.",
      ),
      opcion(
        "¿Qué comando descarga un proyecto con su historia?",
        "git clone",
        ["git init", "git status", "git config"],
        "init crea uno nuevo; clone copia uno existente.",
      ),
      opcion(
        "¿Por qué `node_modules` va en .gitignore?",
        "Porque se reinstala a partir de package.json",
        ["Porque es secreto", "Porque Git no acepta carpetas", "Porque está vacía"],
        "Pesa mucho y se reconstruye con un comando.",
      ),
      opcion(
        "¿Qué pasa si borras la carpeta .git?",
        "Pierdes la historia local",
        ["Se borra la cuenta de GitHub", "Nada", "Se crea una rama"],
        "Los archivos actuales quedan, pero la historia estaba allí.",
      ),
      vf(
        "Agregar .env a .gitignore lo elimina de los guardados anteriores.",
        false,
        "La historia ya lo contiene. Hay que cambiar esas claves.",
      ),
    ],
    resources: [
      [
        "Pro Git en español: acerca del control de versiones",
        "https://git-scm.com/book/es/v2/Inicio---Sobre-el-Control-de-Versiones-Acerca-del-Control-de-Versiones",
      ],
      [
        "GitHub: ignorar archivos",
        "https://docs.github.com/es/get-started/git-basics/ignoring-files",
      ],
    ],
  }),

  Commits: clase({
    description:
      "Construyes una historia legible con cambios pequeños, buenos mensajes y formas seguras de deshacer.",
    durationMinutes: 35,
    objectives: [
      "Mover cambios por las tres zonas de Git",
      "Escribir mensajes útiles",
      "Revisar y deshacer sin perder trabajo",
    ],
    topics: ["Tres zonas", "Mensajes", "Historial", "Deshacer"],
    concepts: [
      ["Commit", "Fotografía del proyecto con autor, fecha y mensaje."],
      ["Área de preparación", "Lugar donde eliges qué cambios entrarán en el próximo commit."],
      ["Hash", "Identificador único de un commit, como `a3f9c21`."],
      ["HEAD", "Señal que indica en qué commit estás parado."],
    ],
    theory: `Un commit es un punto de guardado con explicación. Hacerlo bien te permitirá encontrar en minutos cuándo apareció un error.

## Tres zonas

Un cambio pasa por: **carpeta de trabajo**, donde editas; **área de preparación**, con \`git add\`; e **historia**, con \`git commit\`. ¿Por qué un paso intermedio? Para elegir. Si arreglaste un título y además empezaste un formulario, puedes guardar solo lo primero.

\`git status\` dice dónde está cada cosa. \`git diff\` muestra lo que no has preparado y \`git diff --staged\`, lo que sí. Léelo antes de guardar: ahí se descubren pruebas olvidadas y claves.

## Un commit, una idea

Si el mensaje necesita una "y", quizá son dos commits. Escribe qué logra el cambio: "Corrige el menú en celular" es mejor que "cambios". Algunos equipos usan prefijos como \`feat:\` y \`fix:\`; sigue la costumbre del proyecto.

## Mirar atrás

\`git log --oneline\` muestra la lista. \`git show <hash>\`, un commit completo. \`git blame archivo\`, quién tocó cada línea y cuándo, útil para preguntar, no para culpar.

## Deshacer

- \`git restore archivo\` descarta cambios sin guardar. **No tiene regreso.**
- \`git restore --staged archivo\` lo saca de la preparación y conserva el cambio.
- \`git commit --amend\` corrige el último commit, solo si no lo has publicado.
- \`git revert <hash>\` crea un commit que hace lo contrario. Es la opción segura para lo publicado.

\`git reset --hard\` borra trabajo: evítalo hasta entender qué hace.`,
    example: `git status
git diff                      # leer antes de preparar

git add index.html            # solo este archivo
git diff --staged
git commit -m "Corrige el contraste del título"

git add src/formulario.js
git commit -m "Agrega el formulario de contacto"

git log --oneline
# 9b1d2e4 Agrega el formulario de contacto
# a3f9c21 Corrige el contraste del título

git revert a3f9c21            # deshace ese cambio con un commit nuevo
git push -u origin main       # publica en GitHub`,
    exampleLanguage: "bash",
    slidesTitle: "Commits: guardar con intención",
    slides: [
      {
        title: "Tres zonas",
        diagram: {
          kind: "flujo",
          steps: ["Carpeta de trabajo", "git add", "Preparación", "git commit", "Historia"],
        },
      },
      {
        title: "¿Para qué preparar?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Editaste", items: ["Título corregido", "Formulario a medias"] },
            { title: "Guardas ahora", items: ["Solo el título"] },
          ],
        },
      },
      {
        title: "Mensajes que sirven en seis meses",
        diagram: {
          kind: "tabla",
          headers: ["Evita", "Escribe"],
          rows: [
            ["cambios", "Corrige el menú en celular"],
            ["arreglos varios", "Valida el correo antes de enviar"],
            ["ya funciona", "Evita el doble envío del formulario"],
          ],
        },
      },
      {
        title: "Leer antes de guardar",
        code: {
          language: "bash",
          source: `git diff            # sin preparar
git diff --staged   # lo que va a entrar`,
        },
      },
      {
        title: "¿Cómo deshago?",
        diagram: {
          kind: "tabla",
          headers: ["Situación", "Comando"],
          rows: [
            ["Preparé de más", "`git restore --staged archivo`"],
            ["Mensaje equivocado, sin publicar", "`git commit --amend`"],
            ["Ya está publicado", "`git revert <hash>`"],
          ],
        },
      },
      {
        title: "Cuidado, sin regreso",
        points: ["`git restore archivo` borra lo que no guardaste.", "`git reset --hard` también."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una idea por commit.",
          "Lee el diff siempre.",
          "Lo publicado se revierte, no se reescribe.",
        ],
      },
    ],
    activity: {
      title: "Una historia que se entienda",
      instructions: `En tu portafolio haz seis commits, cada uno con una sola idea: estructura, estilos, imagen, sección de proyectos, contacto y corrección.

- En uno, modifica dos archivos y guarda solo uno.
- Corrige el mensaje del último con \`--amend\` antes de publicar.
- Publica y luego revierte uno con \`git revert\`.
- Muestra tu \`git log --oneline\` a otra persona y pídele que cuente qué hiciste.

Entrega el historial y un párrafo sobre qué mensaje entendió peor y cómo lo mejorarías.`,
    },
    questions: [
      opcion(
        "¿Para qué sirve el área de preparación?",
        "Para elegir qué cambios entran en el próximo commit",
        ["Para publicar en internet", "Para borrar la historia", "Para crear ramas"],
        "Permite separar cambios que hiciste al mismo tiempo.",
      ),
      opcion(
        "Un commit ya publicado causó un error. ¿Qué usas?",
        "git revert",
        ["git reset --hard y forzar", "Borrar el repositorio", "git config"],
        "Deshace el cambio sin alterar la historia que otros ya tienen.",
      ),
      opcion(
        "¿Cuál es el mensaje más útil?",
        "Muestra un aviso cuando el correo es inválido",
        ["cambios", "commit 7", "asdf"],
        "Dice qué logra, sin abrir el código.",
      ),
      opcion(
        "¿Qué muestra `git diff --staged`?",
        "Los cambios preparados para el próximo commit",
        ["Todos los commits", "Los archivos ignorados", "Las ramas remotas"],
        "Es la última revisión antes de guardar.",
      ),
      vf(
        "`git restore archivo` puede hacer que pierdas cambios que no habías guardado.",
        true,
        "Reemplaza el archivo por la última versión registrada.",
      ),
    ],
    resources: [
      [
        "Pro Git: guardando cambios en el repositorio",
        "https://git-scm.com/book/es/v2/Fundamentos-de-Git-Guardando-cambios-en-el-Repositorio",
      ],
      [
        "Pro Git: deshacer cosas",
        "https://git-scm.com/book/es/v2/Fundamentos-de-Git-Deshacer-Cosas",
      ],
    ],
  }),

  Branches: clase({
    description: "Desarrollas cada cambio en su propia línea, sin dañar la versión que funciona.",
    durationMinutes: 30,
    objectives: [
      "Crear, cambiar y borrar ramas",
      "Nombrar ramas con claridad",
      "Mantener una rama al día",
    ],
    topics: ["Qué es una rama", "Comandos", "Nombres", "Guardado temporal"],
    concepts: [
      ["Rama", "Línea de trabajo independiente. Es una etiqueta que avanza con cada commit."],
      ["main", "Nombre habitual de la rama principal, la que debe funcionar siempre."],
      ["Rama de función", "Rama corta creada para un solo cambio."],
      ["stash", "Guardado temporal de cambios que todavía no quieres convertir en commit."],
    ],
    theory: `Quieres rediseñar el inicio, pero el sitio está en uso. Una rama te da una copia de trabajo de la historia donde puedes romper todo sin afectar a nadie.

## Qué es realmente

No se duplica la carpeta. Una rama es una etiqueta liviana que apunta a un commit y avanza cuando guardas. Crear una toma milisegundos, así que hazlo sin pensarlo mucho.

## Trabajar

\`git switch -c mejora/menu-movil\` crea una rama y te lleva a ella. \`git switch main\` regresa. Los archivos de tu carpeta cambian al instante: no se perdieron, están en la otra rama. En tutoriales antiguos verás \`git checkout\`, que hace lo mismo y otras cosas más.

Si tienes cambios sin guardar, Git puede impedir el cambio de rama. Haz un commit o usa \`git stash\` para apartarlos y \`git stash pop\` para recuperarlos.

## Nombres

Minúsculas, guiones y un prefijo: \`mejora/\`, \`error/\`, \`docs/\`. \`error/correo-invalido\` se entiende; \`rama-sofia-2\` no.

## Vida corta

Una rama de dos días se une fácil. Una de dos meses es una pesadilla, porque \`main\` siguió avanzando. Divide el trabajo grande y trae los cambios con frecuencia: \`git fetch\` descarga y \`git merge origin/main\` los incorpora.

## Limpiar

Después de unirla, \`git branch -d nombre\` la borra. La \`d\` minúscula es prudente: se niega si queda trabajo sin unir. La mayúscula no pregunta. La copia en GitHub se borra aparte.`,
    example: `git switch main
git pull                              # partir de lo último
git switch -c mejora/menu-movil       # crear y entrar

# ... editar ...
git add menu.css
git commit -m "Convierte el menú en desplegable en celular"

# llega una urgencia con cambios a medias
git stash
git switch main
git switch -c error/telefono-pie
git commit -am "Corrige el teléfono del pie"

# volver a lo anterior
git switch mejora/menu-movil
git stash pop

git branch                            # * marca dónde estás
git push -u origin mejora/menu-movil`,
    exampleLanguage: "bash",
    slidesTitle: "Ramas: probar sin miedo",
    slides: [
      {
        title: "Romper sin dañar",
        diagram: {
          kind: "flujo",
          steps: ["main funciona", "Crea una rama", "Experimenta", "Une solo lo bueno"],
        },
      },
      {
        title: "Una rama es una etiqueta",
        code: {
          language: "text",
          source: `main              A---B---C
                           \\
mejora/menu-movil           D---E`,
        },
        note: "No duplica la carpeta. Señala un commit.",
      },
      {
        title: "Cuatro comandos",
        diagram: {
          kind: "tabla",
          headers: ["Quiero", "Comando"],
          rows: [
            ["Crear y entrar", "`git switch -c nombre`"],
            ["Cambiar", "`git switch nombre`"],
            ["Ver", "`git branch`"],
            ["Borrar unida", "`git branch -d nombre`"],
          ],
        },
      },
      {
        title: "Nombres que se entienden",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["`mejora/menu-movil`", "`error/correo-invalido`"] },
            { title: "No", items: ["`rama2`", "`sofia-pruebas-final`"] },
          ],
        },
      },
      {
        title: "¿Qué tan difícil será unirla?",
        diagram: {
          kind: "barras",
          items: [
            { label: "2 días", value: 5 },
            { label: "2 semanas", value: 30 },
            { label: "2 meses", value: 100 },
          ],
          unit: "dificultad (ilustrativo)",
        },
      },
      {
        title: "Me interrumpieron",
        diagram: {
          kind: "flujo",
          steps: ["git stash", "Cambia de rama", "Resuelve", "Vuelve", "git stash pop"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una rama por cambio.",
          "Corta y al día con main.",
          "`-d` minúscula para borrar con cuidado.",
        ],
      },
    ],
    activity: {
      title: "Dos ideas en paralelo",
      instructions: `En tu portafolio crea dos ramas desde main: una con tema oscuro y otra con una sección nueva.

- Haz al menos dos commits en cada una.
- Cambia entre ramas con el editor abierto y describe qué ves en los archivos.
- Simula una urgencia: guarda con stash, corrige un dato en una tercera rama y regresa.
- Dibuja el gráfico de commits y compáralo con \`git log --oneline --graph --all\`.

Entrega la salida de ese comando y tu dibujo.`,
    },
    questions: [
      opcion(
        "¿Qué hace `git switch -c error/pie`?",
        "Crea la rama y te cambia a ella",
        ["Borra la rama", "Une la rama a main", "Copia la carpeta"],
        "La opción -c es de crear.",
      ),
      opcion(
        "Cambiaste de rama y un archivo desapareció. ¿Qué ocurrió probablemente?",
        "Existe en los commits de la otra rama",
        ["Git lo eliminó para siempre", "Se dañó el disco", "GitHub lo ocultó"],
        "La carpeta muestra el estado de la rama actual.",
      ),
      opcion(
        "¿Qué conviene en una rama que dura varios días?",
        "Traer con frecuencia los cambios de main",
        ["No mirar main hasta terminar", "Borrar main", "Cambiarle el nombre a diario"],
        "Así las diferencias se resuelven de a poco.",
      ),
      opcion(
        "Necesitas cambiar de rama con trabajo a medias que no quieres guardar aún. ¿Qué usas?",
        "git stash",
        ["git push", "git init", "git branch -D"],
        "Aparta los cambios y luego se recuperan con pop.",
      ),
      vf(
        "Crear una rama duplica todos los archivos del proyecto en el disco.",
        false,
        "Es solo una referencia a un commit.",
      ),
    ],
    resources: [
      [
        "Pro Git: ¿qué es una rama?",
        "https://git-scm.com/book/es/v2/Ramificaciones-en-Git-%C2%BFQu%C3%A9-es-una-rama%3F",
      ],
      [
        "Learn Git Branching: ejercicios visuales",
        "https://learngitbranching.js.org/?locale=es_ES",
      ],
    ],
  }),

  Merge: clase({
    description:
      "Integras ramas y resuelves conflictos con calma, entendiendo qué quiso cada persona.",
    durationMinutes: 35,
    objectives: [
      "Unir una rama a main",
      "Leer las marcas de un conflicto",
      "Resolver y comprobar el resultado",
    ],
    topics: ["Avance rápido y commit de unión", "Conflictos", "Resolución", "Merge y rebase"],
    concepts: [
      ["Merge", "Unión de la historia de dos ramas."],
      ["Avance rápido", "Unión en la que basta mover la etiqueta, porque main no cambió."],
      [
        "Conflicto",
        "Situación en la que dos ramas cambiaron las mismas líneas y Git te pide decidir.",
      ],
      ["Rebase", "Reubicar tus commits sobre la punta de otra rama, reescribiéndolos."],
    ],
    theory: `Tarde o temprano verás \`CONFLICT\` en rojo. No rompiste nada. Git encontró dos versiones de la misma línea y, con buen criterio, prefiere preguntarte.

## Unir

Te ubicas en la rama que **recibe** y nombras la que llega: \`git switch main\` y \`git merge mejora/menu\`.

- Si main no avanzó, Git solo mueve la etiqueta: **avance rápido**.
- Si ambas avanzaron, crea un **commit de unión** con dos padres.

Cambios en archivos distintos, o en zonas distintas del mismo, se unen solos.

## Leer un conflicto

Git deja marcas en el archivo. Entre \`<<<<<<<\` y \`=======\` está tu versión; entre \`=======\` y \`>>>>>>>\`, la que llega. Tu trabajo es dejar el archivo como **debe quedar**: una, la otra o una combinación. Después borras las tres marcas.

VS Code ofrece botones para aceptar una u otra, pero no siempre alguna de las dos es la correcta. Si no sabes por qué la otra persona hizo ese cambio, pregúntale.

## Terminar

\`git add\` marca el archivo como resuelto y \`git commit\` cierra la unión. Antes, ejecuta el proyecto: un archivo sin marcas puede seguir roto. ¿Te enredaste? \`git merge --abort\` regresa al inicio.

## ¿Y rebase?

\`git rebase main\` deja una historia recta, pero reescribe tus commits. Úsalo solo en ramas que nadie más tiene. En lo compartido, merge.

## Prevenir

Ramas cortas, archivos pequeños y el mismo formateador para todos evitan la mayoría.`,
    example: `git switch main
git merge mejora/titulo
# CONFLICT (content): Merge conflict in index.html

# index.html contiene ahora:
# <<<<<<< HEAD
# <h1>Aprende gratis en Cartagena</h1>
# =======
# <h1>Cursos de tecnología sin costo</h1>
# >>>>>>> mejora/titulo

# Se edita y queda la versión acordada:
# <h1>Cursos de tecnología gratis en Cartagena</h1>

git add index.html
git commit                 # cierra la unión

git merge --abort          # alternativa: cancelar y empezar otra vez`,
    exampleLanguage: "bash",
    slidesTitle: "Merge: unir y resolver conflictos",
    slides: [
      {
        title: "CONFLICT no es un error tuyo",
        diagram: {
          kind: "flujo",
          steps: ["Dos cambios en la misma línea", "Git pregunta", "Tú decides"],
        },
      },
      {
        title: "Quién recibe, quién llega",
        code: {
          language: "bash",
          source: `git switch main          # recibe
git merge mejora/menu    # llega`,
        },
      },
      {
        title: "Dos formas de unir",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Avance rápido", items: ["main no cambió", "Se mueve la etiqueta"] },
            { title: "Commit de unión", items: ["Ambas avanzaron", "Un commit con dos padres"] },
          ],
        },
      },
      {
        title: "Cómo leer las marcas",
        code: {
          language: "text",
          source: `<<<<<<< HEAD
lo que hay en tu rama
=======
lo que llega
>>>>>>> mejora/titulo`,
        },
      },
      {
        title: "Resolver en cinco pasos",
        diagram: {
          kind: "flujo",
          steps: ["Lee ambas", "Decide", "Borra marcas", "Ejecuta", "add y commit"],
        },
      },
      {
        title: "¿Merge o rebase?",
        diagram: {
          kind: "tabla",
          headers: ["Rama", "Usa"],
          rows: [
            ["Solo tuya, sin publicar", "Cualquiera"],
            ["Compartida", "Merge"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un conflicto es una pregunta.",
          "La respuesta puede combinar ambas.",
          "Prueba antes de cerrar.",
        ],
      },
    ],
    activity: {
      title: "Provoca y resuelve tres conflictos",
      instructions: `En un repositorio de práctica crea conflictos a propósito:

- Dos ramas cambian el mismo título.
- Una modifica un párrafo y la otra lo borra.
- Dos agregan enlaces distintos al mismo menú y ambos deben quedar.

Resuelve los tres, uno de ellos sin usar los botones del editor. En el segundo, cancela primero con \`--abort\` y vuelve a intentarlo. Entrega el historial con \`--graph\` y una frase por conflicto que explique tu decisión.`,
    },
    questions: [
      opcion(
        "Quieres llevar `mejora/menu` a main. ¿Desde dónde ejecutas merge?",
        "Desde main",
        ["Desde mejora/menu", "Desde GitHub Pages", "Da igual"],
        "La rama actual es la que recibe.",
      ),
      opcion(
        "¿Qué hay entre ======= y >>>>>>>?",
        "La versión de la rama que llega",
        ["Tu versión actual", "La versión correcta", "Un comentario de Git"],
        "La parte de arriba es la de tu rama actual.",
      ),
      opcion(
        "Te enredaste en medio de una unión. ¿Qué haces?",
        "git merge --abort",
        ["Borrar la carpeta", "git push --force", "Dejar las marcas"],
        "Vuelve al estado previo a la unión.",
      ),
      opcion(
        "Dos personas agregaron enlaces distintos al menú. ¿Cuál es la mejor resolución?",
        "Conservar ambos",
        ["Aceptar siempre la mía", "Aceptar siempre la otra", "Borrar el menú"],
        "La solución correcta puede ser una combinación.",
      ),
      vf(
        "Un archivo sin marcas de conflicto todavía puede tener errores.",
        true,
        "Por eso ejecutas el proyecto antes de cerrar la unión.",
      ),
    ],
    resources: [
      [
        "Pro Git: procedimientos básicos para ramificar y fusionar",
        "https://git-scm.com/book/es/v2/Ramificaciones-en-Git-Procedimientos-B%C3%A1sicos-para-Ramificar-y-Fusionar",
      ],
      [
        "GitHub: resolver un conflicto con la línea de comandos",
        "https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line",
      ],
    ],
  }),

  "Pull requests": clase({
    description:
      "Presentas tus cambios para que otra persona los revise y participas en revisiones respetuosas.",
    durationMinutes: 35,
    objectives: [
      "Abrir un pull request claro",
      "Revisar código con criterios",
      "Responder comentarios y unir",
    ],
    topics: ["Qué es un pull request", "Descripción", "Revisión", "Comprobaciones automáticas"],
    concepts: [
      ["Pull request", "Propuesta para unir una rama a otra, con espacio para conversar."],
      ["Revisión de código", "Lectura de los cambios por otra persona antes de unirlos."],
      ["Fork", "Copia de un repositorio en tu cuenta, para proponer cambios a proyectos ajenos."],
      ["Integración continua", "Pruebas que se ejecutan solas con cada cambio propuesto."],
    ],
    theory: `En un equipo casi nadie escribe directo en \`main\`. Se propone: "terminé esto, ¿lo miran?". Esa propuesta es un **pull request**, o PR.

## Abrir uno

Publicas la rama y GitHub te ofrece el botón. Escribe:

- **Título** que diga el resultado: "Permite recuperar la contraseña".
- **Qué y por qué**, en tres o cuatro líneas.
- **Cómo probarlo**, paso a paso.
- **Capturas** si cambió algo visible.
- \`Closes #12\` si resuelve una tarea: se cerrará sola al unir.

Si aún no está listo, créalo como **borrador**.

## Pequeño

Un cambio de 80 líneas recibe una revisión real. Uno de 2.000 recibe un "se ve bien". Si mezcla rediseño y corrección, sepáralo.

## Revisar

Busca en este orden: ¿resuelve el problema?, ¿falla en algún caso?, ¿es seguro?, ¿se entiende? Deja el estilo a las herramientas. Comenta sobre el código, no sobre la persona: "Si \`lista\` llega vacía, esta línea falla" en vez de "no pensaste en listas vacías". Pregunta cuando no sepas, y señala también lo que está bien.

## Recibir

Una observación no es un ataque. Responde todas: corregida, o por qué no. Los commits nuevos en la rama se agregan solos al PR.

## Unir

Las comprobaciones automáticas ejecutan pruebas en cada cambio. "Squash and merge" junta tus commits en uno. Luego borra la rama.

Para proyectos ajenos haces primero un **fork** y propones desde tu copia.`,
    example: `## Qué cambia
El formulario de inscripción ahora avisa si el correo ya está registrado.

## Por qué
Recibimos inscripciones repetidas. Cierra #12

## Cómo probarlo
1. Entra a /inscribirme
2. Usa \`ana@example.com\`, que ya existe en los datos de prueba
3. Debe aparecer: "Ese correo ya tiene una inscripción"

## Capturas
(antes y después, en celular y escritorio)

## Pendiente
No cambia el correo de bienvenida; va en otro PR.`,
    exampleLanguage: "markdown",
    slidesTitle: "Pull requests: proponer y revisar",
    slides: [
      {
        title: "El camino de un cambio",
        diagram: { kind: "flujo", steps: ["Rama", "Commits", "Pull request", "Revisión", "Unión"] },
      },
      {
        title: "Una descripción completa",
        points: [
          "Qué cambia y por qué.",
          "Cómo probarlo.",
          "Capturas si se ve.",
          "La tarea que cierra.",
        ],
      },
      {
        title: "Pequeño se revisa mejor",
        diagram: {
          kind: "barras",
          items: [
            { label: "80 líneas", value: 90 },
            { label: "400 líneas", value: 50 },
            { label: "2.000 líneas", value: 10 },
          ],
          unit: "% de atención (ilustrativo)",
        },
      },
      {
        title: "Comentar el código, no a la persona",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Hiere", items: ['"No pensaste en listas vacías"'] },
            {
              title: "Ayuda",
              items: ['"Si `lista` llega vacía, esta línea falla. ¿Agregamos un caso?"'],
            },
          ],
        },
      },
      {
        title: "Orden para revisar",
        diagram: {
          kind: "flujo",
          steps: ["¿Resuelve?", "¿Falla en algún caso?", "¿Es seguro?", "¿Se entiende?"],
        },
      },
      {
        title: "Las máquinas también revisan",
        diagram: {
          kind: "tabla",
          headers: ["Comprobación", "Pregunta"],
          rows: [
            ["Pruebas", "¿Sigue funcionando?"],
            ["Tipos y estilo", "¿Cumple las reglas?"],
            ["Vista previa", "¿Se ve bien?"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Un PR cuenta una historia corta.",
          "Pequeño y fácil de probar.",
          "Todas las observaciones se responden.",
        ],
      },
    ],
    activity: {
      title: "Propón y revisa",
      instructions: `Con un compañero, o con dos ramas propias si estudias solo:

- Abre un PR de menos de 150 líneas con la descripción completa.
- Recibe o escribe al menos tres comentarios: un posible error, una pregunta y algo positivo.
- Responde cada uno y sube una corrección.
- Une con squash y borra la rama.

Después lee un PR ya cerrado de un proyecto abierto y resume qué se discutió. Entrega ambos enlaces.`,
    },
    questions: [
      opcion(
        "¿Qué información ayuda más a quien revisa?",
        "Qué cambia, por qué y cómo probarlo",
        ["La hora en que empezaste", "Cuánto café tomaste", "Solo el nombre de la rama"],
        "Con eso puede comprobar el resultado sin adivinar.",
      ),
      opcion(
        "¿Cuál comentario de revisión es mejor?",
        '"Si precio es 0, este if no entra. ¿Es lo esperado?"',
        ['"Esto está horrible"', '"Mal"', '"Yo lo haría distinto"'],
        "Describe un caso concreto y abre conversación.",
      ),
      opcion(
        "Tu PR mezcla rediseño, corrección y actualización de librerías. ¿Qué conviene?",
        "Separarlo en varios",
        ["Unirlo rápido sin revisión", "Borrar la descripción", "Pedir que revisen solo una parte"],
        "Cada cambio se revisa y se revierte por separado.",
      ),
      opcion(
        "Quieres mejorar un proyecto ajeno sin permiso de escritura. ¿Qué haces?",
        "Un fork y un pull request desde él",
        ["Escribir en su main", "Descargarlo y enviarlo por correo", "Pedir su contraseña"],
        "El fork es tu copia; el dueño decide si acepta la propuesta.",
      ),
      vf(
        "Al subir más commits a la rama, el pull request se actualiza solo.",
        true,
        "No necesitas abrir otro para corregir.",
      ),
    ],
    resources: [
      [
        "GitHub: acerca de los pull requests",
        "https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests",
      ],
    ],
  }),

  "GitHub Pages": clase({
    description: "Publicas gratis una página estática y resuelves los tropiezos más comunes.",
    durationMinutes: 30,
    objectives: [
      "Publicar un sitio desde un repositorio",
      "Corregir rutas y archivos que no cargan",
      "Reconocer los límites de un sitio estático",
    ],
    topics: ["Sitio estático", "Publicación", "Rutas", "Límites"],
    concepts: [
      [
        "Sitio estático",
        "Página hecha de archivos listos, sin un programa que responda en el servidor.",
      ],
      ["Ruta relativa", "Dirección calculada desde el archivo actual, como `css/estilos.css`."],
      [
        "Flujo de GitHub Actions",
        "Pasos automáticos que se ejecutan en GitHub, por ejemplo para publicar.",
      ],
      ["Compilación", "Proceso que genera los archivos finales de un proyecto."],
    ],
    theory: `Un proyecto que solo vive en tu computador no se puede mostrar en una entrevista. GitHub Pages publica HTML, CSS y JavaScript desde tu repositorio, gratis en los públicos.

## Publicar

En el repositorio: **Settings**, **Pages**, elige "Deploy from a branch", la rama \`main\` y la carpeta raíz. En uno o dos minutos tendrás \`https://usuario.github.io/repositorio/\`. Si el repositorio se llama \`usuario.github.io\`, queda en la raíz. Cada publicación en \`main\` lo actualiza.

## Los tropiezos de siempre

- **404 en la portada**: el archivo debe llamarse \`index.html\`, en minúsculas y en la carpeta elegida.
- **Se ve sin estilos**: \`/css/estilos.css\` empieza en la raíz del dominio, pero tu sitio vive en \`/repositorio/\`. Usa \`css/estilos.css\` o \`./css/estilos.css\`.
- **Una imagen falta**: el servidor distingue mayúsculas. \`Foto.JPG\` y \`foto.jpg\` son archivos distintos, aunque en Windows funcionara.
- **No veo mi cambio**: espera un minuto y recarga sin caché con \`Ctrl + Shift + R\`.

## Proyectos con React

El navegador no entiende JSX: hay que compilar. Con Vite defines \`base: "/repositorio/"\` y publicas \`dist\` con un flujo de GitHub Actions.

## Lo que no hace

No ejecuta Node ni guarda en una base de datos. Un formulario necesita un servicio externo. Tampoco sirve para secretos: todo es público, incluso lo que "nadie enlaza". Revisa que no haya teléfonos ni documentos de otras personas.

Para una aplicación con servidor usarás Vercel o Render, más adelante.`,
    example: `usuario/mi-portafolio
├── index.html            ← obligatorio, en minúsculas
├── css/
│   └── estilos.css
└── img/
    └── foto.jpg

En index.html

  No:  <link rel="stylesheet" href="/css/estilos.css" />
       busca  usuario.github.io/css/estilos.css            → 404

  Sí:  <link rel="stylesheet" href="css/estilos.css" />
       busca  usuario.github.io/mi-portafolio/css/estilos.css

Vite (vite.config.js)

  export default defineConfig({ base: "/mi-portafolio/" });`,
    exampleLanguage: "text",
    slidesTitle: "GitHub Pages: tu sitio en línea",
    slides: [
      {
        title: "De tu carpeta al mundo",
        diagram: {
          kind: "flujo",
          steps: ["Commit en main", "git push", "GitHub Pages", "usuario.github.io/repositorio"],
        },
      },
      {
        title: "Encenderlo",
        points: ["Settings, Pages.", '"Deploy from a branch".', "Rama main, carpeta raíz."],
      },
      {
        title: "¿Por qué se ve sin estilos?",
        diagram: {
          kind: "tabla",
          headers: ["Escribes", "Busca en"],
          rows: [
            ["`/css/estilos.css`", "usuario.github.io/css"],
            ["`css/estilos.css`", "usuario.github.io/repositorio/css"],
          ],
        },
      },
      {
        title: "En mi computador sí funcionaba",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Windows", items: ["`Foto.JPG` = `foto.jpg`"] },
            { title: "Servidor", items: ["Son dos archivos distintos"] },
          ],
        },
      },
      {
        title: "Lista de revisión",
        points: [
          "`index.html` en minúsculas.",
          "Rutas sin barra inicial.",
          "Recarga sin caché.",
          "Consola sin errores.",
        ],
      },
      {
        title: "¿Pages me alcanza?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sí", items: ["Portafolio", "Página de evento", "Documentación"] },
            { title: "No", items: ["Login propio", "Base de datos", "Claves secretas"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Publica temprano, no al final.",
          "La mayoría de fallas son rutas.",
          "Todo lo publicado es público.",
        ],
      },
    ],
    activity: {
      title: "Publica tu portafolio",
      instructions: `Pon en línea tu portafolio con al menos dos páginas, estilos e imágenes.

- Provoca los tres errores típicos: ruta con barra inicial, mayúsculas distintas e \`index\` con otro nombre. Observa cada uno en la pestaña Red y corrígelo.
- Agrega el enlace al README y a la descripción del repositorio.
- Pide a alguien que lo abra en su celular con datos móviles.

Entrega la dirección y una tabla de error, síntoma y solución.`,
    },
    questions: [
      opcion(
        "Tu sitio está en usuario.github.io/tienda y no carga `/css/app.css`. ¿Qué corriges?",
        "Quitar la barra inicial: `css/app.css`",
        ["Cambiar de navegador", "Pagar un plan", "Renombrar index.html"],
        "Con la barra busca en la raíz del dominio, fuera de /tienda.",
      ),
      opcion(
        "¿Qué proyecto puede vivir completo en GitHub Pages?",
        "Un portafolio en HTML y CSS",
        ["Una API con Node", "Una base de datos MySQL", "Un servidor de correo"],
        "Solo entrega archivos estáticos.",
      ),
      opcion(
        "Una imagen se ve en Windows pero no en línea. ¿Qué revisas primero?",
        "Mayúsculas y minúsculas del nombre",
        ["El color del fondo", "La edad del navegador", "El número de commits"],
        "El servidor las distingue y Windows normalmente no.",
      ),
      opcion(
        "¿Qué necesita un proyecto de React con Vite para publicarse en una subcarpeta?",
        "Configurar base y publicar la compilación",
        ["Subir solo el JSX", "Cambiar React por jQuery", "Una clave secreta"],
        "El navegador recibe el resultado compilado, con rutas ajustadas.",
      ),
      vf(
        "Un archivo sin enlaces en un sitio de Pages es privado.",
        false,
        "Cualquiera con la dirección, o que mire el repositorio, puede abrirlo.",
      ),
    ],
    resources: [
      [
        "GitHub: crear un sitio de GitHub Pages",
        "https://docs.github.com/es/pages/getting-started-with-github-pages/creating-a-github-pages-site",
      ],
    ],
  }),

  "Trabajo colaborativo": clase({
    description:
      "Organizas tareas, acuerdos y revisiones para que varias personas avancen sin estorbarse.",
    durationMinutes: 35,
    objectives: [
      "Dividir un proyecto en issues claros",
      "Acordar un flujo de trabajo",
      "Proteger la rama principal",
    ],
    topics: ["Issues", "Flujo de equipo", "Protección de main", "Comunicación"],
    concepts: [
      ["Issue", "Tarea, error o idea registrada en GitHub, con conversación y responsable."],
      ["GitHub Flow", "Flujo simple: rama corta, pull request, revisión y unión a main."],
      ["Regla de rama", "Condición que GitHub exige antes de aceptar cambios en una rama."],
      ["Tablero", "Vista de tareas por estado, como pendiente, en curso y hecho."],
    ],
    theory: `Tres personas, un proyecto y un viernes de entrega. Lo que suele fallar no es el código: es que dos hicieron lo mismo y nadie hizo el formulario.

## Tareas que se entienden

Un buen **issue** dice qué se necesita, para quién y cuándo está listo. "Hacer login" es enorme. "Mostrar un mensaje si la contraseña es incorrecta" se termina en una tarde. Agrega criterios de aceptación en una lista y un responsable, uno solo.

Para un error: qué hiciste, qué esperabas, qué ocurrió y en qué navegador.

## Un flujo acordado

**GitHub Flow** alcanza para la mayoría: \`main\` siempre funciona; cada tarea tiene una rama corta; todo entra por pull request con al menos una revisión; se une y se borra la rama.

Escribe las reglas en \`CONTRIBUTING.md\`: cómo ejecutar el proyecto, nombres de ramas y qué revisar. Lo que no está escrito se discute cada semana.

## Proteger main

En **Settings**, con reglas de rama, exige pull request, una aprobación y comprobaciones en verde. No es desconfianza: evita el accidente de un viernes a las seis. Algunas opciones en repositorios privados dependen del plan.

## Dar acceso

Invita con el permiso mínimo. No compartan una cuenta: se pierde saber quién hizo qué. Activen la verificación en dos pasos y retiren a quien ya no participa.

## Hablar

Avisa temprano si te bloqueaste. Diez minutos al día alcanzan: qué hice, qué haré, qué me frena. Y dejen las decisiones por escrito en el issue, no en un chat que nadie encontrará.`,
    example: `**Título:** Avisar cuando la contraseña es incorrecta

**Para quién:** estudiante que intenta entrar al campus

**Listo cuando**
- [ ] Aparece "Correo o contraseña incorrectos" junto al formulario
- [ ] No dice cuál de los dos falló
- [ ] El correo escrito se conserva
- [ ] Un lector de pantalla anuncia el mensaje

**No incluye:** recuperar la contraseña (ver #18)

**Responsable:** @usuario   **Etiquetas:** campus, error`,
    exampleLanguage: "markdown",
    slidesTitle: "Trabajar en equipo con GitHub",
    slides: [
      {
        title: "El problema rara vez es el código",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin organizar", items: ["Dos hacen lo mismo", "Nadie hace el formulario"] },
            { title: "Organizado", items: ["Una tarea, un responsable", "Todos ven el estado"] },
          ],
        },
      },
      {
        title: "Del tamaño correcto",
        diagram: {
          kind: "tabla",
          headers: ["Demasiado grande", "Del tamaño justo"],
          rows: [
            ["Hacer login", "Avisar si la contraseña es incorrecta"],
            ["Mejorar el diseño", "Ajustar el menú a 360 px"],
          ],
        },
      },
      {
        title: "GitHub Flow",
        diagram: {
          kind: "flujo",
          steps: ["Issue", "Rama corta", "Pull request", "Revisión", "main"],
        },
      },
      {
        title: "El tablero",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Pendiente", items: ["Recuperar contraseña", "Pie de página"] },
            { title: "En curso", items: ["Mensaje de error (Ana)"] },
            { title: "Hecho", items: ["Menú móvil (Luis)"] },
          ],
        },
      },
      {
        title: "main con cinturón de seguridad",
        points: ["Solo por pull request.", "Al menos una aprobación.", "Pruebas en verde."],
      },
      {
        title: "Reportar un error que se pueda arreglar",
        diagram: {
          kind: "flujo",
          steps: ["Qué hice", "Qué esperaba", "Qué ocurrió", "En qué navegador"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Tareas pequeñas con criterio de listo.",
          "Reglas escritas y main protegida.",
          "Decisiones donde todos las encuentren.",
        ],
      },
    ],
    activity: {
      title: "Organiza un proyecto de equipo",
      instructions: `Entre dos a cuatro personas, planeen una página para un evento de su barrio.

- Escriban ocho issues con criterios de aceptación y un responsable.
- Creen un tablero y un \`CONTRIBUTING.md\` de media página.
- Protejan main y completen tres issues con pull request y revisión.
- Resuelvan al menos un conflicto.

Cierren con una reunión de veinte minutos: qué funcionó, qué cambiarían y un acuerdo nuevo. Si estudias solo, cumple dos roles y anota qué fue artificial.`,
    },
    questions: [
      opcion(
        "¿Cuál issue está mejor planteado?",
        "Mostrar un aviso si el correo tiene formato inválido",
        ["Hacer la página", "Arreglar cosas", "Mejorar todo el sitio"],
        "Tiene un resultado concreto y se puede comprobar.",
      ),
      opcion(
        "¿Qué logra exigir pull request en main?",
        "Que ningún cambio entre sin pasar por revisión",
        [
          "Que nadie pueda ver el código",
          "Que el sitio cargue más rápido",
          "Que no existan conflictos",
        ],
        "Evita publicaciones directas por accidente.",
      ),
      opcion(
        "¿Cuántos responsables conviene por tarea?",
        "Uno",
        ["Todo el equipo", "Ninguno", "Al menos cinco"],
        "Otros pueden ayudar, pero alguien responde por terminarla.",
      ),
      opcion(
        "¿Por qué no compartir una sola cuenta de GitHub?",
        "Se pierde quién hizo cada cambio y es menos seguro",
        ["Porque GitHub cobra el doble", "Porque impide usar ramas", "Porque borra los issues"],
        "Cada persona usa su cuenta con el permiso mínimo.",
      ),
      vf(
        "En GitHub Flow, main puede quedar dañada mientras las ramas funcionen.",
        false,
        "main debe poder publicarse en cualquier momento.",
      ),
    ],
    resources: [
      ["GitHub: GitHub Flow", "https://docs.github.com/es/get-started/using-github/github-flow"],
      [
        "GitHub: acerca de los issues",
        "https://docs.github.com/es/issues/tracking-your-work-with-issues/learning-about-issues/about-issues",
      ],
    ],
  }),
};

export default content;
