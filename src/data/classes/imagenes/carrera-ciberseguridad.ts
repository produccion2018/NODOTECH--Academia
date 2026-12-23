// Generado por scripts/imagenes/generar.ts a partir de fichas/carrera-ciberseguridad.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Cómo funciona un computador": {
    src: "/material/carrera-ciberseguridad/como-funciona-un-computador.svg",
    title: "Qué pasa al abrir un programa",
    note: "Al apagar, la memoria RAM se borra. El almacenamiento no.",
    alt: "Esquema de conexiones. Almacenamiento: guarda el programa lleva a RAM: la mesa de trabajo (se copia). RAM: la mesa de trabajo lleva a Procesador: ejecuta (instrucciones). Firmware: arranca el equipo lleva a RAM: la mesa de trabajo (despierta)",
  },
  "Qué hace un sistema operativo": {
    src: "/material/carrera-ciberseguridad/que-hace-un-sistema-operativo.svg",
    title: "Quién habla con quién",
    note: "Un programa pide permiso y el sistema decide. Por eso un usuario sin privilegios limita el daño.",
    alt: "Capas. Programas: Navegador, editor, juegos: cada uno es un proceso. Permisos: ¿Este proceso puede leer ese archivo? Sistema operativo: Reparte memoria, tiempo y dispositivos. Equipo: Procesador, memoria, disco y red",
  },
  "Asegurar un equipo con Windows": {
    src: "/material/carrera-ciberseguridad/asegurar-un-equipo-con-windows.svg",
    title: "La lista que se cumple en todos",
    note: "Guarda la clave de recuperación fuera del equipo. Sin ella, los datos cifrados se pierden.",
    alt: "Documento comentado, LÍNEA BASE DE UN EQUIPO. Cuenta diaria sin permisos de administrador: Limita lo que un programa puede hacer. BitLocker activado: Si roban el equipo, no leen el disco. Actualizaciones automáticas. Cortafuegos encendido. Programas que nadie usa: Superficie de ataque: desinstálalos",
  },
  "Primeros pasos en Linux": {
    src: "/material/carrera-ciberseguridad/primeros-pasos-en-linux.svg",
    title: "Seis órdenes para ubicarte",
    note: "Antes de usar sudo, lee la orden completa: actúa con todos los permisos.",
    alt: "Terminal comentada, Terminal de Linux. $ pwd: ¿Dónde estoy? /home/ana. $ ls -l: ¿Qué hay aquí y de quién es? -rw-r--r-- 1 ana ana 220 notas.txt. $ cd /var/log: Cambiar de carpeta. $ sudo tail auth.log: Últimas líneas del registro de ingresos. Failed password for root: Alguien probó una clave",
  },
  "TCP/IP: capas, puertos y paquetes": {
    src: "/material/carrera-ciberseguridad/tcp-ip-capas-puertos-y-paquetes.svg",
    title: "Un paquete dentro de otro",
    note: "Un cortafuegos sencillo solo mira las cajas de afuera: IP y puerto.",
    alt: "Cajas una dentro de otra. Red local (Ethernet): De tu equipo al router. Internet (IP): De qué dirección a cuál. Transporte (TCP, puerto 443): A qué programa del servidor. Datos (HTTPS): El mensaje, cifrado",
  },
  "Cortafuegos y segmentación": {
    src: "/material/carrera-ciberseguridad/cortafuegos-y-segmentacion.svg",
    title: "Tres zonas y una puerta entre ellas",
    note: "Se niega todo y se abre solo lo necesario, con nombre y motivo.",
    alt: "Esquema de conexiones. Internet lleva a Cortafuegos (todo llega aquí). Cortafuegos lleva a VLAN invitados (solo navegar). Cortafuegos lleva a VLAN oficina (nada entra sin regla)",
  },
  "Cifrado y datos personales": {
    src: "/material/carrera-ciberseguridad/cifrado-y-datos-personales.svg",
    title: "Uno se abre y el otro no",
    note: "La cédula se cifra porque hay que leerla. La contraseña se guarda con hash.",
    alt: "Dos versiones lado a lado, Cifrado, Hash. Entra: 310 555 0101. Se guarda: x8Kq…2Lz. Con la clave se recupera. Para datos que hay que volver a leer. Entra: miClave123. Se guarda: $2b$12$9f… No se puede volver atrás. Para comprobar, no para leer",
  },
  "Gestión de vulnerabilidades": {
    src: "/material/carrera-ciberseguridad/gestion-de-vulnerabilidades.svg",
    title: "Qué se arregla primero",
    note: "Datos de ejemplo. El puntaje CVSS ayuda, pero el riesgo depende de tu red.",
    alt: "Mapa de posiciones, Daño bajo, Daño alto, Difícil de aprovechar, Fácil de aprovechar. Servidor web público sin parche. Equipo aislado sin parche. Página interna con datos públicos. Impresora vieja",
  },
  "Laboratorio propio y ética": {
    src: "/material/carrera-ciberseguridad/laboratorio-propio-y-etica.svg",
    title: "Practicar sin tocar a nadie",
    note: "Fuera de tu laboratorio, solo con permiso escrito y dentro del alcance acordado.",
    alt: "Cajas una dentro de otra. Tu computador: Lo único real. Es tuyo. Red interna sin salida: Lo que pase aquí no llega a Internet. Máquinas virtuales: Una que prueba y otra que se protege. Instantánea: Vuelves al punto limpio en segundos",
  },
  "Respuesta a incidentes": {
    src: "/material/carrera-ciberseguridad/respuesta-a-incidentes.svg",
    title: "Las cuatro fases",
    note: "Contén antes de limpiar y guarda la evidencia antes de borrar.",
    alt: "Ciclo, Todo queda anotado. Preparar: Contactos, copias y un plan escrito. Detectar: ¿Qué pasó y desde cuándo? Contener y recuperar: Aislar, limpiar, restaurar. Aprender: Línea de tiempo y un cambio concreto",
  },
  "Seguridad web desde la defensa": {
    src: "/material/carrera-ciberseguridad/seguridad-web-desde-la-defensa.svg",
    title: "Dónde se pone cada defensa",
    note: "Practica estas pruebas solo en tu laboratorio o con permiso escrito.",
    alt: "Esquema de conexiones. Lo que escribe alguien lleva a Tu servidor (¿puede hacer esto?). Tu servidor lleva a Base de datos (consulta parametrizada). Tu servidor lleva a Página que ven otros (texto escapado)",
  },
  "Usuarios y permisos: cada quien con su llave": {
    src: "/material/carrera-ciberseguridad/usuarios-y-permisos-cada-quien-con-su-llave.svg",
    title: "La matriz de quién puede qué",
    note: "Los permisos se dan al rol. Cuando alguien cambia de cargo, se le cambia el rol.",
    alt: "Hoja de cálculo, Permisos por rol. Rol, Ver pedidos, Cambiar precios, Ver nómina. Ventas, sí, no, no. Bodega, sí, no, no. Administración, sí, sí, sí. Mínimo privilegio: cada rol tiene solo lo que usa. Cada persona entra con su propio usuario: así se sabe quién hizo qué.",
  },
};

export default imagenes;
