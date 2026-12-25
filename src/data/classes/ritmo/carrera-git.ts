import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  Repositorios: {
    uses: [
      ["Un álbum con fechas", "Puedes volver a ver cómo estaba todo hace un mes."],
      ["Un cuaderno con copia en la nube", "Trabajas en uno y guardas en la otra."],
      ["La etiqueta de una caja", "El README dice qué hay adentro sin abrirla."],
    ],
    think: [
      [
        "Creaste un commit y tu compañera no lo ve en GitHub. ¿Qué falta?",
        "Enviarlo con `git push`. El commit quedó en tu computador.",
      ],
      [
        "¿Qué lee primero alguien que llega a tu repositorio?",
        "El README. Cuéntale qué hace el proyecto, cómo se ejecuta y a quién preguntarle.",
      ],
    ],
  },
  Commits: {
    uses: [
      ["Puntos de guardado", "En un juego, guardas antes de la parte difícil."],
      ["Empacar una caja", "Escoges qué entra, la cierras y le pones un letrero."],
      ["El diario de una obra", "Cada renglón dice qué se hizo y por qué."],
    ],
    think: [
      [
        "Cambiaste tres archivos y corriste esto. ¿Cuántos entran al commit?",
        "Uno. Solo entra lo que agregaste con `git add`. Los otros dos siguen pendientes.",
        'git add menu.html\ngit commit -m "Agregar precios al menú"',
      ],
      [
        "Un commit que ya compartiste tiene un error. ¿Lo borras del historial?",
        "No. Usa `git revert`, que crea otro commit con lo contrario. Así nadie pierde su trabajo.",
      ],
    ],
  },
  Branches: {
    uses: [
      ["Un camino de prueba", "Exploras y, si no sirve, vuelves a la vía principal."],
      ["Una fotocopia para rayar", "El documento original queda a salvo."],
      ["Poner el libro boca abajo", "Dejas a un lado lo que hacías y vuelves después."],
    ],
    think: [
      [
        "¿En qué rama quedas después de este comando?",
        "En `menu-movil`. La opción `-c` la crea y te pasa a ella de una vez.",
        "git switch -c menu-movil",
      ],
      [
        "Te piden un arreglo urgente y tienes cambios a medias. ¿Qué haces?",
        "Guárdalos con `git stash`, cambia de rama y arregla. Al volver, los recuperas con `git stash pop`.",
      ],
    ],
  },
  Merge: {
    uses: [
      ["Dos ríos", "Vienen de lugares distintos y siguen por un solo cauce."],
      ["Dos recetas de la misma torta", "Si no coinciden en el azúcar, alguien decide."],
      ["Un documento entre dos", "Cada quien corrigió la misma frase de otra manera."],
    ],
    think: [
      [
        "¿Qué significa lo que está debajo de `=======`?",
        "Es la versión que llega de la otra rama. Lo de arriba es lo tuyo. Deja lo correcto y borra las marcas.",
        "<<<<<<< HEAD\nPrecio: 5000\n=======\nPrecio: 6000\n>>>>>>> precios-nuevos",
      ],
      [
        "Un conflicto, ¿quiere decir que alguien hizo algo mal?",
        "No. Dos personas cambiaron las mismas líneas y Git pide que alguien decida. Conversen antes de escoger.",
      ],
    ],
  },
  "Pull requests": {
    uses: [
      ["Mostrar el borrador", "Alguien lo lee antes de mandarlo a imprimir."],
      ["El control de una fábrica", "Las pruebas revisan cada pieza antes de salir."],
      ["Probar la comida", "Otra persona nota la sal que tú ya no sientes."],
    ],
    think: [
      [
        "Tu pull request cambia 60 archivos. ¿Qué te van a pedir?",
        "Que lo dividas. Nadie revisa bien algo tan grande, y ahí es donde se escapan los errores.",
      ],
      [
        "«Esto está mal». ¿Cómo mejorarías ese comentario?",
        "Di qué pasa y propón algo: «Si la lista llega vacía, esto falla. ¿Agregamos una condición?».",
      ],
    ],
  },
  "GitHub Pages": {
    uses: [
      ["Una vitrina", "Muestra lo que pones; no atiende pedidos."],
      ["Un afiche en la calle", "Lo ve cualquiera que pase."],
      ["Una dirección con apartamento", "El nombre del proyecto va después de la barra."],
    ],
    think: [
      [
        "En tu equipo se ven las imágenes y publicado no. ¿Qué revisas?",
        "Las rutas. Si empiezan con `/`, buscan en la raíz del dominio, y tu sitio está en una carpeta.",
      ],
      [
        "¿Puedes guardar ahí el registro de usuarios de una tienda?",
        "No. Solo entrega archivos fijos: no tiene base de datos ni programa que los reciba.",
      ],
    ],
  },
  "Trabajo colaborativo": {
    uses: [
      ["Un tablero en la cocina", "Se ve quién hace qué, sin preguntar."],
      ["Una mudanza", "Si dos cargan la misma caja, nadie lleva la otra."],
      ["La puerta con dos llaves", "Para entrar a producción hacen falta dos personas."],
    ],
    think: [
      [
        "Dos personas hicieron la misma tarea. ¿Qué faltó?",
        "Asignarla. Una issue con un solo responsable evita el trabajo doble.",
      ],
      [
        "¿Por qué nadie debería subir cambios directo a `main`, ni quien más sabe?",
        "Porque ahí está lo que funciona. La revisión protege a todos, también a quien tiene experiencia y prisa.",
      ],
    ],
  },
};

export default rhythms;
