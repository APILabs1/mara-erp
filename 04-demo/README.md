# Demo de producto

## Estado al 2/12/2026

El prototipo nuevo está en `prototipo/`, armado sobre el flujo de `../03-dominio/flujo-tarea-critica.html` y las plantillas de `../03-dominio/plantillas/`. Corrige los puntos de la lista de abajo: el eje es el análisis de riesgo, los diez permisos van completos ítem por ítem, firman el líder de la tarea y el supervisor responsable, y la OPT tiene observaciones y acciones. Cómo levantarlo y qué incluye: `prototipo/README.md`. Publicado en https://claude.ai/artifact/MyB9eJKM93KVjqpcH5QnLS.

## Estado al 1/12/2026

El 1/12 se armó y se mostró una primera demo, hecha en Claude. No sigue el brief de más abajo: se armó solo con el paquete del 26/11 y quedó centrada en el PER 01. El cliente validó el concepto y pidió correcciones (ver `02-relevamiento/reuniones/2026-12-01-notas.md`).

Lo que existe, como artefactos de Claude (enlaces privados de la cuenta de Nicolás; el código no está en este repo y falta traerlo):

| Pieza | Qué es | Enlace |
|---|---|---|
| Documento de análisis | Flujos, diagramas de actividad, estados y modelo de dominio, alcance propuesto | https://claude.ai/artifact/8btqXfDvgxzBdoidGjan66 |
| Deck | 16 diapositivas para la reunión | https://claude.ai/artifact/6AnN9xnacaPwh1KJzrAitg |
| Prototipo navegable | Una página HTML con cinco roles y un permiso de altura de punta a punta; datos de ejemplo, no guarda nada | https://claude.ai/artifact/J9tDq4rLDVH5a269PKYchA |
| Spot de demo | Video de un minuto, doce escenas | https://claude.ai/artifact/4DoJmfMRTij1mgcCBqLpRZ |

En la reunión se mostró el spot. El deck y el spot llevan la marca Woerk; el brief de abajo pide la de MARA. Hay que decidir cuál va.

### Qué hay que corregir

1. Reordenar el flujo alrededor del análisis de riesgo: encabezado completo (habilitaciones, PETS, EPP, peligros mortales, líder y supervisor), cuerpo con las tres evaluaciones, lista final de cinco preguntas que bloquea, permisos que se desprenden, registro de firmas por día. El prototipo actual muestra dos evaluaciones, no tiene la lista final y parte del PER 01.
2. Cargar los permisos completos, ítem por ítem. El prototipo tiene 6 de las 13 preguntas del PER 01 y 4 de las 22 de altura.
3. Sumar la OPT con sus observaciones y acciones, que es lo que más les duele según la reunión del 29/10. El prototipo tiene una verificación genérica de cinco preguntas.
4. Usar los nombres de roles del cliente: líder de la tarea y supervisor responsable.
5. Pensar las pantallas para tablet. El celular queda para leer un QR.

Lo que sí sirvió y conviene conservar: los seis estados del permiso, las reglas calculadas de altura (distancia de caída y viento), el registro de entradas y salidas, y el tablero.

### Compromiso con el cliente

Mandarles un enlace a un prototipo más funcional, con datos simulados, para que carguen y validen la experiencia de uso antes de la próxima reunión.

## Brief original (5/11/2026)

La demo que se mostró en su momento estaba en Claude Design y no la encontramos. Esta vez el código o el prompt queda en esta carpeta.

### Qué tiene que mostrar

Tres flujos armados con el contenido de las planillas del cliente, sin inventar ítems:

1. Un operador escanea el QR de una retropala, carga el horómetro, completa los 33 ítems desde el teléfono y marca un "NO" en frenos. El equipo pasa a no apto y aparece una alerta para mantenimiento.
2. Un operario retira una amoladora de 7" del pañol para la OT X. Completa el checklist con los ocho códigos y firma. Se ve quién tiene la herramienta y cuándo vence su próxima inspección.
3. Un líder arma un AR: marca peligros mortales y permisos, carga dos pasos con P y C, la matriz calcula el riesgo con colores, y la tarea no se habilita hasta que la lista final tenga los cinco "sí". Los participantes firman.

Cierra con un tablero del supervisor: inspecciones del día, equipos no aptos, herramientas vencidas, AR abiertos por área.

Los flujos 1 y 2 siguen sin hacerse. El 3 es el que hay que rehacer según la lista de arriba.

### Marca

Logo MARA "Agua Rica – Alumbrera, Catamarca | Argentina", azul sobre blanco. El logo está dentro de las planillas originales (`01-fuentes/cliente/2026-10-recibido/`) y se puede extraer de ahí.

### Mensaje para el cliente

Las tres planillas usan un mismo motor de formularios. Las de Seguridad, Medio Ambiente y Operaciones que quieren sumar entran como plantillas nuevas, sin programar cada una. Los diez permisos de trabajo confirman el argumento: tienen la misma forma.
