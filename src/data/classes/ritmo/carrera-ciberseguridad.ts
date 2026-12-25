import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Cómo funciona un computador": {
    uses: [
      ["Una cocina", "El chef es el procesador; la mesa, la memoria; la alacena, el disco."],
      ["Abrir el local", "Revisar luces y puertas antes de atender: así es el arranque."],
      ["Un carro lento", "Antes de cambiar el motor, miras las llantas."],
    ],
    think: [
      [
        "Se fue la luz y perdiste un documento sin guardar. ¿Dónde estaba?",
        "En la memoria RAM, que se borra sin energía. Al guardarlo habría pasado al disco.",
      ],
      [
        "El equipo va lento y el disco está al 100 %. ¿Compras más memoria?",
        "Todavía no. Mira qué programa usa el disco. La evidencia dice qué cambiar; adivinar sale caro.",
      ],
    ],
  },
  "Qué hace un sistema operativo": {
    uses: [
      ["Un administrador de edificio", "Reparte el agua, cuida las llaves y pone orden."],
      ["Una torre de control", "Muchos aviones y una sola pista por turnos."],
      ["Un carné por área", "No todos entran a la sala de máquinas."],
    ],
    think: [
      [
        "Usas una cuenta de administrador para navegar todo el día. ¿Qué riesgo tiene?",
        "Que un programa dañino reciba esos mismos permisos. Para el uso diario basta una cuenta normal.",
      ],
      [
        "Ves un proceso con un nombre raro. ¿Lo cierras?",
        "Primero averigua qué es, de qué carpeta sale y quién lo firma. Puede ser parte del sistema.",
      ],
    ],
  },
  "Asegurar un equipo con Windows": {
    uses: [
      ["Entregar una casa", "Revisas puerta por puerta con una lista."],
      ["Un diario con candado", "Si lo roban, no lo pueden leer: es el cifrado."],
      ["Una excepción firmada", "Queda escrito quién la pidió y hasta cuándo."],
    ],
    think: [
      [
        "Marcaste «Cifrado activado» en la lista sin mirar. ¿Qué vale esa lista?",
        "Nada. Cada punto se comprueba y se guarda la prueba: una captura o el resultado de un comando.",
      ],
      [
        "Un programa viejo solo funciona sin una protección. ¿La apagas para siempre?",
        "No. Anota la excepción, quién la aprobó y su fecha de fin, y busca un reemplazo.",
      ],
    ],
  },
  "Primeros pasos en Linux": {
    uses: [
      ["Hablarle al equipo", "En lugar de señalar, le dices qué hacer."],
      ["La libreta del vigilante", "Los registros anotan quién entró y a qué hora."],
      ["Leer, escribir y entrar", "Tres permisos para el dueño, el grupo y los demás."],
    ],
    think: [
      [
        "¿Quién puede modificar este archivo?",
        "Solo su dueña, `ana`: es la única con la `w`. El grupo y los demás pueden leerlo.",
        "-rw-r--r-- 1 ana equipo 220 notas.txt",
      ],
      [
        "Un foro te dice que pegues un comando con `sudo rm`. ¿Lo ejecutas?",
        "No sin entenderlo. `rm` borra sin papelera y `sudo` le quita los límites.",
      ],
    ],
  },
  "TCP/IP: capas, puertos y paquetes": {
    uses: [
      ["Un edificio de oficinas", "La dirección te lleva al edificio; el puerto, a la oficina."],
      ["Carta certificada", "TCP confirma la entrega; UDP la echa al buzón y sigue."],
      ["Una videollamada", "Es mejor perder un cuadro que esperar a que llegue."],
    ],
    think: [
      [
        "El servidor responde al ping y la página no abre. ¿Qué compruebas?",
        "El puerto 443. El equipo está vivo, pero el servicio web puede estar caído o bloqueado.",
      ],
      [
        "¿Usarías UDP para descargar un contrato?",
        "No: no puede faltar ni un pedazo. TCP vuelve a pedir lo que se perdió.",
      ],
    ],
  },
  "Cortafuegos y segmentación": {
    uses: [
      ["Un portero con lista", "Entra quien está anotado; los demás, no."],
      ["Puertas contra incendio", "El fuego se queda en un solo piso."],
      ["Una llave temporal", "El técnico entra hoy y mañana ya no sirve."],
    ],
    think: [
      [
        "Una regla dice «permitir todo a 10.0.5.8» y nadie recuerda por qué. ¿Qué haces?",
        "Averigua quién la usa mirando los registros. Si no tiene dueño, desactívala con aviso y después retírala.",
      ],
      [
        "La cámara de seguridad y la contabilidad están en la misma red. ¿Por qué separarlas?",
        "Las cámaras suelen actualizarse poco. Si entran por una, no deben llegar a las cuentas.",
      ],
    ],
  },
  "Cifrado y datos personales": {
    uses: [
      ["Una caja con llave", "Cifrar: quien tiene la llave la vuelve a abrir."],
      ["Una licuadora", "Hash: del jugo no vuelves a sacar la fruta entera."],
      ["Una historia clínica", "No la cuidas igual que el menú de la cafetería."],
    ],
    think: [
      [
        "Debes volver a leer el teléfono de un cliente. ¿Lo cifras o le aplicas hash?",
        "Lo cifras, porque necesitas recuperarlo. El hash sirve para comparar, no para leer de nuevo.",
      ],
      [
        "Quieres usar los correos de un concurso para vender seguros. ¿Puedes?",
        "No, si no lo autorizaron para eso. La ley pide decir la finalidad y respetarla.",
      ],
    ],
  },
  "Gestión de vulnerabilidades": {
    uses: [
      ["Goteras en una casa", "Primero la que cae sobre el tablero eléctrico."],
      ["Una cita de control", "Vuelves para confirmar que el tratamiento sirvió."],
      ["Una ventana rota en el sótano", "Es grave, pero nadie llega hasta ahí."],
    ],
    think: [
      [
        "Falla crítica en un equipo apagado o media en tu página de pagos. ¿Cuál va primero?",
        "Seguramente la de la página: está expuesta y mueve dinero. La nota de gravedad no lo es todo.",
      ],
      [
        "El equipo dice «ya instalamos el parche». ¿Cierras el caso?",
        "Después de comprobarlo: vuelve a escanear y guarda el resultado. Un parche puede quedar a medias.",
      ],
    ],
  },
  "Laboratorio propio y ética": {
    uses: [
      ["Un campo de tiro", "Se practica en un lugar cerrado y con permiso."],
      ["Un cerrajero", "Sabe abrir puertas y solo abre las que le piden."],
      ["Un médico y su reserva", "Lo que encuentra se lo cuenta a quien corresponde."],
    ],
    think: [
      [
        "Ves que la página de una tienda parece vulnerable. ¿La pruebas para ayudar?",
        "No sin autorización escrita. La intención no te protege: entrar sin permiso es delito.",
      ],
      [
        "¿Por qué el laboratorio no debe tener salida a tu red de casa?",
        "Porque ahí ejecutas cosas inseguras. Si algo se escapa, tus equipos y los de tu familia quedan expuestos.",
      ],
    ],
  },
  "Respuesta a incidentes": {
    uses: [
      ["Los bomberos", "No discuten el plan frente al fuego."],
      ["La escena de un accidente", "No mueves nada antes de tomar fotos."],
      ["Una reunión sin culpables", "Buscas qué falló, no a quién regañar."],
    ],
    think: [
      [
        "Un equipo está infectado. ¿Lo formateas de inmediato?",
        "Primero aíslalo de la red y conserva la evidencia. Si borras, no sabrás cómo entraron ni a dónde más llegaron.",
      ],
      [
        "El servicio ya funciona. ¿Terminó el incidente?",
        "Falta comprobar que no queda acceso, avisar a los afectados y anotar qué se va a cambiar.",
      ],
    ],
  },
  "Seguridad web desde la defensa": {
    uses: [
      ["Un formulario con trampa", "Alguien escribe una orden donde iba su nombre."],
      ["Un guardarropa sin fichas", "Si no preguntan, te llevas el abrigo de otro."],
      ["Una inspección con permiso", "Revisas tu propia casa o la que te contrataron."],
    ],
    think: [
      [
        "¿Qué corregirías en esta línea?",
        "Usa `textContent`. Así el nombre se muestra como texto, aunque alguien haya escrito código.",
        'saludo.innerHTML = "Hola, " + nombre;',
      ],
      [
        "Tu página pide sesión, pero cualquier usuario ve los pedidos de todos. ¿Qué falta?",
        "Comprobar en el servidor que cada pedido sea de quien lo pide. Entrar no da derecho a verlo todo.",
      ],
    ],
  },
  "Usuarios y permisos: cada quien con su llave": {
    uses: [
      ["Un hotel", "Cada tarjeta abre una habitación y sabes quién entró."],
      ["Un delantal por oficio", "El rol trae sus permisos; la persona solo lo recibe."],
      ["El último día de trabajo", "Se entregan las llaves ese mismo día."],
    ],
    think: [
      [
        "Tres personas usan la cuenta «ventas». Se borró un cliente. ¿Quién fue?",
        "No hay cómo saberlo. Cada persona necesita su propia cuenta.",
      ],
      [
        "Alguien pasó de contabilidad a ventas. ¿Qué haces con sus permisos?",
        "Quita los anteriores y da los nuevos. Si solo sumas, con los años tendrá acceso a todo.",
      ],
    ],
  },
};

export default rhythms;
