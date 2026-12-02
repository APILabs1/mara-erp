# Plantillas de formularios

Las plantillas definen qué se pregunta, a quién y con qué reglas. Son datos, no código: el motor de formularios las lee y arma las pantallas. Una inspección o un permiso emitido es una instancia de una plantilla (ver `../modelo-inicial.md`).

Estado al 2/12/2026: primer corte, borrador. Cada plantilla trae en `transcripcion` su estado y las dudas de fidelidad. Todavía no las revisó el cliente.

| Archivo | Qué es | Fuente |
|---|---|---|
| `per-011-trabajo-en-altura.json` | PER 011 completo: 22 preguntas, cálculo de caída, tabla de viento, tres firmas | Drive, paquete del 26/11 |
| `analisis-de-riesgo.json` | AR: encabezado, 13 peligros mortales, matriz 5×5, pasos, lista final, catálogo de permisos y registro de firmas | `ANALISIS DE RIESGO-2025.xlsx` y reunión del 1/12 |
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

## Qué falta

- Cotejar las dos plantillas contra los originales impresos.
- Los otros nueve permisos y los cuatro que no recibimos (PER 07 a 10).
- La OPT, con sus observaciones y acciones.
- Los checklists de equipos y herramientas.
