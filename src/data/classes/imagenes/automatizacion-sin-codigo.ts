// Generado por scripts/imagenes/generar.ts a partir de fichas/automatizacion-sin-codigo.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Tareas repetitivas y su costo de tiempo": {
    src: "/material/automatizacion-sin-codigo/tareas-repetitivas-y-su-costo-de-tiempo.svg",
    title: "Cuánto cuesta una tarea pequeña",
    note: "Datos de ejemplo. Empieza por la tarea que suma más horas y tiene menos excepciones.",
    alt: "Hoja de cálculo, D2, =B2*C2/60. Tarea, Minutos, Veces al mes, Horas al mes. Copiar pedidos a la hoja, 4, 300, 20. Avisar que llegó un pago, 2, 150, 5. Hacer el informe del mes, 120, 1, 2. Cuatro minutos parecen poco, pero se repiten 300 veces.",
  },
  "Disparadores, acciones y datos": {
    src: "/material/automatizacion-sin-codigo/disparadores-acciones-y-datos.svg",
    title: "Las piezas de un flujo",
    note: "El mapeo es la parte donde más errores aparecen: revisa campo por campo.",
    alt: "Esquema de conexiones. Disparador: llega un formulario lleva a Mapeo: qué dato va en qué campo (nombre, correo). Mapeo: qué dato va en qué campo lleva a Acción: envía un correo (Para: correo)",
  },
  "Primer flujo: formulario a hoja de cálculo": {
    src: "/material/automatizacion-sin-codigo/primer-flujo-formulario-a-hoja-de-calculo.svg",
    title: "Cada respuesta, una fila",
    note: "Prueba con una respuesta tuya y mira la hoja antes de activar el flujo.",
    alt: "Esquema de conexiones. Formulario lleva a Escenario (respuesta nueva). Escenario lleva a Hoja de cálculo (agrega una fila)",
  },
  "Avisos por correo y condiciones": {
    src: "/material/automatizacion-sin-codigo/avisos-por-correo-y-condiciones.svg",
    title: "No todo merece un aviso",
    note: "Si avisas de todo, la gente deja de leer. Eso es fatiga de avisos.",
    alt: "Esquema de conexiones. Pedido nuevo lleva a Ruta: ¿qué total tiene? Ruta: ¿qué total tiene? lleva a Avisa al gerente (más de $ 500.000). Ruta: ¿qué total tiene? lleva a Solo lo guarda (menos). Ruta: ¿qué total tiene? lleva a Ruta por defecto: revisar (sin total)",
  },
  "Pruebas y manejo de errores": {
    src: "/material/automatizacion-sin-codigo/pruebas-y-manejo-de-errores.svg",
    title: "Leer el historial cuando algo falla",
    note: "Guarda el número de pedido antes de crear nada: así una repetición no lo duplica.",
    alt: "Pantalla comentada, Historial de ejecuciones. 08:10 Pedido 501 guardado. 08:14 Pedido 502: sin correo: Caso extremo: faltaba un dato. 08:20 Pedido 503: el servicio no responde: Error temporal: conviene reintentar. 08:25 Pedido 503 guardado. 08:26 Pedido 503 ya existe, se omite: Idempotencia: repetir no duplica",
  },
  "Documentar el flujo para otras personas": {
    src: "/material/automatizacion-sin-codigo/documentar-el-flujo-para-otras-personas.svg",
    title: "La hoja que salva a tu reemplazo",
    note: "Si alguien nuevo no puede apagar el flujo leyendo la ficha, le falta algo.",
    alt: "Documento comentado, FICHA DEL FLUJO. Nombre: Pedidos a hoja: Dice qué hace, no quién lo hizo. Responsable: Equipo de ventas: Un cargo o equipo, con contacto. Depende de: Formulario y hoja «Pedidos 2026»: Si cambian, el flujo se rompe. Último cambio: 10/03: se agregó la ciudad: Registro de cambios",
  },
  "Permisos y datos personales": {
    src: "/material/automatizacion-sin-codigo/permisos-y-datos-personales.svg",
    title: "Dos formularios para el mismo envío",
    note: "Antes de pedir un dato, escribe para qué lo vas a usar. Si no hay respuesta, no lo pidas.",
    alt: "Dos versiones lado a lado, Pide de más, Pide lo justo. Nombre: . Cédula: . Fecha de nacimiento: . Estado civil: . Nada de eso hace falta para enviar. Nombre: . Dirección de entrega: . Autorizo usar mis datos para esta entrega. Se borran 6 meses después",
  },
};

export default imagenes;
