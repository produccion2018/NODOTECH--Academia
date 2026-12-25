import { material, opcion, vf } from "../define";

export default material({
  welcome: {
    photo: "router",
    hello:
      "La próxima vez que «se caiga internet» vas a saber si es tu equipo, tu router o el proveedor, y podrás demostrarlo.",
    hook: [
      "Apagar y prender no es un diagnóstico",
      "A veces funciona, y nadie sabe por qué. En cuatro semanas vas a cambiar la adivinanza por cinco comprobaciones en orden.",
    ],
    firstWeek: [
      "Dale la vuelta a tu router y lee la etiqueta: marca, modelo y dirección de acceso",
      "Cuenta cuántos equipos se conectan en tu casa",
      "Dibuja por dónde llega internet hasta tu celular",
      "Mide la velocidad cerca del router y en la habitación más lejana",
    ],
    ai: "Un asistente puede ayudarte a leer la salida de un comando. Antes de pegarla, quita tu dirección pública y el nombre de tu red.",
    doubts: [
      [
        "¿Puedo dañar mi conexión?",
        "Trabajas con cambios que se pueden deshacer y guardas la configuración antes",
      ],
      ["¿Necesito equipos especiales?", "No. Bastan tu router y un computador"],
      [
        "¿Puedo practicar en la red del trabajo?",
        "Solo con autorización escrita de quien la administra",
      ],
    ],
    closing:
      "Pide permiso antes de tocar una red que no es tuya, incluso para mirar. En este curso se trabaja siempre con la propia o con autorización.",
  },
  intro: {
    photo: "fibra",
    lead: "Una red permite que varios equipos compartan información siguiendo las mismas reglas.",
    ideas: [
      [
        "Lo que ocurre al abrir una página",
        { kind: "flujo", steps: ["Tu celular", "Wifi", "Router", "Proveedor", "Servidor"] },
        "Si algo falla, falla en uno de esos tramos. Diagnosticar es encontrar cuál.",
      ],
      [
        "Una red se parece a un edificio",
        {
          kind: "tabla",
          headers: ["Edificio", "Red"],
          rows: [
            ["Número de apartamento", "Dirección IP"],
            ["Portería", "Puerta de enlace"],
            ["Directorio de nombres", "DNS"],
            ["Quien asigna las llaves", "DHCP"],
          ],
        },
      ],
    ],
    tools: [
      ["Router de tu casa", "Ver y cambiar la configuración"],
      ["Línea de comandos", "Usar `ping`, `ipconfig` y `tracert`"],
      ["Simulador gratuito", "Practicar sin arriesgar tu red"],
      ["Programa de dibujo o papel", "Hacer el diagrama"],
    ],
    closing:
      "Haz hoy el dibujo de tu red, aunque esté incompleto. En la última semana lo compararás con el que vas a entregar.",
  },
  project: {
    brief:
      "Documentas la red de una casa o de una oficina pequeña: cómo está conectada, qué direcciones usa, qué tan protegida está y cómo comprobaste que funciona. Alguien que no la conoce debe poder mantenerla con tu documento.",
    requirements: [
      "Autorización de quien es dueño de la red",
      "Diagrama con equipos, conexiones y tipo de enlace",
      "Tabla de direcciones: red, máscara, puerta de enlace, DNS y rango automático",
      "Router con clave de administrador cambiada, cifrado WPA2 o WPA3 y red de invitados si el equipo la ofrece",
      "Cuatro pruebas con su resultado",
      "Una falla provocada y resuelta paso a paso",
    ],
    deliverables: [
      "Documento de tres a cinco páginas",
      "Diagrama legible en una hoja",
      "Evidencias sin claves ni dirección pública",
    ],
    criteria: [
      "El diagrama coincide con la realidad",
      "Las direcciones son coherentes entre sí",
      "El diagnóstico sigue un orden y no salta a conclusiones",
      "No se publica información que ponga en riesgo la red",
    ],
  },
  milestones: [
    {
      after: "modulo-2",
      title: "Diagrama y tabla de direcciones",
      objective: "Describir la red tal como es antes de cambiarle algo.",
      steps: [
        "Lista todos los equipos conectados. Compara tu lista con la que muestra el router.",
        "Dibuja el diagrama con cables y wifi diferenciados.",
        "Completa la tabla de direcciones con `ipconfig` y la página del router.",
        "Marca un equipo que no reconozcas o que no debería estar.",
      ],
      deliverable: "Diagrama y tabla, con las claves ocultas",
      criteria: [
        "No falta ningún equipo",
        "Red, máscara y puerta de enlace son compatibles",
        "Los símbolos tienen leyenda",
      ],
      feedback:
        "Si una dirección no encaja con las demás, revisa la máscara y si ese equipo está en la red de invitados. Corrige la tabla antes de empezar con las pruebas.",
      days: 18,
    },
  ],
  modules: {
    "modulo-1": {
      photo: "cables",
      lead: "Reconoces cada aparato, qué hace y en qué capa podría estar la falla.",
      why: [
        "Saber qué hace cada caja",
        "Muchas personas llaman «el wifi» a todo. Distinguir router, switch y punto de acceso te ahorra comprar el equipo que no necesitas.",
      ],
      ideas: [
        [
          "Tres aparatos, tres trabajos",
          {
            kind: "tabla",
            headers: ["Equipo", "Trabajo"],
            rows: [
              ["Router", "Une tu red con otra, como internet"],
              ["Switch", "Conecta varios equipos por cable"],
              ["Punto de acceso", "Da señal inalámbrica"],
            ],
          },
          "El aparato de tu casa suele hacer los tres a la vez.",
        ],
        [
          "Buscar la falla de abajo hacia arriba",
          {
            kind: "flujo",
            steps: [
              "¿Hay luz y cable?",
              "¿Hay red local?",
              "¿Hay dirección?",
              "¿Hay internet?",
              "¿Falla solo una app?",
            ],
          },
        ],
      ],
      before: ["Leíste la etiqueta de tu router", "Tu primer dibujo está hecho"],
      project: "Haces el inventario de equipos y la primera versión del diagrama.",
      check: [
        "¿Cuándo conviene un cable aunque haya wifi?",
        "¿Qué diferencia hay entre estar conectado al wifi y tener internet?",
        "¿En qué capa está un cable roto?",
      ],
      guide: {
        title: "Inventario de tu red",
        objective: "saber qué hay conectado y cómo.",
        minutes: 60,
        steps: [
          "Recorre la casa u oficina y anota cada equipo conectado y por dónde.",
          "Entra a la página del router y mira la lista de dispositivos.",
          "Identifica los que no reconozcas comparando nombre y marca.",
          "Mide la velocidad en tres lugares y márcala en el dibujo.",
          "Desconecta el cable de un equipo y describe qué deja de funcionar y qué no.",
        ],
        deliverable: "Lista de equipos y dibujo con las tres mediciones",
        criteria: [
          "Aparecen también televisores, impresoras y cámaras",
          "Se distingue cable de wifi",
          "La prueba del cable está explicada",
        ],
        feedback:
          "Si la lista del router tiene nombres incomprensibles, apaga un equipo y mira cuál desaparece.",
      },
    },
    "modulo-2": {
      photo: "postes",
      lead: "Entiendes las direcciones, quién las reparte y cómo un nombre se convierte en número.",
      why: [
        "«Conectado, sin internet»",
        "Ese mensaje casi siempre se explica con cuatro datos: dirección, máscara, puerta de enlace y DNS. Cuando los sabes leer, deja de ser un misterio.",
      ],
      ideas: [
        [
          "Leer una dirección",
          {
            kind: "tabla",
            headers: ["Dato", "Valor", "Dice"],
            rows: [
              ["IP", "192.168.1.34", "Este equipo"],
              ["Máscara", "255.255.255.0", "Los tres primeros números son la red"],
              ["Puerta de enlace", "192.168.1.1", "La salida"],
              ["DNS", "192.168.1.1", "A quién le pregunta los nombres"],
            ],
          },
        ],
        [
          "Dividir para ordenar",
          {
            kind: "comparacion",
            columns: [
              {
                title: "Una sola red",
                items: ["Las visitas ven tu impresora", "Un equipo infectado alcanza a todos"],
              },
              {
                title: "Dos subredes",
                items: ["Invitados aparte", "Los problemas quedan contenidos"],
              },
            ],
          },
        ],
      ],
      before: ["Reconoces los equipos de tu red", "Sabes abrir la línea de comandos"],
      project: "Completas la tabla de direcciones y entregas el diagrama corregido.",
      check: [
        "¿Qué indica una dirección que empieza por 169.254?",
        "¿Cuántos equipos caben en una red con máscara 255.255.255.0?",
        "¿Por qué a veces abre una dirección numérica y no un nombre?",
      ],
      guide: {
        title: "La ficha de direcciones",
        objective: "documentar los datos que permiten diagnosticar.",
        minutes: 80,
        steps: [
          "Ejecuta `ipconfig /all` en Windows, o su equivalente en tu sistema, y copia los cuatro datos.",
          "Repite en otro equipo y compara qué coincide y qué cambia.",
          "Busca en el router el rango que reparte DHCP y cuántas direcciones son.",
          "Divide en papel 192.168.10.0/24 en cuatro partes iguales y escribe el rango de cada una.",
          "Consulta un nombre con `nslookup` y anota qué servidor respondió.",
        ],
        deliverable: "Tabla de dos equipos, rango DHCP y el ejercicio de subredes",
        criteria: [
          "Los dos equipos comparten red y puerta de enlace",
          "Las cuatro subredes no se pisan",
          "Identifica el servidor DNS",
        ],
        feedback:
          "En el ejercicio, cada parte tiene 64 direcciones y la primera y la última no se asignan a equipos. Si te dio 63, contaste desde uno.",
      },
    },
    "modulo-3": {
      photo: "terminal",
      lead: "Diagnosticas con orden, dejas segura la red y escribes lo que hiciste.",
      why: [
        "Una prueba por vez",
        "Quien cambia tres cosas a la vez puede arreglar el problema y no saber cómo. La siguiente vez vuelve a empezar de cero.",
      ],
      ideas: [
        [
          "Qué demuestra cada prueba",
          {
            kind: "tabla",
            headers: ["Prueba", "Si responde"],
            rows: [
              ["`ping 127.0.0.1`", "Tu equipo procesa la red"],
              ["`ping` a la puerta de enlace", "Llegas al router"],
              ["`ping 8.8.8.8`", "Hay salida a internet"],
              ["`ping` a un nombre", "También funciona el DNS"],
            ],
          },
          "Algunos servidores no responden a `ping` a propósito. Que no conteste no siempre es una falla.",
        ],
        [
          "Router más seguro en diez minutos",
          [
            "Cambia la clave de administrador",
            "Usa WPA2 o WPA3",
            "Desactiva WPS",
            "Actualiza el programa del equipo",
          ],
        ],
      ],
      before: [
        "Tu tabla de direcciones está corregida",
        "Puedes entrar a la configuración del router",
      ],
      project: "Haces las pruebas, aseguras el router y completas el documento.",
      check: [
        "Responde 8.8.8.8 y no abre ninguna página: ¿qué falla?",
        "¿Por qué se guarda la configuración antes de cambiarla?",
        "¿Qué dato de tu red no debería aparecer en el informe?",
      ],
      guide: {
        title: "Una falla a propósito",
        objective: "practicar un diagnóstico completo y documentado.",
        minutes: 100,
        needs: ["Autorización del dueño de la red", "Copia de la configuración del router"],
        steps: [
          "Ejecuta las cuatro pruebas con la red sana y guarda los resultados.",
          "Pon a mano un DNS inexistente en un solo equipo y vuelve a probar.",
          "Compara y escribe qué cambió y qué conclusión permite.",
          "Restaura el ajuste automático y comprueba.",
          "Aplica las cuatro medidas al router y verifica que todos los equipos siguen conectados.",
        ],
        deliverable: "Tabla antes, durante y después, y lista de medidas aplicadas",
        criteria: [
          "Se cambió un solo elemento",
          "La conclusión se apoya en las pruebas",
          "Todo quedó restaurado",
        ],
        feedback:
          "Si durante la falla todavía abrían algunas páginas, el equipo recordaba nombres: limpia esa memoria con `ipconfig /flushdns` y repite.",
      },
    },
  },
  exams: {
    "modulo-3": {
      title: "Parcial: Fundamentos de redes",
      questions: [
        opcion(
          "Hacen falta seis puertos más para conectar computadores por cable en una oficina. Se compra",
          "un switch",
          ["otro proveedor", "un punto de acceso", "un servidor DNS"],
          "El switch agrega puertos dentro de la misma red.",
        ),
        opcion(
          "El celular muestra wifi con señal completa y no abre nada. Eso significa que",
          "hay enlace con el router, pero no necesariamente salida a internet",
          ["el celular está dañado", "la señal es débil", "falta memoria"],
          "La señal mide el tramo hasta el punto de acceso, nada más.",
        ),
        opcion(
          "Un equipo tiene la dirección 169.254.20.7. Lo más probable es que",
          "no haya recibido respuesta de DHCP",
          ["tenga una dirección pública", "esté en la red de invitados", "use IPv6"],
          "Se la asigna solo cuando nadie se la entrega.",
        ),
        opcion(
          "192.168.5.20 y 192.168.6.20, ambos con máscara 255.255.255.0,",
          "están en redes distintas y necesitan un router para comunicarse",
          ["están en la misma red", "tienen una dirección repetida", "no pueden existir"],
          "Con esa máscara la red son los tres primeros números.",
        ),
        opcion(
          "¿Cuántas direcciones se pueden asignar a equipos en una red /26?",
          "62",
          ["64", "26", "254"],
          "Son 64 en total, menos la de red y la de difusión.",
        ),
        opcion(
          "`ping 8.8.8.8` responde, pero `ping nodotech.example` dice que no encuentra el equipo. Sospechas de",
          "la resolución de nombres (DNS)",
          ["el cable", "la puerta de enlace", "la tarjeta de red"],
          "Hay salida a internet; lo que falla es traducir el nombre.",
        ),
        opcion(
          "No responde ni la puerta de enlace. ¿Dónde buscas primero?",
          "En la conexión entre tu equipo y el router",
          ["En el servidor de la página", "En el proveedor", "En el navegador"],
          "Es el primer tramo. Si falla, los demás no se pueden probar.",
        ),
        vf(
          "Cambiar el nombre de la red wifi es suficiente para que nadie entre.",
          false,
          "El nombre solo identifica. Protegen el cifrado y una contraseña fuerte.",
        ),
        opcion(
          "¿Qué dato no debe aparecer en la documentación que compartes?",
          "La clave de administrador del router",
          ["El modelo del switch", "La máscara", "La cantidad de equipos"],
          "Las claves se guardan aparte, en un gestor.",
        ),
        opcion(
          "Cambiaste el DNS, el canal y el cable, y ahora funciona. ¿Qué salió mal en tu método?",
          "No sabes cuál de los tres era la causa",
          ["Nada, funciona", "Faltó reiniciar", "Debiste cambiar también el router"],
          "Se cambia una cosa por vez y se comprueba.",
        ),
      ],
    },
  },
});
