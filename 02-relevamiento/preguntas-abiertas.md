# Preguntas abiertas para el cliente

Borrador interno. Antes de mandarlo, reescribir en tono de mail y elegir las más importantes.

## Sobre las planillas recibidas

1. ¿Qué es SAFEWORK? ¿Es el programa de seguridad de MARA o una consultora externa?
2. ¿Cuántos AR se hacen por semana y quién los arma? ¿Se reutilizan para tareas repetitivas?
3. Las firmas del supervisor en el registro de participantes, ¿son revalidaciones diarias de la misma tarea?
4. ¿Tienen los formularios de los 14 permisos de trabajo? ¿Cuáles se usan más?
5. ¿Hay excavadoras sobre neumáticos además de las de oruga, o los ítems de neumáticos en la planilla de excavadora sobran?
6. ¿Cuántos equipos móviles y cuántas herramientas hay en total? ¿Tienen ya un código o número interno?
7. Cuando un ítem del checklist da "NO" o "reparar", ¿qué pasa hoy? ¿A quién se avisa y cómo se cierra?
8. ¿Las planillas de herramientas son solo de Mineraloducto o se usan en otras áreas?

## Sobre el alcance

9. ¿Qué planillas de Seguridad, Medio Ambiente y Operaciones quieren sumar? ¿Pueden mandarlas aunque sea en borrador?
10. ¿La OT sale de algún sistema (SAP, Maximo, otro) o se numera a mano?
11. ¿Los operarios van a cargar desde el teléfono, desde una tablet compartida o desde una PC? ¿Hay señal en los puntos de trabajo o hace falta que funcione sin conexión?
12. ¿El personal de contratistas tiene usuario corporativo o hay que darle otro acceso?
13. ¿La firma tiene que tener validez legal (firma digital) o alcanza con que quede registrado el usuario autenticado, la fecha y la hora?
14. ¿Quién va a consultar los reportes y qué decisión toma con ellos?

## Técnicas (pendientes del relevamiento de junio 2026)

Las ocho preguntas del PDF `01-fuentes/blackbrand/relevamiento-tecnico-alumbrera-2026-06.pdf`: motor de base de datos, administración de la base, servicios de identidad en Azure, sincronización Entra ID con Active Directory, conectividad a la red interna, VPN Gateway o ExpressRoute, reglas de firewall, y un referente de infraestructura.

## Estado al 1/12/2026

Respondidas, con la fuente:

- 1 (SafeWork): es el programa de seguridad de Glencore. Ver `formularios-liderazgo-visible.md`.
- 3 (firmas del supervisor): son una por día de tarea. Reunión del 1/12.
- 4 (formularios de permisos): recibimos diez de catorce el 26/11. Ver `permisos-de-trabajo.md`.
- 2, en parte: las tareas repetitivas no repiten el AR; tienen un PETS y el AR lo cita. Falta cuántos AR por semana y quién los arma.
- 11, en parte: la meta son tablets, por ahora escritorio, y el celular solo para leer un QR. Falta saber si hay señal en los puntos de trabajo.
- 7, en parte, para observaciones: lo simple se corrige en el momento; lo que requiere recursos genera una orden de trabajo. Falta para los checklists de equipos y herramientas.

Nuevas:

15. ¿El PER 01 se llena en el Mineraloducto, o lo reemplaza el registro de firmas del AR?
16. ¿El coordinador de tareas de los permisos es el supervisor responsable del AR?
17. ¿Los demás permisos van a adoptar las tres firmas del PER 005 (solicitante, dueño del área, emisor)?
18. Cuando se combinan permisos con validez distinta (7 días, 12 horas, un turno), ¿cuál manda?
19. ¿Se usan los PER 07 a PER 10? ¿Nos pueden mandar los formularios?
20. ¿Hay versiones más nuevas de PER 003, 006 y 012? Los pies dicen 2024 y 2014.
21. ¿Cuáles son las casillas sombreadas del PER 01 que obligan a llamar al coordinador?
22. ¿Nos pueden exportar el Forms de observaciones y una fila de ejemplo de la planilla de 17 columnas?
23. ¿Quién otorga cada habilitación y quién puede modificarla?

Para sistemas (Gustavo Ramos), además de las ocho de junio:

24. ¿Se acepta un QR de habilitaciones que se lea sin aplicación y muestre datos públicos? ¿Qué datos pueden ser públicos?
25. ¿Podemos leer la planificación de tareas (solo lectura)? ¿De qué sistema sale?
26. ¿Dónde pueden vivir los datos? En la reunión del 1/12 quedó dicho que no podemos guardar nada en sus servidores durante el prototipo.

Nuevas, del 2/12 (al transcribir los permisos):

27. El PER 03, el PER 006 y el PER 14 dicen que se usan junto con el PER 01. ¿Entonces el PER 01 se llena siempre que hay un permiso específico? (refuerza la 15)
28. La tabla de distancias del PER 04 no dice qué distancia aplica por debajo de 1000 V ni entre 11 y 22 kV. ¿Qué valor usan?
29. ¿Nos pueden pasar un mapa de roles? Los permisos usan nombres distintos para lo que parece el mismo rol: coordinador de tareas, titular del permiso, emisor, dueño del área, coordinador (ejecutor de la tarea) en el PER 13.
30. El PER 003, el 006 y el 012 figuran vencidos según su pie, y el 04, el 005 y el 013 no tienen pie. ¿Cuáles son las versiones vigentes?
31. La finalización del trabajo en caliente se firma como mínimo 2 horas después de la tarea. ¿El permiso queda abierto mientras tanto, con el vigía de guardia?
32. Los textos tienen restos de traducción (columnas "NON", frases en francés, "SECTION"). ¿Los corregimos en la versión digital o se copian tal cual?
