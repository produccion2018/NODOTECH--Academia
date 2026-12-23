import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Qué es una red: LAN, WAN e Internet": clase({
    description:
      "Entiendes qué se conecta con qué cuando abres una página y empiezas el mapa de tu propia red.",
    objectives: [
      "Definir red, LAN, WAN e Internet",
      "Seguir el camino de una petición",
      "Diferenciar cliente y servidor",
      "Distinguir ancho de banda y latencia",
    ],
    topics: ["Tipos de red", "Paquetes", "Cliente y servidor", "Velocidad"],
    concepts: [
      ["LAN", "Red de área local: los equipos de una casa, oficina o piso."],
      ["WAN", "Red que une lugares distantes. Internet es la más grande."],
      ["Paquete", "Trozo de información con dirección de origen y destino que viaja por la red."],
      ["Latencia", "Tiempo que tarda un paquete en ir y volver. Se mide en milisegundos."],
    ],
    theory: `Una red son dos o más equipos que pueden intercambiar información. Cuando tu celular manda una foto a la impresora de la sala, usa una red. No hace falta internet para eso, y entenderlo resuelve la mitad de las confusiones de este curso.

## Tres tamaños

- **LAN**: tu casa, una oficina, un salón. Tú la controlas.
- **WAN**: une lugares lejanos, como las sedes de un banco en Cartagena y Bogotá.
- **Internet**: miles de redes independientes que acordaron hablar el mismo idioma, llamado TCP/IP.

El wifi no es internet. Es una forma de entrar a tu LAN. Puedes tener excelente señal y no tener internet, porque el problema está más allá del router.

## Qué ocurre al abrir una página

Tu celular pide la página. El router la envía a tu proveedor, y desde ahí pasa por varios routers hasta el **servidor**, un equipo que espera pedidos y responde. Tu celular es el **cliente**.

Nada viaja completo. La respuesta se corta en **paquetes** numerados que pueden ir por caminos distintos y se ordenan al llegar. Si uno se pierde, se pide otra vez. Por eso una foto a veces aparece por partes.

## Dos medidas distintas

El **ancho de banda** es cuánto cabe a la vez, en megabits por segundo (Mbps). La **latencia** es cuánto tarda el viaje, en milisegundos. Una película necesita ancho de banda; una videollamada o un juego necesitan latencia baja y estable. Una carretera de diez carriles también puede ser larga.

Atención a las unidades: 8 megabits son 1 megabyte. Un plan de 100 Mbps descarga, como máximo, unos 12,5 megabytes por segundo.`,
    example: `Abrir una página desde el celular

[Celular] --wifi--> [Router de casa] --fibra--> [Proveedor]
   cliente            límite de la LAN              |
                                              [Varios routers]
                                                    |
                                              [Servidor web]

¿Cuánto tarda en bajar un archivo de 500 MB con 100 Mbps?
  500 MB × 8 = 4.000 megabits
  4.000 ÷ 100 = 40 segundos, en condiciones ideales`,
    exampleLanguage: "text",
    slidesTitle: "LAN, WAN e Internet",
    slides: [
      {
        title: "Una red no necesita internet",
        points: ["El celular imprime en la sala.", "Dos computadores comparten un archivo."],
        note: "Eso ocurre dentro de tu LAN.",
      },
      {
        title: "Tres tamaños",
        diagram: {
          kind: "tabla",
          headers: ["Red", "Alcance", "Ejemplo"],
          rows: [
            ["LAN", "Un lugar", "Tu casa"],
            ["WAN", "Lugares distantes", "Sedes de un banco"],
            ["Internet", "El mundo", "Miles de redes unidas"],
          ],
        },
      },
      {
        title: "Wifi no es internet",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Wifi", items: ["Entrada a tu red local"] },
            { title: "Internet", items: ["Lo que está más allá del router"] },
          ],
        },
        note: "Señal completa y sin páginas: el problema está después del wifi.",
      },
      {
        title: "El viaje de una petición",
        diagram: {
          kind: "flujo",
          steps: ["Celular", "Router", "Proveedor", "Otros routers", "Servidor"],
        },
      },
      {
        title: "Todo viaja en trozos",
        diagram: {
          kind: "flujo",
          steps: ["Foto", "Paquetes 1, 2, 3, 4", "Caminos distintos", "Se ordenan al llegar"],
        },
      },
      {
        title: "Ancho y demora",
        diagram: {
          kind: "tabla",
          headers: ["Medida", "Unidad", "Importa en"],
          rows: [
            ["Ancho de banda", "Mbps", "Películas, descargas"],
            ["Latencia", "ms", "Juegos, videollamadas"],
          ],
        },
      },
      {
        title: "Megabits y megabytes",
        code: {
          language: "text",
          source: `8 megabits (Mb) = 1 megabyte (MB)

Plan de 100 Mbps  →  máximo 12,5 MB por segundo`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Tu LAN termina en el router.",
          "Cliente pide, servidor responde.",
          "Ancho de banda y latencia son cosas distintas.",
        ],
      },
    ],
    activity: {
      title: "Inventario de tu red",
      instructions: `Haz una lista de los equipos conectados en tu casa u oficina, con permiso de quien administra la red. Para cada uno anota tipo, ubicación, si usa cable o wifi y para qué se usa.

- Dibuja un primer esquema con internet, router y equipos.
- Marca dónde termina la LAN.
- Haz dos pruebas de velocidad, una cerca del router y otra lejos. Anota descarga, subida y latencia.
- Calcula cuánto tardaría en bajar un archivo de 2 GB con la velocidad medida. Usa 1 GB = 1.000 MB.

Desconecta internet un momento, si puedes, y comprueba qué sigue funcionando dentro de tu red.`,
    },
    questions: [
      opcion(
        "Tienes todas las rayas de wifi, pero ninguna página abre. ¿Qué puede ocurrir?",
        "El wifi funciona y falla la conexión del router hacia internet",
        ["El celular no tiene wifi", "El wifi e internet son lo mismo", "La pantalla está dañada"],
        "La señal solo indica la conexión con tu red local.",
      ),
      opcion(
        "¿Cuánto tarda, como mínimo, en bajar un archivo de 250 MB a 100 Mbps?",
        "20 segundos",
        ["2,5 segundos", "250 segundos", "100 segundos"],
        "250 × 8 = 2.000 megabits; 2.000 ÷ 100 = 20.",
      ),
      opcion(
        "¿Qué hace un servidor?",
        "Espera peticiones y responde",
        ["Amplía la señal wifi", "Convierte la corriente", "Solo guarda claves"],
        "El cliente pide y el servidor entrega.",
      ),
      opcion(
        "¿Qué medida es más importante para una videollamada fluida?",
        "Una latencia baja y estable",
        ["El tamaño de la pantalla", "El color del cable", "La cantidad de contactos"],
        "La conversación se corta si los paquetes tardan demasiado.",
      ),
      vf(
        "La impresora de red puede funcionar aunque se caiga internet.",
        true,
        "La comunicación ocurre dentro de la LAN.",
      ),
    ],
    resources: [
      [
        "Cloudflare: qué es una red de área local",
        "https://www.cloudflare.com/es-es/learning/network-layer/what-is-a-lan/",
      ],
    ],
  }),

  "Router, switch y punto de acceso": clase({
    description:
      "Distingues tres funciones que en casa vienen en una sola caja y decides qué equipo hace falta.",
    objectives: [
      "Explicar qué hace cada equipo",
      "Reconocer las funciones dentro del equipo del proveedor",
      "Elegir una solución para ampliar una red",
    ],
    topics: ["Router", "Switch", "Punto de acceso", "Equipo todo en uno"],
    concepts: [
      ["Router", "Une redes distintas y decide hacia dónde enviar cada paquete."],
      [
        "Switch",
        "Conecta por cable los equipos de una misma red y entrega cada trama al puerto correcto.",
      ],
      ["Punto de acceso (AP)", "Permite que equipos inalámbricos entren a la red cableada."],
      [
        "Dirección MAC",
        "Identificador de una tarjeta de red, como `A4:5E:60:12:8B:0F`, usado dentro de la red local.",
      ],
    ],
    theory: `La caja que te instaló el proveedor se llama "el router", pero dentro viven varios aparatos. Separarlos en tu cabeza te permite saber qué comprar y qué revisar.

## Router: entre redes

Conecta tu LAN con la de tu proveedor. Mira la dirección de destino: si está fuera, la manda hacia afuera. También hace que todos los equipos compartan una sola dirección pública, con una técnica llamada NAT.

## Switch: dentro de la red

Los puertos amarillos o numerados de la caja son un switch. Aprende qué equipo está en cada puerto por su dirección MAC y le entrega solo lo suyo. Si te faltan puertos, un switch de ocho resuelve sin configurar nada: un cable del router al switch y listo.

Un hub, su antepasado, repetía todo a todos. Ya no se usa.

## Punto de acceso: del aire al cable

Convierte ondas en red cableada y al revés. En una casa grande, la mejor solución suele ser llevar un cable hasta un segundo punto de acceso.

Un repetidor recibe por el aire y vuelve a emitir por el aire. Es barato, pero reduce velocidad, y si lo pones donde ya no llega bien la señal, repite una mala señal. Los sistemas en malla (mesh) coordinan varios puntos; rinden mejor si están unidos por cable.

## Módem y ONT

Uno más: el equipo que traduce la señal del proveedor. Con fibra es una ONT. A veces está separado y a veces integrado.

## El error del segundo router

Conectar un router viejo "para tener más wifi" suele crear una red dentro de otra: la impresora queda de un lado y el portátil del otro. Si quieres reutilizarlo, busca la opción "modo punto de acceso".`,
    example: `OFICINA DE 6 PERSONAS (dos pisos)

Internet
   |
[ONT de fibra]
   |
[Router]                      une la oficina con internet
   |
[Switch de 8 puertos]         reparte por cable
   |      |      |      |
  PC1    PC2  Impresora |
                        |  cable al segundo piso
                 [Punto de acceso]
                   ))) portátiles y celulares

Compra: 1 switch y 1 punto de acceso. Ningún router adicional.`,
    exampleLanguage: "text",
    slidesTitle: "Router, switch y punto de acceso",
    slides: [
      {
        title: "Una caja, varios aparatos",
        diagram: { kind: "flujo", steps: ["ONT o módem", "Router", "Switch", "Punto de acceso"] },
        note: "En casa suelen venir juntos. En una empresa, separados.",
      },
      {
        title: "Quién hace qué",
        diagram: {
          kind: "tabla",
          headers: ["Equipo", "Trabajo", "Decide con"],
          rows: [
            ["Router", "Une redes", "Dirección IP"],
            ["Switch", "Reparte dentro de la red", "Dirección MAC"],
            ["Punto de acceso", "Une wifi y cable", "-"],
          ],
        },
      },
      {
        title: "El switch aprende",
        diagram: {
          kind: "flujo",
          steps: [
            "PC1 habla por el puerto 1",
            "El switch anota su MAC",
            "Llega algo para PC1",
            "Sale solo por el puerto 1",
          ],
        },
      },
      {
        title: "¿Faltan puertos?",
        points: ["Un switch sencillo.", "Un cable desde el router.", "Sin configurar."],
      },
      {
        title: "¿Falta señal?",
        diagram: {
          kind: "tabla",
          headers: ["Opción", "Rendimiento"],
          rows: [
            ["Punto de acceso con cable", "El mejor"],
            ["Malla unida por cable", "Muy bueno"],
            ["Malla inalámbrica", "Bueno, según ubicación"],
            ["Repetidor", "Limitado"],
          ],
        },
      },
      {
        title: "Un router dentro de otro",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Problema", items: ["Dos redes", "La impresora desaparece"] },
            { title: "Solución", items: ["Usarlo en modo punto de acceso"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Router entre redes, switch dentro, AP para el aire.",
          "Cable hasta el punto de acceso siempre que puedas.",
          "No agregues routers sin necesidad.",
        ],
      },
    ],
    activity: {
      title: "Abre la caja con la mirada",
      instructions: `Sin abrir el equipo ni desconectar nada, observa tu router: marca, modelo, puertos y luces. Busca su manual por el modelo.

- Dibuja las funciones que contiene.
- Identifica el puerto que va hacia el proveedor y los de la LAN.
- Explica qué significan cuatro luces.

Resuelve después este caso: una oficina de dos pisos tiene ocho computadores con cable, una impresora y veinte celulares. El router tiene cuatro puertos y su wifi no llega arriba. Dibuja la solución, enumera los equipos que comprarías y explica por qué no usarías un segundo router. Actualiza el esquema de tu red.`,
    },
    questions: [
      opcion(
        "¿Qué equipo une tu casa con la red del proveedor?",
        "Router",
        ["Switch", "Impresora", "Repetidor"],
        "El router comunica redes distintas.",
      ),
      opcion(
        "Necesitas conectar cuatro computadores más por cable. ¿Qué compras?",
        "Un switch",
        ["Otro plan de internet", "Un repetidor", "Una antena"],
        "Agrega puertos a la misma red.",
      ),
      opcion(
        "¿Cómo se lleva mejor la señal a un segundo piso?",
        "Con un punto de acceso conectado por cable",
        [
          "Con un repetidor donde ya no llega señal",
          "Subiendo el volumen",
          "Con un segundo router sin configurar",
        ],
        "El cable entrega toda la velocidad al nuevo punto.",
      ),
      opcion(
        "Al agregar un router viejo, el portátil dejó de ver la impresora. ¿Por qué?",
        "Quedaron en redes distintas",
        ["La impresora no tiene papel", "El portátil es muy nuevo", "El wifi borró la impresora"],
        "Ponlo en modo punto de acceso para mantener una sola red.",
      ),
      vf(
        "Un switch envía todo lo que recibe a todos los equipos.",
        false,
        "Eso hacía el hub. El switch entrega al puerto correcto cuando ya conoce la dirección.",
      ),
    ],
    resources: [
      [
        "Cisco: cómo funciona un switch y un router",
        "https://www.cisco.com/c/es_mx/solutions/small-business/resource-center/networking/network-switch-vs-router.html",
      ],
    ],
  }),

  "Cables y wifi": clase({
    description:
      "Escoges el medio correcto y ubicas el router para mejorar una red sin gastar de más.",
    objectives: [
      "Comparar cable de cobre, fibra y wifi",
      "Elegir una categoría de cable",
      "Diferenciar las bandas de 2,4, 5 y 6 GHz",
      "Diagnosticar interferencia y mala ubicación",
    ],
    topics: ["Cobre y fibra", "Bandas wifi", "Ubicación", "Interferencia"],
    concepts: [
      ["Cat 6", "Categoría de cable de red que lleva 1 Gbps hasta 100 metros con holgura."],
      ["Banda", "Rango de frecuencias del wifi: 2,4, 5 o 6 GHz."],
      ["Canal", "Parte de una banda. Redes vecinas en el mismo canal se turnan para hablar."],
      ["dBm", "Medida de la potencia de la señal. -50 es mejor que -75."],
    ],
    theory: `El cable no se cae porque alguien calentó el almuerzo. Si un equipo no se mueve y tiene toma cerca, usa cable: televisor, computador de escritorio, consola. Además libera el aire para los que sí se mueven.

## Cable

- **Cobre**: Cat 5e soporta 1 Gbps; Cat 6 da más margen y es una buena elección para instalar hoy. El límite es 100 metros por tramo.
- **Fibra**: usa luz, llega a kilómetros y no sufre interferencia eléctrica. No se debe doblar en ángulo cerrado ni mirar por la punta.

Un cable aplastado por una puerta puede bajar de 1.000 a 100 Mbps sin avisar. Si un equipo va lento, cambia el cable antes que el equipo.

## Tres bandas

- **2,4 GHz**: llega lejos y atraviesa mejor las paredes, pero es lenta y está llena de vecinos, Bluetooth y microondas. Muchos aparatos inteligentes solo usan esta.
- **5 GHz**: más rápida, con menos alcance.
- **6 GHz**: más espacio y poco congestionada. Requiere equipos compatibles, con Wi-Fi 6E o Wi-Fi 7.

En 2,4 GHz usa los canales 1, 6 u 11, que no se pisan entre sí.

## Ubicación

El wifi sale en todas las direcciones. Un router en una esquina le regala la mitad al vecino. Ponlo alto, en el centro, a la vista. Lejos del microondas, de espejos y de peceras: el metal refleja y el agua absorbe. Dentro de un gabinete, pierde.

Una aplicación analizadora muestra la señal en dBm. Son números negativos: cerca de -50 es excelente; -67 suele bastar para video; por debajo de -80, aparecen cortes.

## Velocidad compartida

El wifi es una conversación en la que habla uno a la vez por canal. Veinte equipos se reparten el tiempo. Uno muy lejano habla despacio y hace esperar al resto.`,
    example: `MEDICIÓN EN UN APARTAMENTO (ejemplo)

Lugar          Banda     Señal     Descarga
Junto al router  5 GHz   -42 dBm   280 Mbps
Sala             5 GHz   -58 dBm   190 Mbps
Cuarto           5 GHz   -76 dBm    35 Mbps
Cuarto           2,4 GHz -63 dBm    48 Mbps
Escritorio       Cable    -        298 Mbps

Router: en una esquina, dentro de un mueble de metal
Cambio: a la repisa del pasillo, 1,80 m de altura
Cuarto después: 5 GHz, -64 dBm, 140 Mbps. Costo: 0`,
    exampleLanguage: "text",
    slidesTitle: "Cables y wifi",
    slides: [
      {
        title: "Si no se mueve, cable",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Cable", items: ["Televisor", "Computador fijo", "Consola"] },
            { title: "Wifi", items: ["Celular", "Portátil", "Tableta"] },
          ],
        },
      },
      {
        title: "Cobre y fibra",
        diagram: {
          kind: "tabla",
          headers: ["Medio", "Velocidad habitual", "Distancia"],
          rows: [
            ["Cat 5e", "1 Gbps", "100 m"],
            ["Cat 6", "1 Gbps, más en tramos cortos", "100 m"],
            ["Fibra", "1 Gbps o mucho más", "Kilómetros"],
          ],
        },
        note: "Nunca mires por la punta de una fibra conectada.",
      },
      {
        title: "Tres bandas",
        diagram: {
          kind: "tabla",
          headers: ["Banda", "Alcance", "Velocidad"],
          rows: [
            ["2,4 GHz", "Mayor", "Menor"],
            ["5 GHz", "Medio", "Alta"],
            ["6 GHz", "Menor", "Muy alta"],
          ],
        },
      },
      {
        title: "Canales que no se pisan",
        diagram: { kind: "flujo", steps: ["Canal 1", "Canal 6", "Canal 11"] },
        note: "En 2,4 GHz, los intermedios se mezclan con dos vecinos a la vez.",
      },
      {
        title: "Dónde poner el router",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Mal", items: ["Esquina", "Dentro de un mueble", "Junto al microondas"] },
            { title: "Bien", items: ["Centro", "Alto", "A la vista"] },
          ],
        },
      },
      {
        title: "Leer la señal",
        diagram: {
          kind: "tabla",
          headers: ["dBm", "Qué esperar"],
          rows: [
            ["-50", "Excelente"],
            ["-67", "Suficiente para video"],
            ["-80", "Cortes frecuentes"],
          ],
        },
      },
      {
        title: "Moverlo no cuesta",
        diagram: {
          kind: "barras",
          items: [
            { label: "Cuarto, antes", value: 35 },
            { label: "Cuarto, después", value: 140 },
          ],
          unit: "Mbps",
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Cable para lo fijo.",
          "5 GHz cerca, 2,4 lejos.",
          "Mueve el router antes de comprar otro.",
        ],
      },
    ],
    activity: {
      title: "Mapa de señal",
      instructions: `Dibuja el plano de tu casa u oficina y mide en al menos seis puntos. Usa una aplicación de análisis wifi o una prueba de velocidad.

- Anota banda, señal si está disponible, descarga y latencia. Mide dos veces en cada punto.
- Marca obstáculos y fuentes de interferencia.
- Mueve el router o cambia de banda y mide otra vez. Si no puedes moverlo, prueba con el celular desde otra posición.
- Compara con un equipo por cable, si tienes.

Entrega el plano, la tabla y una recomendación sin costo y otra con costo. No agujerees paredes ni abras cajas eléctricas.`,
    },
    questions: [
      opcion(
        "¿Qué equipo debería usar cable primero?",
        "El televisor fijo donde ves películas",
        ["El celular", "La tableta de los niños", "El reloj inteligente"],
        "No se mueve y consume mucho; con cable libera el wifi.",
      ),
      opcion(
        "¿Cuál señal es mejor?",
        "-48 dBm",
        ["-85 dBm", "-70 dBm", "-90 dBm"],
        "En números negativos, el más cercano a cero indica más potencia.",
      ),
      opcion(
        "Un bombillo inteligente no encuentra tu red de 5 GHz. ¿Qué pasa probablemente?",
        "Solo trabaja en 2,4 GHz",
        ["Necesita fibra", "Le falta una dirección pública", "La red es muy segura"],
        "Muchos aparatos del hogar usan únicamente esa banda.",
      ),
      opcion(
        "¿Dónde ubicas el router?",
        "En el centro, alto y despejado",
        ["Dentro de un gabinete metálico", "Junto al microondas", "En el piso, en una esquina"],
        "Reduce obstáculos y reparte la señal.",
      ),
      vf(
        "Un cable dañado puede funcionar, pero a menor velocidad.",
        true,
        "Si fallan algunos pares, los equipos pueden acordar 100 Mbps en vez de 1.000.",
      ),
    ],
    resources: [
      ["Wi-Fi Alliance: generaciones de wifi (en inglés)", "https://www.wi-fi.org/discover-wi-fi"],
    ],
  }),

  "Direcciones IP y máscara de red": clase({
    description:
      "Lees una dirección IP, sabes qué equipos están en la misma red y distingues públicas de privadas.",
    objectives: [
      "Interpretar una dirección IPv4 y su máscara",
      "Calcular red, difusión y equipos en un /24",
      "Reconocer rangos privados y direcciones especiales",
      "Explicar por qué existe IPv6",
    ],
    topics: ["Partes de una IP", "Máscara", "Públicas y privadas", "IPv6"],
    concepts: [
      ["Dirección IP", "Número que identifica a un equipo en una red para enviarle paquetes."],
      ["Máscara de red", "Indica qué parte de la IP señala la red y cuál el equipo."],
      ["Puerta de enlace", "Dirección del router; por ahí salen los paquetes hacia otras redes."],
      [
        "IP privada",
        "Dirección que solo se usa dentro de una red local y se repite en millones de casas.",
      ],
    ],
    theory: `\`192.168.1.25\` son cuatro números de 0 a 255 separados por puntos. Funciona como una dirección postal: una parte dice la calle y otra la casa. La máscara marca dónde termina una y empieza la otra.

## La máscara más común

\`255.255.255.0\`, que también se escribe \`/24\`, dice: "los tres primeros números son la red". En \`192.168.1.25/24\`:

- La red es \`192.168.1.0\`.
- El equipo es el \`25\`.
- \`192.168.1.255\` es la dirección de difusión, para hablarles a todos.
- Quedan 254 direcciones para equipos: de la 1 a la 254.

\`192.168.1.25\` y \`192.168.1.80\` están en la misma red y hablan directamente. \`192.168.2.80\` está en otra, y necesita pasar por un router. Con una máscara equivocada, tu equipo creerá que un vecino está lejos.

El 24 cuenta bits: tres números de 8 bits. Un \`/16\` deja los dos últimos números para equipos.

## Privadas y públicas

Tres rangos se reservan para uso interno: \`10.0.0.0/8\`, \`172.16.0.0/12\` y \`192.168.0.0/16\`. Tu vecino puede tener también un \`192.168.1.25\`; no chocan, porque son redes distintas.

Hacia afuera, tu casa usa una IP pública que asigna el proveedor. El router traduce entre ambas. Muchos proveedores comparten una misma pública entre varios clientes, lo que se llama CGNAT.

## Direcciones especiales

- \`127.0.0.1\`: tu propio equipo.
- \`169.254.x.x\`: pedí una dirección y nadie contestó. Es una pista de avería.

## IPv6

IPv4 tiene unos 4.300 millones de direcciones y no alcanzan. IPv6 usa direcciones como \`2001:db8::25\`, con una cantidad enorme. Las dos conviven hoy, y puedes tener ambas al mismo tiempo.`,
    example: `Equipo A   192.168.1.25  /24     red 192.168.1.0
Equipo B   192.168.1.80  /24     red 192.168.1.0
Equipo C   192.168.2.80  /24     red 192.168.2.0

A con B: misma red, directo
A con C: redes distintas, por el router

Red 192.168.1.0/24
  Red               192.168.1.0
  Primer equipo     192.168.1.1     (suele ser el router)
  Último equipo     192.168.1.254
  Difusión          192.168.1.255
  Equipos posibles  256 − 2 = 254`,
    exampleLanguage: "text",
    slidesTitle: "Direcciones IP y máscara",
    slides: [
      {
        title: "Calle y casa",
        code: {
          language: "text",
          source: `192.168.1  .  25
───────────   ──
   red        equipo

Máscara: 255.255.255.0  =  /24`,
        },
      },
      {
        title: "Una red /24",
        diagram: {
          kind: "tabla",
          headers: ["Dirección", "Para qué"],
          rows: [
            ["192.168.1.0", "Nombre de la red"],
            ["192.168.1.1 a 254", "Equipos"],
            ["192.168.1.255", "Difusión: a todos"],
          ],
        },
        note: "256 direcciones, 254 para equipos.",
      },
      {
        title: "¿Hablan directamente?",
        diagram: {
          kind: "tabla",
          headers: ["A", "B", "¿Misma red /24?"],
          rows: [
            ["192.168.1.25", "192.168.1.80", "Sí"],
            ["192.168.1.25", "192.168.2.80", "No, por el router"],
          ],
        },
      },
      {
        title: "Reservadas para uso interno",
        diagram: {
          kind: "tabla",
          headers: ["Rango", "Muy visto en"],
          rows: [
            ["192.168.x.x", "Casas"],
            ["10.x.x.x", "Empresas"],
            ["172.16.x.x a 172.31.x.x", "Empresas y servidores"],
          ],
        },
      },
      {
        title: "Una pública para toda la casa",
        diagram: {
          kind: "flujo",
          steps: ["Celular 192.168.1.25", "Router traduce (NAT)", "IP pública", "Internet"],
        },
      },
      {
        title: "Pistas en el número",
        diagram: {
          kind: "tabla",
          headers: ["Ves", "Significa"],
          rows: [
            ["127.0.0.1", "Mi propio equipo"],
            ["169.254.x.x", "No recibí dirección"],
          ],
        },
      },
      {
        title: "¿Por qué IPv6?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "IPv4", items: ["4.300 millones", "192.168.1.25"] },
            { title: "IPv6", items: ["Cantidad enorme", "Letras y números, en grupos"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "La máscara separa red y equipo.",
          "/24 son 254 equipos.",
          "169.254 es una alarma.",
        ],
      },
    ],
    activity: {
      title: "Ficha de direcciones",
      instructions: `Averigua en dos equipos tuyos la IP, la máscara y la puerta de enlace. En Windows usa \`ipconfig\`; en un celular mira los detalles de la red wifi.

- Escribe la red, el primer y último equipo y la difusión.
- Explica si ambos equipos están en la misma red.
- Di si tu IP es pública o privada y por qué.

Resuelve: ¿están en la misma red \`10.0.5.12/24\` y \`10.0.6.12/24\`? ¿Y \`172.20.1.5/16\` y \`172.20.9.7/16\`? Justifica.

Propón un plan para una oficina de 40 equipos con espacios para impresoras, cámaras y celulares. No publiques tu IP pública.`,
    },
    questions: [
      opcion(
        "Con máscara /24, ¿qué equipo está en la misma red que 192.168.1.25?",
        "192.168.1.200",
        ["192.168.2.25", "192.168.10.25", "10.0.0.25"],
        "Deben coincidir los tres primeros números.",
      ),
      opcion(
        "¿Cuántos equipos caben en una red /24?",
        "254",
        ["24", "256", "1.024"],
        "De 256 se restan la dirección de red y la de difusión.",
      ),
      opcion(
        "Tu portátil tiene 169.254.10.7. ¿Qué indica?",
        "No consiguió una dirección de la red",
        ["Está en internet con una IP pública", "Funciona perfectamente", "Es un servidor web"],
        "El equipo se asignó una dirección provisional porque nadie respondió.",
      ),
      opcion(
        "¿Por qué tu vecino puede usar también 192.168.1.25?",
        "Porque es privada y cada casa es una red separada",
        [
          "Porque comparten contraseña",
          "Porque uno de los dos no tiene internet",
          "Porque el número cambia cada segundo",
        ],
        "Esas direcciones no se usan directamente en internet.",
      ),
      vf(
        "192.168.1.255 en una red /24 no se asigna a un equipo.",
        true,
        "Es la dirección de difusión.",
      ),
    ],
    resources: [
      [
        "Cloudflare: qué es una dirección IP",
        "https://www.cloudflare.com/es-es/learning/dns/glossary/what-is-my-ip-address/",
      ],
      ["LACNIC: información sobre IPv6 en la región", "https://www.lacnic.net"],
    ],
  }),

  "DHCP: direcciones automáticas": clase({
    description:
      "Entiendes cómo tu celular recibe dirección al conectarse y planeas qué equipos deben tener una fija.",
    objectives: [
      "Describir los cuatro mensajes de DHCP",
      "Definir rango y duración de las asignaciones",
      "Reservar una dirección por MAC",
      "Reconocer un conflicto y un segundo servidor",
    ],
    topics: ["DORA", "Rango y concesión", "Reservas", "Fallas"],
    concepts: [
      ["DHCP", "Servicio que entrega IP, máscara, puerta de enlace y DNS a los equipos."],
      ["Concesión", "Préstamo de una dirección por un tiempo determinado."],
      ["Reserva", "Regla que entrega siempre la misma IP a una MAC."],
      ["Conflicto de IP", "Dos equipos con la misma dirección en una red."],
    ],
    theory: `Llegas a casa de una amiga, escribes la clave del wifi y navegas. Nadie te preguntó por la máscara ni por la puerta de enlace. Lo hizo DHCP, que casi siempre vive en el router.

## Cuatro mensajes

Se recuerdan con DORA, por sus nombres en inglés:

- **Discover**: "¿Hay alguien que reparta direcciones?".
- **Offer**: "Puedes usar la 192.168.1.134".
- **Request**: "Acepto esa".
- **Acknowledge**: "Es tuya por 24 horas".

El primero se grita a toda la red, porque el equipo todavía no sabe a quién dirigirse. A mitad de la concesión, el equipo pide renovar en silencio.

## El rango

El administrador define qué parte se reparte, por ejemplo de \`192.168.1.100\` a \`192.168.1.200\`. El resto queda para equipos fijos. Si el rango tiene 101 direcciones y en un evento llegan 150 celulares, los últimos se quedan sin red. Con visitantes que entran y salen conviene una concesión corta.

## ¿Quién necesita una fija?

La impresora, el servidor de archivos o una cámara: lo que otros equipos buscan siempre en el mismo sitio. Hay dos formas:

- Escribirla **a mano** en el equipo, fuera del rango automático. Hay que recordar dónde está cada una.
- Hacer una **reserva** en el router con la dirección MAC. Es más ordenado, porque todo queda en un solo lugar.

## Cuando falla

- \`169.254.x.x\`: no hubo respuesta. Revisa cable, wifi y router.
- "Conflicto de dirección IP": alguien puso a mano una que el DHCP también entrega.
- Direcciones de otro rango: hay **dos** servidores DHCP. Suele ser un router viejo recién conectado.

Los celulares pueden usar una MAC distinta por red para proteger la privacidad. Si haces una reserva, usa la MAC que muestran en esa red.`,
    example: `PLAN DE DIRECCIONES, oficina 192.168.1.0/24

Uso                    Desde   Hasta   Cómo
Router                 .1      .1      Fija en el equipo
Impresoras y cámaras   .10     .39     Reserva por MAC
Servidor de archivos   .40     .40     Reserva por MAC
Computadores y wifi    .100    .200    DHCP, 24 horas
Sin usar               resto           Para crecer

RESERVA
  Impresora recepción   3C:2A:F4:10:7B:92   →  192.168.1.10`,
    exampleLanguage: "text",
    slidesTitle: "DHCP: direcciones automáticas",
    slides: [
      {
        title: "Nadie te pidió la máscara",
        diagram: {
          kind: "flujo",
          steps: ["Escribes la clave", "DHCP entrega IP, máscara, puerta y DNS", "Navegas"],
        },
      },
      {
        title: "DORA",
        diagram: {
          kind: "tabla",
          headers: ["Mensaje", "Quién", "Dice"],
          rows: [
            ["Discover", "Equipo", "¿Quién reparte?"],
            ["Offer", "Router", "Usa la 192.168.1.134"],
            ["Request", "Equipo", "Acepto"],
            ["Acknowledge", "Router", "Tuya por 24 horas"],
          ],
        },
      },
      {
        title: "El rango se puede acabar",
        diagram: {
          kind: "barras",
          items: [
            { label: "Direcciones disponibles", value: 101 },
            { label: "Celulares en el evento", value: 150 },
          ],
        },
        note: "49 equipos se quedan sin red. Amplía el rango o acorta la concesión.",
      },
      {
        title: "¿Quién necesita siempre la misma?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Automática", items: ["Celulares", "Portátiles", "Visitas"] },
            { title: "Fija o reservada", items: ["Impresora", "Servidor", "Cámara"] },
          ],
        },
      },
      {
        title: "Reservar es más ordenado",
        diagram: {
          kind: "flujo",
          steps: ["MAC de la impresora", "Regla en el router", "Siempre 192.168.1.10"],
        },
      },
      {
        title: "Tres fallas, tres pistas",
        diagram: {
          kind: "tabla",
          headers: ["Ves", "Piensa en"],
          rows: [
            ["169.254.x.x", "Nadie contestó"],
            ["Conflicto de IP", "Una fija dentro del rango"],
            ["Red desconocida", "Otro DHCP conectado"],
          ],
        },
      },
      {
        title: "Un plan cabe en una tabla",
        diagram: {
          kind: "tabla",
          headers: ["Uso", "Rango"],
          rows: [
            ["Router", ".1"],
            ["Equipos fijos", ".10 a .40"],
            ["Automáticas", ".100 a .200"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "DHCP presta, no regala.",
          "Fijas fuera del rango automático.",
          "Un solo servidor DHCP por red.",
        ],
      },
    ],
    activity: {
      title: "Plan de direcciones",
      instructions: `Entra a la configuración de tu router solo si tienes autorización y no cambies nada todavía. Anota el rango de DHCP, la duración y los equipos conectados. Si no tienes acceso, usa los datos del ejemplo.

- Diseña un plan para tu casa u oficina con rango automático, equipos fijos y espacio para crecer.
- Elige dos equipos para reserva y justifica.
- En tu computador consulta con \`ipconfig /all\` si DHCP está habilitado, qué servidor lo entregó y cuándo vence.
- Explica qué pasaría si alguien escribe a mano la dirección .134.

Oculta parte de las direcciones MAC en la entrega.`,
    },
    questions: [
      opcion(
        "¿Qué entrega DHCP además de la IP?",
        "Máscara, puerta de enlace y DNS",
        ["La clave del wifi", "El nombre del usuario", "La factura"],
        "Es lo que el equipo necesita para comunicarse.",
      ),
      opcion(
        "¿Cómo haces que una impresora siempre tenga la misma dirección, con control desde el router?",
        "Con una reserva por MAC",
        ["Apagándola de noche", "Cambiando la clave del wifi", "Con un cable más largo"],
        "El router reconoce la MAC y entrega la dirección asignada.",
      ),
      opcion(
        "Aparece un conflicto de IP. ¿Qué causa es probable?",
        "Alguien puso a mano una dirección que el DHCP también entrega",
        ["El proveedor cortó internet", "La impresora no tiene tinta", "El cable es Cat 6"],
        "Las fijas deben quedar fuera del rango automático.",
      ),
      opcion(
        "Tras conectar un router viejo, varios equipos reciben direcciones de otra red. ¿Qué ocurre?",
        "Hay dos servidores DHCP respondiendo",
        ["El wifi está muy rápido", "Los equipos están dañados", "Falta actualizar el navegador"],
        "Desactiva el DHCP del segundo o usa el modo punto de acceso.",
      ),
      vf(
        "Una dirección entregada por DHCP es del equipo para siempre.",
        false,
        "Es un préstamo que se renueva o vence.",
      ),
    ],
    resources: [
      [
        "Microsoft Learn: protocolo de configuración dinámica de host (DHCP)",
        "https://learn.microsoft.com/es-es/windows-server/networking/technologies/dhcp/dhcp-top",
      ],
    ],
  }),

  "DNS: de nombres a direcciones": clase({
    description:
      "Sigues el camino de un nombre hasta su dirección y usas esa información para resolver fallas.",
    objectives: [
      "Explicar qué hace el DNS y en qué orden consulta",
      "Interpretar registros A, AAAA, CNAME y MX",
      "Usar nslookup",
      "Diferenciar falla de DNS y falla de internet",
    ],
    topics: ["Resolver un nombre", "Caché y TTL", "Registros", "Diagnóstico"],
    concepts: [
      ["DNS", "Sistema que traduce nombres como `ejemplo.co` a direcciones IP."],
      [
        "Servidor DNS que resuelve",
        "Servidor que busca la respuesta por ti. Suele ser del proveedor o uno público.",
      ],
      ["Registro", "Dato publicado de un dominio: dirección, correo, alias."],
      ["TTL", "Tiempo que una respuesta puede guardarse antes de volver a preguntar."],
    ],
    theory: `Los equipos se buscan por números; las personas recordamos nombres. El DNS es el directorio que une ambos mundos, repartido en miles de servidores.

## El camino de una pregunta

Escribes \`www.ejemplo.co\`. Tu equipo revisa si ya lo sabe. Si no, pregunta al servidor que recibió por DHCP. Este, si tampoco lo tiene guardado, pregunta de derecha a izquierda:

- A los servidores **raíz**: ¿quién sabe de \`.co\`?
- A los de **.co**: ¿quién sabe de \`ejemplo.co\`?
- Al servidor **del dominio**: ¿cuál es la dirección de \`www\`?

La respuesta vuelve en milisegundos y se guarda un tiempo, el **TTL**. Por eso un cambio de servidor no se ve igual en todas partes al instante: algunos conservan la respuesta anterior hasta que vence.

## Registros

- **A**: nombre a IPv4.
- **AAAA**: nombre a IPv6.
- **CNAME**: un alias que apunta a otro nombre.
- **MX**: a dónde llega el correo del dominio.
- **TXT**: notas de verificación, muy usadas para demostrar que el dominio es tuyo.

## ¿Es el DNS?

Si \`ping 1.1.1.1\` responde y \`ping ejemplo.co\` dice que no encuentra el host, internet funciona y falla la traducción. Es una de las averías más fáciles de confundir con "se cayó internet".

Con \`nslookup ejemplo.co\` ves qué servidor contestó y qué respondió. \`nslookup ejemplo.co 1.1.1.1\` pregunta a otro. Si el segundo funciona y el primero no, ya sabes dónde está el problema. En Windows, \`ipconfig /flushdns\` borra las respuestas guardadas.

## Servidores públicos

Cloudflare (\`1.1.1.1\`) y Google (\`8.8.8.8\`) ofrecen DNS gratuitos. El servidor que uses puede ver los nombres que consultas. En una empresa no lo cambies sin permiso, porque puedes perder los nombres internos.`,
    example: `# 1. ¿Hay internet?
ping 1.1.1.1
# Respuesta desde 1.1.1.1: tiempo=14ms

# 2. ¿Se traducen los nombres?
ping ejemplo.co
# La solicitud de ping no pudo encontrar el host

# 3. Preguntar al DNS actual y a otro
nslookup ejemplo.co
# Tiempo de espera agotado
nslookup ejemplo.co 1.1.1.1
# Address: 203.0.113.20

# Conclusión: internet funciona; falla el DNS configurado.
# (Dominio, direcciones y respuestas de ejemplo)`,
    exampleLanguage: "bash",
    slidesTitle: "DNS: de nombres a direcciones",
    slides: [
      {
        title: "Un directorio repartido por el mundo",
        diagram: { kind: "flujo", steps: ["ejemplo.co", "DNS", "203.0.113.20"] },
      },
      {
        title: "Se pregunta de derecha a izquierda",
        diagram: {
          kind: "flujo",
          steps: ["Raíz: ¿.co?", ".co: ¿ejemplo.co?", "Dominio: ¿www?", "Respuesta"],
        },
      },
      {
        title: "Primero, lo que ya sabe",
        diagram: {
          kind: "tabla",
          headers: ["Orden", "Dónde busca"],
          rows: [
            ["1", "Memoria del equipo"],
            ["2", "Servidor DNS de tu red"],
            ["3", "Raíz, .co y dominio"],
          ],
        },
      },
      {
        title: "Por qué un cambio tarda",
        points: [
          "Cada respuesta se guarda por su TTL.",
          "Hasta que vence, algunos ven la dirección anterior.",
        ],
      },
      {
        title: "Registros",
        diagram: {
          kind: "tabla",
          headers: ["Tipo", "Dice"],
          rows: [
            ["A", "Dirección IPv4"],
            ["AAAA", "Dirección IPv6"],
            ["CNAME", "Es un alias de otro nombre"],
            ["MX", "Aquí llega el correo"],
            ["TXT", "Nota de verificación"],
          ],
        },
      },
      {
        title: "¿Internet o DNS?",
        code: {
          language: "bash",
          source: `ping 1.1.1.1       # responde
ping ejemplo.co    # no encuentra el host`,
        },
        note: "Hay internet. Falla la traducción.",
      },
      {
        title: "Pregunta a otro servidor",
        code: {
          language: "bash",
          source: `nslookup ejemplo.co
nslookup ejemplo.co 1.1.1.1
ipconfig /flushdns`,
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "El DNS traduce nombres en direcciones.",
          "El TTL explica las diferencias temporales.",
          "Número sí, nombre no: revisa el DNS.",
        ],
      },
    ],
    activity: {
      title: "Investigador de nombres",
      instructions: `En la terminal de tu equipo consulta tres dominios públicos conocidos con \`nslookup\`.

- Anota el servidor que respondió, las IPv4 e IPv6.
- Consulta los registros de correo de uno con \`nslookup -type=mx\`.
- Repite preguntando a \`1.1.1.1\` y compara. Las direcciones pueden variar y eso es normal en sitios grandes.
- Dibuja el camino completo de una de las consultas.

Escribe el diagnóstico de este caso: el chat ya abierto funciona, ninguna página nueva abre y \`ping 8.8.8.8\` responde. ¿Qué pruebas harías y qué cambiarías solo en tu equipo? Explica cómo volver a dejarlo igual.`,
    },
    questions: [
      opcion(
        "`ping 1.1.1.1` responde, pero ninguna página abre por su nombre. ¿Qué revisas?",
        "El DNS",
        ["El cable eléctrico del router", "El monitor", "La tinta de la impresora"],
        "Hay conexión, pero no se traducen los nombres.",
      ),
      opcion(
        "¿Qué registro indica adónde llega el correo de un dominio?",
        "MX",
        ["A", "CNAME", "AAAA"],
        "MX viene de mail exchanger.",
      ),
      opcion(
        "Cambiaste tu página de servidor y una amiga sigue viendo la anterior. ¿Por qué?",
        "Su DNS conserva la respuesta hasta que venza el TTL",
        [
          "Su celular es viejo",
          "La página se copió a su teléfono para siempre",
          "El dominio cambió de dueño",
        ],
        "Las respuestas guardadas se renuevan con el tiempo.",
      ),
      opcion(
        "¿Qué hace `nslookup ejemplo.co 1.1.1.1`?",
        "Pregunta por ese nombre al servidor 1.1.1.1",
        ["Cambia el DNS de la casa", "Apaga la caché", "Compra el dominio"],
        "Es una consulta puntual que ayuda a comparar respuestas.",
      ),
      vf(
        "En la empresa puedes cambiar el DNS de tu equipo sin consultar, porque siempre mejora.",
        false,
        "Podrías perder el acceso a nombres internos y a protecciones de la red.",
      ),
    ],
    resources: [
      ["Cloudflare: qué es el DNS", "https://www.cloudflare.com/es-es/learning/dns/what-is-dns/"],
    ],
  }),

  "Comandos ping, ipconfig y tracert": clase({
    description:
      "Usas tres comandos para ubicar una falla y, sobre todo, aprendes a interpretar lo que responden.",
    objectives: [
      "Leer la salida de ipconfig",
      "Interpretar tiempo, TTL y pérdida en ping",
      "Seguir el camino con tracert",
      "Evitar conclusiones equivocadas",
    ],
    topics: ["ipconfig", "ping", "tracert", "Equivalentes en Mac y Linux"],
    concepts: [
      ["ping", "Comando que envía un paquete y mide si vuelve y en cuánto tiempo."],
      ["ipconfig", "Comando de Windows que muestra la configuración de red del equipo."],
      ["tracert", "Comando que muestra los routers por los que pasa un paquete."],
      ["Pérdida de paquetes", "Porcentaje de paquetes que no volvieron."],
    ],
    theory: `Abre el símbolo del sistema en Windows: tecla de Windows, escribe \`cmd\` y Enter. Estos comandos solo consultan, así que no dañan nada. Úsalos con tus equipos o con servicios públicos conocidos, sin insistir ni recorrer redes ajenas.

## ipconfig: ¿quién soy?

Busca el adaptador que usas, wifi o Ethernet, y lee tres datos: dirección IPv4, máscara y puerta de enlace. Si dice "medios desconectados", ese adaptador no está en uso. Con \`ipconfig /all\` ves además la MAC, el DNS y el servidor DHCP.

## ping: ¿me escuchas?

\`ping 192.168.1.1\` manda cuatro paquetes al router. Mira:

- **tiempo**: a tu router, menos de 10 ms es normal; por wifi puede variar.
- **perdidos**: 0 % es lo esperado. Un 25 % hacia tu propio router señala un problema de wifi o cable.
- **"Tiempo de espera agotado"**: no volvió respuesta.
- **"Host de destino inaccesible"**: no se sabe cómo llegar.

Que no responda no prueba que esté apagado. Muchos servidores bloquean ping a propósito. Con \`ping -t\` sigue sin parar hasta presionar \`Ctrl + C\`: útil para mover un cable y ver si se corta.

## tracert: ¿por dónde va?

Muestra cada router, o salto, y tres tiempos. El primero suele ser tu router; los siguientes, tu proveedor. Un \`*\` en medio es normal si los saltos posteriores responden: ese router no contesta, pero sí deja pasar. Preocúpate cuando el tiempo sube en un punto y **se mantiene alto hasta el final**, o cuando desde ahí nada responde.

## Mac y Linux

\`ping\` no se detiene solo; usa \`ping -c 4\`. En lugar de \`ipconfig\` se usa \`ip addr\` en Linux y \`ifconfig\` en Mac. \`tracert\` se llama \`traceroute\`.

Copia siempre la salida con fecha y hora. "Está lento" no ayuda al proveedor; "40 % de pérdida desde el salto 3 a las 8:10 p. m." sí.`,
    example: `C:\\> ipconfig
   Dirección IPv4 . . . . . . : 192.168.1.25
   Máscara de subred  . . . . : 255.255.255.0
   Puerta de enlace . . . . . : 192.168.1.1

C:\\> ping 192.168.1.1
   Respuesta desde 192.168.1.1: bytes=32 tiempo=3ms TTL=64
   Paquetes: enviados = 4, recibidos = 4, perdidos = 0 (0% perdidos)

C:\\> tracert 1.1.1.1
   1     3 ms     2 ms     3 ms   192.168.1.1
   2    11 ms    10 ms    12 ms   10.20.0.1
   3     *        *        *      Tiempo de espera agotado.
   4    15 ms    14 ms    15 ms   1.1.1.1

El salto 3 no contesta, pero el destino sí. No es una falla.`,
    exampleLanguage: "bash",
    slidesTitle: "ping, ipconfig y tracert",
    slides: [
      {
        title: "Tres preguntas, tres comandos",
        diagram: {
          kind: "tabla",
          headers: ["Pregunta", "Comando"],
          rows: [
            ["¿Quién soy en la red?", "`ipconfig`"],
            ["¿Me escuchas?", "`ping`"],
            ["¿Por dónde va?", "`tracert`"],
          ],
        },
      },
      {
        title: "ipconfig: tres datos",
        code: {
          language: "bash",
          source: `Dirección IPv4   : 192.168.1.25
Máscara          : 255.255.255.0
Puerta de enlace : 192.168.1.1`,
        },
        note: "Si ves 169.254.x.x, no recibiste dirección.",
      },
      {
        title: "Leer un ping",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Bien", "Atención"],
          rows: [
            ["Perdidos", "0 %", "Cualquier pérdida repetida"],
            ["Tiempo al router", "Menos de 10 ms", "Sube y baja mucho"],
          ],
        },
      },
      {
        title: "No responde, ¿está caído?",
        points: ["Quizá bloquea ping.", "Prueba con otro destino.", "Prueba abriendo el servicio."],
      },
      {
        title: "Leer un tracert",
        diagram: {
          kind: "flujo",
          steps: ["1: tu router, 3 ms", "2: proveedor, 11 ms", "3: * * *", "4: destino, 15 ms"],
        },
        note: "El salto 3 no contesta, pero deja pasar. Es normal.",
      },
      {
        title: "Cuándo sí preocuparse",
        diagram: {
          kind: "barras",
          items: [
            { label: "Salto 1", value: 3 },
            { label: "Salto 2", value: 12 },
            { label: "Salto 3", value: 180 },
            { label: "Salto 4", value: 185 },
          ],
          unit: "ms",
        },
        note: "Sube en el salto 3 y se queda alto hasta el final.",
      },
      {
        title: "En otros sistemas",
        diagram: {
          kind: "tabla",
          headers: ["Windows", "Linux", "Mac"],
          rows: [
            ["`ipconfig`", "`ip addr`", "`ifconfig`"],
            ["`ping`", "`ping -c 4`", "`ping -c 4`"],
            ["`tracert`", "`traceroute`", "`traceroute`"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Empieza cerca y avanza hacia fuera.",
          "Un asterisco aislado no es una avería.",
          "Guarda salida, fecha y hora.",
        ],
      },
    ],
    activity: {
      title: "Bitácora de comandos",
      instructions: `En tu equipo ejecuta y guarda la salida de:

- \`ipconfig\` y \`ipconfig /all\`.
- \`ping\` a tu puerta de enlace, a \`1.1.1.1\` y a un nombre conocido.
- \`tracert\` a uno de ellos.

Escribe junto a cada resultado qué significa en tus palabras. Repite los ping lejos del router y compara tiempo y pérdida.

Deja \`ping -t\` hacia tu router, aléjate con el portátil, regresa y detén el comando. Describe qué viste. En la entrega tapa la MAC y la IP pública de tu proveedor. Si solo tienes celular, usa una aplicación de herramientas de red.`,
    },
    questions: [
      opcion(
        "¿Qué comando muestra la puerta de enlace en Windows?",
        "ipconfig",
        ["ping", "tracert", "cls"],
        "Es la dirección de tu router.",
      ),
      opcion(
        "Un sitio abre bien, pero no responde a ping. ¿Qué piensas?",
        "Que probablemente bloquea esas respuestas",
        ["Que está caído", "Que tu equipo tiene virus", "Que tu router está dañado"],
        "Muchos servidores ignoran ping por decisión de quien los administra.",
      ),
      opcion(
        "En un tracert, el salto 3 muestra asteriscos y el 4 responde en 15 ms. ¿Hay falla?",
        "No, ese router solo no contesta",
        ["Sí, internet está cortado", "Sí, hay que cambiar el cable", "Sí, el DNS falló"],
        "El paquete pasó y llegó al destino.",
      ),
      opcion(
        "`ping` a tu router pierde 40 %. ¿Dónde buscas?",
        "Entre tu equipo y el router: wifi o cable",
        ["En el servidor de la página", "En otro país", "En el dominio"],
        "Ese tramo es completamente local.",
      ),
      vf(
        "Una salida de comandos con fecha y hora ayuda al proveedor a investigar.",
        true,
        "Muestra qué tramo falla y cuándo.",
      ),
    ],
    resources: [
      [
        "Microsoft Learn: comando ping",
        "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/ping",
      ],
      [
        "Microsoft Learn: comando tracert",
        "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/tracert",
      ],
    ],
  }),

  "Resolver fallas de conexión paso a paso": clase({
    description:
      'Reemplazas el "reinicia a ver" por un método que encuentra la causa y deja constancia.',
    objectives: [
      "Aplicar un orden de diagnóstico de cerca a lejos",
      "Acotar una falla con preguntas",
      "Cambiar una sola cosa a la vez",
      "Documentar causa y solución",
    ],
    topics: ["Preguntas iniciales", "Orden por capas", "Casos", "Documentar"],
    concepts: [
      ["Síntoma", 'Lo que la persona nota: "no abre la página".'],
      ["Causa raíz", "Lo que origina el problema y, si se corrige, evita que vuelva."],
      ["Aislar", "Reducir el lugar posible de la falla comparando qué funciona y qué no."],
      ["Bitácora", "Registro de fecha, síntoma, pruebas, causa y solución."],
    ],
    theory: `"No hay internet" puede ser un cable suelto, una factura vencida o un DNS caído. Quien prueba al azar a veces acierta, pero no sabe qué arregló, y la falla regresa.

## Primero pregunta

- ¿Qué intentabas hacer y qué mensaje salió?
- ¿Le pasa a un equipo o a todos?
- ¿A un sitio o a todos?
- ¿Desde cuándo? ¿Qué cambió ese día?

Dos respuestas ya eliminan medio mundo. Si falla **un equipo**, revisa ese equipo. Si fallan **todos**, el router o el proveedor. Si falla **un solo sitio**, quizá el sitio.

## De cerca a lejos

- **Físico**: energía, luces, cable, modo avión.
- **Dirección**: \`ipconfig\`. ¿Hay IP válida?
- **Red local**: \`ping\` a la puerta de enlace.
- **Internet**: \`ping 1.1.1.1\`.
- **Nombres**: \`ping\` o \`nslookup\` a un dominio.
- **Aplicación**: otro navegador, ventana privada, otro servicio.

Detente en el primer paso que falle. Ahí está tu problema; lo que sigue fallará como consecuencia.

## Un cambio a la vez

Haz una hipótesis, prueba y observa. Si no sirvió, deshaz antes de intentar otra. Quien cambia cinco cosas crea fallas nuevas.

Reiniciar sirve y tiene orden: ONT o módem, esperar dos minutos, router, esperar, equipo. Anota antes las luces y mensajes, porque el reinicio borra pistas. Si hay que reiniciar cada semana, no está resuelto.

Nunca uses el botón **reset** para reiniciar: borra toda la configuración.

## Cierra el caso

Comprueba con la persona que ya puede hacer lo que quería. Luego escribe tres líneas en la bitácora: síntoma, causa, solución. En seis meses te ahorrarán una tarde.

Si el problema es del proveedor, llama con tus pruebas y pide un número de reporte.`,
    example: `CASO: "No hay internet en el computador de recepción"

Preguntas     Solo ese equipo. Desde ayer, tras mover el escritorio.
Hipótesis     Algo físico

1 Físico      Luz del puerto apagada         ← falla aquí
              Cable aplastado por la pata del escritorio
Cambio        Cable nuevo. Luz encendida.
2 Dirección   192.168.1.112    bien
3 Router      ping 0 % perdidos    bien
4 Internet    ping 1.1.1.1    bien
5 Nombres     abre la página    bien
Confirmación  Recepción envió un correo

BITÁCORA
23/12  Recepción sin red · cable aplastado · cable nuevo y canaleta`,
    exampleLanguage: "text",
    slidesTitle: "Resolver fallas paso a paso",
    slides: [
      {
        title: "Al azar o con método",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Al azar", items: ["Cambia cinco cosas", "No sabe qué sirvió", "Regresa"] },
            { title: "Con método", items: ["Una hipótesis", "Una prueba", "Queda anotado"] },
          ],
        },
      },
      {
        title: "Dos preguntas eliminan medio mundo",
        diagram: {
          kind: "tabla",
          headers: ["Falla", "Mira"],
          rows: [
            ["Un equipo", "Ese equipo"],
            ["Todos los equipos", "Router o proveedor"],
            ["Un solo sitio", "El sitio"],
            ["Todos los sitios", "Conexión o DNS"],
          ],
        },
      },
      {
        title: "De cerca a lejos",
        diagram: {
          kind: "flujo",
          steps: ["Físico", "Dirección", "Router", "Internet", "Nombres", "Aplicación"],
        },
        note: "Detente en el primero que falle.",
      },
      {
        title: "Qué uso en cada paso",
        diagram: {
          kind: "tabla",
          headers: ["Paso", "Prueba"],
          rows: [
            ["Dirección", "`ipconfig`"],
            ["Router", "`ping 192.168.1.1`"],
            ["Internet", "`ping 1.1.1.1`"],
            ["Nombres", "`nslookup ejemplo.co`"],
          ],
        },
      },
      {
        title: "Reiniciar con orden",
        diagram: {
          kind: "flujo",
          steps: ["ONT o módem", "2 minutos", "Router", "2 minutos", "Equipo"],
        },
        note: "Reset no es reiniciar: borra la configuración.",
      },
      {
        title: "Si no sirvió, deshaz",
        diagram: {
          kind: "flujo",
          steps: ["Hipótesis", "Un cambio", "¿Mejoró?", "Si no, vuelve atrás", "Nueva hipótesis"],
        },
      },
      {
        title: "Tres líneas en la bitácora",
        diagram: {
          kind: "tabla",
          headers: ["Síntoma", "Causa", "Solución"],
          rows: [
            ["Recepción sin red", "Cable aplastado", "Cable nuevo y canaleta"],
            ["Páginas no abren", "DNS sin respuesta", "Se cambió el DNS del router"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Pregunta, acota, prueba.",
          "Un cambio cada vez.",
          "Confirma con la persona y anota.",
        ],
      },
    ],
    activity: {
      title: "Cinco casos por resolver",
      instructions: `Para cada caso escribe la pregunta inicial, el primer paso que falla, la causa probable y la prueba que la confirmaría:

- Todos los equipos sin internet; \`ping\` al router responde y a \`1.1.1.1\` no.
- Un portátil con \`169.254.8.3\`; los demás funcionan.
- Navega por wifi en la sala, pero en el cuarto se corta.
- \`ping 1.1.1.1\` responde; ningún nombre abre.
- Solo falla la página del banco, en todos los equipos.

Con permiso, provoca una falla segura en tu casa, como desconectar un cable de red o activar el modo avión, y pide a alguien que siga tu lista para resolverla. Entrega una hoja de diagnóstico y una bitácora con el resultado.`,
    },
    questions: [
      opcion(
        "Ningún equipo navega. El router responde a ping y 1.1.1.1 no. ¿Dónde está la falla?",
        "Entre el router e internet",
        ["En un computador", "En el navegador", "En el teclado"],
        "La red local funciona; el problema aparece al salir.",
      ),
      opcion(
        "¿Qué pruebas primero?",
        "Energía, luces y cables",
        ["Formatear el equipo", "Comprar otro router", "Cambiar el DNS"],
        "Lo físico es rápido de revisar y causa muchas fallas.",
      ),
      opcion(
        "Hiciste un cambio y no mejoró. ¿Qué sigue?",
        "Deshacerlo antes de probar otra cosa",
        ["Hacer cuatro más", "Presionar reset", "Esperar un mes"],
        "Así cada prueba da una respuesta clara.",
      ),
      opcion(
        "¿Qué hace el botón reset del router?",
        "Borra la configuración y vuelve a la de fábrica",
        ["Lo apaga y enciende", "Aumenta la velocidad", "Actualiza el navegador"],
        "Podrías perder los datos de conexión del proveedor. Para reiniciar, corta la energía.",
      ),
      vf(
        "Si reiniciar el router cada semana lo arregla, el problema está resuelto.",
        false,
        "Es un alivio temporal. Falta encontrar la causa.",
      ),
    ],
    resources: [
      [
        "Microsoft: solucionar problemas de conexión wifi en Windows",
        "https://support.microsoft.com/es-es/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c",
      ],
    ],
  }),

  "Seguridad básica del router": clase({
    description:
      "Aseguras la puerta de entrada de tu red y entregas el diagrama y la documentación del proyecto.",
    objectives: [
      "Cambiar los accesos de fábrica",
      "Elegir un cifrado wifi seguro",
      "Separar invitados y aparatos inteligentes",
      "Documentar una red sin exponer secretos",
    ],
    topics: ["Acceso de administrador", "Cifrado wifi", "Red de invitados", "Documentación"],
    concepts: [
      [
        "Clave de administrador",
        "La que permite cambiar la configuración del router. No es la del wifi.",
      ],
      ["WPA3", "Protección más reciente para redes wifi. WPA2 con AES sigue siendo aceptable."],
      ["Red de invitados", "Wifi separada que da internet sin acceso a tus equipos."],
      ["Firmware", "Programa interno del router. Se actualiza para corregir fallas."],
    ],
    theory: `Quien controla tu router controla por dónde pasa todo lo tuyo. Puede cambiar el DNS y llevarte a páginas falsas sin tocar tu computador. Por suerte, unos pocos ajustes cierran casi todas las puertas. Hazlos solo en una red que administres.

## Dos claves distintas

La del **wifi** deja conectarse. La de **administrador** deja cambiar todo. Muchos equipos llegan con \`admin / admin\` o una clave impresa en la etiqueta. Cambia ambas y guárdalas en tu gestor.

Para entrar, escribe en el navegador la puerta de enlace que viste en \`ipconfig\`.

## Los ajustes

- **Cifrado**: WPA3, o WPA2/WPA3 si tienes equipos antiguos. Nunca WEP ni red abierta.
- **Clave del wifi**: larga, de cuatro o cinco palabras al azar.
- **Firmware**: actualización automática si existe.
- **WPS**: desactivado, sobre todo el que usa PIN.
- **Administración remota**: desactivada, para que no se entre desde internet.
- **Nombre de la red**: sin apellido ni apartamento.

Ocultar el nombre de la red no la protege: se descubre con facilidad y complica la conexión.

## Invitados y aparatos

Las visitas, el televisor y los bombillos no necesitan ver tu computador. Ponlos en la red de invitados. Si uno de esos aparatos tiene una falla, el daño queda de ese lado. Comprueba que la impresora esté donde la necesitas.

Revisa de vez en cuando la lista de conectados. Si no reconoces algo, primero identifícalo, porque el nombre raro puede ser tu aspiradora. Si de verdad es ajeno, cambia la clave del wifi.

## Documentar

Diagrama, plan de direcciones, equipos, ajustes y bitácora. Escribe "clave guardada en el gestor", nunca la clave. Haz una copia de la configuración del router y guárdala segura: también contiene secretos.`,
    example: `LISTA DE SEGURIDAD, router de la oficina

Ajuste                    Antes            Ahora
Clave de administrador    admin            Única, en el gestor
Cifrado                   WPA2 TKIP        WPA2/WPA3
WPS                       Activo           Desactivado
Administración remota     Activa           Desactivada
Firmware                  2021             Al día, automático
Invitados                 No había         "Corte-Visitas"

Quién está dónde
  Red principal   PC1, PC2, impresora
  Invitados       celulares de clientes, televisor

Copia de la configuración: hecha, guardada con clave`,
    exampleLanguage: "text",
    slidesTitle: "Seguridad básica del router",
    slides: [
      {
        title: "Quien controla el router",
        diagram: {
          kind: "flujo",
          steps: [
            "Entra al router",
            "Cambia el DNS",
            "Escribes tu banco",
            "Llegas a una página falsa",
          ],
        },
      },
      {
        title: "Dos claves, dos poderes",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Clave del wifi", items: ["Conectarse"] },
            { title: "Clave de administrador", items: ["Cambiar todo"] },
          ],
        },
        note: "Cambia las dos. Que sean distintas.",
      },
      {
        title: "Cifrado",
        diagram: {
          kind: "tabla",
          headers: ["Opción", "¿Usar?"],
          rows: [
            ["WPA3", "Sí"],
            ["WPA2/WPA3 mixto", "Sí, con equipos antiguos"],
            ["WPA2 con AES", "Aceptable"],
            ["WEP o abierta", "Nunca"],
          ],
        },
      },
      {
        title: "Apaga lo que no usas",
        points: ["WPS.", "Administración desde internet.", "Puertos abiertos que nadie recuerda."],
      },
      {
        title: "Separa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Principal", items: ["Computadores", "Impresora"] },
            { title: "Invitados", items: ["Visitas", "Televisor", "Bombillos"] },
          ],
        },
      },
      {
        title: "Mito: esconder la red",
        points: [
          "El nombre se descubre fácilmente.",
          "Complica la conexión.",
          "Protege una clave larga con buen cifrado.",
        ],
      },
      {
        title: "Documenta sin secretos",
        diagram: {
          kind: "tabla",
          headers: ["Sí", "No"],
          rows: [
            ["Modelo y ubicación", "Claves"],
            ["Plan de direcciones", "Códigos QR del wifi"],
            ['"Clave en el gestor"', "Capturas con la clave visible"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Cambia lo que viene de fábrica.",
          "WPA3 o WPA2, firmware al día.",
          "Invitados aparte y todo documentado.",
        ],
      },
    ],
    activity: {
      title: "Proyecto: documenta una red",
      instructions: `Entrega la documentación de la red de una casa u oficina, con autorización de quien la administra:

- Diagrama con proveedor, router, switches, puntos de acceso, equipos y medio de conexión.
- Plan de direcciones con rango DHCP y reservas.
- Mapa de señal con al menos seis mediciones.
- Resultados de \`ipconfig\`, \`ping\` y \`tracert\` explicados.
- Lista de seguridad con antes, ahora y pendiente.
- Guía de diagnóstico de una página y bitácora con un caso.

Haz los cambios de uno en uno y guarda antes una copia de la configuración. Si no puedes modificar el router, presenta recomendaciones. Oculta claves, MAC completas e IP pública. Pide a otra persona que ubique tres equipos usando solo tu documento.`,
    },
    questions: [
      opcion(
        "¿Para qué sirve la clave de administrador del router?",
        "Para cambiar su configuración",
        [
          "Para conectarse al wifi como visita",
          "Para pagar el internet",
          "Para encender el computador",
        ],
        "Por eso es la primera que se cambia.",
      ),
      opcion(
        "¿Qué cifrado eliges si todos tus equipos lo soportan?",
        "WPA3",
        ["WEP", "Ninguno", "WPA con TKIP"],
        "Es la protección más reciente de las opciones.",
      ),
      opcion(
        "¿Dónde conectas un televisor inteligente que solo necesita internet?",
        "En la red de invitados",
        ["En una red abierta", "En la del vecino", "Directamente al proveedor"],
        "Queda separado de tus computadores y archivos.",
      ),
      opcion(
        "¿Qué escribes en la documentación sobre la clave del wifi?",
        "Que está guardada en el gestor",
        ["La clave completa", "Una foto de la etiqueta", "La clave al revés"],
        "El documento puede compartirse; el secreto, no.",
      ),
      vf(
        "Ocultar el nombre de la red es suficiente para protegerla.",
        false,
        "Se descubre fácilmente. Lo que protege es el cifrado con una clave larga.",
      ),
    ],
    resources: [
      ["INCIBE (España): protege tu wifi", "https://www.incibe.es/ciudadania"],
      [
        "Wi-Fi Alliance: seguridad y WPA3 (en inglés)",
        "https://www.wi-fi.org/discover-wi-fi/security",
      ],
    ],
  }),
  "Modelo OSI: siete capas para encontrar una falla": clase({
    description:
      "Usas las siete capas del modelo OSI como un mapa para ubicar fallas y entender dónde actúa cada protección.",
    objectives: [
      "Nombrar las siete capas y su función",
      "Relacionarlas con TCP/IP",
      "Ubicar una falla por capa",
    ],
    topics: [
      "Para qué sirve un modelo",
      "Las siete capas",
      "Encapsulación",
      "Diagnóstico por capas",
    ],
    concepts: [
      ["Modelo OSI", "Referencia de siete capas que describe cómo se comunican los equipos."],
      ["Capa", "Nivel con una función concreta que presta servicio al nivel de arriba."],
      ["Encapsulación", "Agregar información de control a los datos al pasar por cada capa."],
      ["Trama", "Unidad de datos que circula dentro de una red local."],
    ],
    theory: `Un envío pasa por muchas manos: escribes la carta, la metes en un sobre, alguien la lleva al camión y el camión usa una carretera. Si no llega, preguntar "¿en qué parte se perdió?" es mejor que mandar otra. El **modelo OSI** permite hacer esa pregunta en una red.

## Las siete capas

- **7 Aplicación**: el servicio que usas, como HTTP o DNS.
- **6 Presentación**: formato y cifrado de los datos.
- **5 Sesión**: abrir y mantener la conversación.
- **4 Transporte**: TCP o UDP y puertos.
- **3 Red**: direcciones IP y rutas; aquí trabaja el router.
- **2 Enlace**: direcciones MAC y tramas; aquí trabaja el switch.
- **1 Física**: cable, luz o radio.

## Un mapa, no el territorio

Internet funciona con **TCP/IP**, que reúne varias de estas capas en cuatro. OSI se usa para enseñar, conversar y diagnosticar. Algunas tecnologías no encajan perfecto: no pelees por eso.

## Subir y bajar

Al enviar, cada capa agrega su sobre: eso es **encapsular**. Al recibir, se abren en orden contrario. El router mira la dirección IP; no necesita leer tu mensaje.

## Diagnosticar

Empieza por abajo si nada funciona: ¿luz en el cable?, ¿tiene IP?, ¿responde la puerta de enlace?, ¿resuelve nombres?, ¿abre el sitio? Si solo falla una aplicación, empieza por arriba.

## Cada defensa en su piso

Cerrar el cuarto de equipos protege la capa 1. Un cortafuegos sencillo filtra en la 3 y la 4. HTTPS cuida el contenido. Ninguna reemplaza a las demás.`,
    example: `CASO: "no me abre la página del colegio" (inventado)

 Capa          Prueba                          Resultado            Conclusión
 1 Física      ¿Luz del cable o wifi?          Encendida            Bien
 2 Enlace      ¿Conectado a la red correcta?   Sí                   Bien
 3 Red         ping 192.168.1.1                Responde             Bien
 3 Red         ping a una IP pública           Responde             Hay internet
 7 DNS         nslookup colegio.example        "No se encuentra"    ← aquí
 7 Web         Abrir otra página               Abre                 La web funciona

La falla está en el nombre: DNS mal configurado o dominio vencido.
No hacía falta reiniciar el router ni cambiar el cable.

REGLA PARA RECORDAR (de la 1 a la 7)
Física, Enlace, Red, Transporte, Sesión, Presentación, Aplicación
"Fui En Ruta, Traje Seis Panes Apanados"`,
    exampleLanguage: "text",
    slidesTitle: "¿En qué piso está el problema?",
    slides: [
      {
        title: "¿Dónde se perdió la carta?",
        diagram: { kind: "flujo", steps: ["Carta", "Sobre", "Camión", "Carretera", "Destino"] },
      },
      {
        title: "Siete pisos",
        diagram: {
          kind: "tabla",
          headers: ["Capa", "Se ocupa de"],
          rows: [
            ["7 Aplicación", "HTTP, DNS"],
            ["6 Presentación", "Formato y cifrado"],
            ["5 Sesión", "La conversación"],
            ["4 Transporte", "TCP, UDP, puertos"],
            ["3 Red", "IP y rutas"],
            ["2 Enlace", "MAC y tramas"],
            ["1 Física", "Cable, luz, radio"],
          ],
        },
      },
      {
        title: "Dos mapas del mismo lugar",
        diagram: {
          kind: "tabla",
          headers: ["OSI", "TCP/IP"],
          rows: [
            ["7, 6 y 5", "Aplicación"],
            ["4", "Transporte"],
            ["3", "Internet"],
            ["2 y 1", "Acceso a la red"],
          ],
        },
      },
      {
        title: "Un sobre dentro de otro",
        diagram: { kind: "flujo", steps: ["Mensaje", "+ puerto", "+ IP", "+ MAC", "Señal"] },
      },
      {
        title: "¿Por dónde empiezo?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Nada funciona", items: ["Desde abajo", "Cable, IP, router"] },
            {
              title: "Falla una sola aplicación",
              items: ["Desde arriba", "Servicio, nombre, puerto"],
            },
          ],
        },
      },
      {
        title: "Una defensa en cada piso",
        diagram: {
          kind: "tabla",
          headers: ["Capa", "Defensa"],
          rows: [
            ["1", "Cuarto con llave"],
            ["2", "Control de puertos del switch"],
            ["3 y 4", "Cortafuegos"],
            ["7", "Actualizar y validar"],
          ],
        },
      },
      {
        title: "Al terminar, pregúntate",
        points: [
          "¿Puedo nombrar las siete?",
          "¿Dónde trabajan router y switch?",
          "¿Qué capa probaría primero?",
        ],
      },
    ],
    activity: {
      title: "Detective de capas",
      instructions: `Resuelve cinco casos: cable suelto, IP repetida, puerta de enlace incorrecta, DNS que no responde y servicio caído.

- Para cada uno escribe el síntoma que vería la persona, la capa y la prueba que lo confirma.
- Haz en tu propia red las pruebas de las capas 1, 3 y 7 y registra los resultados sin publicar datos privados.
- Dibuja un mensaje pasando por las capas en el envío y en la recepción.
- Inventa tu frase para recordar el orden.`,
    },
    questions: [
      opcion(
        "¿En qué capa trabaja un router al decidir la ruta?",
        "Capa 3, Red",
        ["Capa 1, Física", "Capa 7, Aplicación", "Capa 5, Sesión"],
        "Usa direcciones IP para elegir el camino.",
      ),
      opcion(
        "Responde una IP pública, pero ningún nombre se resuelve. ¿Qué revisas?",
        "DNS",
        ["El cable", "La pantalla", "La dirección MAC"],
        "Hay conexión; falla la traducción de nombres.",
      ),
      opcion(
        "¿Qué es encapsular?",
        "Agregar datos de control al bajar por las capas",
        ["Borrar el mensaje", "Cambiar de proveedor", "Aumentar la velocidad"],
        "Cada capa pone su propio sobre.",
      ),
      opcion(
        "¿Qué capa incluye TCP, UDP y los puertos?",
        "Transporte",
        ["Enlace", "Presentación", "Física"],
        "Es la capa 4.",
      ),
      vf(
        "Internet usa exactamente siete programas, uno por cada capa OSI.",
        false,
        "OSI es un modelo de referencia; Internet usa la familia TCP/IP.",
      ),
    ],
    resources: [
      [
        "Cloudflare: qué es el modelo OSI",
        "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/",
      ],
    ],
  }),

  "Subredes: dividir una red con sentido": clase({
    description:
      "Calculas cuántos equipos caben en una subred, encuentras sus direcciones límite y separas invitados, trabajo y cámaras.",
    objectives: [
      "Interpretar la notación /24, /26 o /30",
      "Calcular red, difusión y equipos",
      "Planear subredes con crecimiento",
    ],
    topics: ["Por qué dividir", "Notación CIDR", "Cálculo", "Plan de direcciones"],
    concepts: [
      ["Subred", "Parte de una red con su propio rango de direcciones."],
      ["CIDR", "Notación con barra que indica cuántos bits identifican la red, como /26."],
      ["Dirección de red", "Primera dirección del rango; identifica a la subred."],
      [
        "Dirección de difusión",
        "Última dirección del rango; llega a todos los equipos de la subred.",
      ],
    ],
    theory: `En una oficina, el computador de contabilidad, la cámara de la entrada y el celular de un visitante comparten la misma red. Funciona. También permite que un equipo infectado intente hablar con todos. Dividir pone paredes y puertas.

## La barra

Una dirección IPv4 tiene 32 bits. En \`192.168.10.0/24\`, los primeros 24 identifican la red y quedan 8 para equipos: 2⁸ = 256 direcciones. Se restan dos, la **de red** y la **de difusión**: 254 utilizables.

Cada bit que le das a la red **divide por dos** el tamaño: /25 tiene 128 direcciones, /26 tiene 64, /27 tiene 32, /28 tiene 16.

## El método del salto

Para un /26, el tamaño es 64: las subredes empiezan en 0, 64, 128 y 192. ¿Dónde está \`192.168.10.100\`? Entre 64 y 127. Entonces:

- Red: \`192.168.10.64\`
- Primera utilizable: \`.65\`
- Última utilizable: \`.126\`
- Difusión: \`.127\`
- Máscara: 256 − 64 = \`255.255.255.192\`

## Planear

Cuenta equipos por grupo, agrega crecimiento y elige el tamaño siguiente. Para 40 equipos, un /27 con 30 no alcanza; un /26 con 62, sí. Asigna primero la subred más grande y no superpongas rangos.

## Dividir no basta

Las subredes se comunican a través de un router. Si no hay **reglas**, los invitados llegarán a contabilidad por un camino un poco más largo. La protección aparece cuando un cortafuegos permite solo lo necesario. En la misma instalación física suele lograrse con VLAN, que separan el tráfico en el switch.

Practica en papel o en un simulador, nunca cambiando la red de tu trabajo sin permiso.`,
    example: `PLAN · Centro comunitario (inventado) · bloque 192.168.10.0/24

 Grupo       Equipos  Con crecimiento  Tamaño       Red    Utilizables     Difusión
 Aula          40          50          /26 (62)     .0     .1 – .62        .63
 Invitados     25          45          /26 (62)     .64    .65 – .126      .127
 Oficina       12          20          /27 (30)     .128   .129 – .158     .159
 Cámaras        6          10          /28 (14)     .160   .161 – .174     .175
 Libre                                              .176 – .255

REGLAS DEL CORTAFUEGOS
 Invitados → Internet            Permitir
 Invitados → cualquier interna   Bloquear
 Oficina   → Cámaras             Permitir solo ver video
 Cámaras   → Internet            Bloquear

COMPROBACIÓN: ¿192.168.10.140 es de oficina? 128 ≤ 140 ≤ 159. Sí.`,
    exampleLanguage: "text",
    slidesTitle: "Separar para ordenar y proteger",
    slides: [
      {
        title: "Todos en la misma sala",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Una sola red", items: ["Contabilidad", "Cámara", "Visitante"] },
            { title: "Con subredes", items: ["Cada grupo en su sala", "Una puerta con reglas"] },
          ],
        },
      },
      {
        title: "Cada bit divide por dos",
        diagram: {
          kind: "barras",
          items: [
            { label: "/24", value: 256 },
            { label: "/25", value: 128 },
            { label: "/26", value: 64 },
            { label: "/27", value: 32 },
            { label: "/28", value: 16 },
          ],
          unit: "direcciones",
        },
      },
      {
        title: "Siempre se restan dos",
        diagram: { kind: "flujo", steps: ["/26 = 64", "− red", "− difusión", "62 equipos"] },
      },
      {
        title: "Método del salto",
        diagram: {
          kind: "flujo",
          steps: ["Tamaño 64", "0, 64, 128, 192", ".100 cae entre 64 y 127", "Red .64"],
        },
      },
      {
        title: "¿Qué tamaño pido?",
        diagram: {
          kind: "tabla",
          headers: ["Necesito", "Elijo", "Caben"],
          rows: [
            ["10", "/28", "14"],
            ["25", "/27", "30"],
            ["50", "/26", "62"],
            ["100", "/25", "126"],
          ],
        },
      },
      {
        title: "Paredes y puertas",
        points: ["La subred separa.", "El router comunica.", "El cortafuegos decide."],
      },
      {
        title: "Verifica tu plan",
        points: ["Sin rangos superpuestos.", "Con espacio para crecer.", "Reglas entre grupos."],
      },
    ],
    activity: {
      title: "Red para una escuela pequeña",
      instructions: `Diseña en papel, a partir de \`192.168.50.0/24\`: estudiantes 55 equipos, docentes 18, administración 8 y cámaras 5.

- Suma un crecimiento razonable y escoge el tamaño de cada subred.
- Escribe red, rango utilizable, difusión y máscara.
- Ubica a qué grupo pertenecen \`.70\`, \`.100\` y \`.127\`.
- Escribe cinco reglas entre grupos y justifícalas.
- Comprueba tus rangos con una calculadora de subredes y corrige.`,
    },
    questions: [
      opcion(
        "¿Cuántos equipos admite un /27?",
        "30",
        ["32", "27", "62"],
        "32 direcciones menos la de red y la de difusión.",
      ),
      opcion(
        "¿A qué red /26 pertenece 192.168.1.130?",
        "192.168.1.128",
        ["192.168.1.64", "192.168.1.0", "192.168.1.130"],
        "Los saltos son 0, 64, 128 y 192; 130 está en el tercero.",
      ),
      opcion(
        "Necesitas 40 equipos. ¿Cuál es el tamaño más ajustado?",
        "/26",
        ["/27", "/28", "/30"],
        "Un /27 solo admite 30.",
      ),
      opcion(
        "¿Qué falta si invitados y contabilidad están en subredes distintas, pero se alcanzan?",
        "Reglas en el cortafuegos",
        ["Un cable más largo", "Más direcciones", "Otro navegador"],
        "El router los comunica si nadie lo restringe.",
      ),
      vf(
        "En cada subred IPv4 común, la última dirección se reserva para difusión.",
        true,
        "Por eso no se asigna a un equipo.",
      ),
    ],
    resources: [
      [
        "Cloudflare: qué es una subred",
        "https://www.cloudflare.com/learning/network-layer/what-is-a-subnet/",
      ],
    ],
  }),
};

export default content;
