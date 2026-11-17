Revisé el repo `mara-erp` (último commit del 5/11, sin cambios después) y armé las preguntas para dimensionar el módulo Seguridad. Hay cinco que mueven el tamaño del desarrollo mucho más que el resto: el alcance geográfico, los permisos de trabajo, qué pasa con el Microsoft Forms, el trabajo sin conexión y el legajo de habilitaciones. Cada una puede duplicar o recortar a la mitad una parte del sistema. Las demás ajustan detalle.

Tomo como definición del módulo la que propuso Orlando el 3/11: liderazgo visible para los mandos medios (VTAR, OPT, SI e inspección de área) y, para quien ejecuta, el análisis de riesgo (AR), los permisos y los PPM (protocolos de peligro mortal) con sus controles críticos.

## Las cinco que definen el tamaño

1. ¿El sistema es para el Mineraloducto o para toda la operación de MARA?
   Con todo el sitio, el dueño del módulo pasa a ser el área de Seguridad corporativa en lugar de la operación del ducto, y cambian los usuarios, los catálogos y quién aprueba el diseño.

2. De los 14 permisos (PER 01 a PER 14), ¿cuáles quieren digitalizar en la primera etapa y cómo es su circuito?
   Un permiso de trabajo tiene emisor, receptor, aislamientos con candado y tarjeta, revalidaciones por turno y cierre. Digitalizar un permiso con ese circuito es un desarrollo propio, del tamaño de la OPT o más grande. Si alcanza con marcar en el AR cuál permiso aplica y adjuntar la foto del papel, es casi nada. Necesitamos los formularios y saber cuáles se usan más.

3. ¿El sistema reemplaza al Microsoft Forms de observaciones de seguridad o lo tiene que seguir alimentando?
   Forms no acepta que otro sistema le cargue respuestas, así que seguir alimentándolo obliga a escribir en el Excel o la lista de SharePoint donde guarda los datos. Esta decisión es de Seguridad y de Gustavo Ramos, no de Orlando. Pedir también las preguntas del Forms y quién consume esas respuestas hoy (reportes a Glencore, indicadores).

4. ¿Hay señal de celular en los puntos de trabajo a lo largo del ducto?
   Si el supervisor tiene que completar la OPT y sacar fotos sin conexión y sincronizar después, la aplicación se diseña para trabajar fuera de línea desde el principio. Eso encarece todo el lado del teléfono y lo tenemos que saber antes de la demo. Preguntar además si los teléfonos o tablets son corporativos y administrados por Intune (la herramienta de Microsoft para gestionar dispositivos).

5. El legajo digital (habilitaciones, inducciones y vencimientos de cada persona), ¿existe hoy en algún sistema?
   Si RRHH o una plataforma de gestión de contratistas ya lo tiene, el módulo lo consulta. Si está en papel o en planillas sueltas, hay que construirlo y cargarlo, y pasa a ser un submódulo aparte.

## Volumen y usuarios

6. ¿Cuántos mandos medios hacen liderazgo visible, y cuántas VTAR, OPT, SI e inspecciones de área hace cada uno por semana o por mes? ¿Tienen una meta de cantidad fijada por Glencore?
7. ¿Cuántos operadores y contratistas arman AR y firman? ¿Cuántos AR se hacen por semana y cuántos son de tareas repetitivas que se podrían reutilizar?
8. ¿Los contratistas tienen usuario en el Entra ID (el directorio de usuarios de Microsoft) de MARA o de Glencore?
   Si no lo tienen, hay que resolverles otro acceso, y eso toca la parte que Glencore audita.

## Reglas del proceso

9. Las acciones de la OPT, la SI y la inspección de área (responsable, vencimiento, aprobación), ¿quién las sigue hoy y cómo se cierran?
   Esta parte no tiene seguimiento y el sistema la crearía de cero. Necesitamos saber quién aprueba, a quién se avisa cuando una acción vence y si se escala a un superior.
10. ¿Las tareas críticas del día que salen de la reunión GCOM quedan registradas en algún lado?
   Si el sistema tiene que tener esa lista para colgar de ella el AR y la OPT, es otra entidad para construir.
11. ¿Qué pasa cuando la lista final del AR da un "no" o un supervisor para una tarea en la OPT? ¿Alguien más tiene que enterarse en el momento?
12. La firma, ¿alcanza con el usuario autenticado, la fecha y la hora, o algún documento necesita firma digital con validez legal?

## Catálogos y datos maestros

13. Mandar la matriz de PPM con controles críticos que mostró Raúl. Confirmar si los 9 PPM, los 13 peligros mortales del AR y los 22 peligros de los formularios Glencore son niveles de una misma lista o listas distintas.
14. ¿Quién mantiene esos catálogos cuando Glencore saca una versión nueva de un formulario o de un protocolo? ¿Hace falta conservar la versión con la que se completó cada registro viejo?

## Reportes, auditoría y alcance

15. ¿Quién mira los resultados y qué decide con ellos?
   Necesitamos el formato de lo que reportan hoy a Glencore, si existe.
16. ¿Cuánto tiempo hay que guardar los registros y las fotos, y hay auditorías de HSEC (salud, seguridad, ambiente y comunidad) de Glencore que pidan algo en particular?
17. La inspección de camionetas y el checklist de fatiga y somnolencia, ¿entran en este módulo?
   El de fatiga lo gestiona Seguridad en otro formulario, de nuevo con otro dueño.

De la lista anterior ya quedaron respondidas dos: SafeWork es el programa de seguridad de Glencore, y el "sistema de observaciones" es el Microsoft Forms al que llevan los QR.
