import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Tareas repetitivas y su costo de tiempo": {
    uses: [
      ["Copiar y pegar pedidos", "Tres minutos por pedido se vuelven horas al mes."],
      ["Un recordatorio de cobro", "El mismo mensaje, cada semana, a mano."],
      ["Lavar platos", "Antes de comprar la máquina, mira si puedes ensuciar menos."],
    ],
    think: [
      [
        "Una tarea toma 5 minutos y la haces 60 veces al mes. ¿Cuánto tiempo es?",
        "Cinco horas al mes. Ese número te ayuda a decidir cuánto vale la pena invertir en resolverla.",
      ],
      [
        "Haces un informe cada viernes y nadie lo lee. ¿Lo automatizas?",
        "No: deja de hacerlo, después de confirmarlo con quien lo recibe. Eliminar es más barato que automatizar.",
      ],
    ],
  },
  "Disparadores, acciones y datos": {
    uses: [
      ["El timbre de la casa", "Alguien lo toca y tú abres: disparador y acción."],
      ["Una alarma de las siete", "Suena por la hora, sin que nadie haga nada."],
      ["Llenar un sobre", "Cada dato va en su espacio: nombre, dirección, ciudad."],
    ],
    think: [
      [
        "«Cuando llega un pago, envío el recibo». ¿Cuál es el disparador?",
        "Que llega el pago. Enviar el recibo es la acción: ocurre después y por causa de lo primero.",
      ],
      [
        "Tu flujo revisa cada 15 minutos. ¿Sirve para una alarma de incendio?",
        "No. Podría avisar 15 minutos tarde. Para lo urgente hace falta un aviso inmediato.",
      ],
    ],
  },
  "Primer flujo: formulario a hoja de cálculo": {
    uses: [
      ["Una fila de buzones", "Cada respuesta cae en la columna que le toca."],
      ["Un libro de visitas", "Cada persona firma en un renglón nuevo."],
      ["Probar el agua", "Metes un pie antes de lanzarte."],
    ],
    think: [
      [
        "El correo aparece en la columna del teléfono. ¿Dónde está el error?",
        "En la relación entre campos. Abre el paso de la hoja y revisa qué dato entra en cada columna.",
      ],
      [
        "Funcionó al probarlo, pero al día siguiente no llegó nada. ¿Qué pudo faltar?",
        "Activarlo. Probar lo ejecuta una vez; activarlo lo deja trabajando solo.",
      ],
    ],
  },
  "Avisos por correo y condiciones": {
    uses: [
      ["Un semáforo", "Según el color, sigues por un camino o te detienes."],
      ["Clasificar la correspondencia", "Las cuentas a un lado y las cartas al otro."],
      ["La alarma de un carro", "Si suena todo el día, ya nadie la mira."],
    ],
    think: [
      [
        "Recibes 80 avisos diarios y se te pasó el importante. ¿Qué cambias?",
        "Avisa solo cuando alguien tenga que actuar. Lo demás puede ir en un resumen al final del día.",
      ],
      [
        "Hay una ruta para Cali y otra para Pasto. Llega un pedido de Tunja. ¿Qué pasa?",
        "Sin un camino por defecto, se pierde sin aviso. Agrega una ruta para todo lo que no encaje.",
      ],
    ],
  },
  "Pruebas y manejo de errores": {
    uses: [
      ["Un simulacro", "Practicas la salida antes de necesitarla."],
      ["Pagar dos veces", "Si repites el envío, el cobro no debería repetirse."],
      ["La luz del tablero", "Te avisa que falta aceite antes de fundir el motor."],
    ],
    think: [
      [
        "Tu prueba usó un nombre corto y un correo correcto. ¿Con qué más pruebas?",
        "Con un campo vacío, un nombre con tildes, un correo mal escrito y el mismo envío dos veces.",
      ],
      [
        "El servicio de correo estuvo caído diez minutos. ¿Conviene reintentar?",
        "Sí, porque fue una falla pasajera. Si el correo está mal escrito, reintentar no arregla nada.",
      ],
    ],
  },
  "Documentar el flujo para otras personas": {
    uses: [
      ["La receta de la abuela", "Si no la escribe, se pierde."],
      ["El manual de la lavadora", "Lo buscas el día que algo no funciona."],
      ["Etiquetas en los frascos", "Nadie tiene que probar para saber cuál es la sal."],
    ],
    think: [
      [
        "Un paso se llama «HTTP 4». ¿Qué nombre le pondrías?",
        "Uno que diga qué hace, como «Consultar precio del envío». Así se entiende sin abrirlo.",
      ],
      [
        "¿Cómo compruebas que tu documento sirve?",
        "Pídele a alguien que haga un cambio pequeño siguiéndolo, sin preguntarte. Donde se detenga, falta explicar.",
      ],
    ],
  },
  "Permisos y datos personales": {
    uses: [
      ["Una copia de la llave", "Se la das a quien la necesita, no a todo el edificio."],
      ["Un formulario corto", "Pides lo que vas a usar y nada más."],
      ["Devolver las llaves", "Quien se va de la casa las entrega."],
    ],
    think: [
      [
        "Para enviar un boletín, ¿necesitas pedir el número de documento?",
        "No. Con el correo basta. Cada dato de más es algo que debes cuidar y que se puede filtrar.",
      ],
      [
        "Una persona salió del equipo hace un mes. ¿Qué revisas?",
        "Sus accesos y las conexiones hechas con su cuenta. Si el flujo depende de ella, cámbialo a otra antes de cerrarla.",
      ],
    ],
  },
};

export default rhythms;
