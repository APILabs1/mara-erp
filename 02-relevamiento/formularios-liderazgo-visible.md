# Formularios de liderazgo visible (recibidos el 3/11/2026)

Orlando Campos mandó cuatro formularios por mail el 3/11. Los originales están en `01-fuentes/cliente/2026-11-03-liderazgo-visible/`. Los completan los mandos medios (supervisores, superintendentes, gerentes) cuando salen al campo.

## Conclusión

Tres de los cuatro formularios son estándares corporativos de Glencore y no los define MARA. Los publica el Departamento HSEC (salud, seguridad, ambiente y comunidad) y Derechos Humanos del Grupo, con código, versión y la marca SafeWork, que es el programa de seguridad de Glencore. Eso también responde qué era el logo SAFEWORK de la planilla de análisis de riesgo. El sistema tiene que copiarlos tal cual y registrar su versión, porque los cambios vienen de Glencore.

Los cuatro terminan igual: un recuadro que dice "Cargar en el sistema de observaciones de seguridad" y un código QR. Decodifiqué el QR de los tres de Word y los tres llevan al mismo formulario de Microsoft Forms (`forms.office.com`, el mismo identificador en los tres). El "sistema de observaciones de seguridad" que nombraron en la reunión es entonces un Microsoft Forms del entorno Microsoft 365 de Glencore. Esto define la integración: Forms no tiene una vía oficial para que otro sistema le cargue respuestas, así que hay que reemplazarlo o escribir directamente donde Forms guarda los datos (en general, una planilla de Excel o una lista de SharePoint). Esa decisión es de Gustavo Ramos y de Seguridad.

Los cuatro formularios tienen una estructura parecida: un encabezado (quién, cuándo, dónde, qué tarea, qué empresa), los peligros involucrados, una lista de verificación u observaciones y, salvo en la VTAR, una clasificación y una tabla de acciones con responsable, vencimiento y aprobación. La VTAR termina con un campo libre de desvíos (corregido el 2/12 al transcribirla a `03-dominio/plantillas/vtar.json`). Todo eso entra en una sola entidad de observación con cuatro tipos. La tabla de acciones es la parte que hoy no tiene ningún seguimiento: queda en el papel y nadie la cierra.

## 1. VTAR: verificación de trabajos de alto riesgo

Código G-S-FRM-0025, versión 1-0, publicado el 1/4/2021. Tres páginas.

Encabezado: fecha, trabajo verificado, equipo de verificación (nombre y firma de cada integrante) y departamento.

Son 18 preguntas con respuesta SÍ/NO. Varias piden algo más que la respuesta:
- La 1 pide el nombre del supervisor a cargo.
- La 2 pide adjuntar una copia de la evaluación de riesgos, y la 3 la fecha en que se hizo.
- La 9 pide entrevistar a algunos trabajadores y anotar sus nombres.
- La 10 pide anotar los permisos y adjuntar copias, y la 11 leer cada permiso y verificar que se cumplan sus condiciones.
- La 12 y la 13 preguntan si se identificaron los PPM (protocolos de peligro mortal) y si el equipo entiende sus controles críticos.
- La 15 pregunta si se siguió la gestión del cambio, y la 16 si hubo charla de riesgos con empleados y contratistas.
- La 17 pregunta si se hizo una OPT y pide enumerarla.

Cierra con un campo libre de desvíos observados.

Trae un diagrama del proceso en siete pasos. Planificar: identificar actividades y tareas, identificar riesgos y controles, calificar las actividades y completar el informe sobre trabajo riesgoso. Preparar: asignar gente para verificar. Ejecutar: verificar e informar. Retroalimentación: presentar el informe al grupo o a la gerencia.

La VTAR audita la planificación de un trabajo de alto riesgo: pide los papeles (análisis de riesgo, permisos) y comprueba que existan, estén firmados y se entiendan. La pregunta 17 la vincula con la OPT.

## 2. OPT: observación de tareas planificadas

Código G-S-FRM-0004, versión 2-2, publicado el 1/4/2021. Tres páginas. El título dice OPT y el pie dice PTO, la sigla en inglés (*planned task observation*); la VTAR también la nombra PTO.

Encabezado: fecha, hora, tarea, ubicación, quién inspecciona, miembros del equipo de inspección, empresa contratada y equipo implicado, con su número de planta.

Después pide el método de gestión de riesgos usado antes de la tarea, con cinco opciones: GCOM o reunión de liderazgo, permiso de trabajo, procedimiento, análisis de riesgo, otro. La reunión de la mañana que en el audio sonaba "GICOM" se escribe GCOM.

Los peligros se marcan sobre una lista de 22, más "ninguno" y "otro". Son los peligros mortales y catastróficos de Glencore. Los primeros 13 coinciden con los 13 peligros mortales de la planilla de análisis de riesgo. Los otros nueve son catastróficos y de escala corporativa: instalaciones de relaves, fallos estructurales, ejes y bobinadores, aviación, fallo de seguridad, pérdida de contención, enfermedades pandémicas, descontento en la comunidad y envío.

Siguen la norma, análisis de riesgo o procedimiento revisado; los controles críticos comprobados, en texto libre; si la tarea se hizo conforme a la norma (SÍ/NO); la clasificación de la observación (comportamiento seguro, comportamiento inseguro, condición segura, condición insegura); las acciones inmediatas y un resumen. Cierra con una tabla de 11 acciones (acción requerida, asignada a, vencimiento, aprobada SÍ/NO, persona que aprueba).

El proceso tiene tres fases (preparar, observar, revisar) y cinco pasos: planificar, observar, implementar, hacer seguimiento y evaluar.

## 3. SI: interacción de seguridad

Código G-S-FRM-0003, versión 3-2, publicado el 1/4/2021. Cuatro páginas.

El encabezado es igual al de la OPT, con dos cambios: dice "empresa inspeccionada" y "equipo, sector o actividad inspeccionada". Repite el método de gestión de riesgos y la lista de 22 peligros.

La diferencia está en la sección de comportamiento. Lista nueve comportamientos inseguros para marcar, más "otros". Son reglas de vida:
- No ir a trabajar bajo efecto de drogas o alcohol.
- Usar los equipos de seguridad críticos.
- Usar protección contra caídas a más de 2 metros.
- Operar solo los equipos para los que hay formación y autorización.
- Aislar las fuentes de energía y comprobar que no conduzcan antes de trabajar en ellas.
- No modificar ni desactivar equipos de seguridad sin autorización.
- Pedir autorización antes de entrar en zonas con equipos móviles.
- No entrar en zonas de peligro.
- Notificar las lesiones y los HPRI (incidentes de alto potencial, del inglés *high potential risk incident*).

Después pide con qué se relaciona el comportamiento, entre 11 causas: competencias, salud e higiene, cargo de la persona, valores de Glencore, medio ambiente, limpieza, herramientas y equipos, aptitud para el trabajo, procedimiento de trabajo, condición de trabajo y otro.

Cierra con acciones inmediatas y una tabla de 8 acciones, con las mismas columnas que la OPT. El proceso tiene siete pasos: planificar, observar, involucrar, revisar, registrar, hacer seguimiento y proporcionar comentarios.

## 4. Inspección de área, equipos y herramientas

Planilla Excel de una hoja, sin código ni marca Glencore. Parece de uso local de MARA.

Encabezado: observador, fecha, hora, empresa, ubicación, responsable del área, superintendencia y gerencia.

Tiene 55 ítems con respuesta SÍ/NO/N/A en cinco secciones:

| Sección | Ítems | Ejemplos |
|---|---|---|
| Entorno de trabajo | 1 a 17 | plano del área, demarcación, peligros fatales declarados, vías despejadas, calzas en equipos móviles, dispositivos de bloqueo, derrames |
| Herramientas y equipos manuales | 18 a 26 | identificación o inventario, lugar de guardado, inspección trimestral o preuso de las críticas, guardas |
| Salud | 27 a 36 | iluminación, ventilación, hidratación, agua potable, sanitarios, pausas activas, residuos |
| Emergencia | 37 a 44 | plano de emergencia, punto de encuentro, ruta de evacuación, luces de emergencia, extintores con inspección vigente |
| Estándar eléctrico | 45 a 55 | tableros con candado, protección de cables en tránsito, tomas con protección diferencial (GFCI) a la intemperie, tomas de tres terminales, cordones de herramientas |

Cierra con una tabla de hallazgos (ítem, hallazgo, medida, responsable, fecha de cumplimiento) y las firmas del inspector y del responsable del sector.

Encontré dos detalles. El ítem 55 repite el 51 (tomas y fichas de tres terminales), una vez para áreas y otra para equipos. El ítem 22 pide que las herramientas críticas tengan inspección trimestral o preuso: eso es lo que registran las planillas de herramientas de pañol que ya teníamos, así que este ítem se puede responder solo si el sistema tiene esas inspecciones.

## Cómo se relacionan con lo que ya teníamos

- **Por nivel.** El operador planifica con el análisis de riesgo, los permisos y los checklists de equipos y herramientas. El mando medio verifica esa planificación con la VTAR, observa la ejecución con la OPT, conversa sobre el comportamiento con la SI e inspecciona el lugar con la inspección de área.
- **Referencias entre documentos.** La VTAR pide adjuntar el análisis de riesgo y los permisos y nombrar la OPT hecha. La OPT pide el análisis de riesgo o procedimiento revisado y los controles críticos comprobados. La inspección de área pregunta por las inspecciones de herramientas.
- **Tres listas de peligros en lugar de una.** Glencore tiene 22 peligros mortales y catastróficos. La planilla de análisis de riesgo usa 13 de ellos, los mortales. En la reunión Raúl habló de 9 PPM. Lo más probable es que sean tres niveles de la misma lista, pero hay que confirmarlo con la matriz de PPM, que todavía no mandaron.
- **Propuesta de Orlando.** En el mail propone dos módulos:
  - Seguridad: liderazgo visible para los mandos medios y, para el personal que ejecuta, el análisis de riesgo, los permisos y los PPM con sus controles críticos a mano.
  - Órdenes de trabajo: planillas de campo y evidencias (fotos, notas).

  Esa división coincide con la que habíamos deducido.

## Lo que falta pedir

1. La matriz de PPM con controles críticos que Raúl mostró en pantalla.
2. Las preguntas del Microsoft Forms de observaciones de seguridad, en captura de pantalla o exportadas, y dónde guarda las respuestas.
3. Los formularios 1 a 4. Los adjuntos empiezan en el número 5. Puede que sean las tres planillas de octubre más otra, o una serie distinta.
4. La inspección de camionetas y el checklist de fatiga y somnolencia, que compartieron por el chat de la Meet.
5. Cuántos mandos medios completan estos formularios y con qué frecuencia cada uno.
