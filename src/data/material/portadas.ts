import type { photos } from "./fotos";

/**
 * Fotografía de la portada de cada clase. Primero se busca una palabra del título; si ninguna
 * coincide, se reparten las del archivo al que pertenece la clase.
 */
type Key = keyof typeof photos;

const byWord: [RegExp, Key][] = [
  [/contraseña|credencial|variables de entorno|secreto/i, "candado"],
  [/factor|cuentas? de forma segura|autenticaci|autorizaci/i, "cerraduras"],
  [/phishing|ingeniería social|fraude|suplanta/i, "cadena"],
  [/respaldo|copias? de seguridad|recuperaci/i, "respaldo"],
  [/malware|vulnerab|incident|riesgo|amenaza|ataque/i, "cadena"],
  [/servidor|express|desplieg|despliegue|producción|hosting|docker|linux/i, "servidores"],
  [/router|wifi|dhcp/i, "router"],
  [/dns|dominio|internet|navegación web/i, "globo"],
  [/cable|topolog|lan\b|subred|tcp|protocolo|paquete/i, "fibra"],
  [/video|reel|short|grabar|edición|tiktok/i, "video"],
  [/audio|voz|podcast/i, "microfono"],
  [/youtube/i, "videocamara"],
  [/fotograf|imagen|imágenes/i, "lente"],
  [/calendario|cronograma|planific|programar publicaciones/i, "calendario"],
  [/móvil|responsive|celular|adapta/i, "celular-web"],
  [/instagram|facebook|perfil|aplicaci/i, "aplicaciones"],
  [/comentario|comunidad|atención|mensaje|crisis|respuesta/i, "radio"],
  [/color|paleta|contraste/i, "colores"],
  [/wireframe|boceto|prototip/i, "lapiz"],
  [/figma|sistema de diseño|componentes visuales/i, "lapices"],
  [/arquitectura|estructura|maqueta|layout|grid|flexbox/i, "plano"],
  [/mapa|recorrido|journey|embudo/i, "mapa"],
  [/correo|email|carta|redac|copy|texto|escrib|tipograf/i, "maquina-escribir"],
  [/noticia|contenido|blog|seo|buscador/i, "periodico"],
  [/público|segment|persona|audiencia/i, "publico"],
  [/precio|oferta|propuesta de valor|mercado|competencia|venta/i, "mercado"],
  [/fórmula|función|cálculo|presupuesto|suma|costo/i, "calculadora"],
  [/excel|hoja|limpi|datos sucios|tabla dinámica/i, "cuentas"],
  [/sql|base de datos|consulta|join|tabla|registro/i, "archivo"],
  [/investig|entrevista|fuente|encuesta/i, "biblioteca"],
  [/agente|robot|inteligencia artificial|\bia\b/i, "robot"],
  [/webhook|api|integraci|n8n|automatiz/i, "prototipo"],
  [/consola|terminal|\bgit|commit|\bramas?\b/i, "terminal"],
  [/hardware|procesador|memoria|computador/i, "placa"],
];

const bySource: Record<string, Key[]> = {
  "html-desde-cero": ["pantalla", "monitor", "teclas"],
  "javascript-desde-cero": ["teclado", "terminal", "teclas", "puesto"],
  "react-fundamentos": ["monitor", "puesto", "pantalla"],
  "sql-desde-cero": ["archivo", "servidores"],
  "chatgpt-desde-cero": ["robot", "maquina-escribir", "escritorio"],
  "automatizacion-sin-codigo": ["prototipo", "linea-tiempo", "cables"],
  "excel-basico": ["cuentas", "calculadora"],
  "visualizacion-de-datos": ["pizarra", "colores", "cuentas"],
  "marketing-digital-fundamentos": ["publico", "mercado", "periodico"],
  "contenido-para-redes": ["celular", "aplicaciones", "periodico"],
  "ciberseguridad-desde-cero": ["candado", "cadena", "cerraduras"],
  "introduccion-ux-ui": ["lapiz", "plano", "pizarra"],
  "redes-fundamentos": ["cables", "fibra", "postes", "router"],
  "carrera-frontend": ["pantalla", "monitor", "puesto"],
  "carrera-programacion": ["teclas", "teclado", "chip"],
  "carrera-git": ["terminal", "linea-tiempo"],
  "carrera-react": ["puesto", "monitor", "teclado"],
  "carrera-backend": ["servidores", "cables", "terminal"],
  "carrera-seguridad-web": ["cerraduras", "candado"],
  "carrera-despliegue": ["servidores", "globo"],
  "carrera-ia": ["robot", "escritorio", "chip"],
  "carrera-marketing": ["mercado", "publico", "pizarra"],
  "carrera-redes-sociales": ["aplicaciones", "celular", "radio"],
  "carrera-datos": ["cuentas", "archivo", "pizarra"],
  "carrera-ciberseguridad": ["cadena", "memoria", "servidores"],
  "carrera-ux": ["lapices", "fachada", "pizarra"],
};

const hashOf = (title: string) => {
  let hash = 7;
  for (const char of title) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash >>> 3;
};

export function coverPhoto(source: string, title: string): string {
  const match = byWord.find(([words]) => words.test(title));
  if (match) return match[1];
  const options = bySource[source] ?? ["escritorio"];
  return options[hashOf(title) % options.length]!;
}

/** Lugares de estudio y trabajo, que acompañan cualquier tema. */
const anywhere: Key[] = ["escritorio", "cafe", "biblioteca", "puesto", "calendario", "aula"];

/** Fotografías de los objetivos y de la actividad, distintas entre sí y de la portada. */
export function classPhotos(source: string, title: string): [objectives: string, activity: string] {
  const cover = coverPhoto(source, title);
  const pick = (options: string[], used: string[]) => {
    const free = options.filter((key) => !used.includes(key));
    return free[hashOf(title) % free.length];
  };
  const objectives = pick(bySource[source] ?? [], [cover]) ?? pick(anywhere, [cover])!;
  return [objectives, pick(anywhere, [cover, objectives])!];
}
