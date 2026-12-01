# Digitalización de procesos de seguridad y permisos de trabajo

Notas generadas por Granola. Fuente: https://notes.granola.ai/d/54408c06-7345-42f8-ba2b-ab168b7b5686

La nota no trae fecha ni lista de asistentes. El nombre del archivo usa la fecha en que se guardó (1/12/2026); corregir si la reunión fue otro día.

## Proceso actual de análisis de riesgo

- Flujo obligatorio: toda tarea arranca con un análisis de riesgo
  - Encabezado incluye fecha, área, empresa, título de actividad, habilitaciones requeridas, PES asociados, EPP y peligros mortales (PPM)
  - Cuerpo describe tareas, riesgos, probabilidad/consecuencia y medidas de control
  - Si el riesgo queda alto, se reanalizan y agregan controles hasta bajar al verde
- De ahí se desprenden los permisos de trabajo (ej. trabajo en altura, tareas en caliente)
  - Cada permiso es un checklist de controles críticos previos a autorizar la tarea
  - El permiso 01 de Glencore funciona como permiso general/medular que contiene a los demás
- Cierre con hoja de firmas: operarios firman dando fe de haber leído todas las medidas de control; supervisor firma con fecha y hora
  - Proceso diario: si la tarea dura varios días, se repite la firma cada día

## Observaciones de seguridad y liderazgo visible

- Hoy se registran en un Google Form que vuelca a una planilla Excel (matriz de ~17 columnas, una fila por observación)
- Tipos de observación: espontánea o de liderazgo visible
  - Liderazgo visible tiene 3 subtipos activos: OPT, interés en seguridad, verificación de tarea de alto riesgo
  - Inspección de área de trabajo aún no integrada al form general
- Una observación puede quedar abierta o cerrada; si requiere recursos, genera una orden de trabajo

## Demo del prototipo digital

- Flujo mostrado: 6 estados (borrador, en revisión, autorizado, activo, cerrado, cancelado) y 5 roles
  - Equivale al ciclo actual en papel, pero con trazabilidad de estados
- Roles visibles en interfaz: grupo de trabajo, coordinador, líder/responsable
- Firma digital desde celular o tablet en lugar de papel
- Feedback del equipo:
  - Concepto validado, pero falta incorporar el formulario completo del permiso de trabajo (checklist ítem por ítem), no solo la matriz de riesgo
  - Raúl señaló que hay "varios conceptos desordenados"; ofreció recorrer el flujo real del análisis de riesgo para alinear
- Dispositivos previstos: tablets (objetivo), escritorio por ahora; celular como lectura de QR

## Temas abiertos y próximos pasos

- Credenciales/habilitaciones del personal: hoy solo existe tarjeta física + Excel manual; no hay verificación en tiempo real
  - Propuesta: QR público escaneable sin app para que inspectores verifiquen en campo
  - Requiere reunión con Gustavo (IT) para definir permisos de datos, acceso público y creación de registros en base de datos
- Datos sensibles: cualquier integración con sistemas internos debe pasar por IT
- Tareas planificadas vs. espontáneas: el sistema debería poder leer tareas desde la planificación existente (solo lectura); crear credenciales implica escritura en base de datos

- Compartir video de demo y documento de análisis por mail u OneDrive (Nicolás)
- Enviar link de prototipo funcional interactivo al equipo (Nicolás)
- Coordinar reunión con Gustavo (IT) (Pablo)
- Agendar reunión semanal de seguimiento (Pablo)
