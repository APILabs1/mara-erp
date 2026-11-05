# MARA ERP

Sistema de gestión para MARA (Minera Agua Rica–Alumbrera, Catamarca; operada por Glencore). La primera etapa reemplaza planillas Excel de seguridad operativa por formularios digitales con trazabilidad. El cliente pidió sumar después planillas de Seguridad, Medio Ambiente y Operaciones.

Cliente: Minera Alumbrera Limited, CUIT 30-66330174-4. Lo vende y desarrolla BlackBrand / APILabs1.

## Estado al 2026-11-05

El proyecto arrancó en mayo-junio 2026 con una demo de identidad corporativa sobre Azure (ver `06-tecnico/estado-demo-azure.md`) y un cuestionario técnico enviado al cliente. Después se enfrió. En octubre el cliente mandó tres planillas Excel, que son la base de esta etapa:

| Planilla | Qué es | Detalle |
|---|---|---|
| `ANALISIS DE RIESGO-2025.xlsx` | Análisis de riesgo de una tarea (AR), con matriz 5×5, permisos y registro de firmas | 5 hojas |
| `CHECK LIST equipos.xlsx` | Inspección diaria preuso de equipos móviles, la completa el operador | 4 equipos: Manitou, minicargadora, retropala, excavadora |
| `Planillas de Check List_Herramientas_MARA.xlsx` | Inspección de herramientas al retirarlas o devolverlas del pañol, área Mineraloducto | 16 herramientas |

La demo visual que se armó en Claude Design no aparece. Hay que rehacerla con estas planillas como contenido (ver `04-demo/`).

El 29/10 hubo una primera reunión por Meet con Orlando Campos y Raúl Carrizo (notas, transcripción y audio en `02-relevamiento/reuniones/`). El proceso que más les cuesta es la OPT (observación de tareas planificadas) que hace el supervisor: hoy es papel, carga manual en un Microsoft Forms de Glencore y fotos mandadas por Teams.

El 3/11 Orlando mandó los cuatro formularios de liderazgo visible: VTAR, OPT, SI e inspección de área (`01-fuentes/cliente/2026-11-03-liderazgo-visible/`, análisis en `02-relevamiento/formularios-liderazgo-visible.md`). En el mismo mail propone dos módulos, Seguridad y Órdenes de trabajo. El hilo completo está en `01-fuentes/cliente/correos/`.

Para leer en orden: este README, `03-dominio/CONTEXT.md` (glosario), `02-relevamiento/reuniones/2026-10-29-notas.md` y `02-relevamiento/formularios-liderazgo-visible.md`.

## Estructura

```
01-fuentes/
  cliente/2026-10-recibido/              planillas originales, sin modificar
  cliente/2026-11-03-liderazgo-visible/  formularios VTAR, OPT, SI e inspección de área
  cliente/correos/                       hilo de correo con MARA
  cliente/pendiente-seguridad-ma-operaciones/   acá entran las planillas nuevas que mande el cliente
  blackbrand/                            lo que nosotros enviamos (relevamiento técnico jun-2026)
  render/                                las planillas exportadas a PDF para verlas sin Excel
02-relevamiento/   inventario de planillas, preguntas, análisis de formularios y reuniones (notas, transcripción, audio)
03-dominio/        glosario (CONTEXT.md), modelo de datos inicial y decisiones (docs/adr/)
04-demo/           brief de la demo nueva
05-propuesta/      propuesta comercial y alcance por etapas (vacío)
06-tecnico/        estado de los repos y la infraestructura Azure
```

## Próximos pasos

1. Rehacer la demo empezando por la OPT, con los flujos de análisis de riesgo, checklist de equipo y checklist de herramienta.
2. Pedir a MARA la matriz de PPM (protocolos de peligro mortal) con controles críticos, las preguntas del Microsoft Forms, los formularios 1 a 4, los de camionetas y fatiga, y la cantidad de mandos medios.
3. Mandar al cliente las preguntas de `02-relevamiento/preguntas-abiertas.md` junto con el pedido de las planillas de Seguridad, Medio Ambiente y Operaciones.
4. Retomar el cuestionario con Gustavo Ramos (sistemas) técnico de junio, que sigue sin respuesta según lo que tenemos.
5. Con la demo validada, armar la propuesta por etapas en `05-propuesta/`.
