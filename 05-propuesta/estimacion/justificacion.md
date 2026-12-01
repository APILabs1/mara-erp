# Justificación de las 2.300 horas

Borrador del 30/11/2026. El número sale de dos estimaciones hechas por caminos distintos que llegan a lo mismo: 2.329 horas pieza por pieza (`inventario.py`) y 2.303 horas contando unidades en los documentos de MARA (`conteo.py`). La diferencia es del 1 %. Las dos comparten las piezas que no se pueden contar, que son el 41 % del desarrollo, así que la coincidencia confirma la parte contada y no la otra. Ninguna de las dos está calibrada con horas medidas en un proyecto nuestro. Ese es el punto débil, y la sección final dice cómo cerrarlo.

## Método 1: pieza por pieza

Se dividió el módulo en 33 piezas, cada una con lo que incluye y el documento de MARA del que sale. Cada pieza tiene tres estimaciones (optimista, probable, pesimista) y se combinan con PERT (técnica de evaluación y revisión de programas): media = (optimista + 4 × probable + pesimista) / 6. Sobre el desarrollo se suma un 15 % de pruebas y un 10 % de gestión, más 207 horas de diseño, relevamiento, piloto y documentación. Da 2.329 horas.

Seis piezas suman la mitad del desarrollo (862 de 1.697 horas). Son las que hay que poder explicar una por una:

| Pieza | PERT | Por qué ese tamaño |
|---|---:|---:|
| Circuito de permisos y diez permisos | 198 | Diez formularios con 926 campos y rótulos, siete estados (solicitado, emitido, en ejecución, suspendido, revalidado, cerrado, cancelado), tres vigencias distintas, roles con nombres distintos en cada permiso, y el PER 01 que contiene a los demás |
| Trabajo sin conexión | 180 | El teléfono guarda formularios, fotos, catálogos y los AR del día; sincroniza al volver la señal y resuelve qué pasa si dos personas tocaron lo mismo. Toca todas las pantallas de campo |
| Motor de plantillas y pantalla de llenado | 169 | Permite que los 16 formularios sean configuración y no código, con versión. Sin el motor, cada formulario sería una pantalla programada y el total subiría |
| Legajo de habilitaciones | 125 | No existe hoy. Personas, tipos de habilitación, vencimientos, aviso, control al firmar, credencial con QR y carga inicial desde las tarjetas |
| Análisis de riesgo | 123 | Matriz 5×5 donde el valor es una posición y no un producto, tres evaluaciones por paso, bloqueo por la lista final, revalidación diaria, copia de un AR anterior |
| Envío a Glencore | 67 | Destino desconocido. Rango de 24 a 140 horas: 24 si es una lista de SharePoint, 140 si es una plataforma con su propia interfaz de programación |

## Método 2: conteo de unidades

El segundo método cuenta en los documentos las unidades que generan trabajo y les aplica una tarifa por unidad:

| Unidad | Cantidad | Horas por unidad | Horas | De dónde sale la cantidad |
|---|---:|---:|---:|---|
| Campos y rótulos | 1.285 | 0,15 | 193 | Celdas con texto de los 16 formularios, contadas por `conteo.py` |
| Reglas propias | 68 | 4 | 272 | Lógica que el motor no resuelve: 40 en permisos, 10 en el AR, el resto en GCOM, OPT, VTAR, PER 01 y legajo |
| Transiciones de estado | 28 | 4 | 112 | Permiso 10, acción 6, AR 5, tarea crítica 4, habilitación 3 |
| Entidades | 30 | 6 | 180 | Lista abajo |
| Pantallas específicas | 20 | 12 | 240 | Lista abajo |
| Piezas no contables | | | 680 | Motor, sin conexión, Entra ID, Glencore, Azure, firma, reportes: tomadas del método 1 |
| **Desarrollo** | | | **1.677** | |

Con el mismo 25 % de pruebas y gestión y las mismas 207 horas de proyecto, da 2.303 horas.

Las 30 entidades: persona, empresa, gerencia, área, rol, plantilla, versión de plantilla, sección, ítem, registro completado, respuesta, adjunto, firma, peligro, PPM, control crítico, GCOM, tarea crítica, AR, paso del AR, PETS, permiso, aislamiento, revalidación, tipo de habilitación, habilitación de una persona, credencial, acción, aviso, registro de auditoría.

Las 20 pantallas que el motor no genera: editor de plantillas, administración de catálogos, organización, usuarios y roles, inicio para cada uno de los cinco roles, tablero de la GCOM, armado del AR con su matriz, permisos activos de un área, detalle de un permiso con su circuito, legajo de una persona, credencial QR, consulta de la credencial, bandeja de acciones, detalle de una acción, tablero de liderazgo visible, búsqueda.

## Qué está medido y qué es criterio

Medido: las cantidades de campos, que salen de los documentos. Las cantidades de reglas, transiciones, entidades y pantallas salen de leer los documentos y el análisis de relaciones, y alguien más podría contarlas y llegar a números parecidos.

Criterio: las tarifas por unidad, las 680 horas de las piezas no contables y los porcentajes de pruebas y gestión. Esos números son míos.

La sensibilidad a las tarifas es alta. Si las cinco tarifas del método 2 estuvieran un 50 % por debajo de lo que corresponde, el desarrollo contado pasaría de 997 a 1.496 horas y el total de 2.303 a unas 2.930. El P80 del método 1, 2.663 horas, cubre parte de ese riesgo y no todo.

## Cómo cerrar el punto débil

Tres pasos, en orden de costo:

1. Que quien vaya a programar estime las 33 piezas por su cuenta, sin ver mis números, y comparar. Las piezas donde difieran por más del 50 % se discuten una por una. Cuesta unas 4 horas y es el paso que más credibilidad le da al número.
2. Medir las tarifas con un proyecto terminado. En el repo de Alba está la lista de commits (`legal/pruebas/11-github-commits.csv`, unos 600 commits con fecha y autor). Los commits no registran horas, pero dicen en qué días se trabajó cada módulo. Cruzando esos días con las horas que dedicó la desarrolladora se obtienen horas por formulario, por entidad y por pantalla, que reemplazan a mis tarifas.
3. Ofrecerle a MARA una etapa de descubrimiento paga, de dos a tres semanas, antes del presupuesto cerrado. Cubre las dos piezas con más incertidumbre: una prueba de trabajo sin conexión en PS2 o PS3, y la identificación del destino de los datos en Glencore. Después de esa etapa, el rango de esas dos piezas se achica y el presupuesto se puede cerrar con menos margen.
