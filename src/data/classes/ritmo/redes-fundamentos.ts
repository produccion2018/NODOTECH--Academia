import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué es una red: LAN, WAN e Internet": {
    uses: [
      ["En tu casa", "El celular y el televisor comparten la misma red: una LAN."],
      ["Un banco con sucursales", "Une oficinas de varias ciudades: una WAN."],
      ["Mandar un libro por partes", "Cada hoja viaja por separado y se ordena al llegar."],
    ],
    think: [
      [
        "Se cae Internet. ¿Puedes seguir imprimiendo en la impresora wifi de tu casa?",
        "Casi siempre sí. El computador y la impresora están en la misma red local y no necesitan salir a Internet.",
      ],
      [
        "Contrataste 200 megas y una descarga marca 25. ¿Te están engañando?",
        "Puede que no. El plan se mide en megabits y la descarga en megabytes. 200 entre 8 da 25.",
      ],
    ],
  },
  "Router, switch y punto de acceso": {
    uses: [
      ["La portería de un edificio", "Decide qué sale y qué entra: el router."],
      ["El citófono interno", "Conecta apartamentos entre sí: el switch."],
      ["Un parlante", "Lleva la señal por el aire: el punto de acceso."],
    ],
    think: [
      [
        "En una oficina se llenaron las cuatro entradas del router. ¿Qué agregas para conectar más equipos por cable?",
        "Un switch. Suma puertos en la misma red sin crear otra.",
      ],
      [
        "El equipo que instala tu proveedor trae antenas y varias entradas. ¿Cuál de los tres es?",
        "Los tres en una sola caja: enruta, conecta por cable y ofrece wifi.",
      ],
    ],
  },
  "Cables y wifi": {
    uses: [
      ["Una carretera propia", "El cable es solo para ti y no se congestiona."],
      ["Hablar en una plaza", "En el wifi muchos comparten el mismo aire."],
      ["Una puerta cerrada", "Cada pared le quita fuerza a la señal."],
    ],
    think: [
      [
        "Tu cuarto está lejos del router. ¿Qué banda suele llegar mejor: 2,4 o 5 GHz?",
        "La de 2,4 GHz. Alcanza más lejos, aunque es más lenta. La de 5 GHz rinde mejor cerca.",
      ],
      [
        "Las videollamadas se cortan solo cuando calientas comida. ¿Qué puede pasar?",
        "El microondas interfiere en la banda de 2,4 GHz. Prueba con la de 5 GHz o aleja el router.",
      ],
    ],
  },
  "Direcciones IP y máscara de red": {
    uses: [
      ["Un barrio y una casa", "Una parte indica la red y la otra, el equipo."],
      ["El número de una oficina", "Adentro usas la extensión; afuera, el número principal."],
      ["Placas de carro", "Se acabaron las combinaciones y hubo que hacerlas más largas."],
    ],
    think: [
      [
        "Con máscara 255.255.255.0, ¿están en la misma red 192.168.1.20 y 192.168.2.20?",
        "No. Esa máscara compara los tres primeros números, y el tercero es distinto.",
      ],
      [
        "Dos vecinos tienen un equipo con la dirección 192.168.1.10. ¿Hay conflicto?",
        "No. Son direcciones privadas y cada una vive dentro de su propia casa. A Internet salen con otra.",
      ],
    ],
  },
  "DHCP: direcciones automáticas": {
    uses: [
      ["Un hotel", "En la recepción te dan una habitación al llegar."],
      ["Un parqueadero", "Tu puesto queda libre cuando te vas."],
      ["Una mesa reservada", "Siempre la misma, a nombre de la misma persona."],
    ],
    think: [
      [
        "Un equipo tiene una dirección que empieza por 169.254. ¿Qué te dice?",
        "Que pidió una dirección y nadie le respondió. Se puso una provisional y con ella no sale a Internet.",
      ],
      [
        "La impresora cambia de dirección y deja de encontrarse. ¿Qué haces?",
        "Una reserva en el router: esa impresora recibe siempre la misma dirección.",
      ],
    ],
  },
  "DNS: de nombres a direcciones": {
    uses: [
      ["La agenda del celular", "Buscas un nombre y el equipo marca el número."],
      ["Una nota pegada en la nevera", "Guardas un dato para no preguntar otra vez."],
      ["Mudarse de casa", "Durante unos días hay quien usa todavía la dirección vieja."],
    ],
    think: [
      [
        "Entras a un sitio escribiendo su dirección IP, pero no con el nombre. ¿Qué falla?",
        "El DNS. La conexión funciona, pero nadie traduce el nombre a una dirección.",
      ],
      [
        "Cambiaste el registro de tu dominio y un amigo sigue viendo el sitio anterior. ¿Está mal?",
        "Quizá no. Su equipo guardó la respuesta anterior y la usa hasta que vence su tiempo.",
      ],
    ],
  },
  "Comandos ping, ipconfig y tracert": {
    uses: [
      ["Tocar a la puerta", "Si alguien responde, sabes que está: `ping`."],
      ["Mirar tu documento", "Ves tus propios datos de red: `ipconfig`."],
      ["Rastrear un paquete", "Muestra cada parada del camino: `tracert`."],
    ],
    think: [
      [
        "Usas `ipconfig` y no aparece una puerta de enlace. ¿Qué te falta?",
        "El camino de salida. Tu equipo no sabe a quién entregarle lo que va a Internet: revisa la conexión con el router.",
      ],
      [
        "Un sitio de Japón tarda más que uno de Bogotá en el `ping`. ¿Es una falla?",
        "No. La señal recorre más camino. Preocúpate si el mismo sitio tarda mucho más que ayer.",
      ],
    ],
  },
  "Resolver fallas de conexión paso a paso": {
    uses: [
      ["El médico", "Primero pregunta qué sientes y desde cuándo."],
      ["Una lámpara apagada", "Miras si está enchufada antes de desarmarla."],
      ["Una bitácora", "Lo que anotas hoy ahorra tiempo la próxima vez."],
    ],
    think: [
      [
        "Un solo computador no navega; los demás sí. ¿Reinicias el router?",
        "No todavía. Si los demás funcionan, revisa primero ese equipo: su wifi, su cable y su dirección.",
      ],
      [
        "Cambiaste tres cosas a la vez y volvió la conexión. ¿Qué problema te queda?",
        "No sabes cuál la arregló. Cambia una sola, prueba y anota el resultado antes de seguir.",
      ],
    ],
  },
  "Seguridad básica del router": {
    uses: [
      ["La llave de una casa nueva", "Cambias la cerradura porque no sabes quién tiene copia."],
      ["Un cuarto de visitas", "Los invitados entran, pero no a tu habitación."],
      ["Una libreta guardada", "Anotas la configuración para cuando haga falta."],
    ],
    think: [
      [
        "El router dice que hay una actualización pendiente. ¿Importa, si navega bien?",
        "Sí. Suele corregir fallas de seguridad que no se notan al navegar. Instálala cuando nadie lo esté usando.",
      ],
      [
        "Un cliente te pide el wifi del negocio. ¿Qué red le das?",
        "La de invitados. Navega sin problema y no ve los equipos con los que trabajas.",
      ],
    ],
  },
  "Modelo OSI: siete capas para encontrar una falla": {
    uses: [
      ["Una carta en sobres", "Cada capa agrega su sobre y al llegar se abren en orden."],
      ["Un edificio de siete pisos", "Si el primero falla, los de arriba no se sostienen."],
      ["Una lista de chequeo", "Revisas de abajo hacia arriba sin saltarte nada."],
    ],
    think: [
      [
        "La luz del puerto de red está apagada. ¿En qué capa empiezas?",
        "En la física, la primera. Revisa el cable y la conexión antes de mirar direcciones.",
      ],
      [
        "Tienes dirección y el ping responde, pero una página muestra error 500. ¿Qué capa?",
        "La de aplicación, la séptima. La red funciona; el problema está en el programa del servidor.",
      ],
    ],
  },
  "Subredes: dividir una red con sentido": {
    uses: [
      ["Un colegio", "Cada grado en su salón, y todos en el mismo edificio."],
      ["Un archivador", "Separar por cajones ayuda a encontrar y a proteger."],
      ["Cortar una torta", "Más porciones significa porciones más pequeñas."],
    ],
    think: [
      [
        "Una red /24 se divide en dos partes iguales. ¿Qué prefijo tiene cada una?",
        "/25. Cada bit que tomas prestado parte la red en dos y deja la mitad de direcciones.",
      ],
      [
        "¿Cuántos equipos caben en una red /26?",
        "Hasta 62. Son 64 direcciones, menos la que nombra la red y la de difusión.",
      ],
    ],
  },
};

export default rhythms;
