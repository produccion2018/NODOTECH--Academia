import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Por qué React y cómo crear un proyecto": {
    uses: [
      ["Pedir un taxi", "Dices adónde vas, no cada giro del volante."],
      ["Muebles por piezas", "Armas algo grande con partes que ya funcionan."],
      ["Una carta de una sola hoja", "Para algo corto no necesitas una imprenta."],
    ],
    think: [
      [
        "Cambias un texto, guardas y el navegador se actualiza solo. ¿Quién lo hace?",
        "Vite, el servidor de desarrollo. Está pendiente de tus archivos mientras `npm run dev` siga abierto.",
      ],
      [
        "Vas a publicar una sola página con texto y un teléfono. ¿Necesitas React?",
        "No. Con HTML y CSS basta. React ayuda cuando la pantalla cambia mucho con lo que hace la persona.",
      ],
    ],
  },
  "JSX: HTML dentro de JavaScript": {
    uses: [
      ["Una tarjeta con espacios", "«Hola, ____»: el nombre cambia, el resto queda."],
      ["Un letrero de abierto", "Se muestra solo si el local está atendiendo."],
      ["Una caja de envío", "Lo que mandas va en un solo paquete."],
    ],
    think: [
      [
        "¿Qué se ve en la pantalla?",
        "Se ve «Tienes 3 mensajes». Lo que va entre llaves se calcula y se reemplaza por su resultado.",
        "const nuevos = 3;\n\nreturn <p>Tienes {nuevos} mensajes</p>;",
      ],
      [
        "¿Por qué este código da error?",
        "Devuelve dos elementos sueltos. Envuélvelos en uno, o en un fragmento vacío: `<>…</>`.",
        "return (\n  <h1>Menú</h1>\n  <p>Hoy hay sopa</p>\n);",
      ],
    ],
  },
  "Componentes y props": {
    uses: [
      ["Un sello", "El mismo diseño, con una fecha distinta cada vez."],
      ["Un ladrillo de juguete", "Una pieza sencilla que se combina con otras."],
      ["Un pedido de pizza", "La receta es igual; tú eliges tamaño y sabor."],
    ],
    think: [
      [
        "¿Qué muestra la segunda tarjeta?",
        "Muestra «Hugo». Es el mismo componente, pero recibió otro valor en `nombre`.",
        '<Tarjeta nombre="Laura" />\n<Tarjeta nombre="Hugo" />',
      ],
      [
        "Un componente recibe un precio y necesita cambiarlo. ¿Puede modificar su prop?",
        "No. Las props son de solo lectura. El cambio lo hace quien tiene el dato, y el componente recibe el valor nuevo.",
      ],
    ],
  },
  "useState: datos que cambian": {
    uses: [
      ["El marcador de un partido", "Sube un punto y el tablero se actualiza."],
      ["Un interruptor", "Recuerda si la luz quedó encendida."],
      ["Un carrito", "Cambia la cantidad y cambia el total en la pantalla."],
    ],
    think: [
      [
        "Tocas el botón y la pantalla no cambia. ¿Por qué?",
        "Porque una variable normal no avisa a React. Hace falta `useState` y su función para actualizar.",
        "let cuenta = 0;\n\n<button onClick={() => (cuenta = cuenta + 1)}>\n  {cuenta}\n</button>",
      ],
      [
        "Dos componentes hermanos necesitan el mismo dato. ¿Dónde lo guardas?",
        "En el padre de ambos. Desde ahí baja por props, y los dos muestran siempre lo mismo.",
      ],
    ],
  },
  "Eventos y formularios controlados": {
    uses: [
      ["Un dictado", "Alguien habla y otra persona escribe cada palabra al instante."],
      ["Un tablero de pedidos", "Lo que está escrito ahí es lo que se prepara."],
      ["Un botón de ascensor", "Lo tocas una vez y queda registrada tu orden."],
    ],
    think: [
      [
        "La función corre al cargar, sin tocar nada. ¿Qué corriges?",
        "Quita los paréntesis: `onClick={guardar}`. Con ellos la llamas de inmediato en lugar de entregarla.",
        "<button onClick={guardar()}>Guardar</button>",
      ],
      [
        "¿Qué muestra el párrafo mientras escribes «sol»?",
        "Muestra s, so y sol, letra por letra. Cada tecla actualiza el estado y React vuelve a dibujar.",
        "<input\n  value={texto}\n  onChange={(e) => setTexto(e.target.value)}\n/>\n<p>{texto}</p>",
      ],
    ],
  },
  "Listas y claves": {
    uses: [
      ["Lista de asistencia", "Cada persona tiene un documento que no se repite."],
      ["Turnos de un banco", "El número te identifica aunque cambies de silla."],
      ["Una lista de reproducción", "Una fila por canción, siempre con el mismo diseño."],
    ],
    think: [
      [
        "¿Cuántos elementos aparecen en la lista?",
        "Tres, uno por ciudad. `map` recorre la lista y devuelve un `li` para cada una.",
        'const ciudades = ["Cali", "Pasto", "Tunja"];\n\n{ciudades.map((c) => <li key={c}>{c}</li>)}',
      ],
      [
        "Las personas pueden reordenar la lista. ¿Sirve usar la posición como `key`?",
        "No. Al mover un elemento cambia su posición y React lo confunde con otro. Usa un identificador propio.",
      ],
    ],
  },
  "useEffect y consumo de una API": {
    uses: [
      ["Encender el horno", "Al entrar a la cocina lo prendes; al salir lo apagas."],
      ["Una suscripción", "Si te vas, la cancelas para que no siga llegando."],
      ["Revisar el correo", "Preguntas al servidor cuando abres la aplicación."],
    ],
    think: [
      [
        "¿Cuántas veces se ejecuta este efecto si `ciudad` cambia dos veces?",
        "Tres: al aparecer el componente y una por cada cambio. En desarrollo puedes ver una más, porque React lo prueba.",
        "useEffect(() => {\n  buscarClima(ciudad);\n}, [ciudad]);",
      ],
      [
        "La persona cambia de página antes de que llegue la respuesta. ¿Qué conviene hacer?",
        "Cancelar la petición en la función de limpieza. Ya nadie necesita ese dato.",
      ],
    ],
  },
  "Estados de carga y error": {
    uses: [
      ["Una olla en el fuego", "Sabes que se está cocinando porque ves el vapor."],
      ["Una biblioteca sin resultados", "«No tenemos ese libro» es mejor que una mesa vacía."],
      ["Una llamada que se corta", "Te ofrecen volver a marcar."],
    ],
    think: [
      [
        "La búsqueda terminó bien, pero no encontró nada. ¿Es un error?",
        "No. Es un resultado vacío. Dilo con claridad y sugiere qué cambiar, sin usar el mensaje de falla.",
      ],
      [
        "¿Qué problema puede traer usar tres variables: cargando, error y datos?",
        "Que se contradigan, por ejemplo cargando y con error a la vez. Un solo estado con nombres evita esa mezcla.",
      ],
    ],
  },
  "Navegación entre páginas con React Router": {
    uses: [
      ["Un edificio", "La dirección es la misma; cambia el apartamento."],
      ["Un control de canales", "Pasas de uno a otro sin apagar el televisor."],
      ["Una puerta equivocada", "Un letrero te dice cómo volver a la entrada."],
    ],
    think: [
      [
        "Con esta ruta, ¿qué valor tiene `id` en `/productos/25`?",
        "Vale «25», y llega como texto. Si necesitas hacer cuentas, conviértelo con `Number`.",
        '<Route path="/productos/:id" element={<Producto />} />',
      ],
      [
        "Usaste `<a href>` y al cambiar de página se vacía el carrito. ¿Por qué?",
        "Porque recarga todo el sitio y se pierde el estado. `Link` cambia la página sin recargar.",
      ],
    ],
  },
};

export default rhythms;
