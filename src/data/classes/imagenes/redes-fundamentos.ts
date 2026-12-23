// Generado por scripts/imagenes/generar.ts a partir de fichas/redes-fundamentos.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué es una red: LAN, WAN e Internet": {
    src: "/material/redes-fundamentos/que-es-una-red-lan-wan-e-internet.svg",
    title: "De tu casa al mundo",
    note: "Si falla la LAN, tampoco funciona la impresora. Si falla la WAN, la impresora sí funciona.",
    alt: "Esquema de conexiones. Computador se conecta con Router (LAN). Celular se conecta con Router (LAN). Router se conecta con Internet: muchas redes unidas (WAN)",
  },
  "Router, switch y punto de acceso": {
    src: "/material/redes-fundamentos/router-switch-y-punto-de-acceso.svg",
    title: "Quién hace cada trabajo",
    note: "El aparato que entrega tu operador suele traer los tres en una sola caja.",
    alt: "Esquema de conexiones. Internet se conecta con Router: une tu red con otra. Router: une tu red con otra se conecta con Switch: reparte por cable. Router: une tu red con otra se conecta con Punto de acceso: reparte sin cable. Punto de acceso: reparte sin cable se conecta con Celular (wifi). Switch: reparte por cable se conecta con Computador (cable)",
  },
  "Cables y wifi": {
    src: "/material/redes-fundamentos/cables-y-wifi.svg",
    title: "Más alcance o más velocidad",
    note: "La señal en dBm es negativa: −50 es buena y −80 es mala.",
    alt: "Dos versiones lado a lado, Banda de 2,4 GHz, Banda de 5 GHz. Alcance 90. Velocidad 35. Atraviesa mejor las paredes. Más vecinos en el mismo canal. Alcance 50. Velocidad 85. Pierde fuerza con cada pared. Más canales libres",
  },
  "Direcciones IP y máscara de red": {
    src: "/material/redes-fundamentos/direcciones-ip-y-mascara-de-red.svg",
    title: "La parte de la red y la parte del equipo",
    note: "Si los tres primeros números coinciden, con esta máscara están en la misma red.",
    alt: "Código comentado, 192.168.1.25, 255.255.255.0. IP 192.168.1 . 25: 25 es el equipo. Máscara 255.255.255 . 0: 255 marca la parte de la red. Red 192.168.1.0. Puerta 192.168.1.1: Puerta de enlace: la salida. Otra PC 192.168.1.40: Misma red: se hablan directo",
  },
  "DHCP: direcciones automáticas": {
    src: "/material/redes-fundamentos/dhcp-direcciones-automaticas.svg",
    title: "Cuatro mensajes para tener dirección",
    note: "Una dirección que empieza por 169.254 avisa que nadie contestó.",
    alt: "Esquema de conexiones. 1. ¿Alguien me da una IP? lleva a 2. Te ofrezco la .25 (descubrir). 2. Te ofrezco la .25 lleva a 3. La acepto (ofrecer). 3. La acepto lleva a 4. Es tuya por 24 horas (pedir)",
  },
  "DNS: de nombres a direcciones": {
    src: "/material/redes-fundamentos/dns-de-nombres-a-direcciones.svg",
    title: "Quién sabe la dirección",
    note: "La respuesta se guarda un tiempo, el TTL. Por eso un cambio no se ve al instante.",
    alt: "Esquema de conexiones. Tu equipo lleva a DNS que resuelve (¿ejemplo.co?). DNS que resuelve lleva a Raíz: «pregunta a .co» (primero). DNS que resuelve lleva a El del dominio: «es 203.0.113.10» (al final)",
  },
  "Comandos ping, ipconfig y tracert": {
    src: "/material/redes-fundamentos/comandos-ping-ipconfig-y-tracert.svg",
    title: "Qué mirar en cada respuesta",
    note: "En Linux y Mac los comandos equivalentes son ip addr y traceroute.",
    alt: "Terminal comentada, Símbolo del sistema de Windows. C:\\> ipconfig: ¿Tengo dirección y puerta de enlace? IPv4 . . . . : 192.168.1.25. Puerta . . . : 192.168.1.1. C:\\> ping 192.168.1.1: ¿Responde mi router? Enviados 4, recibidos 4. C:\\> ping 8.8.8.8: ¿Salgo a Internet? Enviados 4, recibidos 1: 75 % perdido: aquí está la falla. C:\\> tracert 8.8.8.8: ¿En qué salto se corta?",
  },
  "Resolver fallas de conexión paso a paso": {
    src: "/material/redes-fundamentos/resolver-fallas-de-conexion-paso-a-paso.svg",
    title: "De lo cercano a lo lejano",
    note: "Cambia una sola cosa por vez y anótala. Si no, no sabrás qué lo arregló.",
    alt: "Esquema de conexiones. 1. ¿Cable o wifi conectado? lleva a 2. ¿Tengo IP? (sí). 2. ¿Tengo IP? lleva a 3. ¿Responde el router? (sí). 3. ¿Responde el router? lleva a 4. ¿Responde 8.8.8.8? (sí). 4. ¿Responde 8.8.8.8? lleva a 5. ¿Resuelve nombres? (sí). 5. ¿Resuelve nombres? lleva a Causa encontrada (no: es DNS)",
  },
  "Seguridad básica del router": {
    src: "/material/redes-fundamentos/seguridad-basica-del-router.svg",
    title: "Cinco ajustes que valen la pena",
    note: "El panel se abre desde tu propia red. Los nombres cambian según la marca.",
    alt: "Pantalla comentada, Panel del router. Clave de administrador: cambiada: La de fábrica está publicada en Internet. Seguridad wifi: WPA3 o WPA2: Nunca WEP ni red abierta. Red de invitados: activada: Visitas y televisores, aparte. Firmware: actualizado: Corrige fallas conocidas",
  },
  "Modelo OSI: siete capas para encontrar una falla": {
    src: "/material/redes-fundamentos/modelo-osi-siete-capas-para-encontrar-una-falla.svg",
    title: "Las siete capas y su pregunta",
    note: "Empieza por abajo: si el cable está suelto, no sirve revisar el navegador.",
    alt: "Capas. 7 Aplicación: ¿El programa responde? HTTP, DNS. 6 Presentación: ¿Se entiende el formato? Cifrado, texto. 5 Sesión: ¿Se mantiene la conversación? 4 Transporte: ¿Está abierto el puerto? TCP, UDP. 3 Red: ¿Llega a esa IP? Router. 2 Enlace: ¿Se ven en la misma red? Switch, MAC. 1 Física: ¿Hay cable, luz o señal?",
  },
  "Subredes: dividir una red con sentido": {
    src: "/material/redes-fundamentos/subredes-dividir-una-red-con-sentido.svg",
    title: "Una red /24 partida en cuatro /26",
    note: "Cada parte tiene 64 direcciones y 62 sirven para equipos.",
    alt: "Capas. 192.168.1.0 /26: Oficina: equipos del .1 al .62, difusión .63. 192.168.1.64 /26: Ventas: equipos del .65 al .126, difusión .127. 192.168.1.128 /26: Invitados: equipos del .129 al .190, difusión .191. 192.168.1.192 /26: Cámaras: equipos del .193 al .254, difusión .255",
  },
};

export default imagenes;
