import type { CourseGuides } from "../complete";

const guides: CourseGuides = {
  "Pensar en componentes": {
    opening:
      "Abre la aplicación que más usas y entrecierra los ojos. Dejas de ver letras y empiezas a ver bloques que se repiten. Eso que acabas de hacer es pensar en componentes.",
    demo: [
      [
        "Pantalla de una app de domicilios",
        "Encierro la tarjeta de restaurante y la cuento: aparece nueve veces. Luego la calificación, el botón y la barra. Le pongo nombre a cada pieza.",
      ],
      [
        "Versión estática con tres restaurantes",
        "Primero todo quieto, con datos escritos a mano. Pruebo con cero y con treinta antes de agregar un solo clic.",
      ],
    ],
    realCase:
      "Un taller de muebles no fabrica cada clóset desde un tronco. Tiene puertas, cajones y repisas con medidas conocidas, y arma muchos muebles con las mismas piezas.",
    closing:
      "Nombra las piezas, dibuja el árbol y construye primero la versión quieta. Lo interactivo llega después y cae en su lugar.",
    mistakes: [
      [
        "Separar cada etiqueta en un componente",
        "Separa cuando se repite, crece demasiado o cambia por otra razón",
      ],
      ["Un componente con quince props de sí o no", "Divide o usa children para recibir contenido"],
      ["Empezar por los clics", "Construye primero la versión estática con datos de ejemplo"],
    ],
    practices: [
      "Nombra por función: TarjetaRestaurante, no CajaAzul",
      "Prueba con cero, dos y treinta elementos",
      "Escribe los datos de ejemplo en un archivo aparte",
    ],
    activity: {
      objective: "Analizar una pantalla real y construir una parte con piezas reutilizables.",
      minutes: 80,
      resources: [
        "Captura de una aplicación",
        "Papel o una herramienta de dibujo",
        "Tu proyecto de React",
      ],
      criteria: [
        "Hay al menos ocho componentes con nombre",
        "El árbol marca cuáles se repiten",
        "La sección se ve bien con cero, dos y treinta elementos",
      ],
      deliverable: "Dibujo del árbol, código de la sección y el caso que decidiste no separar.",
      feedback:
        "El caso que no separaste es lo más interesante de tu entrega. Si tu razón menciona repetición o tamaño, vas por buen camino.",
    },
    review: [
      [
        "¿Qué es el árbol de componentes?",
        "El dibujo de qué componente contiene a cuáles",
        "La lista de archivos de npm",
        "El historial de Git",
        "Un tipo de estado",
      ],
      [
        "¿Qué señal indica que un componente hace demasiado?",
        'Necesitas una "y" para explicar cuál es su trabajo',
        "Tiene un título",
        "Usa props",
        "Está en su propio archivo",
      ],
      {
        open: "¿Por qué empezar por una versión sin interacción?",
        expected:
          "Permite resolver primero la estructura y los datos, y agregar el estado cuando ya se sabe dónde va.",
      },
    ],
    reviewMode: "sin-ia",
  },
  Hooks: {
    opening:
      "Copiaste el mismo bloque de useState y useEffect en cuatro componentes. El día que haya un error, lo vas a corregir en tres. Hoy creas tu propio Hook y lo corriges una vez.",
    demo: [
      [
        "useRef para enfocar un campo",
        "Oprimo el botón y el cursor salta al buscador. No hubo un nuevo dibujo, porque la referencia no es estado.",
      ],
      [
        "Lógica de conexión convertida en useEnLinea",
        "Muevo el efecto a una función que empieza por use. Dos componentes la llaman y cada uno tiene su propia copia.",
      ],
    ],
    realCase:
      "Una receta escrita se puede cocinar en dos casas a la vez. Las dos usan la misma receta, pero cada una tiene su olla. Así funciona un Hook propio.",
    closing:
      "Hooks arriba y siempre en el mismo orden. useRef recuerda sin dibujar, useContext comparte, y tus propios Hooks guardan lógica con nombre.",
    mistakes: [
      [
        "Llamar un Hook dentro de un if o un ciclo",
        "Llámalo siempre arriba y pon la condición adentro",
      ],
      ["Usar useRef para algo que se ve en pantalla", "Si se muestra, es estado"],
      [
        "Meter todo en un contexto global",
        "Resérvalo para lo que muchos componentes lejanos necesitan",
      ],
    ],
    practices: [
      "Activa las reglas de Hooks en ESLint",
      "Limpia los eventos que agregas",
      "Nombra el Hook por lo que entrega: useEnLinea",
    ],
    activity: {
      objective: "Extraer lógica repetida a Hooks propios que respeten las reglas.",
      minutes: 75,
      resources: ["Tu proyecto de React", "ESLint con las reglas de Hooks"],
      criteria: [
        "Los dos Hooks se usan en dos componentes distintos",
        "Los eventos se quitan al desmontar",
        "Explicas el aviso que apareció al romper una regla",
      ],
      deliverable: "Código de los dos Hooks, dónde se usan y el aviso copiado.",
      feedback:
        "Para comprobar la limpieza, quita y vuelve a mostrar el componente varias veces. Si el aviso de conexión se repite, quedaron eventos sueltos.",
    },
    review: [
      [
        "¿Cómo debe empezar el nombre de un Hook propio?",
        "Por use",
        "Por hook",
        "Por get",
        "Por una mayúscula",
      ],
      [
        "¿Qué diferencia a useRef de useState?",
        "Cambiar una referencia no vuelve a dibujar el componente",
        "useRef solo guarda números",
        "useState no guarda objetos",
        "No hay diferencia",
      ],
      {
        open: "¿Por qué los Hooks deben llamarse siempre en el mismo orden?",
        expected: "Porque React los identifica por su posición; si cambia, mezcla los valores.",
      },
    ],
    reviewMode: "sin-ia",
  },
  "Arquitectura de componentes": {
    opening:
      "El proyecto tenía cuatro archivos y todo era fácil. Ahora tiene sesenta y para cambiar un filtro abres siete. No te falta talento: te falta decidir dónde vive cada cosa.",
    demo: [
      [
        "Inventario de estados en una tabla",
        "Escribo cada dato, quién lo lee y quién lo cambia. Dos se pueden calcular: los borro. Uno se quiere compartir: va a la dirección.",
      ],
      [
        "Carpetas por función",
        "Muevo lo de cursos junto: componente, llamadas y pruebas. Para cambiar cursos abro una sola carpeta.",
      ],
    ],
    realCase:
      "En una cocina ordenada los platos están cerca del comedor y las ollas cerca de la estufa. Nadie guarda todo lo metálico junto solo porque es metal.",
    closing:
      "Cada dato en un solo lugar, lo más cerca posible de quien lo usa, y los archivos que cambian juntos, juntos.",
    summary: [
      "El estado vive en el componente más cercano a quienes lo usan.",
      "Un componente se separa cuando hace dos trabajos distintos.",
      "Las carpetas agrupan lo que cambia junto.",
    ],
    mistakes: [
      ["Subir todo el estado a App", "Déjalo en el ancestro común más cercano"],
      ["Guardar copias del mismo dato", "Una fuente y lo demás calculado"],
      ["Crear capas y carpetas vacías por si acaso", "Agrega estructura cuando el dolor aparezca"],
    ],
    practices: [
      "Separa las llamadas a la API de lo que se dibuja",
      "Agrupa por función del negocio",
      "Reorganiza en pasos pequeños y prueba después de cada uno",
    ],
    activity: {
      objective: "Mejorar la estructura de una aplicación sin cambiar lo que hace.",
      minutes: 90,
      resources: ["Una aplicación tuya de React", "Git, para poder comparar"],
      criteria: [
        "El inventario cubre todos los estados",
        "Eliminaste al menos uno calculable",
        "El filtro sobrevive al recargar",
        "La pantalla funciona igual que antes",
      ],
      deliverable: "Árbol antes y después, inventario y la decisión de la que dudaste.",
      feedback:
        "Una buena reorganización no se nota en la pantalla. Si algo cambió para la persona, sepáralo en otro commit.",
    },
    review: [
      [
        "¿Qué es subir el estado?",
        "Llevarlo al padre común para que varios componentes lo usen",
        "Publicarlo en internet",
        "Guardarlo en Git",
        "Convertirlo en número",
      ],
      [
        "Un dato solo lo usa un componente. ¿Dónde lo dejas?",
        "En ese componente",
        "En un contexto global",
        "En App",
        "En la URL",
      ],
      {
        open: "¿Qué ventaja tiene agrupar carpetas por función del negocio?",
        expected: "Lo que cambia junto está junto, así un cambio toca pocos lugares.",
      },
    ],
    reviewMode: "sin-ia",
  },
};

export default guides;
