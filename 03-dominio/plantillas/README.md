# Plantillas de formularios

Las plantillas definen qué se pregunta, a quién y con qué reglas. Son datos, no código: el motor de formularios las lee y arma las pantallas. Una inspección o un permiso emitido es una instancia de una plantilla (ver `../modelo-inicial.md`).

Estado al 2/12/2026: primer corte, borrador. Cada plantilla trae en `transcripcion` su estado y las dudas de fidelidad. Todavía no las revisó el cliente.

| Archivo | Qué es | Fuente |
|---|---|---|
| `per-011-trabajo-en-altura.json` | PER 011 completo: 22 preguntas, cálculo de caída, tabla de viento, tres firmas | Drive, paquete del 26/11 |
| `analisis-de-riesgo.json` | AR: encabezado, 13 peligros mortales, matriz 5×5, pasos, lista final, catálogo de permisos y registro de firmas | `ANALISIS DE RIESGO-2025.xlsx` y reunión del 1/12 |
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

1. **El PER 011 no tiene sección de cierre.** `../../02-relevamiento/permisos-de-trabajo.md` dice que los diez permisos tienen firmas de apertura y de cierre; para este no es así. Hay que revisar los otros nueve al transcribirlos.
2. **El PER 011 no indica validez.** El permiso no vence por sí mismo; hay que preguntar qué manda.
3. **El encabezado del AR que describió Raúl no está en la planilla.** La planilla solo trae fecha y ubicación. Habilitaciones, PETS, EPP, líder y supervisor salen de la reunión. Hay que pedir la versión que usan.
4. **Dos errores de redacción en el original del PER 011**, copiados tal cual: la pregunta 16 dice "se comprará" por "se comprobará", y la 21 menciona "Work Cover", traducción literal de una plantilla en inglés. Hay que preguntar si corresponde corregirlos.
5. **Los permisos se citan con códigos distintos según el documento.** El PER 011 se llama a sí mismo "PER 011" y llama "PER 004" al de fuentes de alimentación, pero el listado del cliente lo nombra PER 04. En las plantillas el identificador es `PER-04`.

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
- Los otros nueve permisos y los cuatro que no recibimos (PER 07 a 10).
- La inspección de área, que todavía no está en el Forms.
- Los checklists de equipos y herramientas.
- El export real del Forms de observaciones, para cerrar el mapeo.
