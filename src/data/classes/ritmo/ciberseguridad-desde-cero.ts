import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Qué buscan los atacantes": {
    uses: [
      ["Una calle de carros", "Prueban todas las puertas y entran en la que quedó abierta."],
      ["Una lista de mudanza", "No puedes cuidar lo que no sabes que tienes."],
      ["Las joyas y las cucharas", "No todo necesita caja fuerte."],
    ],
    think: [
      [
        "«No tengo plata en el banco, a nadie le interesa mi cuenta». ¿Es cierto?",
        "No. Tu cuenta sirve para engañar a tus contactos, pedir créditos a tu nombre o enviar correo falso.",
      ],
      [
        "¿Qué dolería más perder hoy: tus fotos, tu correo o tu cuenta de música?",
        "Para casi todos, el correo, porque con él se recuperan las demás. Empieza a proteger por ahí.",
      ],
    ],
  },
  "Phishing: cómo reconocerlo": {
    uses: [
      ["Un disfraz", "Lleva el uniforme del banco, pero no trabaja ahí."],
      ["Una dirección mal escrita", "Una letra cambiada y llegas a otra casa."],
      ["El teléfono de la tarjeta", "Llamas al número que ya tienes, no al del mensaje."],
    ],
    think: [
      [
        "¿A qué sitio lleva `banco.com.pagos-seguros.net`?",
        "A `pagos-seguros.net`. Manda lo último antes de la primera barra. «banco.com» está ahí para confundirte.",
      ],
      [
        "Un correo trae tu nombre completo y tu cédula. ¿Eso prueba que es del banco?",
        "No. Esos datos circulan en filtraciones. Lo que cuenta es de dónde viene y qué te pide.",
      ],
    ],
  },
  "Ingeniería social": {
    uses: [
      ["El falso técnico", "Pide entrar con prisa y con mucha seguridad."],
      ["El sobrino en apuros", "«Cambié de número, mándame plata»."],
      ["Una palabra de familia", "Una clave acordada descubre al impostor."],
    ],
    think: [
      [
        "Te llama tu jefe, con su voz, y pide una transferencia urgente. ¿Qué haces?",
        "Cuelga y llámalo a su número de siempre. Hoy una voz se puede imitar.",
      ],
      [
        "¿Qué tienen en común casi todas estas estafas?",
        "La prisa. Buscan que decidas antes de pensar. Si algo no admite cinco minutos, desconfía.",
      ],
    ],
  },
  "Contraseñas fuertes y gestor de contraseñas": {
    uses: [
      ["Una sola llave para todo", "Si la pierdes, abren la casa, el carro y la oficina."],
      ["Una caja fuerte", "Recuerdas una clave y ella guarda las demás."],
      ["Una frase larga", "Cuatro palabras al azar son fáciles para ti y difíciles para otros."],
    ],
    think: [
      [
        "¿Cuál es más fuerte: `P@ss1!` o cuatro palabras sin relación entre sí?",
        "Las cuatro palabras. El largo pesa más que los símbolos, y los cambios típicos ya se prueban primero.",
      ],
      [
        "Se filtró la clave de una tienda donde compraste una vez. ¿Te afecta?",
        "Si la usas en otro sitio, sí: la probarán en tu correo y tu banco. Cámbiala en todos.",
      ],
    ],
  },
  "Verificación en dos pasos": {
    uses: [
      ["El cajero", "Necesitas la tarjeta y también la clave."],
      ["Una copia de la llave", "La dejas con alguien de confianza por si pierdes la tuya."],
      ["Un timbre insistente", "Tocan tantas veces que terminas abriendo."],
    ],
    think: [
      [
        "Te llegan diez solicitudes de acceso que no hiciste. ¿Aceptas una para que paren?",
        "Nunca. Significa que ya tienen tu contraseña. Rechaza y cámbiala enseguida.",
      ],
      [
        "Cambias de celular y borras el viejo. ¿Qué debiste guardar antes?",
        "Los códigos de respaldo, o pasar la aplicación al equipo nuevo. Sin eso puedes quedar por fuera.",
      ],
    ],
  },
  "Actualizaciones y antivirus": {
    uses: [
      ["Una gotera", "Se arregla fácil hoy y cuesta más en el invierno."],
      ["Una linterna muy curiosa", "Te pide los contactos, y no los necesita para alumbrar."],
      ["Dos porteros peleando", "Dos antivirus a la vez se estorban."],
    ],
    think: [
      [
        "El equipo pide actualizar y estás ocupado. ¿Lo dejas para otro mes?",
        "Prográmalo para esta noche. Cuando se publica un arreglo, también se conoce la falla.",
      ],
      [
        "Un juego gratis pide acceso a tus mensajes. ¿Se lo das?",
        "No. Un juego no los necesita, y por mensaje llegan tus códigos. Niega el permiso o busca otro.",
      ],
    ],
  },
  "Redes wifi públicas": {
    uses: [
      ["Un sobre cerrado", "El cartero ve a quién escribes, no lo que dice."],
      ["Un letrero falso", "Cualquiera puede llamar «Café Gratis» a su propia red."],
      ["Un túnel", "La VPN oculta el camino, pero confías en quien lo construyó."],
    ],
    think: [
      [
        "Entras a tu banco por el wifi del aeropuerto y ves `https`. ¿Pueden leer tu clave?",
        "El contenido viaja cifrado. El riesgo mayor es caer en un sitio falso: revisa bien la dirección.",
      ],
      [
        "Hay dos redes: «Cafe» y «Cafe_Libre». ¿A cuál te conectas?",
        "Pregunta en la caja. Si no puedes confirmar, usa los datos de tu celular.",
      ],
    ],
  },
  "Copias de seguridad": {
    uses: [
      ["Fotos en un solo álbum", "Si se moja, se pierden todas."],
      ["Un espejo", "Si rompes algo, el reflejo también se rompe."],
      ["Un extintor", "Compruebas que sirve antes del incendio."],
    ],
    think: [
      [
        "Llevas un año haciendo copias. ¿Cómo sabes que sirven?",
        "Recupera un archivo cualquiera y ábrelo. Una copia que nunca probaste es solo una esperanza.",
      ],
      [
        "Tienes tres copias, todas en el mismo cuarto. ¿Qué falta?",
        "Una en otro lugar. Un robo o un incendio se lleva las tres a la vez.",
      ],
    ],
  },
  "Qué hacer si te hackean una cuenta": {
    uses: [
      ["Una fuga de agua", "Primero cierras la llave y después secas."],
      ["Cambiar la cerradura", "No basta con sacar al intruso si tiene copia."],
      ["Avisar a los vecinos", "Así no le abren a quien usa tu nombre."],
    ],
    think: [
      [
        "Te hackearon la cuenta de una red. ¿Por qué empezar por revisar tu correo?",
        "Porque con él se cambian las demás claves. Si también lo tienen, volverán a entrar.",
      ],
      [
        "¿Por qué avisar a tus contactos si te da pena?",
        "Porque es posible que ya les estén pidiendo dinero en tu nombre. Un mensaje corto puede evitarlo.",
      ],
    ],
  },
  "Malware: reconocerlo y contenerlo": {
    uses: [
      ["Una visita con regalo", "El programa gratis trae a alguien escondido."],
      ["Un resfriado", "Aíslas al enfermo para que no contagie a los demás."],
      ["Un secuestro", "Pagar no garantiza que devuelvan nada."],
    ],
    think: [
      [
        "Tus archivos cambiaron de nombre y aparece una nota de rescate. ¿Qué haces primero?",
        "Desconecta el equipo de la red, sin apagarlo si puedes. Después avisa y busca tu respaldo.",
      ],
      [
        "Te llega «factura.pdf.exe». ¿Qué es en realidad?",
        "Un programa. Lo que cuenta es lo último, `.exe`. El «.pdf» está ahí para que te confíes.",
      ],
    ],
  },
};

export default rhythms;
