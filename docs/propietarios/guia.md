# Guía para los propietarios de NODOTECH

Esta guía explica cómo operar la plataforma sin tocar código. Todo lo que se hace en el panel se guarda
en la base de datos y se refleja en el sitio y en el aula.

**Entrar al panel:** escribir la dirección del sitio seguida de `/admin` (por ejemplo `https://dominio/admin`).
El panel no aparece en el sitio público. Pide correo, contraseña y el código de la aplicación de
autenticación (doble factor). La primera vez muestra un código QR para configurarla.

---

## 1. Arquitectura implementada

- **Sitio público:** inicio, catálogo de 8 carreras y 13 cursos, fichas, blog, verificación de certificados.
- **Aula del estudiante (`/campus`):** solo la formación aprobada de cada persona; clases con presentación,
  video (cuando se cargue), material, actividad, evaluación, repaso, progreso, trabajo final y certificado.
- **Panel (`/admin`):** propietarios (todo) y docentes (solo su área).
- **Base de datos:** Neon (PostgreSQL). Las reglas importantes las aplica la base, no la pantalla.
- **Alojamiento:** Vercel. Hoy funciona en la vista previa de la rama de trabajo; producción espera su autorización.

## 2. Archivos creados y modificados

El detalle está en el historial de la rama `fase-0-preparacion` y en los informes de
`/mnt/project-files/nodotech-informes/` (carpeta compartida del proyecto).

## 3. Migraciones realizadas

`docs/neon/esquema-nodotech.sql` y `docs/neon/migraciones/002` a `016`, todas aplicadas en Neon:
inscripción única, correos, repaso/trabajo final/certificados, doble factor, docentes por área, blog y
entregas, oferta cerrada, biblioteca, notas internas protegidas, diapositivas y material por clase, y (013) material generado compartido,
borradores y versiones del temario y fechas límite de guías y preentregas, y (014) turno de cada estudiante para habilitar los videos y (015) invitaciones a docentes, perfil docente (foto y audio) y videos por clase cargados por docentes y (016) docentes que editan el temario de su área. Ninguna borra datos.

## 4. Variables de entorno (sin valores)

Ver `.env.example`. Las secretas (`DATABASE_URL`, `RESEND_API_KEY`) se cargan solo en Vercel →
Settings → Environment Variables. Nunca en el repositorio (es público).

## 5. Configuración de la base (Neon)

Proyecto `nodotech-academia`. Tiene Neon Auth (cuentas) y Data API activados. Después de aplicar una
migración nueva hay que refrescar la Data API (Neon → Data API, o la herramienta de administración).
El sitio dejó de usar el Supabase de Lovable cuando las variables de Neon están cargadas.

## 6. Configuración de Vercel

Proyecto `nodotech-academia`. Variables: las de la sección 4. La dirección de la vista previa debe estar
en los dominios de confianza de Neon Auth. Para producción: agregar el dominio propio (cuando se compre)
en Vercel y en Neon Auth, cargar las variables en el entorno «Production» y autorizar la publicación.

## 7. Configuración de correo

1. Crear una cuenta en Resend y verificar un dominio de NODOTECH (requiere acceso al DNS del dominio).
2. Crear una clave de API y cargarla en Vercel como `RESEND_API_KEY`.
3. Cargar `RESEND_FROM`, por ejemplo `NODOTECH <avisos@su-dominio>`.
4. En el panel → Configuración: correos de propietarios (reciben avisos) y qué avisos se envían.
5. Panel → Correos muestra cada envío y su resultado; «Reintentar» y «Enviar pendientes ahora».
Mientras falte la configuración, los correos quedan registrados como «sin configurar» y nada se pierde:
la inscripción se guarda igual.

## 8. Crear el primer propietario (procedimiento seguro)

Registrarse en el sitio no da permisos. Para dar el rol de propietario:
1. La persona crea su cuenta en el sitio con su correo.
2. Quien administra la base ejecuta en Neon (SQL Editor), con el correo real:
   ```sql
   insert into public.user_roles (user_id, role)
   select id, 'admin' from neon_auth."user" where email = 'CORREO_DEL_PROPIETARIO'
   on conflict (user_id, role) do nothing;
   ```
3. Al entrar a `/admin`, el sitio le pide configurar el doble factor.
Los docentes se agregan desde Panel → Docentes (su cuenta debe existir antes).

## 9. Administrar carreras y cursos

Panel → Gestión académica: crear, editar, publicar, despublicar, archivar (no borra) y, solo si fue creado
en el panel y no tiene inscripciones, eliminar. En el editor:
- Datos generales: nombre, duración (texto libre, configurable), descripción, horas de formación.
- Ficha académica: objetivos, perfil de ingreso y de egreso, requisitos, proyecto integrador y criterios
  de aprobación. Lo que no se edita sigue mostrando la propuesta que está «en revisión».
- Temario: etapas, cursos de la etapa, módulos, unidades y clases, con flechas para ordenar.
- «Guardar cambios» guarda en la base; la página pública cambia al instante.

## 10. Cargar clases, presentaciones, materiales y videos

En el editor, elegir una clase. Pestañas: presentación (diapositivas, imágenes, diagramas, código, vista
previa y PDF), video (pegar el enlace del video real), guion, práctica, evaluación (preguntas, tiempo,
intentos, nota mínima) y recursos.

**Invitar a un docente:** Panel → Docentes → «Invitar a un docente»: nombre, correo y sus carreras o cursos.
Sale un enlace (vale 7 días y sirve una sola vez) para copiarlo o mandarlo por WhatsApp; los correos automáticos
esperan al dominio propio. El docente abre el enlace, crea su cuenta con ESE correo, configura el doble factor y
entra a /admin. Ahí tiene «Mi perfil docente» (presentación, foto, audio y enlace del video de su avatar) y
«Material y videos» (video y PDF de cada clase, solo de sus áreas). La base rechaza cualquier otra área. Una
invitación pendiente se puede anular. El enlace también se puede mandar con «Enviar por correo», que abre tu
correo con el mensaje escrito para que lo envíes tú.

**Qué edita un docente:** en Gestión académica ve solo sus carreras y cursos y edita las clases como el
propietario (diapositivas, video, actividad, evaluación, recursos, proyecto final, borradores y versiones).
El nombre, la duración, la descripción, las horas, la ficha, los cursos de la carrera y «Publicado» son solo
del propietario: la base guarda únicamente el temario cuando guarda un docente.

**Videos del clon y turnos:** cada clase tiene la pestaña Video: pegar el enlace de YouTube o Vimeo, poner
«Estado del video» en publicado y, si se quiere, una «Fecha de estreno». La clase 00 (Bienvenida), la
Introducción y la presentación de cada módulo también tienen pestaña Video (recuadro «Bienvenida, módulos,
preentregas y proyecto»). El mismo video sirve para todos los turnos: el día de estreno se habilita a la hora
del turno que eligió el estudiante al inscribirse (Mañana, Tarde, Noche; Fines de semana pasa al sábado
siguiente). Antes de esa hora el estudiante ve cuándo se habilita. Las horas se cambian en Configuración →
«Turnos de los videos» (por defecto 09:00, 14:00, 19:00 y 09:00, hora de Colombia). Sin fecha de estreno el
video se ve apenas está publicado. Ojo: esto ordena cuándo aparece en el aula; si el video es público en
YouTube, cualquiera con el enlace lo puede ver antes. Las fechas de estreno de cada clase las definen los
propietarios.
**Biblioteca (Panel → Biblioteca):** subir PDF, imágenes y documentos Word, Excel o PowerPoint (hasta 4 MB),
ordenarlos por carpeta y marcar «Solo para estudiantes aprobados». Para usarlos en una clase: pestaña
Recursos → «Elegir de la biblioteca», y guardar el temario.

**Diapositivas y material de una clase (pestaña «Diapositivas y material»):** sirve para todas las carreras
y todos los cursos. Panel → Académico → elegir la carrera o el curso → elegir la clase → pestaña
«Diapositivas y material». Se sube un archivo de hasta 20 MB: diapositivas en PDF, PowerPoint (PPT o PPTX),
guías, documentos y ejercicios (Word, Excel o imágenes). Se elige el tipo, el nombre que verá el estudiante y
si se publica ya. Cada material se puede publicar o despublicar, subir o bajar en el orden, cambiar de
nombre o tipo, reemplazar por un archivo nuevo, ver, descargar y eliminar. Todo se guarda al momento (no
hace falta el botón Guardar del temario) y queda en la actividad reciente con quién lo hizo.
El estudiante lo ve en su aula, dentro de la clase, solo si está publicado y su inscripción en esa carrera
o curso está aprobada. Los PDF se ven en un visor dentro de la página (también en celulares Android) y se
pueden descargar; los PowerPoint y Word se descargan. Los archivos no tienen enlaces públicos: cada vez
que alguien los abre, la base revisa su permiso. Una clase nueva primero se guarda en el temario.

**Bienvenida, módulos, preentregas y proyecto (recuadro debajo de «Datos generales»):** con «Parte a
editar» se elige la bienvenida, la introducción, cada módulo (presentación del módulo, guía de actividades y
parcial), las preentregas (agregar, quitar, ordenar, consigna, criterios, módulo después del cual se
entregan) o el proyecto final (consigna, requisitos, entregables y criterios). Cada presentación tiene su
pestaña «Diapositivas y material» para reemplazar o agregar el PDF.

**Fechas de entrega (misma lista, «Fechas de entrega»):** para cada guía y preentrega se elige una fecha fija
o una cantidad de días desde que se aprueba la inscripción, y si se aceptan entregas tarde (quedan marcadas
«Tarde»). Se guarda al momento con «Guardar fecha». Si no se aceptan entregas tarde, el aula deja de mostrar
el formulario al vencer.

**Borrador y publicación:** «Guardar borrador» guarda los cambios sin que los vean los estudiantes. Al volver
al editor aparece el aviso del borrador con «Abrir borrador» o «Descartar». «Publicar cambios» los pasa al
aula. **Versiones anteriores** (al final del editor): cada publicación y cada borrador quedan guardados;
«Abrir en el editor» carga una versión y no cambia nada hasta publicar.

**Material generado automáticamente:** los PDF que prepara la plataforma se cargan con
`scripts/carga/cargar-material.mjs` (instrucciones dentro del archivo). Si un propietario reemplaza o
cambia uno desde el panel, la carga siguiente lo respeta y no lo pisa. La misma carga habilita la corrección
de todas las evaluaciones y parciales.

**Control de cumplimiento (Panel → Control de cumplimiento):** por cada carrera y curso publicados muestra
módulos, clases con diapositivas, PDF cargados, videos vinculados, actividades, evaluaciones, guías,
parciales, preentregas, proyecto final y si está publicado. Solo dice «Completa» si no falta nada; «Ver qué
falta» lista lo pendiente. «Descargar informe (Excel)» baja el detalle.

## 11. Gestionar inscripciones

Panel → Inscripciones: buscar, filtrar por estado, ver ficha (solo últimos 4 dígitos del documento),
soporte de residencia, aprobar, rechazar con motivo, **pedir documentación** (escribir qué falta: se envía
por correo), marcar en revisión, observaciones internas (no las ve la persona), corrección auditada de
datos e historial. Exportar descarga un archivo sin números de documento.
Regla fija: un documento = una sola inscripción para siempre. No existe función para liberarlo.

## 12. Revisar trabajos

- Panel → Entregas de actividades: revisar, devolver con comentario (obligatorio) o aprobar con nota 0–5.
  Se filtra por tipo (actividad de clase, guía, preentrega) y muestra la fecha límite y si llegó tarde.
- Panel → Trabajos finales: abrir el archivo, «Marcar en revisión», «Aprobar» o «Devolver con observaciones».

## 13. Aprobar certificados

1. Panel → Certificados → botón «firmas» → Agregar firma: nombre completo real, cargo real en NODOTECH e
   imagen o foto de la firma (opcional; una foto grande del celular se achica sola antes de guardar).
   Tocar «Guardar firma» y esperar el aviso «Firma guardada.». Sin firmas cargadas no se puede emitir.
2. Cuando un estudiante cumple los requisitos y lo solicita, aparece en la lista: revisar y «Emitir».
3. Cualquiera verifica un certificado por su código en `/verificar`, sin ver datos personales innecesarios.
El certificado dice que es de finalización de NODOTECH, no un título oficial.

## 14. Copias de seguridad

- **Neon guarda un historial** que permite restaurar la base a un momento anterior. El plazo depende del
  plan contratado (en el plan gratis es corto): revisarlo en Neon → Settings → Storage/History.
- **Antes de un cambio grande:** crear una rama (branch) de Neon desde la principal; es una copia instantánea.
- **Copia manual periódica** (recomendada, por ejemplo semanal), desde una computadora con PostgreSQL:
  ```sh
  pg_dump "$DATABASE_URL" --format=custom --file=nodotech-AAAA-MM-DD.dump
  ```
  Guardar el archivo en un lugar privado: contiene datos personales.
- El código está en GitHub; el material de clases forma parte del código.

## 15. Operar la plataforma (rutina)

- **Cada día:** Resumen del panel (pendientes, entregas y trabajos por revisar, correos sin enviar, actividad reciente).
- **Cada semana:** revisar inscripciones con documentación pendiente, correos con error y hacer la copia manual.
- **Al publicar una carrera o curso:** revisar la ficha y el temario, cargar los videos reales y publicar.
- **Ante un problema de seguridad:** cambiar contraseñas, revisar Panel → auditoría (actividad reciente) y
  rotar las claves en Vercel/Neon/Resend.

### Decisiones que siguen pendientes de los propietarios
- Duraciones y horas definitivas de cada carrera y curso (hoy son propuesta o cálculo, rotulados así).
- Dominio propio y correo (Hostinger) para activar Resend.
- Firmas autorizadas para certificados (personas y cargos reales).
- Videos reales de cada clase.
- Activar o no la verificación de correo al registrarse.
- Autorización para publicar en producción.
