# Inventario de planillas recibidas (octubre 2026)

Primera lectura de las tres planillas. Para cada una: qué registra, quién la llena, cuándo, qué estructura tiene y qué cambia si pasa a un sistema.

Las tres comparten un patrón. Hay una plantilla fija (lista de ítems a verificar), una instancia que alguien completa en campo con fecha y firma, y una firma de supervisor de MARA que la valida. Eso permite modelarlas con un solo motor de formularios en lugar de programar cada planilla aparte, y es el argumento técnico principal para sumar después las de Seguridad, Medio Ambiente y Operaciones sin rehacer el sistema.

## 1. Análisis de riesgo (`ANALISIS DE RIESGO-2025.xlsx`)

Lleva logo MARA y logo SAFEWORK. No sabemos todavía si SAFEWORK es el programa de seguridad de MARA o una consultora.

### Hoja ARS: información general
Encabezado con fecha, área, gerencia y empresa. Título de la actividad, capacitación o acreditación requerida, si hay PETS (procedimiento escrito de trabajo seguro) asociado y el equipamiento y EPP (elementos de protección personal) específicos. Firma de quien lidera el AR y del supervisor o responsable de MARA.

A la derecha, 13 casillas de peligros mortales: aislamiento de energía, trabajo en altura, espacio confinado o atmósferas irrespirables, equipos móviles, falla de macizo rocoso, seguridad eléctrica, respuesta ante emergencias, grúas e izaje, incendio y explosión, explosivos y voladura, gestión de aros y llantas, inundaciones y estallidos, gestión de material fundido. Corresponden a los protocolos de peligros fatales de Glencore. Abajo hay una imagen de la jerarquía de controles (eliminación, sustitución, controles técnicos, administrativos, EPP).

### Hoja ANALISIS: identificación de riesgos y controles
Una tabla con una fila por paso de la tarea. Cada riesgo se evalúa tres veces con P (probabilidad), C (consecuencia) y R (riesgo resultante):

1. Sin controles (riesgo inherente).
2. Con los controles existentes (riesgo residual).
3. Con controles adicionales y acciones requeridas.

Arriba hay una lista de control final de cinco preguntas. Si alguna da "no", la tarea no puede empezar y hay que avisar al supervisor.

### Hoja MATRIZ
Matriz 5×5. Probabilidad de A (casi seguro) a E (inusual), consecuencia de 1 (insignificante) a 5 (catastrófico). Cada celda tiene un número de 1 a 25 y una categoría: B (bajo), M (medio), A (alto), MA (muy alto). Los criterios están escritos con referencia a Glencore ("ocurrió al menos una vez en Glencore").

El número de la celda es un ranking: 25 es catastrófico y casi seguro, 1 es insignificante e inusual. No sale de multiplicar P por C. El sistema tiene que guardar la tabla tal cual y buscar el valor, sin calcularlo.

### Hoja PERMISOS
Catorce permisos de trabajo, de PER 01 (autorización de trabajo) a PER 14 (deterioro de sistemas críticos). Incluye aislamiento grupal, elevación compleja, trabajo en caliente, espacio confinado, excavación, alto voltaje, entre otros. En el AR solo se marca cuál aplica. Cada permiso es un formulario propio que no recibimos.

### Hoja REG FIRMAS
Registro de participantes: apellido y nombre, legajo o DNI, fecha, empresa o sector, firma. Siete bloques de firma del supervisor MARA con fecha, hora y observaciones, que parecen ser revalidaciones a lo largo de la tarea o de varios días.

### Qué cambia con un sistema
El riesgo se calcula solo a partir de P y C, y la tarea queda bloqueada si la lista final tiene un "no". Marcar un peligro mortal o un permiso puede abrir el formulario correspondiente. Los participantes firman desde el teléfono con su usuario corporativo, que es exactamente lo que demostraba la integración con Entra ID. Los AR de tareas repetitivas se pueden reutilizar como plantilla.

## 2. Checklist de equipos móviles (`CHECK LIST equipos.xlsx`)

Inspección preuso diaria. La completa el operador antes de arrancar. Hay una hoja de inicio con botones a cada equipo.

| Equipo | Ítems | Secciones |
|---|---|---|
| Manitou (manipulador telescópico) | 28 | fuera de cabina, motor, cabina |
| Minicargadora | 28 | fuera de cabina, motor, cabina |
| Retropala | 33 | pala o balde, brazo retroexcavador, control general, motor, cabina |
| Excavadora | 32 | brazo excavador, control general, motor, cabina |

Cada ítem tiene respuesta SI / NO / N/A y una columna "qué debe verificar" (por ejemplo, neumáticos: daños, presión, protuberancias). Se registra fecha y horas de la máquina (horómetro). Al final hay observaciones y cuatro declaraciones del operador: si tiene algún problema que le baje el estado de alerta, si conoce el PETS o AR de la tarea, si conoce qué hacer ante fatiga o sueño, y si conoce los límites de carga del equipo.

Detalles de calidad que encontramos:
- El encabezado de la hoja Manitou muestra SI y N/A, sin la columna NO.
- En retropala y excavadora, las filas del brazo tienen dos casillas en lugar de tres.
- La excavadora tiene ítems de neumáticos y ruedas además del tren de oruga. Puede ser copia de la retropala o puede haber excavadoras de los dos tipos; hay que preguntarlo.

### Qué cambia con un sistema
Cada equipo pasa a ser un activo con código, y el horómetro queda como serie histórica que sirve para planificar mantenimiento. Un "NO" en un ítem de seguridad deja al equipo como no apto y avisa a mantenimiento, en lugar de quedar en un papel. Las cuatro declaraciones de aptitud del operador quedan registradas por persona y por día.

## 3. Checklist de herramientas (`Planillas de Check List_Herramientas_MARA.xlsx`)

Área Mineraloducto, revisión 01. Una hoja por herramienta, 16 en total: amoladoras de 4" y 7", cargador de baterías, desmalezadora, elevador, escaleras, extrusora, machete, pistola neumática, dos rotomartillos (DeWalt y Lüsqtoff), sierra sensitiva, soldadora eléctrica, taladros y dos tijeras de poda. Tienen entre 4 y 10 puntos a verificar.

El encabezado registra número de OT (orden de trabajo), fecha de inspección, área, sector o especialidad, marca, modelo, responsable de inspección, supervisor de MARA, legajo o DNI, código de pañol y si es retiro o devolución. El pañol es el depósito de herramientas.

Cada punto se califica con ocho códigos: OK (normal), CO (corregir), FA (faltante), VE (verificar), RE (reparar), LI (limpiar), CA (cambiar), NA (no aplica). Cierra con observaciones, fecha de próxima inspección, si la herramienta queda operativa (sí o no) y dos firmas.

Detalles de calidad:
- La celda donde va la foto de la herramienta muestra un error de fórmula (VALUE) en todas las hojas. La imagen está, pero la fórmula que la vinculaba se rompió.
- Hay puntos duplicados: "Botón de bloqueo para cambio de disco" aparece dos veces en las amoladoras y "Control de cables de pinzas" dos veces en el cargador.

### Qué cambia con un sistema
Cada herramienta tiene un código de pañol y, con un QR (código de barras bidimensional) pegado, el operario escanea y abre el checklist correcto. Retiro y devolución quedan ligados a la persona y a la OT, lo que da trazabilidad de quién tiene qué. La fecha de próxima inspección genera un vencimiento automático. Una herramienta marcada como no operativa queda bloqueada para el siguiente retiro.

## Lo que falta recibir

Las planillas de Seguridad, Medio Ambiente y Operaciones que el cliente anunció. Los formularios de los 14 permisos de trabajo. Un PETS de ejemplo. El formato de OT, si existe en papel o en otro sistema.

Como referencia de lo que MARA le pide a un contratista, en `~/Downloads/Plan de seguridad 2025 Alumbrera.pdf` está el plan de seguridad que ELECOR presentó para su trabajo de puesta a tierra (15 páginas). Es documentación del lado contratista y no forma parte de lo que mandó el cliente.
