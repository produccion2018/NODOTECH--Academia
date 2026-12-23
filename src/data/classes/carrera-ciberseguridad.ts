import { clase, opcion, vf } from "./define";
import type { CourseContent } from "./index";

const content: CourseContent = {
  "Cómo funciona un computador": clase({
    description:
      "Identificas las partes de un equipo, sigues el viaje de un dato y diagnosticas lentitud con evidencia.",
    durationMinutes: 35,
    objectives: [
      "Explicar procesador, memoria y almacenamiento",
      "Interpretar unidades",
      "Diagnosticar un equipo lento",
    ],
    topics: ["Componentes", "Unidades", "Arranque", "Diagnóstico"],
    concepts: [
      ["Procesador (CPU)", "Componente que ejecuta las instrucciones de los programas."],
      ["Memoria RAM", "Espacio rápido y temporal donde están los programas abiertos."],
      ["Almacenamiento", "Lugar donde los archivos permanecen al apagar, como un SSD."],
      ["Firmware", "Programa básico grabado en el equipo que lo pone en marcha."],
    ],
    theory: `Imagina una cocina. El **procesador** es quien cocina. La **RAM** es la mesa: mientras más grande, más ingredientes a mano. El **almacenamiento** es la despensa: cabe mucho, pero hay que ir hasta allá. Cuando la mesa se llena, todo se vuelve caminar a la despensa.

## Unidades

Un **bit** es 0 o 1. Ocho bits forman un **byte**. De ahí salen kB, MB, GB y TB. La velocidad de internet se anuncia en mega**bits**: 100 Mb/s son unos 12,5 mega**bytes** por segundo. No es engaño del proveedor, es otra unidad.

## Encender

El **firmware** (UEFI) revisa el equipo y busca el sistema operativo. El arranque seguro comprueba firmas para impedir que un programa malicioso se cargue antes. Luego el sistema pasa del disco a la RAM.

## ¿Por qué está lento?

No adivines, mira. En Windows abre el **Administrador de tareas**; en Linux, \`top\`. Si la RAM está al 95 %, cerrar pestañas ayuda más que un antivirus nuevo. Si el disco está al 100 % y es mecánico, un SSD cambia la vida del equipo. Si la CPU trabaja a tope sin nada abierto, averigua qué proceso es: puede ser una actualización, o algo que no debería estar.

## Qué tiene que ver con seguridad

Todo ataque termina usando alguna de estas piezas: roba archivos del disco, lee la memoria o aprovecha un firmware viejo. No puedes proteger lo que no sabes que existe. Por eso el primer paso profesional es un **inventario**: qué equipos hay, con qué sistema y quién los usa.`,
    example: `CASO: "El computador de recepción se murió"

Observación           Dato                         Lectura
CPU                   12 %                         tranquila
RAM                   7,6 de 8 GB (95 %)           mesa llena
Disco                 SSD, 20 % de uso             bien
Procesos              navegador: 5,1 GB, 63 pestañas

Causa probable        demasiadas pestañas, no un virus
Acción                cerrar pestañas; medir otra vez → RAM 48 %
Si vuelve             ampliar RAM o cambiar hábito

FICHA DE INVENTARIO
Equipo R-01 · Windows 11 · 8 GB · SSD 256 GB · usa: recepción · cifrado: sí`,
    exampleLanguage: "text",
    slidesTitle: "Dentro de la caja",
    slides: [
      {
        title: "Una cocina",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Procesador", items: ["Quien cocina"] },
            { title: "RAM", items: ["La mesa"] },
            { title: "Almacenamiento", items: ["La despensa"] },
          ],
        },
      },
      {
        title: "¿100 megas?",
        diagram: {
          kind: "flujo",
          steps: ["100 megabits por segundo", "dividir entre 8", "12,5 megabytes por segundo"],
        },
      },
      {
        title: "Lo que ocurre al encender",
        diagram: {
          kind: "flujo",
          steps: ["Firmware", "Comprueba firmas", "Carga el sistema a la RAM", "Inicias sesión"],
        },
      },
      {
        title: "Mide antes de culpar",
        diagram: {
          kind: "barras",
          items: [
            { label: "CPU", value: 12 },
            { label: "RAM", value: 95 },
            { label: "Disco", value: 20 },
          ],
          unit: "% de uso (ejemplo)",
        },
      },
      {
        title: "Síntoma y pista",
        diagram: {
          kind: "tabla",
          headers: ["Síntoma", "Mira"],
          rows: [
            ["Lento con muchas pestañas", "RAM"],
            ["Tarda en abrir todo", "Tipo de disco"],
            ["Ventilador fuerte sin uso", "Procesos"],
          ],
        },
      },
      {
        title: "Un inventario protege",
        points: ["Qué equipo es.", "Qué sistema tiene.", "Quién lo usa.", "Qué datos guarda."],
      },
      {
        title: "Lo que te llevas",
        points: [
          "RAM temporal, disco permanente.",
          "Diagnóstico con números.",
          "No proteges lo que no conoces.",
        ],
      },
    ],
    activity: {
      title: "Radiografía de dos equipos",
      instructions: `Revisa tu equipo y el de alguien que te autorice.

- Registra procesador, RAM, tipo y espacio de disco, sistema y versión.
- Mide uso en reposo y con tus programas habituales.
- Identifica tres procesos y para qué sirven.
- Calcula cuánto tardaría en bajar un archivo de 1,5 GB con tu velocidad.
- Propón una mejora por equipo con su razón.

Entrega las fichas sin contraseñas, números de serie ni datos personales.`,
    },
    questions: [
      opcion(
        "¿Dónde están los programas mientras los usas?",
        "En la memoria RAM",
        ["En el cable de red", "En el monitor", "En la fuente de poder"],
        "Se cargan allí porque es mucho más rápida.",
      ),
      opcion(
        "Tu internet es de 80 megabits por segundo. ¿Cuántos megabytes son?",
        "10",
        ["80", "640", "8"],
        "Se divide entre ocho bits por byte.",
      ),
      opcion(
        "La RAM está al 96 % y la CPU al 10 %. ¿Qué pruebas primero?",
        "Cerrar programas o pestañas",
        ["Cambiar el monitor", "Comprar un procesador", "Borrar fotos"],
        "El límite está en la memoria.",
      ),
      opcion(
        "¿Por qué un inventario es tarea de seguridad?",
        "Permite saber qué hay que proteger y actualizar",
        ["Hace más rápido el internet", "Reemplaza las copias", "Oculta los equipos"],
        "Un equipo olvidado queda sin actualizar.",
      ),
      vf(
        "La información de la RAM permanece intacta después de apagar el equipo.",
        false,
        "Es memoria temporal; lo permanente va al almacenamiento.",
      ),
    ],
    resources: [
      [
        "Microsoft: administrador de tareas y rendimiento",
        "https://support.microsoft.com/es-es/windows",
      ],
    ],
  }),

  "Qué hace un sistema operativo": clase({
    description:
      "Entiendes procesos, archivos, usuarios y permisos, la base de casi toda la seguridad de un equipo.",
    durationMinutes: 35,
    objectives: [
      "Describir las funciones del sistema",
      "Diferenciar cuenta estándar y administradora",
      "Aplicar el mínimo privilegio",
    ],
    topics: ["Funciones", "Procesos", "Usuarios y permisos", "Mínimo privilegio"],
    concepts: [
      ["Sistema operativo", "Programa que administra el equipo y permite que los demás funcionen."],
      ["Proceso", "Programa en ejecución, con su memoria y sus permisos."],
      ["Permiso", "Regla que indica quién puede leer, cambiar o ejecutar algo."],
      ["Mínimo privilegio", "Dar solo el acceso necesario para cada tarea."],
    ],
    theory: `Tienes abiertos un juego, una llamada y un documento. Hay un solo procesador, una sola memoria y nadie se estrella. El **sistema operativo** reparte el tiempo, separa los espacios y decide quién toca qué.

## Cuatro trabajos

- **Procesos**: inicia, pausa y cierra programas.
- **Memoria y archivos**: asigna espacio y ordena carpetas.
- **Dispositivos**: habla con cámara, teclado e impresora mediante controladores.
- **Seguridad**: identifica usuarios y aplica permisos.

Windows, macOS, Linux, Android y iOS hacen lo mismo con diseños distintos.

## Usuarios

Una cuenta **administradora** instala programas y cambia el sistema. Una cuenta **estándar** trabaja sin poder hacerlo. Un programa hereda los permisos de quien lo abre. Si abres un adjunto malicioso como administrador, ese archivo también lo es.

Por eso conviene usar una cuenta estándar a diario y otra administradora solo cuando haga falta. La ventana que pregunta "¿Permitir cambios?" es una puerta: si no pediste abrirla, di no.

## Permisos

Cada archivo tiene dueño y reglas. En el trabajo se organizan por **grupos**: Contabilidad lee y escribe facturas, Ventas solo lee. Es más fácil revisar cinco grupos que doscientas personas.

El **mínimo privilegio** es una de las ideas más valiosas de la seguridad: acceso justo, por el tiempo justo. Revísalo cuando alguien cambia de cargo o se va.

## Fin de soporte

Un sistema sin actualizaciones acumula agujeros conocidos. Windows 10 terminó su soporte general el 14 de octubre de 2025. Verifica la fecha del tuyo y planea el cambio.`,
    example: `CARPETA  Facturas/            (oficina ficticia)

Grupo          Leer   Escribir   Borrar   Personas
Contabilidad    sí       sí        no      Irene, Mario
Ventas          sí       no        no      6 personas
Soporte         sí       sí        sí      cuenta aparte, solo cuando se pide

UN MISMO ADJUNTO, DOS CUENTAS
  Mario abre "factura.exe" con cuenta estándar
     → intenta instalarse · Windows pide clave de administración · Mario dice no
  Mario abre "factura.exe" con cuenta administradora
     → puede instalarse y cambiar el sistema con un clic en "Sí"

REVISIÓN DE ENERO
  Laura pasó de Contabilidad a Ventas y conservaba escritura   → retirada`,
    exampleLanguage: "text",
    slidesTitle: "El que reparte y vigila",
    slides: [
      {
        title: "Tres programas, un procesador",
        diagram: {
          kind: "flujo",
          steps: ["Juego", "Llamada", "Documento", "El sistema reparte turnos"],
        },
      },
      {
        title: "Cuatro trabajos",
        points: ["Procesos.", "Memoria y archivos.", "Dispositivos.", "Seguridad."],
      },
      {
        title: "¿Con qué cuenta trabajas?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Estándar", items: ["Usar programas", "Daño más limitado"] },
            { title: "Administradora", items: ["Cambiar todo", "Solo cuando haga falta"] },
          ],
        },
      },
      {
        title: "El programa hereda tu poder",
        diagram: {
          kind: "flujo",
          steps: ["Abres un adjunto", "Usa tus permisos", "Si eres administrador, también él"],
        },
      },
      {
        title: "Permisos por grupo",
        diagram: {
          kind: "tabla",
          headers: ["Grupo", "Leer", "Escribir"],
          rows: [
            ["Contabilidad", "Sí", "Sí"],
            ["Ventas", "Sí", "No"],
          ],
        },
      },
      {
        title: "Acceso justo, tiempo justo",
        diagram: {
          kind: "flujo",
          steps: [
            "Llega",
            "Recibe lo necesario",
            "Cambia de cargo",
            "Se revisa",
            "Se va: se retira",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Cuenta estándar a diario.",
          '"Permitir cambios" merece una pausa.',
          "Un sistema sin soporte es un riesgo.",
        ],
      },
    ],
    activity: {
      title: "Revisión de permisos",
      instructions: `En tu equipo o en una organización que te autorice:

- Lista las cuentas y marca cuáles son administradoras.
- Crea una cuenta estándar y úsala dos días; anota qué te pidió permiso.
- Diseña una tabla de permisos para tres grupos y cuatro carpetas.
- Busca un acceso que ya no se necesite y propón retirarlo.
- Comprueba la fecha de fin de soporte del sistema.

Entrega la tabla y los hallazgos. No cambies permisos ajenos sin autorización escrita.`,
    },
    questions: [
      opcion(
        "Abres un archivo malicioso con cuenta administradora. ¿Qué permisos tiene?",
        "Los mismos de tu cuenta",
        ["Ninguno", "Solo lectura", "Los del fabricante"],
        "Los programas heredan los permisos de quien los ejecuta.",
      ),
      opcion(
        "¿Qué es mínimo privilegio?",
        "Dar solo el acceso necesario",
        ["Dar acceso total a los jefes", "Quitar todos los accesos", "Compartir una sola cuenta"],
        "Reduce el daño si una cuenta es comprometida.",
      ),
      opcion(
        "Una persona cambia de área. ¿Qué haces con sus accesos?",
        "Revisarlos y retirar los que no necesita",
        [
          "Sumarle los nuevos y dejar los viejos",
          "Compartirlos con su reemplazo",
          "Esperar un año",
        ],
        "Los permisos acumulados son un riesgo frecuente.",
      ),
      opcion(
        "¿Por qué administrar permisos por grupos?",
        "Es más fácil asignarlos y revisarlos",
        ["Hace más grande el disco", "Evita usar contraseñas", "Acelera internet"],
        "Se cambia la pertenencia y no cada archivo.",
      ),
      vf(
        "Una ventana de permiso que no esperabas debe rechazarse hasta averiguar su origen.",
        true,
        "Puede ser un programa que intenta cambiar el sistema.",
      ),
    ],
    resources: [
      [
        "Microsoft: fin del soporte de Windows 10",
        "https://support.microsoft.com/es-es/windows/windows-10-support-ends-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281",
      ],
    ],
  }),

  "Asegurar un equipo con Windows": clase({
    description:
      "Aplicas una lista de configuración segura, compruebas cada punto y documentas excepciones.",
    durationMinutes: 45,
    objectives: [
      "Configurar inicio, cifrado y actualizaciones",
      "Reducir programas y servicios innecesarios",
      "Verificar y registrar el estado",
    ],
    topics: ["Cuentas", "Cifrado", "Protección integrada", "Verificación"],
    concepts: [
      ["Línea base", "Configuración mínima que todos los equipos deben cumplir."],
      ["BitLocker", "Función de Windows que cifra el disco."],
      [
        "Clave de recuperación",
        "Código que permite abrir un disco cifrado cuando falla el desbloqueo normal.",
      ],
      ["Superficie de ataque", "Conjunto de puntos por los que se podría intentar entrar."],
    ],
    theory: `Un portátil nuevo no viene inseguro, viene **genérico**. Tiene programas de prueba, permisos amplios y nadie ha decidido qué pasa si lo roban. Una **línea base** convierte ese equipo cualquiera en uno conocido.

## Entrar

Cuenta estándar para el trabajo y administradora aparte. Windows Hello, con PIN, huella o rostro, evita escribir la contraseña en público: el PIN solo sirve en ese equipo. Bloqueo automático en pocos minutos y el hábito de \`Windows + L\`.

## Si lo roban

Sin cifrado, basta sacar el disco para leerlo. Según la edición, Windows ofrece **cifrado de dispositivo** o **BitLocker**. Guarda la **clave de recuperación** fuera del equipo, en la cuenta o un gestor. Sin ella, un cambio de placa puede dejarte por fuera de tus propios datos.

## Actualizar y proteger

Actualizaciones automáticas para Windows, navegador y programas. Seguridad de Windows incluye antivirus, cortafuegos y protección contra aplicaciones dudosas: confirma que todo esté activo. Dos antivirus a la vez se estorban.

## Quitar

Cada programa es una puerta. Desinstala lo que nadie usa, revisa las extensiones del navegador y los que arrancan solos. No desactives la visualización de extensiones de archivo: \`factura.pdf.exe\` se descubre a simple vista.

## Comprobar

Configurar no es verificar. Reinicia, revisa y anota fecha y responsable. Si un equipo necesita una excepción, escríbela con motivo y vencimiento. Repite cada trimestre, porque la gente instala cosas y las actualizaciones cambian opciones.`,
    example: `LÍNEA BASE · portátil V-07 · revisado 14/01/2027 por Nadia (ficticio)

[x] Windows con soporte y actualizado
[x] Uso diario con cuenta estándar
[x] PIN o huella · bloqueo a los 5 minutos
[x] Disco cifrado · clave de recuperación guardada y PROBADA la consulta
[x] Antivirus, cortafuegos y protección de aplicaciones activos
[x] Extensiones de archivo visibles
[x] Copia de seguridad: última restauración de prueba 10/01
[ ] Programas sin uso retirados       → faltan 2, para el viernes
EXCEPCIÓN  programa contable antiguo, solo en red interna · vence 30/04

COMANDOS PARA CONSULTAR (PowerShell, no cambian nada)
  Get-ComputerInfo | Select-Object OsName, OsVersion
  Get-LocalGroupMember -Group "Administradores"
  Get-NetFirewallProfile | Select-Object Name, Enabled`,
    exampleLanguage: "text",
    slidesTitle: "Windows bien configurado",
    slides: [
      {
        title: "Genérico o conocido",
        diagram: {
          kind: "flujo",
          steps: ["Equipo nuevo", "Línea base", "Verificar", "Registrar", "Repetir"],
        },
      },
      {
        title: "Si te lo roban",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Sin cifrar", items: ["Sacan el disco", "Leen todo"] },
            { title: "Cifrado", items: ["Sacan el disco", "Datos ilegibles"] },
          ],
        },
      },
      {
        title: "La clave que nadie guardó",
        diagram: {
          kind: "flujo",
          steps: ["Cambio de placa", "Pide clave de recuperación", "No está", "Datos perdidos"],
        },
      },
      {
        title: "Cuatro cosas activas",
        points: ["Actualizaciones.", "Antivirus.", "Cortafuegos.", "Bloqueo automático."],
      },
      {
        title: "Un nombre que miente",
        code: {
          language: "text",
          source: `Lo que ves:    factura.pdf
Lo que es:     factura.pdf.exe`,
        },
      },
      {
        title: "Excepción con fecha",
        diagram: {
          kind: "tabla",
          headers: ["Campo", "Ejemplo"],
          rows: [
            ["Motivo", "Programa antiguo"],
            ["Límite", "Solo red interna"],
            ["Vence", "30 de abril"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Una lista igual para todos.",
          "Cifra y guarda la clave aparte.",
          "Comprueba, no supongas.",
        ],
      },
    ],
    activity: {
      title: "Aplica tu línea base",
      instructions: `Escribe una lista de doce puntos y aplícala a tu equipo.

- Haz una copia de seguridad antes de cambiar nada.
- Registra el estado inicial de cada punto y el final.
- Encuentra dónde está tu clave de recuperación, sin mostrarla.
- Retira tres programas o extensiones que no uses.
- Reinicia y verifica con los comandos de consulta.

Entrega la lista con fecha, una excepción justificada y lo que volverás a revisar en tres meses. Si no usas Windows, adapta la lista a tu sistema.`,
    },
    questions: [
      opcion(
        "Te roban un portátil con el disco cifrado y bloqueado. ¿Qué ventaja tienes?",
        "Es muy difícil leer los archivos",
        ["El equipo vuelve solo", "No necesitas avisar", "La batería dura más"],
        "El cifrado protege los datos aunque saquen el disco.",
      ),
      opcion(
        "¿Dónde guardas la clave de recuperación?",
        "Fuera del equipo cifrado",
        [
          "En el escritorio del mismo equipo",
          "En una nota pegada a la pantalla",
          "En ninguna parte",
        ],
        "Si el equipo no abre, debes poder consultarla.",
      ),
      opcion(
        "¿Qué revela mostrar las extensiones de archivo?",
        "Que un supuesto PDF es un programa",
        ["La contraseña del archivo", "Quién lo imprimió", "La edad del disco"],
        "`factura.pdf.exe` es un ejecutable.",
      ),
      opcion(
        "Un equipo necesita un programa antiguo. ¿Qué haces?",
        "Documentar la excepción, limitarla y ponerle fecha",
        ["Ignorar el riesgo", "Quitar la línea base a todos", "Compartir su clave"],
        "La excepción queda controlada y se revisa.",
      ),
      vf(
        "Instalar dos antivirus activos duplica la protección.",
        false,
        "Pueden interferir entre sí; basta uno bien mantenido.",
      ),
    ],
    resources: [
      [
        "Microsoft: cifrado de dispositivo en Windows",
        "https://support.microsoft.com/es-ES/Windows/Security/Encryption/device-encryption-in-windows",
      ],
      [
        "INCIBE: configuraciones de seguridad en Windows 11",
        "https://www.incibe.es/ciudadania/blog/configuraciones-basicas-de-seguridad-y-privacidad-en-windows-11",
      ],
    ],
  }),

  "Primeros pasos en Linux": clase({
    description:
      "Te mueves por carpetas, lees registros y manejas permisos en Linux con comandos que entiendes.",
    durationMinutes: 50,
    objectives: [
      "Navegar y manejar archivos",
      "Interpretar y cambiar permisos",
      "Buscar información en registros",
    ],
    topics: ["Terminal", "Archivos", "Permisos", "Registros"],
    concepts: [
      ["Terminal", "Programa donde escribes comandos."],
      ["Distribución", "Versión de Linux con sus programas, como Ubuntu o Debian."],
      ["sudo", "Comando que ejecuta otro con permisos de administración."],
      ["Registro (log)", "Archivo donde un programa anota lo que ocurre."],
    ],
    theory: `Buena parte de los servidores del mundo usa Linux, casi siempre sin ventanas. Aprender la terminal es aprender a hablarles.

## Dónde practicar

Una máquina virtual con Ubuntu o el subsistema WSL en Windows. Si algo sale mal, la borras y empiezas de nuevo.

## Moverse

\`pwd\` dice dónde estás, \`ls -l\` qué hay, \`cd\` te lleva. Todo cuelga de \`/\`: tus cosas en \`/home/tu-usuario\`, la configuración en \`/etc\`, los registros en \`/var/log\`. La tecla **Tab** completa nombres y evita errores. \`man ls\` muestra el manual.

Piensa antes de \`rm\`: no hay papelera. Nunca pegues un comando que no entiendas, menos si empieza por \`sudo\`.

## Leer permisos

\`-rw-r-----\` se lee en tres grupos: dueño, grupo, otros. \`r\` leer, \`w\` escribir, \`x\` ejecutar. También en números: 4, 2 y 1. Así \`640\` es dueño lee y escribe, grupo lee, otros nada. \`chmod\` cambia permisos y \`chown\` el dueño. \`777\` significa "cualquiera puede todo": casi nunca es la solución.

## Encontrar

\`grep\` busca texto, \`less\` muestra archivos largos y \`|\` conecta comandos: la salida de uno entra en el siguiente. Con tres piezas pequeñas respondes preguntas grandes, como quién intentó entrar anoche.

## Mantener

En Ubuntu, \`sudo apt update\` trae la lista de novedades y \`sudo apt upgrade\` las instala. Para entrar a un servidor remoto se usa SSH, mejor con llaves que con contraseña.`,
    example: `# Crear un espacio de práctica
mkdir -p practica && cd practica

# Un registro inventado
cat > accesos.log <<'FIN'
08:01 ok    ana    192.0.2.10
08:03 fallo admin  198.51.100.7
08:03 fallo admin  198.51.100.7
08:04 fallo root   198.51.100.7
08:09 ok    luis   192.0.2.11
FIN

# ¿Cuántos fallos y desde dónde?
grep fallo accesos.log | awk '{print $4}' | sort | uniq -c
#       3 198.51.100.7

# Solo el dueño escribe, el grupo lee, los demás nada
chmod 640 accesos.log
ls -l accesos.log
# -rw-r----- ... accesos.log`,
    exampleLanguage: "bash",
    slidesTitle: "La terminal sin miedo",
    slides: [
      {
        title: "Hablar con un servidor",
        diagram: {
          kind: "flujo",
          steps: ["Escribes un comando", "El sistema responde", "Decides el siguiente"],
        },
      },
      {
        title: "Mapa básico",
        diagram: {
          kind: "tabla",
          headers: ["Carpeta", "Contiene"],
          rows: [
            ["/home", "Archivos de usuarios"],
            ["/etc", "Configuración"],
            ["/var/log", "Registros"],
            ["/tmp", "Temporales"],
          ],
        },
      },
      {
        title: "Leer permisos",
        code: {
          language: "text",
          source: `-rw-r-----
 dueño: rw-  (6)
 grupo: r--  (4)
 otros: ---  (0)`,
        },
      },
      {
        title: "Une piezas pequeñas",
        code: { language: "bash", source: "grep fallo accesos.log | sort | uniq -c" },
      },
      {
        title: "Antes de presionar Enter",
        points: [
          "¿Entiendo cada parte?",
          "¿En qué carpeta estoy?",
          "¿Necesita sudo de verdad?",
          "¿Tengo copia?",
        ],
      },
      {
        title: "777 no es la solución",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Problema", items: ['"No me deja guardar"'] },
            { title: "Atajo riesgoso", items: ["Permiso para todos"] },
            { title: "Mejor", items: ["Dueño y grupo correctos"] },
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: ["Tab, man y paciencia.", "Permisos: dueño, grupo, otros.", "rm no perdona."],
      },
    ],
    activity: {
      title: "Investigación en la terminal",
      instructions: `Trabaja en una máquina virtual o WSL.

- Crea la carpeta de práctica y el registro del ejemplo, y agrega diez líneas.
- Responde: ¿cuántos accesos correctos?, ¿qué dirección falla más?, ¿a qué hora empezó?
- Crea dos archivos y asigna permisos 600 y 644; explica quién puede qué.
- Provoca un "permiso denegado" y resuélvelo sin usar 777.
- Guarda los comandos en un archivo con comentarios.

Entrega ese archivo y una captura. No pruebes comandos en servidores ajenos.`,
    },
    questions: [
      opcion(
        "¿Qué permite `chmod 640 notas.txt`?",
        "Dueño lee y escribe, grupo lee, otros nada",
        ["Todos leen y escriben", "Solo el grupo escribe", "Nadie puede leer"],
        "6 es leer y escribir, 4 leer y 0 ningún permiso.",
      ),
      opcion(
        "¿Qué hace el símbolo `|`?",
        "Pasa la salida de un comando al siguiente",
        ["Borra un archivo", "Apaga el equipo", "Crea un usuario"],
        "Permite encadenar herramientas pequeñas.",
      ),
      opcion(
        "Un tutorial pide pegar `sudo` con un comando que no entiendes. ¿Qué haces?",
        "Averiguar cada parte antes de ejecutarlo",
        ["Pegarlo rápido", "Usarlo en el servidor real", "Agregar 777"],
        "sudo le da poder sobre todo el sistema.",
      ),
      opcion(
        "¿Dónde suelen estar los registros del sistema?",
        "/var/log",
        ["/home/fotos", "/tmp/juegos", "/musica"],
        "Allí escriben muchos servicios sus eventos.",
      ),
      vf(
        "`rm` elimina archivos sin enviarlos a una papelera.",
        true,
        "Verifica la ruta antes de usarlo.",
      ),
    ],
    resources: [
      [
        "Ubuntu: la línea de comandos para principiantes (en inglés)",
        "https://ubuntu.com/tutorials/command-line-for-beginners",
      ],
    ],
  }),

  "TCP/IP: capas, puertos y paquetes": clase({
    description:
      "Sigues un paquete capa por capa, reconoces puertos comunes y usas ese mapa para ubicar fallas.",
    durationMinutes: 45,
    objectives: [
      "Describir las capas del modelo TCP/IP",
      "Comparar TCP y UDP",
      "Relacionar puertos y servicios",
    ],
    topics: ["Capas", "TCP y UDP", "Puertos", "Diagnóstico"],
    concepts: [
      ["Protocolo", "Acuerdo sobre cómo se comunican dos equipos."],
      ["Paquete", "Fragmento de información con dirección de origen y destino."],
      ["Puerto", "Número que indica a qué servicio de un equipo va la comunicación."],
      ["Encapsulamiento", "Proceso en el que cada capa agrega sus datos al mensaje."],
    ],
    theory: `Envías una carta: escribes el mensaje, lo metes en un sobre, pones la dirección y una transportadora lo lleva. Nadie en el camino necesita leer la carta. Internet funciona por capas parecidas.

## Las cuatro capas

- **Aplicación**: el mensaje. HTTP, DNS, correo.
- **Transporte**: entrega entre programas. TCP o UDP, con **puertos**.
- **Internet**: entrega entre redes. Direcciones IP.
- **Acceso a la red**: cable o wifi. Direcciones MAC.

Al enviar, cada capa **encapsula**: agrega su sobre. Al recibir, se abren en orden inverso. Verás también el modelo OSI, con siete capas; sirve de vocabulario.

## TCP o UDP

**TCP** saluda antes con tres mensajes (SYN, SYN-ACK, ACK), numera, confirma y reenvía lo perdido. Ideal para páginas y archivos. **UDP** envía sin confirmar: rápido, bueno para llamadas y juegos, donde un sonido tarde ya no sirve. HTTP/3 usa QUIC, que construye su propia confiabilidad sobre UDP.

## Puertos

La IP es el edificio; el puerto, el apartamento. HTTPS usa 443, HTTP 80, DNS 53, SSH 22. Un puerto **abierto** indica que un programa está escuchando. Si nadie lo necesita, se cierra.

## Diagnosticar por capas

Empieza abajo: ¿hay señal?, ¿tengo IP?, ¿llego al router?, ¿llego a internet?, ¿resuelve nombres?, ¿responde el servicio? Así no reinstalas el navegador por un cable suelto.

HTTPS cifra el contenido, pero quien observa la red aún puede ver direcciones, tamaños y horas.`,
    example: `ABRES  https://ejemplo.example

Aplicación     GET /            (cifrado con TLS)
Transporte     TCP   puerto 51514  →  443
Internet       IP    192.168.1.20  →  203.0.113.50
Acceso         MAC   tu equipo     →  tu router

SALUDO TCP
  tú → servidor   SYN        "¿hablamos?"
  servidor → tú   SYN-ACK    "sí, ¿me oyes?"
  tú → servidor   ACK        "te oigo"

VER TUS PROPIAS CONEXIONES (solo consulta)
  Windows   netstat -ano
  Linux     ss -tuln

  Proto  Dirección local     Estado
  tcp    127.0.0.1:5432      LISTEN    base de datos, solo este equipo
  tcp    0.0.0.0:22          LISTEN    SSH, accesible desde la red  → ¿hace falta?`,
    exampleLanguage: "text",
    slidesTitle: "Cómo viaja un mensaje",
    slides: [
      {
        title: "Una carta con cuatro sobres",
        diagram: {
          kind: "flujo",
          steps: ["Aplicación: mensaje", "Transporte: puerto", "Internet: IP", "Red: cable o wifi"],
        },
      },
      {
        title: "¿TCP o UDP?",
        diagram: {
          kind: "tabla",
          headers: ["Aspecto", "TCP", "UDP"],
          rows: [
            ["Confirma", "Sí", "No"],
            ["Reenvía lo perdido", "Sí", "No"],
            ["Ejemplo", "Archivos", "Llamadas"],
          ],
        },
      },
      {
        title: "Tres pasos para saludar",
        diagram: { kind: "flujo", steps: ["SYN", "SYN-ACK", "ACK", "Conexión lista"] },
      },
      {
        title: "Puertos que verás siempre",
        diagram: {
          kind: "tabla",
          headers: ["Puerto", "Servicio"],
          rows: [
            ["22", "SSH"],
            ["53", "DNS"],
            ["80", "HTTP"],
            ["443", "HTTPS"],
          ],
        },
      },
      {
        title: "¿Quién puede tocar esa puerta?",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "127.0.0.1", items: ["Solo este equipo"] },
            { title: "0.0.0.0", items: ["Cualquiera que llegue por la red"] },
          ],
        },
      },
      {
        title: "Busca la falla de abajo hacia arriba",
        diagram: {
          kind: "flujo",
          steps: ["Cable o wifi", "IP", "Router", "Internet", "DNS", "Servicio"],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Cada capa resuelve una parte.",
          "IP es el edificio, puerto el apartamento.",
          "Puerto sin uso, puerto cerrado.",
        ],
      },
    ],
    activity: {
      title: "Mapa de tus conexiones",
      instructions: `Usa solo tu equipo y tu red.

- Dibuja las cuatro capas de una visita a una página, con tus valores y ocultando los que no quieras compartir.
- Lista los puertos en escucha y averigua qué programa usa cinco de ellos.
- Clasifica: solo local o accesible desde la red.
- Observa en las herramientas del navegador el protocolo de una página.
- Resuelve tres casos por capas: sin wifi, sin DNS y servicio caído.

Entrega dibujo, tabla y casos. No examines equipos de otras personas.`,
    },
    questions: [
      opcion(
        "¿Qué capa se ocupa de las direcciones IP?",
        "Internet",
        ["Aplicación", "Transporte", "Acceso a la red"],
        "Encamina los paquetes entre redes.",
      ),
      opcion(
        "¿Por qué una llamada suele usar UDP?",
        "Importa más la rapidez que recuperar cada fragmento",
        ["Porque es más segura", "Porque no usa puertos", "Porque no usa IP"],
        "Un sonido que llega tarde ya no sirve.",
      ),
      opcion(
        "Un servicio escucha en 127.0.0.1. ¿Quién puede conectarse?",
        "Solo programas del mismo equipo",
        ["Toda internet", "Los vecinos", "Solo el proveedor"],
        "Es la dirección local del propio equipo.",
      ),
      opcion(
        "¿Qué servicio se asocia al puerto 443?",
        "HTTPS",
        ["SSH", "DNS", "Impresión"],
        "Es el puerto habitual de las páginas cifradas.",
      ),
      vf(
        "HTTPS oculta por completo con qué servidor te comunicas.",
        false,
        "Cifra el contenido, pero la dirección de destino sigue siendo visible en la red.",
      ),
    ],
    resources: [
      [
        "Cloudflare: ¿qué es el protocolo TCP/IP?",
        "https://www.cloudflare.com/es-es/learning/ddos/glossary/tcp-ip/",
      ],
    ],
  }),

  "Cortafuegos y segmentación": clase({
    description:
      "Escribes reglas de cortafuegos comprensibles y separas redes para que un problema no se propague.",
    durationMinutes: 45,
    objectives: ["Leer y ordenar reglas", "Diseñar segmentos por riesgo", "Comprobar y documentar"],
    topics: ["Cortafuegos", "Reglas", "Segmentos", "Acceso remoto"],
    concepts: [
      ["Cortafuegos (firewall)", "Control que permite o bloquea comunicaciones según reglas."],
      ["Denegar por defecto", "Bloquear todo salvo lo que se permite de forma expresa."],
      ["Segmentación", "División de una red en zonas con comunicación limitada."],
      ["VLAN", "Red separada de forma lógica sobre los mismos equipos."],
    ],
    theory: `En una clínica, la cámara barata de la entrada está en la misma red que las historias médicas. La cámara tiene una falla. Nadie necesita atacar el servidor: basta entrar por la cámara y caminar.

## Reglas

Un cortafuegos lee la lista de arriba abajo y aplica la **primera que coincide**. Cada regla dice origen, destino, puerto, acción y motivo. La última debe ser **denegar por defecto**. Si pones "permitir todo" arriba, las demás son decoración.

Escribe el motivo y la fecha. Una regla "temporal" sin dueño vivirá diez años.

## Separar

Agrupa por riesgo y necesidad: equipos de trabajo, servidores, cámaras y televisores, invitados. Se hace con **VLAN**, con redes wifi distintas o con equipos separados. En casa, la red de invitados sirve para visitas y aparatos conectados.

Luego decide quién habla con quién. Recepción necesita la agenda, no la nómina. Las cámaras necesitan su grabador, no internet entero.

## Entrar desde afuera

No publiques en internet el escritorio remoto ni el panel del router. Usa una **VPN** o un servicio de acceso con verificación en dos pasos, limitado a personas y equipos concretos.

## Comprobar

Prueba lo permitido **y** lo prohibido: conéctate como invitado e intenta abrir la impresora de la oficina. Haz cambios en horario tranquilo, con una copia de la configuración y forma de volver atrás.

Un cortafuegos no reemplaza las demás medidas. Si alguien entrega su contraseña, el atacante entra por la puerta permitida.`,
    example: `CLÍNICA PEQUEÑA (ficticia)

Zona          Equipos                      Puede hablar con
Atención      6 computadores               agenda (443), internet (443)
Servidores    agenda, copias               —
Aparatos      4 cámaras, grabador, TV      solo entre ellos
Invitados     celulares de pacientes       solo internet

REGLAS (se aplica la primera que coincide)
#  Origen      Destino      Puerto  Acción    Motivo · responsable
1  Atención    Servidores   443     permitir  usar la agenda · Inés
2  Atención    Internet     443     permitir  trabajo · Inés
3  Invitados   Internet     443     permitir  cortesía · Inés
4  cualquiera  cualquiera   todos   DENEGAR   por defecto

PRUEBAS
  Desde Atención, abrir la agenda            → abre       ✓
  Desde Invitados, abrir la agenda           → no abre    ✓
  Desde una cámara, llegar a la agenda       → no llega   ✓
  Pendiente: DNS (53) para Atención e Invitados. Sin él, los nombres no resuelven.`,
    exampleLanguage: "text",
    slidesTitle: "Puertas y paredes en la red",
    slides: [
      {
        title: "Entró por la cámara",
        diagram: {
          kind: "flujo",
          steps: ["Cámara vulnerable", "Misma red", "Servidor de historias", "Datos expuestos"],
        },
      },
      {
        title: "La primera que coincide gana",
        diagram: {
          kind: "tabla",
          headers: ["Orden", "Regla"],
          rows: [
            ["1", "Atención a agenda: permitir"],
            ["2", "Invitados a internet: permitir"],
            ["Última", "Todo lo demás: denegar"],
          ],
        },
      },
      {
        title: "Cuatro zonas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Trabajo", items: ["Computadores"] },
            { title: "Servidores", items: ["Datos"] },
            { title: "Aparatos", items: ["Cámaras", "TV"] },
            { title: "Invitados", items: ["Visitas"] },
          ],
        },
      },
      {
        title: "¿Quién necesita hablar con quién?",
        diagram: {
          kind: "flujo",
          steps: ["Atención", "Agenda", "Listo: no necesita nómina ni cámaras"],
        },
      },
      {
        title: "Acceso desde afuera",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Evita", items: ["Escritorio remoto publicado"] },
            { title: "Prefiere", items: ["VPN", "Dos pasos", "Personas concretas"] },
          ],
        },
      },
      {
        title: "Prueba también lo prohibido",
        points: [
          "¿El invitado ve la impresora?",
          "¿La cámara llega al servidor?",
          "¿Lo permitido sigue funcionando?",
        ],
      },
      {
        title: "Lo que te llevas",
        points: ["Denegar por defecto.", "Separar por riesgo.", "Regla con motivo, dueño y fecha."],
      },
    ],
    activity: {
      title: "Plano de una red segura",
      instructions: `Diseña la red de un colegio pequeño o de tu casa.

- Lista equipos y clasifícalos por riesgo y necesidad.
- Dibuja tres o cuatro zonas y las comunicaciones permitidas.
- Escribe máximo diez reglas en orden, con motivo, sin olvidar DNS.
- Define cinco pruebas: dos permitidas y tres prohibidas.
- Si tu router lo permite, activa la red de invitados y prueba una.

Entrega plano, reglas y resultados. No cambies redes ajenas sin autorización.`,
    },
    questions: [
      opcion(
        'La primera regla es "permitir todo". ¿Qué ocurre con las siguientes?',
        "No llegan a aplicarse",
        ["Se aplican antes", "Se suman", "Se borran solas"],
        "Se usa la primera regla que coincide.",
      ),
      opcion(
        "¿Dónde ubicas las cámaras de una clínica?",
        "En una zona separada de los datos médicos",
        [
          "En la misma red de historias",
          "En la red de invitados con la agenda",
          "En internet, sin clave",
        ],
        "Si una falla, no debe dar paso al resto.",
      ),
      opcion(
        "Alguien necesita trabajar desde casa. ¿Qué opción es más segura?",
        "VPN con verificación en dos pasos",
        [
          "Publicar el escritorio remoto",
          "Compartir la clave del router",
          "Desactivar el cortafuegos",
        ],
        "Limita el acceso y comprueba la identidad.",
      ),
      opcion(
        "¿Por qué anotar responsable y fecha en cada regla?",
        "Para poder revisarla y retirarla",
        ["Para que sea más rápida", "Para ocultarla", "Para que cambie el puerto"],
        "Evita que excepciones viejas permanezcan abiertas.",
      ),
      vf(
        "Al probar un cortafuegos se debe comprobar también que lo prohibido no funcione.",
        true,
        "Una regla que nunca se prueba puede estar mal escrita.",
      ),
    ],
    resources: [["INCIBE: glosario y guías para empresas", "https://www.incibe.es/empresas"]],
  }),

  "Cifrado y datos personales": clase({
    description:
      "Clasificas información, eliges entre cifrar y resumir, y aplicas principios de la ley colombiana.",
    durationMinutes: 45,
    objectives: [
      "Clasificar información por sensibilidad",
      "Diferenciar cifrado y hash",
      "Diseñar el ciclo de vida de un dato",
    ],
    topics: ["Clasificación", "Cifrado", "Hash", "Ley 1581"],
    concepts: [
      ["Cifrado", "Transformación reversible que oculta datos a quien no tiene la clave."],
      [
        "Hash",
        "Huella de tamaño fijo calculada a partir de unos datos y pensada para no poder revertirse.",
      ],
      [
        "Dato sensible",
        "Dato que afecta la intimidad o puede causar discriminación, como salud o religión.",
      ],
      ["Titular", "Persona a quien pertenecen los datos personales."],
    ],
    theory: `Una veterinaria guarda en una hoja compartida nombre, cédula, dirección, teléfono y horario en que la casa queda sola. Para vender alimento no necesitaba ni la mitad.

## Clasifica

**Pública**, **interna**, **confidencial** y **sensible**. Para cada nivel escribe quién accede, dónde se guarda, cómo se comparte y cuándo se borra. Lo mejor protegido es lo que no recogiste.

## Cifrar

Con cifrado **simétrico**, la misma clave cierra y abre; es rápido y protege discos y archivos. Con **asimétrico** hay dos: una pública y una privada; permite acordar claves y firmar. HTTPS combina ambos.

Protege **en tránsito** (la conexión), y **en reposo** (disco y copias). Y cuida la clave: un archivo cifrado con la contraseña en el mismo correo no protege nada.

## Hash

Un **hash** no se descifra. Si cambia una letra, cambia toda la huella. Sirve para comprobar que un archivo llegó intacto. Para contraseñas se usan funciones lentas con sal, como Argon2id, no un SHA-256 simple. Cambiar cédulas por su hash tampoco las vuelve anónimas: se pueden probar todas las posibles.

## La ley

En Colombia, la **Ley 1581 de 2012** exige finalidad clara, autorización, acceso restringido y atender consultas y reclamos. El titular puede conocer, corregir y, en los casos previstos, suprimir sus datos. Los de menores y los sensibles requieren cuidado especial. Esta clase orienta; una organización debe asesorarse.

## El ciclo

Recoger, usar, compartir, conservar, **eliminar**. Pon fecha de borrado y cúmplela también en las copias.`,
    example: `import { createHash, randomBytes, createCipheriv, createDecipheriv } from "node:crypto";

// HASH: huella para comprobar que algo no cambió
const huella = (t) => createHash("sha256").update(t).digest("hex").slice(0, 12);
console.log(huella("Pago: 100000") === huella("Pago: 100000")); // true
console.log(huella("Pago: 100000") === huella("Pago: 900000")); // false

// CIFRADO: se recupera con la clave (AES-256-GCM)
const clave = randomBytes(32); // en la vida real: en un gestor de secretos
const iv = randomBytes(12); // uno nuevo por mensaje

const cifrador = createCipheriv("aes-256-gcm", clave, iv);
const oculto = Buffer.concat([cifrador.update("Alergia: penicilina", "utf8"), cifrador.final()]);
const sello = cifrador.getAuthTag();

const descifrador = createDecipheriv("aes-256-gcm", clave, iv);
descifrador.setAuthTag(sello); // si alguien alteró los datos, falla
const claro = Buffer.concat([descifrador.update(oculto), descifrador.final()]);
console.log(claro.toString("utf8")); // Alergia: penicilina`,
    exampleLanguage: "javascript",
    slidesTitle: "Proteger datos de personas",
    slides: [
      {
        title: "¿Para qué lo pides?",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Para vender alimento",
              items: ["Nombre", "Teléfono", "Dirección de entrega"],
            },
            { title: "No hace falta", items: ["Cédula", "Cuándo está sola la casa"] },
          ],
        },
      },
      {
        title: "Cuatro niveles",
        diagram: {
          kind: "tabla",
          headers: ["Nivel", "Ejemplo"],
          rows: [
            ["Pública", "Horario"],
            ["Interna", "Manual"],
            ["Confidencial", "Contratos"],
            ["Sensible", "Historia clínica"],
          ],
        },
      },
      {
        title: "Cifrar o resumir",
        diagram: {
          kind: "tabla",
          headers: ["Aspecto", "Cifrado", "Hash"],
          rows: [
            ["¿Se revierte?", "Sí, con la clave", "No está pensado para eso"],
            ["Uso", "Guardar un secreto", "Comprobar un archivo"],
          ],
        },
      },
      {
        title: "Dos momentos",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "En tránsito", items: ["HTTPS", "VPN"] },
            { title: "En reposo", items: ["Disco", "Copias", "Celular"] },
          ],
        },
      },
      {
        title: "Una letra lo cambia todo",
        diagram: {
          kind: "flujo",
          steps: ['"Pago: 100000"', "huella A", '"Pago: 900000"', "huella B, distinta"],
        },
      },
      {
        title: "La vida de un dato",
        diagram: {
          kind: "flujo",
          steps: [
            "Recoger lo justo",
            "Usar para lo dicho",
            "Compartir con control",
            "Conservar un plazo",
            "Eliminar",
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "El dato que no pides no se filtra.",
          "Protege la clave, no solo el archivo.",
          "Ponle fecha de borrado.",
        ],
      },
    ],
    activity: {
      title: "Diagnóstico de datos",
      instructions: `Analiza un formulario real en blanco o uno que uses en tu trabajo, con permiso.

- Clasifica cada campo y justifica para qué se pide.
- Elimina o cambia al menos dos.
- Dibuja dónde se guarda, quién accede, si está cifrado y cuándo se borra.
- Redacta una autorización breve y clara.
- Ejecuta el ejemplo, altera un byte del contenido cifrado y explica el resultado.

Entrega formulario mejorado, dibujo y explicación. No copies respuestas de personas reales.`,
    },
    questions: [
      opcion(
        "Necesitas recuperar más tarde el contenido de un archivo secreto. ¿Qué usas?",
        "Cifrado",
        ["Hash", "Cambiarle el nombre", "Comprimirlo sin clave"],
        "El cifrado se revierte con la clave correcta.",
      ),
      opcion(
        "Descargas un instalador y publican su huella SHA-256. ¿Para qué sirve?",
        "Comprobar que el archivo no cambió",
        ["Descifrarlo", "Acelerarlo", "Conocer a su autor con certeza"],
        "Si la huella coincide con una fuente confiable, el contenido es el mismo.",
      ),
      opcion(
        "Envías un archivo cifrado y la contraseña en el mismo correo. ¿Qué problema hay?",
        "Quien lea el correo tiene ambas cosas",
        ["Ninguno", "El archivo pesa más", "No se puede abrir"],
        "Comparte la clave por otro canal.",
      ),
      opcion(
        "¿Cuál de estos campos clasificas como sensible?",
        "Diagnóstico médico",
        ["Horario de una tienda", "Precio de un producto", "Nombre de una ciudad"],
        "Revela información de salud de una persona.",
      ),
      vf(
        "Reemplazar cédulas por su SHA-256 las vuelve anónimas.",
        false,
        "Se pueden calcular las huellas de todos los números posibles y comparar.",
      ),
    ],
    resources: [
      [
        "Ley 1581 de 2012 (Función Pública)",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981",
      ],
    ],
  }),

  "Gestión de vulnerabilidades": clase({
    description:
      "Ordenas fallas por riesgo real, planeas correcciones y demuestras que quedaron resueltas.",
    durationMinutes: 45,
    objectives: [
      "Diferenciar vulnerabilidad, amenaza y riesgo",
      "Priorizar con gravedad, explotación y contexto",
      "Seguir un ciclo de corrección",
    ],
    topics: ["Vocabulario", "Priorización", "Corrección", "Seguimiento"],
    concepts: [
      ["Vulnerabilidad", "Debilidad que alguien podría aprovechar."],
      ["CVE", "Identificador público de una vulnerabilidad conocida."],
      ["CVSS", "Sistema que califica de 0 a 10 la gravedad técnica de una vulnerabilidad."],
      ["Riesgo", "Combinación de la probabilidad de que algo ocurra y el daño que causaría."],
    ],
    theory: `El informe trae 430 fallas y tienes una tarde. Si arreglas en orden alfabético, quizá dejes abierta la única que están usando los atacantes esta semana.

## Palabras precisas

Una ventana sin seguro es una **vulnerabilidad**. Quien roba en el barrio es la **amenaza**. El **riesgo** depende de ambas y de lo que hay adentro. Cada falla conocida recibe un identificador, como \`CVE-2027-0000\`.

## ¿Qué va primero?

El **CVSS** da la gravedad técnica: 9,0 o más es crítica. Es un comienzo, no la respuesta. Pregunta además:

- ¿Ya la están **explotando**? La agencia CISA publica un catálogo gratuito de vulnerabilidades explotadas, conocido como KEV.
- ¿Qué tan probable es? El indicador **EPSS** estima la probabilidad de explotación.
- ¿El equipo está expuesto a internet?
- ¿Qué datos o servicio toca?

Una falla de 7,5 explotada en tu página pública va antes que una de 9,8 en un equipo de pruebas apagado.

## El ciclo

1. **Inventariar**: sin lista de equipos y programas no hay gestión.
2. **Detectar**: avisos del fabricante, herramientas, solo en sistemas autorizados.
3. **Priorizar** y asignar responsable y plazo.
4. **Corregir**: actualizar, cambiar configuración o retirar.
5. **Verificar** que se resolvió y que todo funciona.

## Cuando no hay parche

Aísla, desactiva la función, limita el acceso y vigila. Si decides aceptar el riesgo, que lo firme quien responde por el negocio, con fecha de revisión.

Mide cuánto tardas en corregir lo urgente, no cuántas fallas encontraste.`,
    example: `PRIORIDAD CON CONTEXTO  (identificadores y datos inventados)

Falla       CVSS   ¿Explotada?   Expuesta       Afecta             Orden
FALLA-A     7,5    sí            sí, internet   página de pagos      1
FALLA-B     9,8    no            no, interna    servidor de copias   2
FALLA-C     8,1    no            no             equipo de pruebas    3
FALLA-D     5,3    no            sí             blog                 4

PLAN
1  FALLA-A  hoy        Óscar   copia, actualizar, probar un pago
            mientras tanto: restringir el módulo afectado
2  FALLA-B  7 días     Tania   probar primero en copia
3  FALLA-C  se apaga   Tania   nadie lo usaba
4  FALLA-D  30 días    Óscar   próxima ventana de mantenimiento

VERIFICACIÓN  FALLA-A: versión corregida ✓ · pago de prueba ✓ · nuevo análisis ✓`,
    exampleLanguage: "text",
    slidesTitle: "Qué arreglar primero",
    slides: [
      {
        title: "430 fallas, una tarde",
        diagram: {
          kind: "flujo",
          steps: [
            "Lista enorme",
            "¿Cuál se está usando?",
            "¿Cuál está expuesta?",
            "Empieza por esa",
          ],
        },
      },
      {
        title: "Tres palabras distintas",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Vulnerabilidad", items: ["Ventana sin seguro"] },
            { title: "Amenaza", items: ["Quien roba"] },
            { title: "Riesgo", items: ["Probabilidad y daño"] },
          ],
        },
      },
      {
        title: "La nota técnica no basta",
        diagram: {
          kind: "tabla",
          headers: ["Falla", "CVSS", "Explotada", "Orden"],
          rows: [
            ["A", "7,5", "Sí", "1"],
            ["B", "9,8", "No", "2"],
            ["C", "8,1", "No", "3"],
          ],
        },
      },
      {
        title: "El ciclo",
        diagram: {
          kind: "flujo",
          steps: ["Inventariar", "Detectar", "Priorizar", "Corregir", "Verificar"],
        },
      },
      {
        title: "Sin parche todavía",
        points: ["Aislar.", "Desactivar la función.", "Limitar el acceso.", "Vigilar."],
      },
      {
        title: "Mide el tiempo",
        diagram: {
          kind: "barras",
          items: [
            { label: "Enero", value: 21 },
            { label: "Febrero", value: 12 },
            { label: "Marzo", value: 5 },
          ],
          unit: "días para corregir lo urgente (ejemplo)",
        },
      },
      {
        title: "Lo que te llevas",
        points: ["Gravedad más contexto.", "Lo explotado va primero.", "Cerrar es verificar."],
      },
    ],
    activity: {
      title: "Tu primer plan de corrección",
      instructions: `Trabaja con tus equipos o con un inventario ficticio de diez.

- Lista programas y versiones, y busca si tienen actualización.
- Revisa los avisos oficiales de tres de ellos.
- Prioriza cinco fallas con gravedad, explotación, exposición y datos.
- Asigna responsable, plazo, medida temporal y prueba.
- Corrige dos en tu equipo y verifica.

Entrega el plan y la evidencia. Usa herramientas de análisis solo en sistemas tuyos o con autorización escrita.`,
    },
    questions: [
      opcion(
        "Una falla de 7,5 se está explotando en tu sitio público y otra de 9,8 está en un equipo apagado. ¿Cuál va primero?",
        "La de 7,5",
        ["La de 9,8", "Ninguna", "La más antigua"],
        "Pesan la explotación y la exposición reales.",
      ),
      opcion(
        "¿Qué es un CVE?",
        "El identificador público de una vulnerabilidad",
        ["Un antivirus", "Una contraseña", "Un tipo de cable"],
        "Permite hablar de la misma falla sin confusión.",
      ),
      opcion(
        "Todavía no existe actualización. ¿Qué haces?",
        "Reducir la exposición y vigilar",
        ["Olvidarla", "Publicar tus claves", "Desinstalar el antivirus"],
        "Se aplican medidas temporales mientras llega el parche.",
      ),
      opcion(
        "¿Cuándo se cierra una vulnerabilidad?",
        "Cuando se comprueba que quedó corregida",
        ["Cuando se envía el correo", "Cuando se descubre", "Cuando termina el mes"],
        "Sin verificación puede seguir presente.",
      ),
      vf(
        "Sin un inventario no es posible saber qué equipos están afectados.",
        true,
        "Es el primer paso del ciclo.",
      ),
    ],
    resources: [
      [
        "CISA: catálogo de vulnerabilidades explotadas (en inglés)",
        "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      ],
    ],
  }),

  "Laboratorio propio y ética": clase({
    description:
      "Montas un laboratorio aislado, entiendes los límites legales y documentas un hallazgo con responsabilidad.",
    durationMinutes: 50,
    objectives: [
      "Aislar un laboratorio virtual",
      "Reconocer qué exige autorización",
      "Escribir un informe de hallazgo",
    ],
    topics: ["Autorización y ley", "Laboratorio", "Método", "Informe"],
    concepts: [
      ["Laboratorio aislado", "Entorno de práctica separado de redes y datos reales."],
      ["Máquina virtual", "Computador simulado dentro de otro."],
      ["Instantánea", "Copia del estado de una máquina virtual para volver atrás."],
      ["Alcance", "Lista exacta de sistemas, fechas y técnicas que un cliente autoriza."],
    ],
    theory: `Un martillo clava un cuadro o rompe una ventana. Con las herramientas de seguridad pasa igual. La diferencia no es la intención que cuentas después; es la **autorización** que tenías antes.

## La ley

En Colombia, la **Ley 1273 de 2009** castiga el acceso abusivo a sistemas, la interceptación de datos y el daño informático, entre otros. "Solo estaba mirando" no es defensa. Un permiso válido va por escrito: quién autoriza, qué sistemas, qué fechas, qué está prohibido y a quién llamar. Los programas de recompensas publican su **alcance**; fuera de él no hay permiso.

## Tu laboratorio

1. Instala un programa de virtualización, como VirtualBox.
2. Crea dos máquinas: una de trabajo y una **vulnerable a propósito**, como las que publica OWASP para aprender.
3. Conéctalas en una red **solo anfitrión** o interna. Nunca en modo puente: expondrías una máquina débil a tu casa.
4. Toma una **instantánea** antes de cada práctica.
5. Usa datos inventados y contraseñas que no uses en otra parte.

## Método

Observa, formula una hipótesis, prueba lo mínimo, registra comando, hora y resultado. Demostrar que una puerta abre no exige vaciar la casa.

Luego viene la mitad más valiosa: **corregir** y comprobar que la falla ya no está. Defender paga más empleos que atacar.

## Informar

Resumen para quien decide, pasos para quien corrige, impacto, recomendación. Si encuentras una falla ajena por casualidad, detente, no copies datos y avisa en privado por el canal oficial. No amenaces ni pidas dinero.`,
    example: `INFORME DE HALLAZGO    laboratorio propio, red interna, 20/01/2027

Título        Un estudiante puede ver las notas de otro
Alcance       máquina "aula-prueba" (10.10.10.5), creada por mí
Gravedad      alta: expone datos personales

Pasos
  1  Entré como ana@prueba.example
  2  Abrí /notas/15 (las mías)
  3  Cambié la dirección a /notas/16 y vi las de otro usuario ficticio

Causa         el servidor comprueba la sesión, pero no de quién es la nota
Impacto       cualquier estudiante podría leer todas las notas
Corrección    verificar en el servidor que la nota pertenece a la sesión
Verificación  después del cambio, /notas/16 responde 404            ✓

NO HICE       descargar todas las notas: con una bastaba para demostrarlo`,
    exampleLanguage: "text",
    slidesTitle: "Practicar sin hacer daño",
    slides: [
      {
        title: "La diferencia es el permiso",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Con autorización", items: ["Prueba profesional"] },
            { title: "Sin autorización", items: ["Posible delito"] },
          ],
        },
      },
      {
        title: "Un permiso por escrito dice",
        points: [
          "Quién autoriza.",
          "Qué sistemas.",
          "Qué fechas.",
          "Qué está prohibido.",
          "A quién llamar.",
        ],
      },
      {
        title: "Tu laboratorio aislado",
        diagram: {
          kind: "flujo",
          steps: ["Tu equipo", "Red interna virtual", "Máquina de trabajo", "Máquina vulnerable"],
        },
        note: "Sin modo puente y sin datos reales.",
      },
      {
        title: "Antes de cada práctica",
        diagram: {
          kind: "flujo",
          steps: ["Instantánea", "Hipótesis", "Prueba mínima", "Registro", "Restaurar"],
        },
      },
      {
        title: "Demostrar no es saquear",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Suficiente", items: ["Un registro ficticio de prueba"] },
            { title: "Excesivo", items: ["Descargar toda la base"] },
          ],
        },
      },
      {
        title: "Un informe útil",
        diagram: {
          kind: "tabla",
          headers: ["Parte", "Para quién"],
          rows: [
            ["Resumen e impacto", "Quien decide"],
            ["Pasos y causa", "Quien corrige"],
            ["Verificación", "Todos"],
          ],
        },
      },
      {
        title: "Lo que te llevas",
        points: [
          "Sin permiso escrito, no.",
          "Aísla y toma instantáneas.",
          "Encontrar es la mitad; corregir, la otra.",
        ],
      },
    ],
    activity: {
      title: "Hallazgo y corrección",
      instructions: `Monta tu laboratorio con dos máquinas o con una aplicación de práctica local.

- Demuestra con una captura que la red está aislada.
- Escribe un alcance firmado por ti como dueño del laboratorio.
- Sigue un ejercicio guiado de control de acceso o contraseñas débiles.
- Corrige la configuración y verifica.
- Redacta el informe de una página.

Entrega alcance, informe y una reflexión: qué harías si encontraras lo mismo en la página de tu colegio. No pruebes sistemas reales.`,
    },
    questions: [
      opcion(
        "Un amigo te pide de palabra probar la red de su empresa. ¿Qué necesitas?",
        "Autorización escrita de quien puede darla y un alcance",
        ["Solo su palabra", "Hacerlo de noche", "No contárselo a nadie"],
        "Tu amigo quizá no tiene autoridad para permitirlo.",
      ),
      opcion(
        "¿Por qué evitar el modo puente con una máquina vulnerable?",
        "La expone a tu red real",
        ["Consume más pantalla", "Impide las instantáneas", "Cambia el idioma"],
        "Otros equipos podrían alcanzarla.",
      ),
      opcion(
        "Descubres por accidente datos expuestos en una página. ¿Qué haces?",
        "Detenerte y avisar por el canal oficial",
        ["Descargar todo como prueba", "Publicarlo en redes", "Pedir dinero para callar"],
        "Reduces el daño y actúas con responsabilidad.",
      ),
      opcion(
        "¿Para qué sirve una instantánea?",
        "Volver al estado anterior de la máquina",
        ["Tomar una foto del escritorio", "Cifrar el disco", "Compartir la clave"],
        "Permite equivocarte y repetir la práctica.",
      ),
      vf(
        "Entrar sin permiso a un sistema es legal si no se daña nada.",
        false,
        "El acceso abusivo es delito en Colombia aunque no haya daños.",
      ),
    ],
    resources: [
      [
        "Ley 1273 de 2009 (Función Pública)",
        "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=34492",
      ],
      [
        "OWASP Juice Shop: aplicación para practicar (en inglés)",
        "https://owasp.org/www-project-juice-shop/",
      ],
    ],
  }),

  "Respuesta a incidentes": clase({
    description:
      "Sigues un proceso ordenado ante un incidente, conservas evidencia, avisas a quien corresponde y mejoras después.",
    durationMinutes: 50,
    objectives: [
      "Aplicar las fases de respuesta",
      "Contener sin destruir evidencia",
      "Comunicar y aprender del incidente",
    ],
    topics: ["Preparación", "Contención", "Recuperación", "Comunicación"],
    concepts: [
      [
        "Incidente de seguridad",
        "Evento que compromete la confidencialidad, integridad o disponibilidad de la información.",
      ],
      ["Contención", "Acciones para impedir que el problema crezca."],
      ["Evidencia", "Registros y archivos que ayudan a entender qué ocurrió."],
      ["Línea de tiempo", "Lista ordenada de hechos con hora y fuente."],
    ],
    theory: `Lunes, 7:40 a. m. Los archivos tienen nombres extraños y una nota pide dinero. Alguien grita: "¡Formatéenlo todo!". Si lo hacen, perderán la evidencia y quizá la puerta siga abierta.

## Antes

Lo que decide el resultado se hace meses atrás: contactos impresos, responsables, copias **probadas**, registros con hora correcta y un simulacro. Un plan guardado en el servidor cifrado no sirve.

## Durante

1. **Detectar y evaluar**: ¿qué se ve?, ¿desde cuándo?, ¿a quién afecta?
2. **Contener**: desconecta el equipo de la red, no lo apagues si puedes evitarlo, porque la memoria guarda pistas. Bloquea cuentas comprometidas y cierra sesiones.
3. **Conservar**: fotos, registros, copia del disco. Anota cada acción con hora.
4. **Erradicar**: quita la causa, no solo el síntoma. Si entraron con una contraseña robada, reinstalar sin cambiarla los invita de nuevo.
5. **Recuperar**: restaura copias limpias, por prioridad, y vigila de cerca.

Ante un secuestro de archivos, pagar no garantiza recuperarlos. Busca ayuda especializada.

## A quién avisar

Dirección, soporte, área legal y personas afectadas, con lenguaje claro. En Colombia, la **SIC** debe recibir el reporte de incidentes con datos personales; su guía señala un plazo de quince días hábiles desde que se detectan. Los delitos se denuncian ante la Fiscalía o el CAI Virtual de la Policía. Confirma tus obligaciones con el área legal.

## Después

Reúnanse sin buscar culpables: ¿qué señal vimos tarde?, ¿qué faltó?, ¿qué cambia y quién lo hace? Si castigas a quien reporta, el próximo se callará.`,
    example: `LÍNEA DE TIEMPO   despacho contable (ficticio)

07:40  Rita reporta archivos con extensión rara        fuente: llamada
07:44  se desconecta el cable del equipo C-03          Joel
07:50  se fotografía la nota; no se responde           Joel
08:05  registros: ingreso de "rita" a las 03:12        servidor
       desde una dirección desconocida
08:10  se bloquea la cuenta y se cierran sesiones      Joel
08:30  otros equipos sin señales                       revisión
09:00  copia del domingo 22:00 abre correctamente      prueba
10:15  aviso a dirección y área legal                  Ema
14:00  C-03 reinstalado, clave nueva, dos pasos        Joel
16:30  archivos restaurados; vigilancia 14 días

CAUSA         contraseña repetida de otro sitio filtrado, sin segundo paso
PÉRDIDA       ninguna: nadie trabajó entre la copia y el incidente
MEJORAS       dos pasos para todos (Joel, viernes) · alerta por ingresos nocturnos
              agradecer a Rita por avisar en minutos`,
    exampleLanguage: "text",
    slidesTitle: "Cuando ya pasó",
    slides: [
      {
        title: '"¡Formatéenlo todo!"',
        diagram: {
          kind: "flujo",
          steps: ["Pánico", "Se borra la evidencia", "Nadie sabe cómo entraron", "Vuelve a pasar"],
        },
      },
      {
        title: "Las fases",
        diagram: {
          kind: "flujo",
          steps: ["Preparar", "Detectar", "Contener", "Erradicar", "Recuperar", "Aprender"],
        },
      },
      {
        title: "Primeros diez minutos",
        points: [
          "Desconecta de la red.",
          "No apagues si puedes evitarlo.",
          "Fotografía y anota la hora.",
          "Llama a la persona responsable.",
        ],
      },
      {
        title: "Síntoma y causa",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Síntoma", items: ["Archivos cifrados"] },
            { title: "Causa", items: ["Contraseña robada sin segundo paso"] },
          ],
        },
      },
      {
        title: "¿A quién aviso?",
        diagram: {
          kind: "tabla",
          headers: ["Quién", "Para qué"],
          rows: [
            ["Dirección y legal", "Decidir y cumplir"],
            ["Personas afectadas", "Protegerse"],
            ["SIC", "Datos personales"],
            ["Fiscalía o Policía", "Delito"],
          ],
        },
      },
      {
        title: "¿Cuánto cuesta no tener copia?",
        diagram: {
          kind: "barras",
          items: [
            { label: "Con copia probada", value: 9 },
            { label: "Con copia sin probar", value: 60 },
            { label: "Sin copia", value: 300 },
          ],
          unit: "horas para volver (ilustrativo)",
        },
      },
      {
        title: "Cierre de la carrera",
        points: [
          "El plan se escribe en calma.",
          "Contener, conservar, corregir.",
          "Quien avisa a tiempo merece un gracias.",
        ],
      },
    ],
    activity: {
      title: "Simulacro y proyecto final",
      instructions: `Prepara el plan de una organización pequeña, real o ficticia. Es la base de tu **proyecto final**.

- Contactos, roles, prioridades y primera hora en una página imprimible.
- Simula 60 minutos con tres personas: una cuenta robada que envía correos.
- Registra la línea de tiempo y separa síntoma y causa.
- Escribe el aviso a personas afectadas en lenguaje claro.
- Haz la reunión final y define tres mejoras con responsable.

Completa el proyecto con inventario, línea base, plano de red, plan de vulnerabilidades y prueba de restauración. Usa solo tu laboratorio y datos ficticios.`,
    },
    questions: [
      opcion(
        "Un equipo muestra una nota de rescate. ¿Qué haces primero?",
        "Desconectarlo de la red y avisar",
        ["Formatearlo", "Pagar de inmediato", "Reenviar la nota a todos"],
        "Contienes el problema sin destruir evidencia.",
      ),
      opcion(
        "Entraron con una contraseña robada y reinstalaste el equipo. ¿Qué falta?",
        "Cambiar la contraseña y activar un segundo paso",
        ["Nada", "Cambiar el teclado", "Borrar los registros"],
        "La causa seguiría permitiendo el acceso.",
      ),
      opcion(
        "¿Para qué sirve la línea de tiempo?",
        "Entender qué ocurrió y qué se hizo",
        ["Decorar el informe", "Culpar a una persona", "Reemplazar las copias"],
        "Ordena hechos con hora y fuente.",
      ),
      opcion(
        "En Colombia, un incidente expuso datos personales. ¿A qué autoridad corresponde el reporte?",
        "A la SIC",
        ["A la DIAN", "Al DANE", "A la cámara de comercio"],
        "Es la autoridad de protección de datos personales.",
      ),
      vf(
        "Una organización que castiga a quien reporta aumenta su riesgo.",
        true,
        "Las personas callan y los incidentes se detectan más tarde.",
      ),
    ],
    resources: [
      [
        "SIC: guía para la gestión de incidentes con datos personales (PDF)",
        "https://www.ambitojuridico.com/sites/default/files/BancoMedios/Archivos/guia_gestion_incidentes_dic21_2020.pdf",
      ],
      ["CAI Virtual de la Policía Nacional", "https://caivirtual.policia.gov.co/"],
    ],
  }),
  "Seguridad web desde la defensa": clase({
    description:
      "Entiendes los errores que dejan expuesto un sitio y los corriges en una aplicación propia de práctica.",
    durationMinutes: 45,
    objectives: [
      "Explicar inyección, XSS y fallas de acceso",
      "Aplicar la defensa que corresponde",
      "Revisar un sitio propio con una lista",
    ],
    topics: ["Datos no confiables", "Inyección y XSS", "Control de acceso", "Revisión autorizada"],
    concepts: [
      ["Inyección", "Falla en la que un dato se interpreta como una orden."],
      ["XSS", "Falla que permite que código ajeno corra en el navegador de otra persona."],
      ["Control de acceso", "Comprobación de que alguien puede ver o cambiar un recurso."],
      ["Consulta parametrizada", "Consulta que envía los datos separados de la orden SQL."],
    ],
    theory: `Una biblioteca muestra "tu préstamo" en la dirección \`/prestamos/120\`. Una estudiante escribe 121 por curiosidad y ve el nombre y el teléfono de otra persona. No hubo ningún truco de película. El sitio nunca preguntó: ¿esto es tuyo?

## Todo lo que llega es desconocido

Formularios, direcciones, cookies, archivos y respuestas de otros servicios. La regla: **no confiar y comprobar en el servidor**. Lo que se valida en el navegador ayuda a la persona, pero se puede saltar.

## Tres fallas y su defensa

- **Control de acceso**: comprueba en cada pedido que ese usuario puede ver *ese* registro. Esconder el botón no protege.
- **Inyección**: si armas una consulta pegando texto, un dato puede volverse orden. Defensa: **consultas parametrizadas**.
- **XSS**: un comentario que contiene código se ejecuta en la pantalla de otros. Defensa: mostrarlo como texto; React lo hace por defecto, salvo que lo evites a propósito.

La organización OWASP publica una lista de los diez riesgos más importantes: úsala como guía de revisión.

## Lo que se configura

HTTPS en todo el sitio, dependencias actualizadas, mensajes de error sin detalles internos, límite de intentos de ingreso y registro de actividad sin contraseñas. La fecha de una copia probada también es seguridad.

## Solo con permiso

Revisar un sitio ajeno sin autorización puede ser delito en Colombia, por la Ley 1273 de 2009, aunque "solo quisieras ayudar". Practica en tu aplicación local o en laboratorios creados para eso. Si encuentras algo por accidente, detente, no descargues datos y repórtalo por el canal oficial.`,
    example: `// Aplicación propia de práctica: tres defensas

// 1. Acceso: ¿este préstamo es de quien pregunta?
function verPrestamo(usuario, id, prestamos) {
  const prestamo = prestamos.find((p) => p.id === id);
  if (!prestamo || prestamo.usuarioId !== usuario.id) {
    return { estado: 404 }; // no revela si existe
  }
  return { estado: 200, prestamo };
}

// 2. Consulta: la orden y el dato viajan separados
const consulta = {
  texto: "SELECT titulo FROM libros WHERE autor = $1",
  valores: ["García Márquez"],
};

// 3. Mostrar un comentario como texto, nunca como código
const escapar = (t) =>
  t.replace(/[&<>"']/g, (c) => \`&#\${c.charCodeAt(0)};\`);

const prestamos = [
  { id: 120, usuarioId: "ana", libro: "La vorágine" },
  { id: 121, usuarioId: "leo", libro: "María" },
];
console.log(verPrestamo({ id: "ana" }, 120, prestamos).estado); // 200
console.log(verPrestamo({ id: "ana" }, 121, prestamos).estado); // 404
console.log(consulta.valores.length); // 1
console.log(escapar("<b>Hola</b>")); // &#60;b&#62;Hola&#60;/b&#62;`,
    exampleLanguage: "javascript",
    slidesTitle: "Tu página recibe a desconocidos",
    slides: [
      {
        title: "Cambió 120 por 121",
        diagram: {
          kind: "flujo",
          steps: [
            "/prestamos/120: tuyo",
            "/prestamos/121: de otra persona",
            "El sitio no preguntó",
          ],
        },
      },
      {
        title: "Dónde se valida",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "En el navegador", items: ["Ayuda a la persona", "Se puede saltar"] },
            { title: "En el servidor", items: ["Protege de verdad"] },
          ],
        },
      },
      {
        title: "Falla y defensa",
        diagram: {
          kind: "tabla",
          headers: ["Falla", "Defensa"],
          rows: [
            ["Ver lo ajeno", "Comprobar dueño en cada pedido"],
            ["Inyección", "Consulta parametrizada"],
            ["XSS", "Mostrar como texto"],
          ],
        },
      },
      {
        title: "Orden y dato, separados",
        code: {
          language: "sql",
          source: `SELECT titulo FROM libros WHERE autor = $1;
-- $1 siempre es un dato, nunca una orden`,
        },
      },
      {
        title: "El mensaje de error que habla de más",
        diagram: {
          kind: "comparacion",
          columns: [
            { title: "Habla de más", items: ['"Error en tabla usuarios, línea 42"'] },
            { title: "Suficiente", items: ['"No pudimos procesarlo. Código 7F3"'] },
          ],
        },
      },
      {
        title: "Curiosidad con límites",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Es mío o tengo permiso?",
            "Sí: revisar",
            "No: no tocar",
            "Hallazgo accidental: reportar",
          ],
        },
      },
      {
        title: "Lista para tu sitio",
        points: [
          "Acceso comprobado por registro.",
          "Consultas con parámetros.",
          "Dependencias al día.",
          "Copia probada.",
        ],
      },
    ],
    activity: {
      title: "Revisión defensiva de tu propia aplicación",
      instructions: `Usa un proyecto tuyo en local o el ejemplo de la clase. No pruebes sitios de otras personas.

- Dibuja por dónde entran datos y marca cuáles se comprueban en el servidor.
- Escribe una prueba en la que una persona pide un registro ajeno y comprueba que se niega.
- Guarda un comentario con \`<b>texto</b>\` y demuestra que se ve tal cual.
- Busca una consulta armada pegando texto y corrígela.
- Entrega un informe con hallazgo, riesgo, corrección y prueba.`,
    },
    questions: [
      opcion(
        "Una persona cambia un número en la dirección y ve datos ajenos. ¿Qué falló?",
        "El control de acceso",
        ["El diseño responsive", "La velocidad", "El DNS"],
        "El servidor debía comprobar que el registro le pertenece.",
      ),
      opcion(
        "¿Cuál es la defensa principal contra la inyección SQL?",
        "Consultas parametrizadas",
        ["Ocultar el formulario", "Usar mayúsculas", "Cambiar el puerto"],
        "Los datos nunca se mezclan con la orden.",
      ),
      opcion(
        "¿Dónde es indispensable validar?",
        "En el servidor",
        ["Solo en el navegador", "En el logotipo", "En el correo"],
        "La validación del navegador se puede evitar.",
      ),
      opcion(
        "Encuentras por accidente datos expuestos en un sitio ajeno. ¿Qué haces?",
        "Me detengo y lo reporto por el canal oficial",
        ["Descargo todo como prueba", "Lo publico en redes", "Sigo buscando más"],
        "Avanzar sin autorización puede causar daño y ser delito.",
      ),
      vf(
        'Esconder el botón "Eliminar" impide que alguien sin permiso elimine.',
        false,
        "El pedido puede enviarse igual; hay que comprobarlo en el servidor.",
      ),
    ],
    resources: [
      ["OWASP Top 10: riesgos en aplicaciones web", "https://owasp.org/www-project-top-ten/"],
    ],
  }),
  "Usuarios y permisos: cada quien con su llave": clase({
    description:
      "Diseñas quién entra a qué, con el menor permiso que alcance, y revisas los accesos cuando algo cambia.",
    durationMinutes: 45,
    objectives: [
      "Diferenciar identificación, autenticación y autorización",
      "Construir una matriz de permisos por roles",
      "Retirar accesos a tiempo y dejar registro",
    ],
    topics: ["Cuentas de usuario", "Mínimo privilegio", "Roles y grupos", "Altas, cambios y bajas"],
    concepts: [
      ["Autenticación", "Comprobar que una persona es quien dice ser."],
      ["Autorización", "Decidir qué puede hacer esa persona una vez adentro."],
      [
        "Mínimo privilegio",
        "Dar solo el acceso necesario para una tarea y por el tiempo necesario.",
      ],
      [
        "Rol",
        "Conjunto de permisos que corresponde a una función y no a una persona con nombre propio.",
      ],
    ],
    theory: `En un edificio, el portero tiene llave de la entrada, tú la de tu apartamento y nadie, salvo una emergencia, la de todos. Ahora mira los computadores de muchas oficinas: todo el mundo entra como administrador, con la misma clave pegada en el monitor.

## Tres preguntas distintas

¿Quién dices que eres? Eso es **identificarse**: tu usuario. ¿Cómo lo demuestras? **Autenticarse**: contraseña y segundo factor. ¿Qué puedes hacer? **Autorizar**: abrir, modificar, borrar. Un sistema puede acertar en las dos primeras y fallar en la tercera, y entonces la practicante ve los sueldos.

## Cuentas de cada quien

Una cuenta por persona. Si tres comparten "caja1", el registro dirá que "caja1" borró la factura y nunca sabrás quién necesita ayuda. Para el uso diario conviene una cuenta estándar. La de administrador se guarda para instalar y configurar: si un programa malicioso se ejecuta con tu cuenta, hereda tus permisos.

## Roles antes que nombres

Dar permisos persona por persona parece fácil con cuatro empleados. Con doce ya nadie sabe por qué Hugo puede borrar copias. Crea **roles** o grupos: ventas, contabilidad, soporte. Asigna permisos al rol y personas al rol. Si alguien cambia de trabajo, cambias una sola cosa.

Escribe una matriz: roles en las filas, recursos en las columnas y en cada celda "nada", "leer", "modificar" o "administrar". Empieza todo en "nada" y sube solo lo que una tarea justifique.

## La puerta que nadie cierra

Lo más olvidado es la salida. Cuando alguien se va, desactiva su cuenta ese día, cierra sesiones, cambia claves compartidas que conocía y pasa sus archivos a un responsable. **Desactivar** antes de borrar conserva el registro y evita perder documentos.

Revisa la matriz cada tres meses. Pregunta en cada fila: ¿todavía lo necesita? Un permiso temporal sin fecha de fin es un permiso permanente con buena excusa.`,
    example: `MATRIZ DE PERMISOS · Óptica Mirada Clara (ejemplo inventado)

ROL            Agenda      Fórmulas médicas   Facturas    Copias
Recepción      Modificar   Nada               Leer        Nada
Optómetra      Leer        Modificar          Nada        Nada
Contabilidad   Nada        Nada               Modificar   Nada
Soporte        Nada        Nada               Nada        Administrar

EXCEPCIÓN   Recepción modifica facturas del 1 al 5 de abril
            Motivo: vacaciones de contabilidad
            Autoriza: Clara · Vence sola: 5 de abril

SALIDA DE UNA PERSONA (el mismo día)
  [x] Cuenta desactivada, no borrada
  [x] Sesiones cerradas en todos los equipos
  [x] Clave del wifi de empleados cambiada
  [x] Archivos entregados a Clara
  [ ] Llave física devuelta   <- pendiente, con fecha

DECISIÓN   Soporte administra las copias, pero no necesita leer
           fórmulas médicas. Son datos de salud.`,
    exampleLanguage: "text",
    slidesTitle: "No todos necesitan la llave maestra",
    slides: [
      {
        title: "El portero no tiene la llave de tu casa",
        points: ["Cada quien entra a lo que necesita.", "La llave maestra se guarda."],
      },
      {
        title: "Tres preguntas en la puerta",
        diagram: {
          kind: "flujo",
          steps: [
            "¿Quién eres? Usuario",
            "¿Cómo lo pruebas? Clave y segundo factor",
            "¿Qué puedes hacer? Permisos",
          ],
        },
      },
      {
        title: '"caja1" borró la factura',
        points: ["¿Quién era? No se sabe.", "Una persona, una cuenta."],
      },
      {
        title: "Dos cuentas para quien administra",
        diagram: {
          kind: "comparacion",
          columns: [
            {
              title: "Estándar, todos los días",
              items: ["Correo y documentos", "Navegar", "Menos daño si algo falla"],
            },
            {
              title: "Administrador, cuando toca",
              items: ["Instalar", "Configurar", "Cerrar al terminar"],
            },
          ],
        },
      },
      {
        title: "Permisos al rol, personas al rol",
        diagram: {
          kind: "tabla",
          headers: ["Rol", "Agenda", "Fórmulas", "Facturas"],
          rows: [
            ["Recepción", "Modificar", "Nada", "Leer"],
            ["Optómetra", "Leer", "Modificar", "Nada"],
            ["Contabilidad", "Nada", "Nada", "Modificar"],
          ],
        },
        note: 'Empieza en "nada". Sube solo con una razón.',
      },
      {
        title: "El día que alguien se va",
        diagram: {
          kind: "flujo",
          steps: [
            "Desactivar la cuenta",
            "Cerrar sesiones",
            "Cambiar claves compartidas",
            "Entregar archivos",
            "Registrar",
          ],
        },
      },
      {
        title: "Un permiso temporal necesita fecha",
        points: ["Motivo.", "Quién autoriza.", "Cuándo vence."],
      },
    ],
    activity: {
      title: "Matriz de permisos de un lugar que conoces",
      instructions: `Trabaja con una organización pequeña real que te autorice, o inventa una. No anotes claves ni datos personales.

- Lista cinco recursos y cuatro roles.
- Construye la matriz empezando todo en "nada".
- Justifica cada "modificar" y cada "administrar" con una tarea concreta.
- Escribe una excepción temporal completa.
- Crea en tu propio equipo una cuenta estándar, intenta cambiar una configuración del sistema y explica qué ocurrió.
- Redacta la lista de salida de una persona.`,
    },
    questions: [
      opcion(
        "Una practicante entra con su clave correcta y puede ver los sueldos. ¿Qué falló?",
        "La autorización",
        ["La autenticación", "El teclado", "La copia de seguridad"],
        "Se comprobó quién era, pero se le permitió más de lo necesario.",
      ),
      opcion(
        "¿Por qué usar una cuenta estándar para el trabajo diario?",
        "Porque limita el daño si algo malicioso se ejecuta",
        ["Porque es más rápida", "Porque no necesita contraseña", "Porque evita actualizar"],
        "Los programas suelen heredar los permisos de la cuenta que los abre.",
      ),
      opcion(
        "Alguien deja la empresa hoy. ¿Qué haces con su cuenta?",
        "La desactivas hoy y conservas el registro",
        [
          "La dejas por si vuelve",
          "La compartes con su reemplazo",
          "La borras sin revisar sus archivos",
        ],
        "Desactivar corta el acceso sin perder evidencia ni documentos.",
      ),
      opcion(
        "¿Qué ventaja tiene asignar permisos a un rol?",
        "Que se cambian en un solo lugar y se entiende la razón",
        ["Que nadie los ve", "Que todos quedan de administradores", "Que ya no hay que revisarlos"],
        "El permiso responde a la función, no a la persona.",
      ),
      vf(
        "Si un acceso es temporal, no hace falta escribir cuándo termina.",
        false,
        "Sin fecha de vencimiento suele quedarse para siempre.",
      ),
    ],
    resources: [
      [
        "Microsoft: administrar cuentas de usuario en Windows",
        "https://support.microsoft.com/es-es/windows/administrar-cuentas-de-usuario-en-windows-104dc19f-6430-4b49-6a2b-e4dbd1dcdf32",
      ],
    ],
  }),
};

export default content;
