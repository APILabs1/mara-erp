# Preguntas de profundidad para el módulo Seguridad

Borrador del 30/11/2026. Las preguntas de `preguntas-flujo-seguridad.md` apuntan a entender el proceso, y las de `preguntas-dimensionamiento-seguridad.md` a fijar el alcance. Estas apuntan a la profundidad: cuánto tiene que hacer cada parte. Cada una corresponde a una pieza de `05-propuesta/estimacion/` y puede mover su estimación hacia el valor optimista o hacia el pesimista. No repiten las seis preguntas de `03-dominio/relaciones-seguridad.md`, que van en el mismo envío.

## Escala

1. ¿Cuántas gerencias y áreas operativas tiene la mina, y cuántas empresas contratistas trabajan en un mes normal?
2. ¿Cuántas personas usarían el sistema en cada rol: operadores o líderes de tarea, supervisores, mandos medios, coordinadores de permisos y Seguridad?
3. El piloto sería en PS2 y PS3. ¿Qué áreas siguen después, y en qué orden?
4. ¿Cómo son los turnos (por ejemplo 7×7, 14×14, día y noche)? Los permisos se revalidan por turno y las acciones vencen por fecha, así que el sistema tiene que conocer el calendario.

## Permisos de trabajo

5. En el aislamiento (PER 02), ¿hay que registrar cada candado y cada tarjeta con su número y su dueño, o alcanza con registrar que el aislamiento se hizo y quién lo verificó?
6. ¿El permiso tiene que estar en papel en el lugar de trabajo, por norma o por auditoría? Si es así, el sistema imprime y el papel sigue existiendo.
7. ¿Pasa que dos permisos se crucen en la misma área o sobre el mismo equipo (por ejemplo, trabajo en caliente cerca de un espacio confinado)? ¿El sistema tiene que avisar ese cruce?
8. ¿Cuántos permisos se emiten por semana en toda la mina, y cuáles son los tres más usados?

## Análisis de riesgo

9. Cuando el operador marca un PPM en el AR, ¿el sistema tiene que traerle los controles críticos de la guía para que los elija, o el operador los escribe como hoy?
10. ¿Quieren una biblioteca de AR por tarea tipo, revisada por Seguridad, de la que el operador parte y ajusta?

## Trabajo sin conexión

11. ¿Qué parte del trabajo se hace sin señal: todo el turno en un frente, o momentos cortos? ¿Cuál es la zona sin señal más usada?
12. ¿Qué documentos se completan en el campo y cuáles en la oficina? Si el AR y los permisos se arman con señal y solo la verificación se hace sin ella, el trabajo sin conexión se reduce a la mitad.
13. ¿Con qué equipos se trabaja: celulares personales, celulares o tablets de la empresa, equipos con protección para la mina? ¿Cuántos hay?

## Legajo de habilitaciones

Hoy cada persona tiene una tarjeta física con sus habilitaciones, y si la pierde rehace las inducciones y capacitaciones (Pablo, 30/11).

14. ¿Qué dice la tarjeta? ¿Qué habilitaciones figuran y si tienen fecha de vencimiento?
15. ¿Quién la emite y si queda algún registro de las inducciones y capacitaciones aparte de la tarjeta, aunque sea una planilla?
16. ¿Cuántas personas tienen tarjeta, contando contratistas?
17. Si una persona no tiene la habilitación vigente, ¿el sistema tiene que impedir que firme el permiso, o solo avisar?

## Reportes y Glencore

El Forms de observaciones alimenta sistemas de Glencore (Pablo, 30/11).

18. ¿A qué sistema de Glencore llegan los datos del Forms, y quién de Glencore lo administra? Para reemplazar el Forms, el sistema nuevo tiene que entregar los datos en ese mismo destino.
19. ¿Glencore aceptaría recibir los datos desde otro sistema, o exige que la carga siga pasando por el Forms?
20. ¿Qué indicadores reportan hoy y con qué frecuencia? Por ejemplo: OPT por líder por mes contra la meta, acciones vencidas, desvíos por PPM.
21. ¿Las auditorías de HSEC (salud, seguridad, ambiente y comunidad) de Glencore piden ver los registros en el sistema, o piden un informe?

## Avisos

22. ¿Los avisos (acción por vencer, permiso por vencer, tarea parada) tienen que llegar por correo, por Teams o por los dos?

## Cómo se decide y cómo se compra

23. ¿Quién es el dueño del módulo del lado de MARA: el área de Seguridad, la operación o Sistemas? ¿Quién aprueba el diseño de cada formulario?
24. ¿Cómo compra software MARA: por licencia mensual, por desarrollo con cesión del código, o le da lo mismo? ¿Lo define MARA o el área de compras de Glencore?
25. ¿Otras operaciones de Glencore usan los mismos formularios con el mismo problema? ¿Hay un canal entre las áreas de Seguridad de las operaciones donde se comparta una herramienta así?
26. ¿Hay una fecha a la que necesitan llegar, por ejemplo una auditoría o el cierre del presupuesto anual?

## Párrafo para explicar el precio

El sistema se paga en dos partes, y cada una compra algo distinto. La implementación paga que el sistema quede funcionando en Alumbrera. Cargamos sus formularios, sus permisos y sus PPM, lo probamos en un área piloto, capacitamos a cada rol y lo extendemos al resto de la mina. Se paga una vez, por entregas, y termina cuando el sistema está en uso. La licencia mensual paga el derecho a usarlo y que siga funcionando mientras lo usen. Si algo deja de andar como acordamos, lo arreglamos. Aplicamos los parches de seguridad y controlamos las copias. Cuando Glencore saque una versión nueva de un formulario o de un PPM, la cargamos sin costo extra. Lo que la licencia no cubre es lo que el sistema todavía no hace: un reporte nuevo o una función nueva se presupuestan aparte, y ustedes deciden si los encargan. Funciona como un equipo alquilado con mantenimiento incluido: el traslado y la puesta en marcha se pagan una vez, el alquiler cubre que el equipo ande, y un accesorio nuevo se cotiza por separado. Los datos son de MARA siempre, y los pueden exportar completos cuando quieran.

Para probar si se entendió, tres pedidos y quién los paga:

| Pedido | Quién lo paga |
|---|---|
| La OPT no guarda las fotos | La licencia: el sistema no hace lo acordado |
| Glencore publica la versión 3 de la OPT | La licencia: es un cambio externo que hay que seguir |
| Quieren un informe mensual nuevo para la gerencia | Desarrollo a pedido: el sistema no lo hacía |
