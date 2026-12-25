import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  Vercel: {
    uses: [
      ["Una función de prueba", "El público ve la obra solo cuando está lista."],
      ["Una foto anterior", "Si la nueva no gusta, vuelves a colgar la de antes."],
      ["Una imprenta automática", "Entregas el texto y sale el libro armado."],
    ],
    think: [
      [
        "La página publicada falla y la versión de ayer servía. ¿Qué haces primero?",
        "Vuelve a la versión anterior desde el panel. Después buscas el error con calma.",
      ],
      [
        "Abres un pull request y aparece una dirección nueva. ¿Tus clientes ya ven el cambio?",
        "No. Es una vista previa. La ven quienes tengan el enlace; el sitio principal sigue igual.",
      ],
    ],
  },
  Render: {
    uses: [
      ["Un local siempre abierto", "El servidor queda encendido esperando peticiones."],
      ["Un tendero dormido", "Si nadie llega, se duerme y tarda en abrir."],
      ["Una mesa prestada", "Lo que dejas encima puede no estar mañana."],
    ],
    think: [
      [
        "Render no encuentra el puerto. ¿Qué revisas?",
        "Usa el que te asigna el servicio. Un número fijo solo sirve en tu computador.",
        "const puerto = process.env.PORT ?? 3000;\napp.listen(puerto);",
      ],
      [
        "Guardaste las fotos en una carpeta del servidor y desaparecieron. ¿Por qué?",
        "El disco se reinicia con cada publicación. Los archivos van en un almacén aparte.",
      ],
    ],
  },
  "Configuración de dominios": {
    uses: [
      ["Un número de teléfono propio", "Es tuyo mientras pagues la renovación."],
      ["Cambiar de casa", "Avisas la dirección nueva y algunos tardan en enterarse."],
      ["Un sobre sellado", "HTTPS evita que lean la carta en el camino."],
    ],
    think: [
      [
        "Conectaste el dominio hace diez minutos y no abre. ¿Vuelves a cambiar todo?",
        "Espera. El cambio de DNS puede tardar. Si mueves algo cada vez, no sabrás qué funcionó.",
      ],
      [
        "El dominio vence mañana y el correo de aviso llegó a una cuenta vieja. ¿Qué cambias?",
        "Activa la renovación automática y deja un correo que alguien sí lea. Perderlo apaga el sitio y los correos.",
      ],
    ],
  },
  "Variables de entorno en producción": {
    uses: [
      ["Dos juegos de llaves", "Las de la casa de prueba no abren la real."],
      ["Una receta impresa", "Lo que se escribió al imprimir ya no cambia."],
      ["Relevo de guardia", "El nuevo llega antes de que el anterior se vaya."],
    ],
    think: [
      [
        "Cambiaste la variable en el panel y el sitio sigue usando la anterior. ¿Qué falta?",
        "Volver a publicar. Algunas se leen al construir el sitio y quedan escritas ahí.",
      ],
      [
        "Vas a cambiar una clave sin que el sitio se caiga. ¿En qué orden?",
        "Crea la nueva, ponla en el servidor, comprueba que funciona y solo entonces anula la anterior.",
      ],
    ],
  },
  Resend: {
    uses: [
      ["Una oficina de correos", "Tú escribes la carta y ella se encarga del reparto."],
      ["Un sello oficial", "Demuestra que la carta sí salió de tu oficina."],
      ["Un recibo y un volante", "Uno lo esperas; el otro tuviste que pedirlo."],
    ],
    think: [
      [
        "Tus correos llegan a la carpeta de no deseados. ¿Qué revisas primero?",
        "Que el dominio esté verificado, con sus registros SPF y DKIM. Después, el asunto y el contenido.",
      ],
      [
        "Una persona se dio de baja del boletín y compra algo. ¿Le mandas el recibo?",
        "Sí. El recibo es parte de su compra. Lo que ya no puede recibir es publicidad.",
      ],
    ],
  },
  Cloudinary: {
    uses: [
      ["Un laboratorio de fotos", "Pides la misma imagen en varios tamaños."],
      ["Un guardarropa", "Entregas el abrigo y recibes un número."],
      ["Un permiso firmado", "Con la firma se sabe quién autorizó la entrega."],
    ],
    think: [
      [
        "Subes una foto de 6 MB y la muestras en un círculo de 80 px. ¿Qué cambias?",
        "Pide la imagen ya reducida, en su dirección. El celular descarga unos pocos KB en lugar de megas.",
      ],
      [
        "¿Puedes poner la clave secreta en la página para subir fotos?",
        "No. El servidor firma cada carga y la página usa esa firma, que vence pronto.",
      ],
    ],
  },
  "Publicación de proyectos": {
    uses: [
      ["Entregar un apartamento", "Revisas llaves, luces y agua antes de dar la llave."],
      ["Un estreno", "El trabajo no termina cuando se abre el telón."],
      ["Un libro con contraportada", "En dos párrafos sabes de qué trata."],
    ],
    think: [
      [
        "Lo revisaste en tu computador. ¿Dónde más antes de publicar?",
        "En un celular de verdad, con datos móviles y sin tu sesión abierta. Así lo verá la mayoría.",
      ],
      [
        "¿Qué cuentas primero al mostrar un proyecto: las tecnologías o el problema?",
        "El problema y para quién lo resolviste. Las tecnologías se entienden mejor después.",
      ],
    ],
  },
};

export default rhythms;
