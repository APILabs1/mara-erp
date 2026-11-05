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

## Preguntas que afectan el modelo

Ver `02-relevamiento/preguntas-abiertas.md`. Las que más mueven el diseño son tres: si la OT viene de otro sistema (SAP u otro), si los contratistas tienen usuario en el Entra ID de MARA, y si la firma necesita validez legal o alcanza con la autenticación.
