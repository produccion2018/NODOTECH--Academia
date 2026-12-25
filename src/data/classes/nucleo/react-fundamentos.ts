import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Por qué React y cómo crear un proyecto": {
    what: [
      "¿Qué es React?",
      "Es una biblioteca de JavaScript para construir interfaces: describes cómo se ve la pantalla según los datos y ella la actualiza.",
    ],
    how: [
      "¿Cómo se crea un proyecto?",
      "Instala Node.js",
      "Crea el proyecto con Vite",
      "Ejecuta `npm install` y `npm run dev`",
      "Abre `src` y cambia un texto",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque en una pantalla que cambia mucho dejas de tocar elementos a mano. En una página fija no lo necesitas.",
    ],
  },
  "JSX: HTML dentro de JavaScript": {
    what: [
      "¿Qué es JSX?",
      "Es una forma de escribir la interfaz dentro de JavaScript con etiquetas parecidas a HTML.",
    ],
    how: [
      "¿Cómo se escribe?",
      "Devuelve un solo elemento o un fragmento",
      "Mete valores entre llaves",
      "Usa `className` y `htmlFor`",
      "Cierra todas las etiquetas",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque la estructura y los datos que la llenan quedan juntos, y ves de una vez qué va a mostrar el componente.",
    ],
  },
  "Componentes y props": {
    what: [
      "¿Qué es un componente?",
      "Es una función que recibe datos y devuelve un pedazo de interfaz que puedes repetir.",
    ],
    how: [
      "¿Cómo se crea?",
      "Escribe una función con mayúscula inicial",
      "Devuelve JSX",
      "Recibe los datos en `props`",
      "Expórtala y úsala como etiqueta",
    ],
    why: [
      "¿Por qué se usan props?",
      "Porque el mismo componente sirve para diez productos distintos: cambian los datos, no el código.",
    ],
  },
  "useState: datos que cambian": {
    what: [
      "¿Qué es el estado?",
      "Es la memoria de un componente: datos que pueden cambiar y que, al cambiar, vuelven a dibujar la pantalla.",
    ],
    how: [
      "¿Cómo se usa useState?",
      "Declara `[valor, setValor]`",
      "Dale un valor inicial",
      "Cámbialo solo con `setValor`",
      "Copia el objeto o array antes de modificar",
    ],
    why: [
      "¿Por qué no basta una variable normal?",
      "Porque React no se entera cuando una variable cambia. Con el estado sabe que debe actualizar lo que ves.",
    ],
  },
  "Eventos y formularios controlados": {
    what: [
      "¿Qué es un formulario controlado?",
      "Es un formulario cuyos campos muestran siempre lo que guarda el estado del componente.",
    ],
    how: [
      "¿Cómo se controla un campo?",
      "Guarda su valor en el estado",
      "Pásalo en `value`",
      "Actualízalo en `onChange`",
      "Valida y envía en `onSubmit`",
    ],
    why: [
      "¿Por qué se hace así?",
      "Porque tienes el dato en todo momento: puedes validar, desactivar el botón o limpiar el campo sin leer la página.",
    ],
  },
  "Listas y claves": {
    what: [
      "¿Qué es una key?",
      "Es un identificador que le das a cada elemento de una lista para que React sepa cuál es cuál.",
    ],
    how: [
      "¿Cómo se muestra una lista?",
      "Recorre los datos con `map`",
      "Devuelve un elemento por dato",
      "Ponle `key` con el id",
      "Prevé la lista vacía",
    ],
    why: [
      "¿Por qué no usar la posición?",
      "Porque al borrar u ordenar cambian las posiciones, y React puede dejar el texto de un elemento en otro.",
    ],
  },
  "useEffect y consumo de una API": {
    what: [
      "¿Qué es un efecto?",
      "Es código que se ejecuta después de dibujar, para conectarse con algo de afuera, como una API.",
    ],
    how: [
      "¿Cómo se piden datos?",
      "Llama a `fetch` dentro de `useEffect`",
      "Declara sus dependencias",
      "Guarda la respuesta en el estado",
      "Limpia al desmontar",
    ],
    why: [
      "¿Por qué no pedirlos al dibujar?",
      "Porque cada cambio de estado vuelve a dibujar: pedirías datos una y otra vez sin parar.",
    ],
  },
  "Estados de carga y error": {
    what: [
      "¿Qué son los estados de carga y error?",
      "Son las pantallas que ve la persona mientras espera, cuando no hay datos y cuando algo falla.",
    ],
    how: [
      "¿Cómo se manejan?",
      "Empieza en «cargando»",
      "Comprueba `respuesta.ok`",
      "Captura la falla con `catch`",
      "Ofrece un botón para reintentar",
    ],
    why: [
      "¿Por qué son parte del trabajo?",
      "Porque la red falla. Una pantalla en blanco no dice nada; un mensaje claro le permite a la persona seguir.",
    ],
  },
  "Navegación entre páginas con React Router": {
    what: [
      "¿Qué hace React Router?",
      "Muestra un componente distinto según la dirección, sin recargar la página completa.",
    ],
    how: [
      "¿Cómo se definen las rutas?",
      "Envuelve la aplicación en `BrowserRouter`",
      "Crea una `Route` por pantalla",
      "Navega con `Link`",
      "Lee el parámetro con `useParams`",
    ],
    why: [
      "¿Por qué usar rutas?",
      "Porque cada pantalla tiene su enlace: se puede compartir, guardar y volver atrás como en cualquier sitio.",
    ],
  },
};

export default cores;
