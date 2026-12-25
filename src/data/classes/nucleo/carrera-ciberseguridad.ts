import type { ClassCores } from "../complete";

const cores: ClassCores = {
  "Cómo funciona un computador": {
    what: [
      "¿Qué hay dentro de un computador?",
      "Un procesador que calcula, una memoria RAM para lo que está abierto y un disco que guarda.",
    ],
    how: [
      "¿Cómo se revisa?",
      "Abre el administrador de tareas",
      "Mira CPU, memoria y disco",
      "Busca cuál está al límite",
      "Decide si limpiar o ampliar",
    ],
    why: [
      "¿Por qué saberlo en seguridad?",
      "Porque para notar que algo anda raro primero debes conocer cómo se ve tu equipo cuando está bien.",
    ],
  },
  "Qué hace un sistema operativo": {
    what: [
      "¿Qué es un sistema operativo?",
      "Es el programa que administra el equipo: reparte memoria, abre aplicaciones y controla los permisos.",
    ],
    how: [
      "¿Cómo se usa con cuidado?",
      "Trabaja con una cuenta normal",
      "Revisa los procesos abiertos",
      "Da permiso solo cuando lo entiendas",
      "Mantén el sistema al día",
    ],
    why: [
      "¿Por qué no usar siempre administrador?",
      "Porque un programa dañino hereda tus permisos. Con una cuenta normal, puede dañar menos.",
    ],
  },
  "Asegurar un equipo con Windows": {
    what: [
      "¿Qué es una línea base?",
      "Es la lista de ajustes de seguridad que todo equipo debe cumplir antes de usarse.",
    ],
    how: [
      "¿Cómo se aplica en Windows?",
      "Separa cuenta diaria y administrador",
      "Cifra el disco y guarda la clave",
      "Deja activa la protección",
      "Verifica y anota",
    ],
    why: [
      "¿Por qué escribirla?",
      "Porque lo que se hace de memoria se olvida en el tercer equipo, y nadie sabe cuál quedó sin cifrar.",
    ],
  },
  "Primeros pasos en Linux": {
    what: [
      "¿Qué es Linux?",
      "Es un sistema operativo libre que mueve gran parte de los servidores de Internet.",
    ],
    how: [
      "¿Cómo se empieza en la terminal?",
      "Ubícate con `pwd` y `ls`",
      "Muévete con `cd`",
      "Lee permisos con `ls -l`",
      "Usa `sudo` solo si hace falta",
    ],
    why: [
      "¿Por qué aprender la terminal?",
      "Porque muchos servidores no tienen ventanas, y ahí lees los registros que cuentan qué pasó.",
    ],
  },
  "TCP/IP: capas, puertos y paquetes": {
    what: [
      "¿Qué es TCP/IP?",
      "Es el conjunto de reglas con las que los equipos parten, dirigen y entregan los datos en Internet.",
    ],
    how: [
      "¿Cómo se entrega un dato?",
      "La aplicación elige un puerto",
      "TCP o UDP lo prepara",
      "IP lo dirige",
      "El otro equipo lo rearma",
    ],
    why: [
      "¿Por qué conocer los puertos?",
      "Porque cada puerto abierto es una entrada. Si no sabes qué la usa, no sabes si debería estar abierta.",
    ],
  },
  "Cortafuegos y segmentación": {
    what: [
      "¿Qué es un cortafuegos?",
      "Es un filtro que decide qué conexiones pasan y cuáles no, según reglas.",
    ],
    how: [
      "¿Cómo se escriben las reglas?",
      "Bloquea todo por defecto",
      "Permite solo lo necesario",
      "Separa la red en segmentos",
      "Revisa las reglas viejas",
    ],
    why: [
      "¿Por qué segmentar además?",
      "Porque si alguien entra por el equipo de recepción, no debería llegar al servidor de nómina.",
    ],
  },
  "Cifrado y datos personales": {
    what: ["¿Qué es cifrar?", "Es transformar un dato para que solo lo lea quien tiene la clave."],
    how: [
      "¿Cómo se protege la información?",
      "Clasifica qué tan delicada es",
      "Cífrala guardada y en camino",
      "Guarda la clave aparte",
      "Borra lo que ya no necesitas",
    ],
    why: [
      "¿Por qué un hash no es lo mismo?",
      "Porque lo cifrado se puede volver a leer. El hash no tiene regreso: sirve para comprobar, no para guardar.",
    ],
  },
  "Gestión de vulnerabilidades": {
    what: [
      "¿Qué es una vulnerabilidad?",
      "Es una debilidad que alguien podría aprovechar, en un programa, una configuración o un proceso.",
    ],
    how: [
      "¿Cómo se gestiona?",
      "Haz el inventario",
      "Prioriza por gravedad y exposición",
      "Corrige o limita",
      "Comprueba y registra",
    ],
    why: [
      "¿Por qué no corregir en orden de llegada?",
      "Porque nunca alcanza el tiempo. Primero va la que está expuesta y ya se está usando para atacar.",
    ],
  },
  "Laboratorio propio y ética": {
    what: [
      "¿Qué es un laboratorio propio?",
      "Es un espacio aislado, con máquinas tuyas, donde practicas sin afectar a nadie.",
    ],
    how: [
      "¿Cómo se prepara?",
      "Crea una máquina virtual",
      "Aíslala de tu red",
      "Guarda una instantánea",
      "Documenta cada prueba",
    ],
    why: [
      "¿Por qué solo en lo tuyo?",
      "Porque probar sistemas ajenos sin permiso escrito es delito, aunque tengas buena intención.",
    ],
  },
  "Respuesta a incidentes": {
    what: [
      "¿Qué es un incidente?",
      "Es un hecho que afecta o amenaza la información, como una cuenta tomada o un equipo cifrado.",
    ],
    how: [
      "¿Cómo se responde?",
      "Ten el plan antes",
      "Contén sin destruir evidencia",
      "Recupera desde copias sanas",
      "Comunica y aprende",
    ],
    why: [
      "¿Por qué prepararse antes?",
      "Porque en la primera hora no hay calma para buscar teléfonos ni decidir quién manda.",
    ],
  },
  "Seguridad web desde la defensa": {
    what: [
      "¿Qué es un dato no confiable?",
      "Es todo lo que llega de afuera: formularios, direcciones, archivos y otros sistemas.",
    ],
    how: [
      "¿Cómo se defiende la aplicación?",
      "Valida en el servidor",
      "Separa datos de código",
      "Comprueba permisos en cada pedido",
      "Revisa solo con autorización",
    ],
    why: [
      "¿Por qué aprenderlo desde la defensa?",
      "Porque el objetivo es cerrar la puerta de tu sistema, no entrar por la de otro.",
    ],
  },
  "Usuarios y permisos: cada quien con su llave": {
    what: [
      "¿Qué es el mínimo privilegio?",
      "Es darle a cada persona solo el acceso que necesita para su trabajo, y nada más.",
    ],
    how: [
      "¿Cómo se aplica?",
      "Crea una cuenta por persona",
      "Agrupa permisos en roles",
      "Cambia el rol si cambia el cargo",
      "Cierra la cuenta el día que sale",
    ],
    why: [
      "¿Por qué no compartir una cuenta?",
      "Porque si algo pasa no sabes quién fue, y para sacar a uno debes cambiarles la clave a todos.",
    ],
  },
};

export default cores;
