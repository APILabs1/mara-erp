# Modelo de datos inicial (borrador)

Borrador para discutir. Sale de las tres planillas y todavía no tiene decisiones tomadas; cuando algo se decida va a `docs/adr/`.

## Idea central

Separar la plantilla de su llenado. Una plantilla de formulario define secciones, ítems, tipo de respuesta y quién firma. Una inspección es una instancia de esa plantilla completada por una persona, sobre un activo o una tarea, en una fecha. Con eso, las 20 hojas de checklist recibidas son 20 plantillas en la base y no 20 pantallas programadas. Las planillas nuevas de Seguridad, Medio Ambiente y Operaciones entran de la misma forma mientras respeten el patrón.

El AR queda fuera de ese motor genérico porque tiene lógica propia: la matriz, las tres evaluaciones y el bloqueo por la lista final.

## Entidades

| Entidad | Qué guarda | Sale de |
|---|---|---|
| Persona | nombre, legajo o DNI, empresa, sector, usuario corporativo | las tres planillas |
| Empresa | MARA o contratista | AR, registro de firmas |
| Área / sector | Mineraloducto, etc. | encabezados |
| Activo | equipo móvil o herramienta; tipo, marca, modelo, código de pañol | checklists |
| Lectura de horómetro | activo, fecha, horas | checklist de equipos |
| Plantilla de formulario | nombre, revisión, secciones, ítems, escala de respuesta | checklists |
| Escala de respuesta | SI/NO/N/A, o los ocho códigos OK a NA | checklists |
| Inspección | plantilla, activo, persona, fecha, tipo (preuso, retiro, devolución), OT, resultado operativo | checklists |
| Respuesta | inspección, ítem, valor, observación, foto | checklists |
| Análisis de riesgo | tarea, área, gerencia, empresa, PETS, EPP, peligros mortales marcados, permisos marcados | AR |
| Paso del AR | descripción, riesgo, P-C-R ×3, controles existentes, acciones requeridas | hoja ANALISIS |
| Matriz de riesgo | tabla P×C → valor y categoría | hoja MATRIZ |
| Permiso de trabajo | catálogo PER 01 a PER 14 | hoja PERMISOS |
| Firma | persona, documento, rol (líder, participante, supervisor), fecha y hora | todas |
| Movimiento de pañol | herramienta, persona, retiro o devolución, OT, fecha | checklist de herramientas |

## Agregados después del paquete del 26/11 y la reunión del 1/12

Siguen siendo borrador. Lo que cambia respecto de la tabla de arriba:

| Entidad | Qué guarda | Sale de |
|---|---|---|
| Tarea | título, área, origen (GCOM, planificación o espontánea), PPM asociados, líder y supervisor responsable | GCOM, reunión del 1/12 |
| Catálogo de PPM | versión, PPM o estándar, peligro fatal, evento no deseado, consecuencia máxima, riesgo crítico | guía de riesgos |
| Control crítico | PPM, código, descripción | guía de riesgos |
| Permiso emitido | tipo (PER 01 a 14), AR del que sale, estado, validez, respuestas de su lista, datos propios del tipo | formularios de permisos |
| Registro diario | AR, día, participantes que firmaron, firma del supervisor con fecha y hora | hoja REG FIRMAS, reunión del 1/12 |
| Observación | origen (espontánea o liderazgo visible), tipo (VTAR, OPT, SI, inspección de área), PPM, clasificación, área observada, factores contribuyentes, abierta o cerrada | formularios de liderazgo visible, Forms |
| Acción | observación, descripción, responsable, vencimiento, aprobada, quién aprueba, orden de trabajo si la genera | tablas de acciones de OPT, SI e inspección |
| Habilitación | persona, equipo o tarea, quién la otorgó, vencimiento | reunión del 29/10 y del 1/12 |
| Reunión GCOM | turno, gerencia, sector, calificación del turno anterior, tareas de alto riesgo, observaciones asignadas, mejoras | formulario GCOM |

Tres puntos de diseño que salen de ahí:

- Los permisos entran al motor genérico de formularios (preguntas SÍ/NO/N/A más firmas). Las reglas con números de cada permiso (viento, distancia de caída, gases, distancias eléctricas, validez) se agregan como validaciones por tipo. Ver `02-relevamiento/permisos-de-trabajo.md`.
- El AR cita PETS en lugar de contenerlos. Un PETS tiene la misma forma que el cuerpo de un AR, así que puede usarse como plantilla de AR.
- El catálogo de PPM y controles críticos es dato maestro con versión. Lo usan el AR, la GCOM, la OPT y la observación.

## Preguntas que afectan el modelo

Ver `02-relevamiento/preguntas-abiertas.md`. Las que más mueven el diseño son cinco: si la OT viene de otro sistema (SAP u otro), si los contratistas tienen usuario en el Entra ID de MARA, si la firma necesita validez legal o alcanza con la autenticación, si el PER 01 se usa o lo reemplaza el registro de firmas del AR, y si sistemas acepta un QR de habilitaciones de lectura pública.
