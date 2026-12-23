// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-git.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  Repositorios: {
    src: "/material/carrera-git/repositorios.svg",
    title: "Tu copia y la compartida",
    note: "Git trabaja en tu equipo. GitHub guarda la copia que todos comparten.",
    alt: "Esquema de conexiones. Tu repositorio local lleva a GitHub: el remoto origin (git push). GitHub: el remoto origin lleva a El de tu compañera (git pull)",
  },
  Commits: {
    src: "/material/carrera-git/commits.svg",
    title: "Tres lugares para un cambio",
    note: "El área de preparación te deja elegir qué entra en cada commit.",
    alt: "Esquema de conexiones. Carpeta: editaste 3 archivos lleva a Preparación: eliges 2 (git add). Preparación: eliges 2 lleva a Historial: commit a1b2c3 (git commit)",
  },
  Branches: {
    src: "/material/carrera-git/branches.svg",
    title: "La rama parte de un punto de main",
    note: "Guarda con stash lo que no quieres confirmar todavía y cámbiate de rama tranquilo.",
    alt: "Árbol, Historial con una rama. a1 Página inicial. b2 Menú de cursos: De aquí sale la rama. c3 formulario: campos: Rama formulario. d4 formulario: errores. e5 Corrige un precio: main siguió por su lado",
  },
  Merge: {
    src: "/material/carrera-git/merge.svg",
    title: "Cómo se lee un conflicto",
    note: "Un conflicto no es un daño. Git te pregunta porque dos personas tocaron la misma línea.",
    alt: "Código comentado, index.html en conflicto. <<<<<<< HEAD: Lo que hay en tu rama. <h1>Cursos gratis</h1>. =======: La separación. <h1>Cursos en línea</h1>. >>>>>>> formulario: Lo que llega de la otra. <!-- Elige, borra las 3 marcas, haz commit -->",
  },
  "Pull requests": {
    src: "/material/carrera-git/pull-requests.svg",
    title: "Qué mira quien revisa",
    note: "Uno pequeño se revisa en minutos. Uno de cuarenta archivos se aprueba sin leer.",
    alt: "Pantalla comentada, Pull request. Agrega el formulario de contacto. Qué cambia y cómo probarlo, con una captura.: Descripción: ahorra preguntas. Pruebas automáticas: Integración continua. formulario.js, línea 12: ¿y si llega vacío?: Revisión sobre el código. Unir: Solo cuando alguien aprobó",
  },
  "GitHub Pages": {
    src: "/material/carrera-git/github-pages.svg",
    title: "Por qué se rompen las imágenes al publicar",
    note: "En GitHub Pages el sitio vive dentro de una carpeta con el nombre del repositorio.",
    alt: 'Dos versiones lado a lado, Ruta absoluta, Ruta relativa. src="/img/logo.png". busca en ana.github.io/img/. 404: no está ahí. src="img/logo.png". busca en ana.github.io/mi-sitio/img/. Se ve el logo',
  },
  "Trabajo colaborativo": {
    src: "/material/carrera-git/trabajo-colaborativo.svg",
    title: "Una tarea, un issue, una persona",
    note: "La regla de rama impide subir directo a main sin revisión.",
    alt: "Hoja de cálculo, Tablero del equipo. Por hacer, En curso, En revisión, Hecho. #14 Pie de página, #12 Formulario (Luz), #11 Menú (Iván), #9 Inicio. #15 Mapa, , , #10 Colores. El #12 tiene rama propia: 12-formulario. «Closes #12» en el pull request cierra el issue al unir.",
  },
};

export default imagenes;
