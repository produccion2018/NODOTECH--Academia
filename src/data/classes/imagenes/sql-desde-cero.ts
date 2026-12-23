// Generado por scripts/imagenes/generar.ts a partir de fichas/sql-desde-cero.txt. No editar a mano.
import type { ClassImages } from "../complete";

const imagenes: ClassImages = {
  "Tablas, filas, columnas y claves": {
    src: "/material/sql-desde-cero/tablas-filas-columnas-y-claves.svg",
    title: "Dos tablas que se conectan",
    note: "El número 2 en pedidos no repite los datos de Luis: solo señala su fila.",
    alt: "Dos versiones lado a lado, clientes, pedidos. id (clave primaria): nombre. 1: Ana. 2: Luis. 3: Marta. id · cliente_id: total. 101 · 2: $ 45.000. 102 · 2: $ 18.000. 103 · 1: $ 30.000",
  },
  "Preparar el entorno y cargar datos de práctica": {
    src: "/material/sql-desde-cero/preparar-el-entorno-y-cargar-datos-de-practica.svg",
    title: "Las reglas se escriben al crear la tabla",
    note: "Una regla en la tabla protege los datos aunque el programa tenga un error.",
    alt: "Código comentado, crear.sql. CREATE TABLE productos (. id INTEGER PRIMARY KEY,: Identifica cada fila, sin repetir. nombre TEXT NOT NULL,: No acepta vacío. precio INTEGER CHECK (precio > 0): Rechaza cero y negativos. );. INSERT INTO productos (nombre, precio). VALUES ('Pan', 1500);: El id se pone solo",
  },
  "SELECT y WHERE": {
    src: "/material/sql-desde-cero/select-y-where.svg",
    title: "Qué filas y columnas quedan",
    note: "WHERE elige filas. SELECT elige columnas. El resto sigue guardado en la tabla.",
    alt: "Hoja de cálculo, SQL, SELECT nombre, precio FROM productos WHERE precio > 3000. id, nombre, precio, ciudad. 1, Torta, 12000, Cartagena. 2, Pan, 1500, Turbaco. 3, Pizza, 18000, Cartagena. 4, Café, 2500, Arjona. Lo dorado es el resultado: dos columnas de las dos filas que cumplen.",
  },
  "ORDER BY y LIMIT": {
    src: "/material/sql-desde-cero/order-by-y-limit.svg",
    title: "Primero ordena, después corta",
    note: "Sin un segundo criterio, dos filas empatadas pueden salir en cualquier orden.",
    alt: "Hoja de cálculo, SQL, SELECT * FROM productos ORDER BY precio DESC, nombre LIMIT 3. puesto, nombre, precio, ¿sale? 1, Pizza, 18000, sí. 2, Arepa, 12000, sí. 3, Torta, 12000, sí. 4, Pan, 1500, no. DESC pone el mayor arriba. Arepa y Torta empatan en precio: el nombre desempata.",
  },
  "Funciones de agregación y GROUP BY": {
    src: "/material/sql-desde-cero/funciones-de-agregacion-y-group-by.svg",
    title: "De muchas filas a una por grupo",
    note: "WHERE filtra filas antes de agrupar. HAVING filtra grupos después.",
    alt: "Hoja de cálculo, SQL, SELECT ciudad, SUM(total) FROM ventas GROUP BY ciudad. ciudad, total, grupo, suma del grupo. Cartagena, 100, A, . Cartagena, 50, A, 150. Turbaco, 80, B, . Turbaco, 20, B, 100. Cuatro filas entran y dos salen: una por ciudad.",
  },
  "JOIN entre tablas": {
    src: "/material/sql-desde-cero/join-entre-tablas.svg",
    title: "Quién aparece en cada tipo de unión",
    note: "Si te faltan personas en el informe, revisa si hacía falta LEFT JOIN.",
    alt: "Hoja de cálculo, SQL, SELECT … FROM clientes c LEFT JOIN pedidos p ON p.cliente_id = c.id. cliente, pedido, INNER JOIN, LEFT JOIN. Ana, 30000, sale, sale. Luis, 45000, sale, sale. Marta, NULL, no sale, sale con NULL. Marta no tiene pedidos. INNER la quita y LEFT la conserva.",
  },
  "INSERT, UPDATE y DELETE con cuidado": {
    src: "/material/sql-desde-cero/insert-update-y-delete-con-cuidado.svg",
    title: "Una transacción te deja arrepentirte",
    note: "Antes de un UPDATE, corre un SELECT con el mismo WHERE y mira cuántas filas salen.",
    alt: "Esquema de conexiones. BEGIN lleva a UPDATE … WHERE id = 7. UPDATE … WHERE id = 7 lleva a COMMIT: queda guardado (cambió 1 fila). UPDATE … WHERE id = 7 lleva a ROLLBACK: como si nada (cambió 500 filas)",
  },
  "Buenas prácticas y errores frecuentes": {
    src: "/material/sql-desde-cero/buenas-practicas-y-errores-frecuentes.svg",
    title: "Por qué no se pega lo que escribe la gente",
    note: "Con parámetros, lo que escribe la persona siempre es un dato y nunca una orden.",
    alt: "Dos versiones lado a lado, Texto pegado, Con parámetro. Buscar cliente: ' OR 1=1 --. WHERE nombre = '' OR 1=1 --'. Devuelve todos los clientes. Buscar cliente: ' OR 1=1 --. WHERE nombre = ? Busca a alguien que se llame así: cero filas",
  },
};

export default imagenes;
