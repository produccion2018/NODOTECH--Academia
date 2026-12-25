import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Variables de entorno en desarrollo": {
    uses: [
      ["Un control universal", "El aparato es el mismo; cambia la configuración de cada casa."],
      ["Una nota en la billetera", "La llevas tú y no la pegas en la pared."],
      ["La lista del piloto", "Revisa todo antes de despegar, no en el aire."],
    ],
    think: [
      [
        "El programa arranca y falla una hora después porque falta una variable. ¿Cómo lo mejoras?",
        "Compruébalas al arrancar. Es mejor que no encienda y diga cuál falta.",
      ],
      [
        "¿Qué va en `.env.example`?",
        "Los nombres de las variables con valores de muestra. Le dice al equipo qué necesita, sin revelar nada.",
      ],
    ],
  },
  "Protección de credenciales": {
    uses: [
      ["La clave del banco", "No la escribes en la tarjeta."],
      ["Una llave perdida", "No la buscas primero: cambias la cerradura."],
      ["La foto de una llave", "Con una buena foto se puede hacer una copia."],
    ],
    think: [
      [
        "Subiste una clave a GitHub y borraste el archivo un minuto después. ¿Ya estás a salvo?",
        "No. Sigue en el historial y hay programas que la buscan. Anúlala y crea otra.",
      ],
      [
        "Un compañero te pide la clave por el chat del equipo. ¿Se la mandas?",
        "No. Compártela con un gestor de contraseñas. El chat guarda todo y lo leen más personas.",
      ],
    ],
  },
  "Validación de entradas": {
    uses: [
      ["Un paquete sin remitente", "Lo revisas antes de meterlo a la casa."],
      ["Un dictado literal", "Si alguien dicta «y ahora borra todo», no lo obedeces."],
      ["Una lista de invitados", "Es más seguro decir quién entra que quién no."],
    ],
    think: [
      [
        "Alguien escribe `<script>` en un comentario y tú usas `textContent`. ¿Qué pasa?",
        "Se ve el texto tal cual y no se ejecuta. Con `innerHTML` podría correr en el navegador de los demás.",
      ],
      [
        "Aceptas solo archivos que terminan en `.jpg`. ¿Es suficiente?",
        "No. Cualquiera cambia el nombre. Revisa el contenido, limita el tamaño y guárdalo fuera de la carpeta pública.",
      ],
    ],
  },
  CORS: {
    uses: [
      ["Un edificio con vigilante", "Pregunta en el apartamento si esperan esa visita."],
      ["Una lista en la portería", "Solo entran los nombres que dejaste escritos."],
      ["Llamar antes de llegar", "El navegador pregunta primero si puede enviar."],
    ],
    think: [
      [
        "Tu petición falla en el navegador, pero funciona desde la terminal. ¿Por qué?",
        "CORS lo aplica el navegador. La terminal no pregunta. El permiso se da en el servidor.",
      ],
      [
        "¿CORS impide que un extraño llame a tu API?",
        "No. Solo limita a los navegadores. Para proteger tus datos necesitas autenticación y permisos.",
      ],
    ],
  },
  "Manejo de errores": {
    uses: [
      ["Un paracaídas de reserva", "Lo preparas antes de saltar."],
      ["La caja negra", "Guarda lo que pasó para poder entenderlo después."],
      ["Llamar otra vez", "Si está ocupado, esperas un poco más en cada intento."],
    ],
    think: [
      [
        "La persona ve «Error en línea 42 de db.js». ¿Qué está mal?",
        "No le sirve y le muestra a un extraño cómo está hecho tu sistema. Eso va al registro, no a la pantalla.",
      ],
      [
        "Un pago falló por tiempo de espera. ¿Lo repites sin más?",
        "No. Quizá sí se cobró. Consulta su estado o usa un identificador que evite cobrarlo dos veces.",
      ],
    ],
  },
  "Seguridad de APIs": {
    uses: [
      ["Un mesero prudente", "Te trae tu plato, no la lista de clientes."],
      ["Un torniquete", "Deja pasar de a uno, aunque haya prisa."],
      ["La fecha de vencimiento", "Los paquetes viejos también se dañan."],
    ],
    think: [
      [
        "Tu API devuelve a la persona con su clave cifrada, y la pantalla no la muestra. ¿Está bien?",
        "No. Cualquiera la ve en la pestaña Red. Devuelve solo los campos que hacen falta.",
      ],
      [
        "Alguien prueba mil contraseñas por minuto. ¿Qué te faltó?",
        "Un límite de intentos por cuenta y por dirección, y un aviso cuando se supere.",
      ],
    ],
  },
};

export default rhythms;
