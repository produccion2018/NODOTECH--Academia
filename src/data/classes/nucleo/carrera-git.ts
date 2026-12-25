import type { ClassCores } from "../complete";

const cores: ClassCores = {
  Repositorios: {
    what: [
      "¿Qué es un repositorio?",
      "Es una carpeta que recuerda cada cambio de tu proyecto, quién lo hizo y cuándo.",
    ],
    how: [
      "¿Cómo se crea?",
      "Ejecuta `git init`",
      "Agrega `.gitignore` y README",
      "Crea el repositorio en GitHub",
      "Conéctalo y sube",
    ],
    why: [
      "¿Por qué no copiar la carpeta?",
      "Porque con diez copias no sabes qué cambió entre una y otra. Git te lo muestra línea por línea.",
    ],
  },
  Commits: {
    what: [
      "¿Qué es un commit?",
      "Es una foto del proyecto en un momento, con un mensaje que explica el cambio.",
    ],
    how: [
      "¿Cómo se hace?",
      "Mira los cambios con `git status`",
      "Elige con `git add`",
      "Guarda con `git commit`",
      "Revisa con `git log`",
    ],
    why: [
      "¿Por qué hacerlos pequeños?",
      "Porque si algo se daña, deshaces un cambio y no el trabajo de una semana.",
    ],
  },
  Branches: {
    what: [
      "¿Qué es una rama?",
      "Es una línea de trabajo aparte donde cambias cosas sin tocar la versión principal.",
    ],
    how: [
      "¿Cómo se usa?",
      "Créala con `git switch -c`",
      "Ponle un nombre que diga la tarea",
      "Haz tus commits",
      "Vuelve a `main` cuando termines",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque puedes probar una idea, y si no funciona la borras sin que nadie lo note.",
    ],
  },
  Merge: {
    what: ["¿Qué es un merge?", "Es unir los cambios de una rama con los de otra."],
    how: [
      "¿Cómo se resuelve un conflicto?",
      "Abre el archivo marcado",
      "Lee las dos versiones",
      "Deja la correcta y borra las marcas",
      "Prueba y haz el commit",
    ],
    why: [
      "¿Por qué aparece un conflicto?",
      "Porque dos personas cambiaron la misma línea, y Git prefiere preguntarte antes que elegir por ti.",
    ],
  },
  "Pull requests": {
    what: [
      "¿Qué es un pull request?",
      "Es pedir que tus cambios entren a la rama principal, para que alguien los revise antes.",
    ],
    how: [
      "¿Cómo se hace uno bueno?",
      "Sube tu rama",
      "Explica qué cambia y cómo probarlo",
      "Mantenlo pequeño",
      "Responde los comentarios",
    ],
    why: [
      "¿Por qué se usa aunque confíes en ti?",
      "Porque otra persona ve lo que tú ya no ves, y queda escrito por qué se hizo el cambio.",
    ],
  },
  "GitHub Pages": {
    what: [
      "¿Qué es GitHub Pages?",
      "Es un servicio gratuito que publica un sitio estático desde tu repositorio.",
    ],
    how: [
      "¿Cómo se publica?",
      "Deja `index.html` en la raíz",
      "Abre Settings y Pages",
      "Elige la rama",
      "Revisa las rutas de imágenes",
    ],
    why: [
      "¿Por qué no sirve para todo?",
      "Porque entrega archivos tal cual. Si necesitas base de datos o ingreso, hace falta un servidor.",
    ],
  },
  "Trabajo colaborativo": {
    what: [
      "¿Cómo trabaja un equipo en un repositorio?",
      "Cada tarea tiene un issue, una rama y un pull request, y nadie sube directo a `main`.",
    ],
    how: [
      "¿Cómo se organiza una tarea?",
      "Escribe el issue",
      "Crea la rama desde `main`",
      "Pide revisión",
      "Une y cierra el issue",
    ],
    why: [
      "¿Por qué tantos pasos?",
      "Porque así nadie pisa el trabajo de otro, y cualquiera sabe en qué va cada cosa sin preguntar.",
    ],
  },
};

export default cores;
