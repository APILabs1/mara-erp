# MARA ERP

Sistema de gestión para MARA (Minera Agua Rica–Alumbrera, Catamarca; operada por Glencore). La primera etapa reemplaza planillas Excel de seguridad operativa por formularios digitales con trazabilidad. El cliente pidió sumar después planillas de Seguridad, Medio Ambiente y Operaciones.

Cliente: Minera Alumbrera Limited, CUIT 30-66330174-4. Lo vende y desarrolla BlackBrand / APILabs1.

## Estado al 2026-12-01

El proyecto arrancó en mayo-junio 2026 con una demo de identidad corporativa sobre Azure (ver `06-tecnico/estado-demo-azure.md`) y un cuestionario técnico enviado al cliente. Después se enfrió. En octubre el cliente mandó tres planillas Excel, que son la base de esta etapa:

| Planilla | Qué es | Detalle |
|---|---|---|
| `ANALISIS DE RIESGO-2025.xlsx` | Análisis de riesgo de una tarea (AR), con matriz 5×5, permisos y registro de firmas | 5 hojas |
| `CHECK LIST equipos.xlsx` | Inspección diaria preuso de equipos móviles, la completa el operador | 4 equipos: Manitou, minicargadora, retropala, excavadora |
| `Planillas de Check List_Herramientas_MARA.xlsx` | Inspección de herramientas al retirarlas o devolverlas del pañol, área Mineraloducto | 16 herramientas |

La demo visual que se armó en Claude Design en su momento no aparece.

El 29/10 hubo una primera reunión por Meet con Orlando Campos y Raúl Carrizo (notas, transcripción y audio en `02-relevamiento/reuniones/`). El proceso que más les cuesta es la OPT (observación de tareas planificadas) que hace el supervisor: hoy es papel, carga manual en un Microsoft Forms de Glencore y fotos mandadas por Teams.

El 3/11 Orlando mandó los cuatro formularios de liderazgo visible: VTAR, OPT, SI e inspección de área (`01-fuentes/cliente/2026-11-03-liderazgo-visible/`, análisis en `02-relevamiento/formularios-liderazgo-visible.md`). En el mismo mail propone dos módulos, Seguridad y Órdenes de trabajo. El hilo completo está en `01-fuentes/cliente/correos/`.

El 26/11 llegó el paquete de Seguridad: la guía de riesgos con 11 PPM, 3 estándares y 90 controles críticos, diez formularios de permisos de trabajo, el formulario de la GCOM y un PETS de ejemplo (`01-fuentes/cliente/2026-11-26-seguridad/`, análisis en `02-relevamiento/paquete-seguridad-2026-11-26.md` y `02-relevamiento/permisos-de-trabajo.md`). Los originales están en Drive y falta copiarlos al repo.

El 1/12 hubo una segunda reunión, con Orlando, Raúl y Javier (notas en `02-relevamiento/reuniones/2026-12-01-notas.md`). Se mostró la primera demo. El concepto quedó validado con dos correcciones: falta el formulario completo de cada permiso, ítem por ítem, y el eje del flujo es el análisis de riesgo con su registro de firmas diario, no el PER 01. Apareció un tema nuevo, las habilitaciones del personal verificables por QR, que depende de una reunión con sistemas.

La demo ya existe como artefactos de Claude, pero hay que rehacerla (ver `04-demo/`).

Para leer en orden: este README, `03-dominio/CONTEXT.md` (glosario), `02-relevamiento/reuniones/2026-10-29-notas.md`, `02-relevamiento/formularios-liderazgo-visible.md`, `02-relevamiento/paquete-seguridad-2026-11-26.md`, `02-relevamiento/permisos-de-trabajo.md` y `02-relevamiento/reuniones/2026-12-01-notas.md`.

## Estructura

```
01-fuentes/
  cliente/2026-10-recibido/              planillas originales, sin modificar
  cliente/2026-11-03-liderazgo-visible/  formularios VTAR, OPT, SI e inspección de área
  cliente/2026-11-26-seguridad/          índice del paquete de Seguridad (originales en Drive)
  cliente/correos/                       hilo de correo con MARA
  cliente/pendiente-seguridad-ma-operaciones/   acá entran las planillas nuevas que mande el cliente
  blackbrand/                            lo que nosotros enviamos (relevamiento técnico jun-2026)
  render/                                las planillas exportadas a PDF para verlas sin Excel
02-relevamiento/   inventario de planillas, preguntas, análisis de formularios y reuniones (notas, transcripción, audio)
03-dominio/        glosario (CONTEXT.md), modelo de datos inicial y decisiones (docs/adr/)
04-demo/           estado de la demo, correcciones pedidas y brief original
05-propuesta/      propuesta comercial y alcance por etapas (vacío)
06-tecnico/        estado de los repos y la infraestructura Azure
```

## Próximos pasos

1. Mandar a Raúl, Orlando y Javier el video de la demo y el documento de análisis, por mail o OneDrive (comprometido el 1/12).
2. Rehacer el prototipo sobre el flujo real y mandarles el enlace para que carguen datos de prueba (ver `04-demo/README.md`).
3. Mandarles las preguntas de `02-relevamiento/preguntas-abiertas.md`, empezando por si el PER 01 se usa.
4. Reunión con Gustavo Ramos (sistemas): QR público de habilitaciones, lectura de la planificación, dónde viven los datos, y el cuestionario técnico de junio que sigue sin respuesta. La coordina Pablo.
5. Copiar al repo los originales del 26/11 y el mail de Orlando, y traer el código de la demo a `04-demo/`.
6. Pedir lo que falta: Forms de observaciones exportado, Forms de vehículos y de fatiga, PER 07 a 10, cantidad de mandos medios.
7. Con la demo validada, armar la propuesta por etapas en `05-propuesta/`.
