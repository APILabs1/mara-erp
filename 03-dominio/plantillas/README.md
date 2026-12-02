# Plantillas de formularios

Las plantillas definen qué se pregunta, a quién y con qué reglas. Son datos, no código: el motor de formularios las lee y arma las pantallas. Una inspección o un permiso emitido es una instancia de una plantilla (ver `../modelo-inicial.md`).

Estado al 2/12/2026: primer corte, borrador. Cada plantilla trae en `transcripcion` su estado y las dudas de fidelidad. Todavía no las revisó el cliente.

| Archivo | Qué es | Fuente |
|---|---|---|
| `per-011-trabajo-en-altura.json` | PER 011 completo: 22 preguntas, cálculo de caída, tabla de viento, tres firmas | Drive, paquete del 26/11 |
| `analisis-de-riesgo.json` | AR: encabezado, 13 peligros mortales, matriz 5×5, pasos, lista final, catálogo de permisos y registro de firmas | `ANALISIS DE RIESGO-2025.xlsx` y reunión del 1/12 |
| `per-01-…` a `per-14-…` | Los diez permisos recibidos (01 a 06 y 11 a 14), ítem por ítem, con sus tablas (candados, mediciones, ingresos y salidas, puestas a tierra, partes notificadas), firmas, validez y cierre | Drive, paquete del 26/11 |
| `opt.json` | OPT: encabezado, método de gestión de riesgos, 22 peligros con su equivalencia en la guía de MARA, verificación, observaciones, acciones con seguimiento y exportación a las columnas del Forms | G-S-FRM-0004 v2-2, reuniones del 29/10 y 1/12 |
| `vtar.json` | VTAR: 18 preguntas SÍ/NO con lo que piden registrar, desvíos, y qué respuestas puede sugerir el sistema desde el AR, los permisos y la OPT | G-S-FRM-0025 v1-0 |
| `si.json` | SI: encabezado, resumen, 9 reglas de vida, 11 causas y acciones | G-S-FRM-0003 v3-2 |
| `liderazgo-visible-comun.json` | Bloques que comparten OPT, SI y VTAR: 22 peligros, métodos, clasificación, observación, acciones y exportación al Forms. Cada plantilla los nombra en `usa_comun` | |
| `validar.py` | Chequea completitud y prueba las reglas calculadas | |

Para correrlo:

```bash
python3 -I 03-dominio/plantillas/validar.py
```

## Formato

- Un permiso tiene `fuente`, `transcripcion`, `criterio_aplicacion`, `encabezado`, `escala`, `secciones` y `firmas`.
- Cada ítem tiene `n`, `texto` (copiado tal cual del original), `nota` si el original trae una, y `tipo`:
  - `escala`: SI / NO / N/A.
  - `calculo`: entradas, una fórmula y una regla que dice si es adecuado (PER 011, pregunta 8).
  - `medicion`: un valor numérico con una tabla de referencia (PER 011, pregunta 17).
  - `grupo`: una pregunta con subpreguntas y un registro (PER 011, pregunta 11).
- `regla` apunta a una función de `validar.py`. Cuando el motor exista, esas funciones se mueven al código y esta carpeta queda con los datos.
- `aplica_si` marca una sección que solo corresponde si se da una condición. En el PER 011 las preguntas 9 a 22 son para el uso de EWP, elevadores de tijera y cajas elevadoras.
- `si_responde_si_exige` encadena permisos: la pregunta 22 del PER 011 exige el PER 04.
- `origen` en el AR distingue lo que está en la planilla de lo que salió de la reunión del 1/12.

## Hallazgos de la transcripción

1. **El PER 011 no tiene sección de cierre.** Ver los hallazgos de los diez permisos más abajo.
2. **El PER 011 no indica validez.** El permiso no vence por sí mismo; hay que preguntar qué manda.
3. **El encabezado del AR que describió Raúl no está en la planilla.** La planilla solo trae fecha y ubicación. Habilitaciones, PETS, EPP, líder y supervisor salen de la reunión. Hay que pedir la versión que usan.
4. **Dos rarezas de traducción en el PER 011**, copiadas tal cual. La pregunta 16 dice "se comprará": no es un error por "comprobará" sino una traducción de *procure* (adquirir), porque la misma pregunta del PER 06 dice "se ha adquirido". La 21 menciona "Work Cover", que viene de una plantilla en inglés. Hay que preguntar si corresponde corregirlas.
5. **Los permisos se citan con códigos distintos según el documento.** El PER 011 se llama a sí mismo "PER 011" y llama "PER 004" al de fuentes de alimentación, pero el listado del cliente lo nombra PER 04. En las plantillas el identificador es `PER-04`.

## Hallazgos de los diez permisos

Los nueve permisos que faltaban se transcribieron el 2/12. El PER 04 y el PER 06 se cotejaron contra el XML del docx y una vista renderizada, y el PER 05 contra las páginas del PDF. Los demás salen del texto extraído y falta cotejarlos.

1. **El PER 01 sí se usa como paraguas, según los propios formularios.** El PER 03, el PER 06 y el PER 14 dicen que se usan junto con el PER 01, y el PER 02 pide su número de autorización. Contradice lo que dijo Orlando el 1/12 (que la hoja de firmas del AR casi lo reemplaza). Es la pregunta 15 de `preguntas-abiertas.md`, ahora con más peso.
2. **No todos los permisos tienen cierre.** El PER 03 y el PER 011 no tienen sección de cierre; los otros ocho sí. Corrige `permisos-de-trabajo.md`, que decía que los diez tienen firmas de cierre.
3. **Solo cuatro permisos tienen validez escrita:** PER 01 (hasta 7 días), PER 04 (desde/hasta, sin máximo), PER 05 (12 h o fin de la jornada) y PER 12 (el turno). El "limitado al turno actual" que teníamos para el PER 14 es una pregunta del checklist, no una regla de vencimiento.
4. **Los roles no son los mismos en todos.** El PER 02 habla de titular del permiso y coordinador de tarea; el PER 13 llama coordinador al que ejecuta la tarea, al revés que los demás; el PER 05 tiene emisor, solicitante y dueño del área. Antes de modelar roles hay que pedirles un mapa.
5. **La tabla de distancias del PER 04 deja huecos.** Cubre 1000 a 11 000 V, los valores 22, 33 y 66 kV, y más de 66 kV. No dice nada por debajo de 1000 V ni entre 11 y 22 kV. El sistema no puede inventar ese dato: hoy devuelve "sin dato" y lo tiene que definir el cliente.
6. **Casillas sombreadas.** En el PER 04 se identificaron leyendo el XML: una respuesta sombreada obliga a consultar al ingeniero eléctrico y al coordinador, que firma con iniciales. En el PER 01, el 12 y el 14 no se ven en el texto extraído; el mismo método del XML debería resolverlas.
7. **Varios documentos están vencidos según su pie:** PER 03 (12/12/24), PER 06 (12/02/24), PER 12 (12/02/14). El PER 04, el PER 05 y el PER 13 no tienen pie de versión.
8. **Restos de traducción** copiados tal cual: columnas "NON", textos en francés en el PER 01, "SECTION 1" en el PER 04, títulos cortados en el PER 02. El cliente decide si se corrigen.

Reglas implementadas en `validar.py`: distancia de caída y viento (PER 011), distancias mínimas por voltaje (PER 04), límites de atmósfera por tipo de ingreso (PER 06) y firma de finalización a 2 h (PER 05). La regla de casilla sombreada (PER 04) es un paso del flujo, no un cálculo.

Claves que agregaron los permisos al formato: `tabla` con `columnas` y `filas_en_papel` para registros, `si_responde_no_exige` (PER 03, pregunta 5), `exige_permiso` o `requiere_permiso` para permisos que se usan junto con otro, `respuestas_sombreadas`, `umbral`, `momento` en firmas (apertura, cierre, transferencia) y `numeracion_original: false` cuando las preguntas no vienen numeradas.

## Hallazgos de la OPT

En `opt.json` cada campo dice de dónde sale: `formulario` (el papel), `forms_observaciones` (el Forms que mostró Raúl el 1/12) o `propuesta` (nuestro, sin validar).

1. **El papel tiene una sola observación por OPT, pero en la práctica son varias.** El 29/10 contaron que cada desvío o acierto se carga por separado en el Forms. La plantilla modela una OPT con varias observaciones, y cada una sale como una fila del Forms. Es la decisión de fondo que hay que validar.
2. **El Forms pide tres datos que el papel no tiene:** área y superintendencia observada, factores contribuyentes, y área del observador con a quién reporta. Hoy el supervisor los completa de memoria en la oficina. En el sistema los dos primeros se piden en campo y el tercero sale del perfil.
3. **El papel dice "comportamientos" y el Forms dice "acción".** Asumimos que comportamiento seguro equivale a acción segura.
4. **Hay dos listas de peligros.** La OPT usa la corporativa de 22 y la guía de MARA tiene 11 PPM y 3 estándares. Mapeamos 14 de los 22; los otros 8 no tienen controles críticos en la guía. Transporte por carreteras está en la guía y no en la lista de la OPT.
5. **"Controles críticos comprobados" es texto libre en el papel.** En el sistema puede ser una selección de los CC de la guía para los PPM marcados, cada uno con cumple o no cumple. Eso une el AR del operador con la verificación del supervisor, que es lo que pidieron el 29/10.
6. **La tabla de acciones no tiene estado en el papel.** Agregamos estado, evidencia de cierre y número de OT. Con eso la observación queda abierta mientras tenga acciones abiertas.
7. **La exportación al Forms es provisoria.** Usa los 13 campos que Raúl recorrió, pero la planilla real tiene unas 17 columnas y no la vimos.

## Hallazgos de VTAR y SI

1. **La VTAR no tiene tabla de acciones ni clasificación.** Termina con "¿Se ha observado alguna desviación?" en texto libre. Corregimos `02-relevamiento/formularios-liderazgo-visible.md`, que decía lo contrario. Proponemos que cada desvío sea una observación, igual que en la OPT, porque el Forms tiene la VTAR como tipo de liderazgo visible.
2. **La VTAR pregunta por cosas que el sistema ya va a tener.** Supervisor a cargo, fecha del AR, firmas del equipo, permisos, PPM y OPT realizada (preguntas 1 a 5, 7, 10 a 12 y 17). El sistema las puede sugerir y el verificador las confirma o corrige. No se responden solas: la VTAR existe para comprobar que lo planificado se cumple.
3. **La VTAR pide copias del AR y de los permisos** (preguntas 2 y 10). En el sistema son vínculos al documento vivo, con su estado.
4. **La casilla "el comportamiento inseguro se relaciona con" de la SI** parece ser lo que el Forms llama factores contribuyentes. Así la exportamos; falta confirmarlo.
5. **El encabezado de la SI difiere poco del de la OPT** ("empresa inspeccionada", "equipo/sector/actividad inspeccionada", el inspector no incluye al líder). Las diferencias de texto en la lista de peligros (falla/fallo del suelo) quedan anotadas en `variantes_de_texto`.

## Qué falta

- Cotejar las plantillas contra los originales impresos.
- Los cuatro permisos que no recibimos (PER 07 a 10).
- Leer las casillas sombreadas del PER 01, 12 y 14 desde el XML.
- Cuántas filas tienen en papel las tablas que quedaron con `filas_en_papel` en null.
- La inspección de área, que todavía no está en el Forms.
- Los checklists de equipos y herramientas.
- El export real del Forms de observaciones, para cerrar el mapeo.
