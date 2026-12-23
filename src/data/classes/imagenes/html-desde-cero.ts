// Generado por scripts/imagenes/generar.ts a partir de fichas/html-desde-cero.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Qué pasa cuando abres una página": {
    src: "/material/html-desde-cero/que-pasa-cuando-abres-una-pagina.svg",
    title: "El viaje de una dirección web",
    note: "Todo ocurre en menos de un segundo, y por eso parece que la página ya estaba en tu equipo.",
    alt: "Esquema de conexiones. Tu navegador lleva a DNS (¿qué IP tiene ese nombre?). Tu navegador lleva a Servidor del sitio (pide la página por HTTP)",
  },
  "Herramientas: editor de código y navegador": {
    src: "/material/html-desde-cero/herramientas-editor-de-codigo-y-navegador.svg",
    title: "La carpeta que abres en el editor",
    note: "Abre la carpeta completa en el editor, no un archivo suelto: así funcionan las rutas.",
    alt: "Árbol, Así se ve la carpeta de tu proyecto. mi-sitio/: Una carpeta por proyecto, sin espacios ni tildes. index.html: La primera página que busca el navegador. contacto.html. img/: Las imágenes, juntas y aparte. logo.png",
  },
  "Estructura mínima de un documento HTML": {
    src: "/material/html-desde-cero/estructura-minima-de-un-documento-html.svg",
    title: "El esqueleto, línea por línea",
    note: "Este esqueleto se repite en todas las páginas. Cambian el título y lo que va dentro de body.",
    alt: 'Código comentado, index.html. <!DOCTYPE html>: Avisa que es HTML moderno. <html lang="es">: El idioma: lo usan los lectores de pantalla. <head>. <meta charset="UTF-8">: Para que se vean bien tildes y eñes. <title>Mi página</title>: Texto de la pestaña. </head>. <body>: Todo lo que se ve en la página. <h1>Hola</h1>. </body>. </html>',
  },
  "Títulos, párrafos y énfasis": {
    src: "/material/html-desde-cero/titulos-parrafos-y-enfasis.svg",
    title: "Los títulos son el índice de la página",
    note: "Un h3 cuelga siempre de un h2. Si saltas un nivel, el índice queda con un hueco.",
    alt: "Árbol, Los títulos forman un índice. h1 Panadería del barrio: Uno solo: de qué trata la página. h2 Panes: Un tema grande. h3 Integrales: Una parte de ese tema. h3 Dulces. h2 Horarios. h2 Cómo llegar",
  },
  "Enlaces e imágenes con texto alternativo": {
    src: "/material/html-desde-cero/enlaces-e-imagenes-con-texto-alternativo.svg",
    title: "Lo que hace cada atributo",
    note: "El texto alternativo reemplaza a la imagen: describe lo que se ve, no dice «foto».",
    alt: 'Pantalla comentada, Cuando la imagen no carga. Tres panes integrales sobre una mesa: alt: lo que se lee si la foto no carga. Ver el menú: href="menu.html": ruta relativa, dentro del sitio. Cómo llegar: href="https://…": ruta absoluta, otro sitio. Ir a horarios: href="#horarios": salta a una parte de la página',
  },
  "Listas y tablas": {
    src: "/material/html-desde-cero/listas-y-tablas.svg",
    title: "¿Lista o tabla?",
    note: "Si cada elemento tiene un solo dato, es lista. Si tiene varios que se comparan, es tabla.",
    alt: "Dos versiones lado a lado, Lista, Tabla. Ingredientes. • Harina. • Agua. • Sal. Un dato por elemento: ul o ol. Precios. Producto: Precio. Pan integral: $ 4.000. Mogolla: $ 1.500. Dos datos por fila: table con th",
  },
  "Etiquetas semánticas: header, main, section, footer": {
    src: "/material/html-desde-cero/etiquetas-semanticas-header-main-section-footer.svg",
    title: "Las zonas de una página",
    note: "Cada etiqueta dice qué es esa parte. Un div no dice nada.",
    alt: "Cajas una dentro de otra. body: Toda la página visible. main: El contenido principal: uno solo por página. section: Un tema con su propio título. article: Una pieza que se entiende sola, como una noticia",
  },
  "Campos de formulario y etiquetas": {
    src: "/material/html-desde-cero/campos-de-formulario-y-etiquetas.svg",
    title: "Qué hay detrás de cada campo",
    note: "Haz clic en la etiqueta de un campo: si el cursor entra, están bien unidas.",
    alt: 'Pantalla comentada, registro.html. Nombre completo: Ana Pérez: label for="nombre" unido a id="nombre". Correo: ana@ejemplo.com: type="email": el celular muestra el teclado con arroba. Fecha de nacimiento: 12/05/2001: type="date": abre un calendario. Enviar: type="submit": envía el formulario',
  },
  "Validación nativa del navegador": {
    src: "/material/html-desde-cero/validacion-nativa-del-navegador.svg",
    title: "Qué revisa el navegador antes de enviar",
    note: "El navegador ayuda a la persona, pero el servidor tiene que volver a revisar todo.",
    alt: 'Pantalla comentada, registro.html. Nombre: : required: no deja enviar vacío. Completa este campo. Correo: ana.ejemplo.com: type="email": falta la arroba. Incluye una @ en la dirección. Código postal: 1300: pattern="[0-9]{6}": pide seis números. Usa seis números, como 130001',
  },
  "Revisión de accesibilidad con el teclado": {
    src: "/material/html-desde-cero/revision-de-accesibilidad-con-el-teclado.svg",
    title: "El orden en que salta el foco",
    note: "Suelta el mouse y recorre tu página con Tab. Si te pierdes, otra persona también.",
    alt: "Pantalla comentada, Recorrido con la tecla Tab. Inicio, Cursos, Contacto: Tab 1 a 3: el menú, de izquierda a derecha. Escríbenos. Tu mensaje: |: Tab 4: el borde del foco tiene que verse. Enviar: Tab 5: Enter lo activa sin mouse",
  },
};

export default imagenes;
