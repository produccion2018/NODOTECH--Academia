import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Node.js": {
    uses: [
      ["Un músico sin escenario", "JavaScript también toca fuera del navegador."],
      ["Una ferretería", "En npm hay una pieza para casi todo; escoges con cuidado."],
      ["Un puesto de atención", "El servidor espera en su ventanilla hasta que alguien llega."],
    ],
    think: [
      [
        "¿Qué pasa si ejecutas esta línea con Node?",
        "Da un error: `document` no existe. En Node no hay página, así que tampoco hay DOM.",
        'document.querySelector("h1");',
      ],
      [
        "Un paquete lleva cinco años sin cambios y nadie lo mantiene. ¿Lo instalas?",
        "Busca otro. Vas a depender de código que nadie corrige si aparece una falla.",
      ],
    ],
  },
  Express: {
    uses: [
      ["Un conmutador", "Marcas una extensión y te pasa con quien corresponde."],
      ["Las taquillas del cine", "Cada ventanilla atiende una sala distinta."],
      ["Un archivador por áreas", "El `Router` agrupa las rutas del mismo tema."],
    ],
    think: [
      [
        "Pides `/clases/7`. ¿Qué responde?",
        "Responde «Clase 7». Lo que va después de los dos puntos llega en `req.params`.",
        'app.get("/clases/:id", (req, res) => {\n  res.send(`Clase ${req.params.id}`);\n});',
      ],
      [
        "Tu archivo del servidor ya tiene 40 rutas. ¿Cómo lo ordenas?",
        "Con un `Router` por tema: clases, personas, pagos. Cada uno en su archivo y todos conectados al servidor.",
      ],
    ],
  },
  "APIs REST": {
    uses: [
      ["Una biblioteca ordenada", "El estante dice qué hay y tú dices qué hacer con eso."],
      ["Un formulario estándar", "Si conoces uno, sabes llenar los demás."],
      ["Un libro por tomos", "No te entregan los mil registros de una vez."],
    ],
    think: [
      [
        "¿Cómo mejorarías esta dirección?",
        "`DELETE /pedidos/8`. La acción ya la dice el método; la ruta solo nombra el recurso.",
        "GET /borrarPedido?id=8",
      ],
      [
        "Creaste un pedido con éxito. ¿Respondes 200 o 201?",
        "201, que significa «creado». El 200 también es éxito, pero dice menos.",
      ],
    ],
  },
  Middleware: {
    uses: [
      ["El control de un aeropuerto", "Todos pasan por ahí antes de su puerta."],
      ["Una cadena de montaje", "Cada estación hace algo y entrega a la siguiente."],
      ["Un portero", "Puede dejarte seguir o detenerte."],
    ],
    think: [
      [
        "La petición se queda cargando y nunca responde. ¿Qué falta?",
        "`next()`. Sin esa llamada, nadie le pasa el turno a la ruta.",
        "app.use((req, res) => {\n  console.log(req.method, req.url);\n});",
      ],
      [
        "Pusiste el control de acceso después de las rutas. ¿Protege?",
        "No. Express va en orden: la ruta responde antes de llegar al control. Ponlo primero.",
      ],
    ],
  },
  "Validaciones en el servidor": {
    uses: [
      ["La báscula del aeropuerto", "Aunque digas que pesa 20 kilos, la pesan."],
      ["Una puerta trasera", "El formulario es la entrada bonita, pero no la única."],
      ["Un molde de galletas", "Lo que no tiene la forma se queda afuera."],
    ],
    think: [
      [
        "¿Qué recibe quien envía una edad de -5?",
        "Un error, porque el esquema pide un entero positivo. El dato nunca llega a la base.",
        "const persona = z.object({\n  nombre: z.string().min(1),\n  edad: z.number().int().positive(),\n});",
      ],
      [
        "Todos los campos están bien, pero ya no quedan cupos. ¿Eso lo revisa el esquema?",
        "No. Es una regla del negocio: hay que consultarla en la base, justo antes de guardar.",
      ],
    ],
  },
  Autenticación: {
    uses: [
      ["La cédula en la entrada", "Demuestra quién eres."],
      ["Una manilla de concierto", "Te identificas una vez y después solo la muestras."],
      ["Una huella en el barro", "De la huella no puedes volver a armar el pie: así es un hash."],
    ],
    think: [
      [
        "Un sitio te manda por correo tu contraseña original. ¿Qué te dice eso?",
        "Que la guarda sin proteger. Un sistema bien hecho no la conoce: solo puede cambiarla.",
      ],
      [
        "¿Qué mensaje es mejor al fallar: «Ese correo no existe» o «Correo o contraseña incorrectos»?",
        "El segundo. El primero le confirma a un extraño quién tiene cuenta.",
      ],
    ],
  },
  Autorización: {
    uses: [
      ["Un hotel", "Tu tarjeta abre tu habitación, no todas."],
      ["El carné de una clínica", "Médicos y visitantes entran a lugares distintos."],
      [
        "Un cajón con llave",
        "Que la puerta de la casa esté abierta no significa que todo lo esté.",
      ],
    ],
    think: [
      [
        "Cambias el 15 por 16 en `/facturas/15` y ves la de otra persona. ¿Qué falló?",
        "Nadie comprobó de quién es la factura. Tener sesión no basta: cada consulta debe revisar al dueño.",
      ],
      [
        "Una persona cambia de estudiante a docente. ¿Cuándo debe notarse en sus permisos?",
        "En la siguiente petición. Si el rol quedó copiado en una sesión larga, seguirá con el anterior.",
      ],
    ],
  },
  MySQL: {
    uses: [
      ["Una bodega con bodeguero", "No entras tú: le pides y él te entrega."],
      ["Cajas de la medida", "Para guardar un anillo no usas una caja de nevera."],
      ["Una copia de las llaves", "La haces antes de perder las originales."],
    ],
    think: [
      [
        "¿Por qué usar `?` y no pegar el correo en el texto?",
        "Porque así el correo viaja como dato y no como parte de la orden. Evita la inyección SQL.",
        'await db.execute(\n  "SELECT * FROM personas WHERE correo = ?",\n  [correo],\n);',
      ],
      [
        "Guardas precios en pesos con centavos. ¿`FLOAT` o `DECIMAL`?",
        "`DECIMAL`. `FLOAT` guarda aproximaciones y al sumar muchas ventas aparecen diferencias.",
      ],
    ],
  },
  "Neon como alternativa PostgreSQL": {
    uses: [
      ["Un edificio administrado", "Alguien se ocupa del ascensor y del agua."],
      ["Ensayar en una copia", "Pruebas el corte en otra tela antes de la buena."],
      ["Una luz con sensor", "Se apaga si no hay nadie y tarda un instante en prender."],
    ],
    think: [
      [
        "La primera consulta del día tarda más que las otras. ¿Está dañada?",
        "Probablemente no. La base se suspende cuando no se usa y tarda un momento en despertar.",
      ],
      [
        "Vas a cambiar una tabla con datos reales. ¿Dónde pruebas primero?",
        "En una rama. Es una copia separada: si algo sale mal, la base principal no se entera.",
      ],
    ],
  },
};

export default rhythms;
