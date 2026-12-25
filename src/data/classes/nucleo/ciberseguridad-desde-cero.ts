import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Qué buscan los atacantes": {
    what: [
      "¿Qué buscan los atacantes?",
      "Casi siempre dinero, y el camino son tus datos, tus cuentas o tu equipo.",
    ],
    how: [
      "¿Cómo se mide tu riesgo?",
      "Haz la lista de lo que tienes",
      "Piensa qué pasaría si lo pierdes",
      "Busca por dónde podrían entrar",
      "Protege primero lo más valioso",
    ],
    why: [
      "¿Por qué me atacarían a mí?",
      "Porque muchos ataques no eligen: prueban con miles de personas y se quedan con las que caen.",
    ],
  },
  "Phishing: cómo reconocerlo": {
    what: [
      "¿Qué es el phishing?",
      "Es un mensaje que se hace pasar por alguien de confianza para que entregues datos o hagas clic.",
    ],
    how: [
      "¿Cómo se reconoce?",
      "Desconfía de la prisa",
      "Lee el dominio completo",
      "No abras el enlace",
      "Entra tú por la vía oficial",
    ],
    why: [
      "¿Por qué funciona?",
      "Porque no engaña al computador, sino a una persona apurada. Una pausa de un minuto lo desarma.",
    ],
  },
  "Ingeniería social": {
    what: [
      "¿Qué es la ingeniería social?",
      "Es manipular a una persona para que entregue algo o se salte una regla.",
    ],
    how: [
      "¿Cómo se frena?",
      "Nota la emoción que usan",
      "Cuelga con calma",
      "Llama tú al número que ya conoces",
      "Acuerden una palabra clave en familia",
    ],
    why: [
      "¿Por qué no fiarse de la voz?",
      "Porque hoy una voz se puede imitar con unos segundos de audio.",
    ],
  },
  "Contraseñas fuertes y gestor de contraseñas": {
    what: [
      "¿Qué es una contraseña fuerte?",
      "Es una larga, distinta en cada sitio y que nadie pueda adivinar.",
    ],
    how: [
      "¿Cómo se manejan tantas?",
      "Usa un gestor de contraseñas",
      "Crea una frase larga para abrirlo",
      "Deja que él genere las demás",
      "Empieza por tu correo",
    ],
    why: [
      "¿Por qué no repetir una buena?",
      "Porque si un sitio la filtra, la prueban en tu correo y en tu banco ese mismo día.",
    ],
  },
  "Verificación en dos pasos": {
    what: [
      "¿Qué es la verificación en dos pasos?",
      "Es pedir algo más que la contraseña: un código o una llave que solo tienes tú.",
    ],
    how: [
      "¿Cómo se activa?",
      "Entra a Seguridad de tu cuenta",
      "Elige la aplicación de códigos",
      "Guarda los códigos de respaldo",
      "Rechaza avisos que no pediste",
    ],
    why: [
      "¿Por qué activarla?",
      "Porque aunque te roben la contraseña, todavía les falta la segunda llave.",
    ],
  },
  "Actualizaciones y antivirus": {
    what: [
      "¿Qué es una actualización?",
      "Es un arreglo del fabricante, que muchas veces cierra una falla que ya se conoce.",
    ],
    how: [
      "¿Cómo se mantiene el equipo?",
      "Activa las automáticas",
      "Reinicia cuando lo pida",
      "Deja encendido el antivirus incluido",
      "Quita lo que no usas",
    ],
    why: [
      "¿Por qué no dejarla para después?",
      "Porque cuando sale el arreglo, también los atacantes se enteran de la falla.",
    ],
  },
  "Redes wifi públicas": {
    what: [
      "¿Qué riesgo tiene un wifi público?",
      "No sabes quién lo administra, ni si es el verdadero o una copia con el mismo nombre.",
    ],
    how: [
      "¿Cómo se usa con cuidado?",
      "Pregunta el nombre exacto",
      "Comprueba el HTTPS",
      "Deja el banco para tus datos móviles",
      "Olvida la red al salir",
    ],
    why: [
      "¿Por qué sirve el HTTPS?",
      "Porque cifra lo que viaja. Ojo: no garantiza que el sitio sea honesto, solo que nadie lee en el camino.",
    ],
  },
  "Copias de seguridad": {
    what: [
      "¿Qué es una copia de seguridad?",
      "Es otra copia de tus archivos, guardada aparte, que puedes recuperar si pierdes la original.",
    ],
    how: [
      "¿Cómo se hace bien?",
      "Ten tres copias",
      "En dos medios distintos",
      "Una fuera de casa",
      "Prueba a restaurar un archivo",
    ],
    why: [
      "¿Por qué sincronizar no basta?",
      "Porque si borras o se daña un archivo, el cambio se copia a todos tus equipos.",
    ],
  },
  "Qué hacer si te hackean una cuenta": {
    what: [
      "¿Cómo sé que me hackearon?",
      "Hay accesos que no reconoces, mensajes que no enviaste o tu clave ya no sirve.",
    ],
    how: [
      "¿Cómo se actúa?",
      "Cambia la clave desde otro equipo",
      "Cierra todas las sesiones",
      "Revisa correo y teléfono de recuperación",
      "Avisa y guarda pruebas",
    ],
    why: [
      "¿Por qué empezar por el correo?",
      "Porque quien controla tu correo puede pedir una clave nueva en todas las demás cuentas.",
    ],
  },
  "Malware: reconocerlo y contenerlo": {
    what: ["¿Qué es el malware?", "Es un programa hecho para dañar, espiar o pedir dinero."],
    how: [
      "¿Cómo se contiene?",
      "Desconecta el equipo de la red",
      "No pagues ni borres nada",
      "Analiza con el antivirus",
      "Restaura desde una copia sana",
    ],
    why: [
      "¿Por qué desconectar primero?",
      "Porque algunos se extienden a los demás equipos de la casa o de la oficina.",
    ],
  },
};

export default cores;
