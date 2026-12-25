import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué es una red: LAN, WAN e Internet": {
    what: [
      "¿Qué es una red?",
      "Son equipos conectados que intercambian datos partidos en paquetes. LAN es la de tu casa; WAN une lugares lejanos.",
    ],
    how: [
      "¿Cómo viaja un mensaje?",
      "El equipo lo parte en paquetes",
      "El router los saca de la red local",
      "El servidor recibe, junta y responde",
    ],
    why: [
      "¿Por qué distinguir LAN de Internet?",
      "Porque si la impresora responde y la web no, la red de la casa está bien y el problema está más afuera.",
    ],
  },
  "Router, switch y punto de acceso": {
    what: [
      "¿Qué hace cada equipo?",
      "El switch une equipos de la misma red, el router une redes distintas y el punto de acceso da la señal wifi.",
    ],
    how: [
      "¿Cómo los reconozco en casa?",
      "Busca el aparato del proveedor",
      "Revisa sus puertos LAN y WAN",
      "Comprueba si también da wifi",
      "Dibuja qué se conecta a qué",
    ],
    why: [
      "¿Por qué separarlos?",
      "Porque en una caja «todo en uno» fallan por separado: puede haber cable sin wifi, o wifi sin Internet.",
    ],
  },
  "Cables y wifi": {
    what: [
      "¿Cable o wifi?",
      "El cable da una conexión estable y propia. El wifi da libertad de movimiento, pero comparte el aire con los vecinos.",
    ],
    how: [
      "¿Cómo se decide?",
      "Cablea lo que no se mueve",
      "Ubica el router alto y al centro",
      "Usa 5 GHz cerca y 2,4 GHz lejos",
      "Cambia de canal si hay interferencia",
    ],
    why: [
      "¿Por qué el wifi se pone lento?",
      "Por distancia, paredes y redes vecinas. Muchas veces se arregla moviendo el router, no pagando más velocidad.",
    ],
  },
  "Direcciones IP y máscara de red": {
    what: [
      "¿Qué es una dirección IP?",
      "Es el número que identifica a un equipo en la red. La máscara indica qué parte es la red y cuál el equipo.",
    ],
    how: [
      "¿Cómo se leen juntas?",
      "Toma la IP y la máscara",
      "Separa red y equipo",
      "Compara la red de dos equipos",
      "Revisa la puerta de enlace",
    ],
    why: [
      "¿Por qué hace falta la máscara?",
      "Porque con ella el equipo decide si el destino está al lado o si debe mandar el paquete al router.",
    ],
  },
  "DHCP: direcciones automáticas": {
    what: [
      "¿Qué es DHCP?",
      "Es el servicio que le entrega a cada equipo una dirección IP y sus datos de red cuando se conecta.",
    ],
    how: [
      "¿Cómo entrega una dirección?",
      "El equipo pregunta quién reparte",
      "El servidor ofrece una IP",
      "El equipo la pide",
      "El servidor confirma por un tiempo",
    ],
    why: [
      "¿Por qué se usa?",
      "Porque nadie tiene que escribir números a mano ni evitar repetidos. Para la impresora se guarda una reserva fija.",
    ],
  },
  "DNS: de nombres a direcciones": {
    what: [
      "¿Qué es DNS?",
      "Es el servicio que traduce un nombre, como ejemplo.com, a la dirección IP del servidor.",
    ],
    how: [
      "¿Cómo se resuelve un nombre?",
      "El equipo revisa su memoria",
      "Pregunta al servidor DNS",
      "El servidor busca el registro",
      "La respuesta se guarda un tiempo",
    ],
    why: [
      "¿Por qué se sospecha tanto de él?",
      "Porque cuando falla, Internet parece caído. Si la IP responde y el nombre no, ya sabes dónde mirar.",
    ],
  },
  "Comandos ping, ipconfig y tracert": {
    what: [
      "¿Qué son ping, ipconfig y tracert?",
      "Son tres comandos: uno muestra tu configuración, otro prueba si un equipo responde y otro muestra el camino.",
    ],
    how: [
      "¿En qué orden se usan?",
      "Mira tu IP con `ipconfig`",
      "Haz `ping` al router",
      "Haz `ping` a una IP de Internet",
      "Sigue la ruta con `tracert`",
    ],
    why: [
      "¿Por qué usarlos?",
      "Porque cambian «no hay Internet» por un dato concreto: hasta dónde llega la conexión y dónde se corta.",
    ],
  },
  "Resolver fallas de conexión paso a paso": {
    what: [
      "¿Qué es diagnosticar una falla?",
      "Es buscar la causa por descarte, con una prueba a la vez, en lugar de cambiar cosas al azar.",
    ],
    how: [
      "¿Cómo se hace paso a paso?",
      "Pregunta qué cambió y a quién afecta",
      "Prueba de lo cercano a lo lejano",
      "Cambia una sola cosa",
      "Anota qué lo resolvió",
    ],
    why: [
      "¿Por qué seguir un orden?",
      "Porque si cambias tres cosas y funciona, no sabes cuál fue, y la próxima vez empiezas de cero.",
    ],
  },
  "Seguridad básica del router": {
    what: [
      "¿Qué protege la seguridad del router?",
      "Protege la puerta de tu red: quien controla el router puede ver o desviar lo que pasa por él.",
    ],
    how: [
      "¿Cómo se asegura?",
      "Cambia la clave de administrador",
      "Usa WPA3 o WPA2",
      "Actualiza su programa",
      "Crea una red de invitados",
    ],
    why: [
      "¿Por qué no dejar la clave de fábrica?",
      "Porque las claves de fábrica están publicadas en Internet por marca y modelo.",
    ],
  },
  "Modelo OSI: siete capas para encontrar una falla": {
    what: [
      "¿Qué es el modelo OSI?",
      "Es un mapa que divide la comunicación en siete capas, del cable hasta la aplicación.",
    ],
    how: [
      "¿Cómo se usa ante una falla?",
      "Empieza por la capa física",
      "Sube: enlace, red y transporte",
      "Termina en la aplicación",
      "Detente en la primera que falle",
    ],
    why: [
      "¿Por qué aprender siete capas?",
      "Porque te da un orden para buscar y un idioma común: «es de capa 3» le dice al otro técnico dónde mirar.",
    ],
  },
  "Subredes: dividir una red con sentido": {
    what: [
      "¿Qué es una subred?",
      "Es una parte de una red más grande, con su propio rango de direcciones.",
    ],
    how: [
      "¿Cómo se calcula?",
      "Cuenta cuántos equipos necesitas",
      "Elige el prefijo, por ejemplo `/26`",
      "Anota red, primer equipo y difusión",
      "Repite sin cruzar rangos",
    ],
    why: [
      "¿Por qué dividir una red?",
      "Porque separas cajas, oficina e invitados, y un problema o un intruso en una parte no llega a las demás.",
    ],
  },
};

export default cores;
