# Permisos de trabajo (recibidos el 26/11/2026)

Análisis de los diez formularios de permiso que vinieron en el paquete de Seguridad. Los originales están en Drive (ver `01-fuentes/cliente/2026-11-26-seguridad/README.md`).

## Conclusión

Los diez permisos tienen la misma forma: un criterio de aplicación, una lista de preguntas SÍ/NO/N/A, firmas de apertura y firmas de cierre. Entran en el motor de formularios igual que los checklists. Lo que cambia de uno a otro es una regla propia (un cálculo, un umbral, un registro de candados o de mediciones), y eso es lo único que hay que programar por permiso.

Hay una duda de fondo sobre el PER 01. El formulario se presenta como el permiso que contiene a los demás, pero en la reunión del 1/12 Orlando dijo que la hoja de firmas del análisis de riesgo prácticamente lo reemplaza. Pablo preguntó si entonces no se usa y la respuesta quedó ambigua. Hay que confirmarlo antes de modelar el flujo: si no se usa, el documento que autoriza la tarea es el análisis de riesgo firmado, y los permisos específicos cuelgan de él.

El 1/12 el cliente fue explícito en otra cosa: el permiso se completa ítem por ítem. La valoración del riesgo sola no autoriza una tarea.

## Qué mandaron

El listado (`Listado Permiso trabajo_2025.txt`) nombra diez permisos: PER 01, 02, 03, 04, 05, 06, 011, 012, 013 y 14. La planilla de análisis de riesgo y el propio PER 01 listan catorce. Los cuatro que no vinieron son PER 07 a PER 10 (suelo, construcción, radiación, generador móvil, según el PER 01).

## Los diez permisos

| Permiso | Cuándo aplica | Firma además de las dos básicas | Regla propia | Validez |
|---|---|---|---|---|
| PER 01 Autorización de trabajo | Toda tarea de contratistas externos, o cualquier tarea que requiera un permiso específico | Ninguna | Una casilla sombreada marcada obliga a contactar al coordinador; un cambio de condiciones obliga a revisar | Máximo 7 días; después, nueva autorización |
| PER 02 Aislamiento grupal | Más de 6 personas o más de 3 puntos de aislamiento | Responsable autorizado de aislamiento | Candados retirados igual a candados colocados; no se cierra con candados personales en la caja | No indica |
| PER 03 Elevación compleja | Grúas múltiples, carga sobre personas o edificios, cerca de líneas eléctricas, más del 90 % de la capacidad nominal | Ninguna | Plan de elevación aprobado; a menos de 20 m de una línea exige PER 04 | No indica |
| PER 04 Fuentes de alimentación | Personas no autorizadas en zonas eléctricas, o trabajo a menos de 20 m de una línea aérea | Ingeniero eléctrico o delegado | Distancia mínima según voltaje: 1.200, 1.500 o 6.000 mm para personas | Desde y hasta, con fecha y hora |
| PER 005 Trabajo en caliente | Soldadura, corte o chispa fuera de zona designada | Dueño del área y emisor; gerente de área en la extensión | Vigilancia mínima de 2 h después de terminar; exige PETS o análisis de riesgo documentado | 12 h o fin de la jornada |
| PER 006 Espacios confinados | Espacios del registro de espacios confinados | Persona de reserva en cada medición | Oxígeno entre 19,5 y 23,5 %; CO menor a 30 ppm; H2S menor a 10 ppm; LEL según tipo de ingreso | No indica |
| PER 011 Trabajo en altura | Más de 2 m sin baranda, uso de arnés, plataforma elevadora o canasta | Persona de apoyo | Distancia de caída real mayor a la requerida (cordón + absorbedor + altura + 1 m); viento de 40 km/h o más suspende | No indica |
| PER 012 Excavación | Toda excavación | Área Eléctrica, IT, Mantenimiento de Edificios, responsable del área | Croquis adjunto; a menos de 20 m de una línea exige PER 04 | El turno de trabajo |
| PER 013 Acceso de alto voltaje | Personas autorizadas en sistemas de más de 1.000 V CA o 1.500 V CC | Ninguna | Puestas a tierra colocadas y retiradas con nombre; 7 verificaciones antes de energizar | No indica |
| PER 14 Deterioro de sistemas críticos | Se deja fuera de servicio detección o extinción de incendios, ventilación, alarmas o salidas de emergencia | Ninguna | Registro de partes notificadas con fecha, hora y firma | Limitado al turno actual |

Cantidad de preguntas de la lista principal: PER 03 tiene 20, PER 04 tiene 9, PER 006 tiene 15, PER 011 tiene 22, PER 012 tiene 10, PER 013 tiene 16 y PER 14 tiene 14. El PER 01 tiene 13 preguntas de inicio y 7 comprobaciones de cierre.

Los permisos se encadenan. Altura, elevación y excavación derivan en PER 04 cuando hay una línea aérea a menos de 20 m, y espacios confinados pide verificar si además hace falta trabajo en caliente.

## Reglas con números

Las que el sistema puede aplicar solo:

- PER 011, viento: hasta 20 km/h el trabajo es normal; de 21 a 39 hace falta una evaluación de riesgos específica y autorización; con 40 o más no se eleva personal.
- PER 011, caída: distancia requerida = largo del cordón + absorbedor desplegado + altura de la persona + 1 m de margen. La distancia real al suelo tiene que ser mayor.
- PER 04, distancias mínimas: de 1.000 a 11.000 V, 1.200 mm para personas y 3.000 mm para máquinas; de 22 a 66 kV, 1.500 y 3.000; más de 66 kV, 6.000 y 6.000.
- PER 006, atmósfera: oxígeno entre 19,5 y 23,5 %; LEL 0 % para trabajo en caliente, menor a 5 % para entrar y menor a 10 % para permanecer; CO menor a 30 ppm; H2S menor a 10 ppm. Hasta ocho mediciones por permiso.
- PER 005, tiempo: 12 horas o fin de la jornada; la extensión la firma el gerente de área; vigilancia de 2 horas después de terminar.
- PER 01, validez: 7 días como máximo.

## Roles

En nueve de los diez permisos firman dos personas:

- La persona responsable del trabajo o del puesto (líder de equipo, de MARA o del contratista). Completa el permiso, comunica los riesgos al grupo y declara el cierre.
- El coordinador de tareas, de MARA. Verifica, resuelve las casillas sombreadas, autoriza el inicio, fija la validez, puede transferir el permiso a otro coordinador y lo cancela junto al responsable.

El PER 005 es distinto. Es el más nuevo (Rev. 01 del 26/10/2026) y usa tres firmas: solicitante o ejecutante (MARA o contratista), dueño del área (MARA) y emisor del permiso (MARA). Hay que preguntar si los demás permisos van a migrar a ese esquema.

Según el permiso aparecen además: responsable autorizado de aislamiento (supervisor de Operaciones, PER 02), ingeniero eléctrico (PER 04), cuatro áreas aprobadoras (PER 012) y roles de apoyo que el permiso obliga a nombrar (vigía, persona de reserva, probador atmosférico, persona de apoyo, observador, operador de grúa, rigger).

En la reunión del 1/12 Raúl nombró los roles de otra forma, con las palabras del análisis de riesgo: líder de la tarea y supervisor responsable de la tarea. Falta confirmar si "coordinador de tareas" del PER 01 y "supervisor responsable" son la misma persona.

## Estados

Los formularios no nombran estados; esta es nuestra lectura de sus secciones de apertura, cambio de condiciones, cierre y cancelación: borrador, en revisión, autorizado, activo, cerrado, cancelado, más vencido cuando se cumple la validez. Un cambio de condiciones devuelve el permiso activo a revisión. La transferencia a otro coordinador no cambia el estado.

El 1/12 se los mostramos y Orlando los validó: en papel no pueden tener estados, pero el ciclo es ese.

## Detalles de calidad

- La numeración no es uniforme: PER 01, 02 y 14 con dos dígitos; 005, 006, 011, 012 y 013 con tres.
- El listado llama al PER 03 "Grúas e izaje" y el formulario dice "Elevación compleja".
- Los pies de PER 003, 006 y 012 dicen vigencia 12/12/24, 12/02/24 y 12/02/14, con revisión anual. Puede haber versiones más nuevas.
- El PER 005 vino en PDF y el texto se extrae desordenado. Los roles, la validez y las reglas se leen; el orden exacto de las preguntas hay que pasarlo a mano.
- No pudimos identificar cuáles son las casillas sombreadas del PER 01, porque el sombreado no sale en el texto extraído. Hay que mirarlo en el original.

## Qué cambia con un sistema

Un permiso pasa a tener estado y vencimiento visibles. Las reglas con números se calculan solas y bloquean cuando corresponde. El registro de entrada y salida de personas deja saber quién está adentro, y el permiso no se cancela mientras falte una salida. La VTAR, que pide leer cada permiso y verificar que se cumplan sus condiciones, puede abrirlos directamente en lugar de pedir copias.

## Correcciones al 2/12/2026

Al transcribir los diez permisos ítem por ítem (`03-dominio/plantillas/`) aparecieron diferencias con este análisis. Manda lo que dicen las plantillas:

- No todos tienen cierre: el PER 03 y el PER 011 no tienen sección de cierre.
- El PER 14 no tiene validez escrita; "limitado al turno actual" es una pregunta del checklist.
- PER 04: la fila de 22 a 66 kV son tres valores puntuales (22, 33 y 66 kV), no un rango, y la tabla no cubre de 11 a 22 kV ni menos de 1000 V.
- Las firmas no son siempre "las dos básicas". En el PER 005 firma además todo el personal, y en el PER 006, el probador atmosférico y cada ingresante. El PER 02 usa titular del permiso y coordinador de tarea, y en el PER 13 el coordinador es quien ejecuta la tarea.
- El PER 03, el PER 006 y el PER 14 se usan junto con el PER 01, y el PER 02 pide su número. El PER 01 parece estar en uso.
