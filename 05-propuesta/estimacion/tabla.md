| Código | Pieza | Qué incluye | Optimista | Probable | Pesimista | PERT |
|---|---|---|---:|---:|---:|---:|
| | **Plataforma** | | | | | |
| A1 | Ingreso con Entra ID y roles | Login corporativo, roles (operador, supervisor, mando medio, coordinador, Seguridad, administrador), permisos por área | 24 | 40 | 64 | 41 |
| A2 | Acceso de contratistas | Usuarios externos sin cuenta en el Entra ID de MARA: invitados B2B o cuenta propia | 16 | 32 | 56 | 33 |
| A3 | Estructura de la organización | Gerencias, superintendencias, áreas, empresas y personas; alta, baja e importación desde planilla | 24 | 40 | 64 | 41 |
| A4 | Firma electrónica y auditoría | Firma con usuario, fecha, hora y huella del documento; historial de cambios de cada registro | 16 | 28 | 48 | 29 |
| A5 | Infraestructura en Azure del cliente | Ambientes de prueba y producción, despliegue continuo, copias, monitoreo, en la suscripción de MARA | 32 | 56 | 96 | 59 |
| A6 | Revisión de seguridad de Glencore | Cuestionarios de seguridad, correcciones que pida el área de TI, documentación de arquitectura | 16 | 40 | 80 | 43 |
| | **Formularios y catálogos** | | | | | |
| B1 | Motor de plantillas | Plantilla con secciones, ítems, tipo de respuesta y versión; cada registro guarda con qué versión se completó | 60 | 100 | 160 | 103 |
| B2 | Pantalla de llenado | Muestra cualquier plantilla en computadora y celular, valida, adjunta fotos y documentos | 40 | 64 | 100 | 66 |
| B3 | Catálogo único de peligros y controles críticos | Una lista con niveles: 22 peligros, 13 del AR, 11 PPM y 3 estándares, cada PPM con sus controles críticos | 24 | 40 | 64 | 41 |
| B4 | Administración de catálogos | Pantallas para que Seguridad edite peligros, controles, plantillas y versiones sin programar | 24 | 40 | 60 | 41 |
| | **Sin conexión** | | | | | |
| C1 | Trabajo sin señal | La app guarda formularios y fotos en el teléfono y sincroniza al volver la señal; resuelve conflictos; descarga catálogos y AR del día | 80 | 140 | 240 | 147 |
| C2 | Pruebas en campo | Pruebas en los dispositivos que usa MARA y en zonas sin señal | 16 | 32 | 56 | 33 |
| | **Planificación** | | | | | |
| D1 | GCOM | Tareas críticas del turno, PPM de cada una, asignación de OPT, SI y VTAR con responsable, revisión del turno anterior, mejoras de la parte D, aptitud del personal | 40 | 64 | 100 | 66 |
| D2 | Tarea crítica | Entidad que une GCOM, AR, permisos y verificaciones; número de OT de SAP cargado a mano | 16 | 24 | 40 | 25 |
| D3 | Análisis de riesgo (AR) | Pasos, matriz 5x5 con tres evaluaciones, peligros, permisos que aplican, firmas, revalidación diaria, bloqueo por la lista final, copia de un AR anterior para tareas repetitivas | 80 | 120 | 180 | 123 |
| D4 | Biblioteca de PETS | PETS con versión y aprobación de gerencia; elección PETS o AR; AR adicional si cambian las condiciones | 24 | 40 | 64 | 41 |
| D5 | Circuito de permisos de trabajo | Solicitud, emisión, aislamientos, revalidación por turno, vigencias distintas (12 h, un turno, 7 días), suspensión y cierre; PER 01 como contenedor; roles de cada permiso mapeados a los del sistema | 80 | 120 | 200 | 127 |
| D6 | Diez permisos cargados | PER 01, 02, 03, 04, 005, 006, 011, 012, 013 y 14 como plantillas, con sus reglas propias, probados uno por uno | 40 | 70 | 110 | 72 |
| D7 | Legajo de habilitaciones | Habilitaciones, inducciones y vencimientos por persona; credencial digital con QR que respalda la tarjeta física; aviso de vencimiento; control al firmar un permiso o un AR; carga inicial desde las tarjetas | 70 | 120 | 200 | 125 |
| | **Verificación** | | | | | |
| E1 | OPT | Formulario G-S-FRM-0004 con la lista de controles a verificar armada desde el AR y los PPM de la tarea; fotos como evidencia | 32 | 56 | 90 | 58 |
| E2 | VTAR | Formulario G-S-FRM-0025; toma del sistema el AR, los permisos y la OPT en lugar de pedir copias | 20 | 32 | 50 | 33 |
| E3 | SI | Formulario G-S-FRM-0003 con reglas de vida y causas | 16 | 24 | 40 | 25 |
| E4 | Inspección de área | 55 ítems en cinco secciones con tabla de hallazgos | 12 | 20 | 32 | 21 |
| E5 | Parada de tarea | Registrar un desvío que para la tarea y avisar en el momento a quien corresponda | 12 | 20 | 32 | 21 |
| | **Seguimiento** | | | | | |
| F1 | Acciones | Una sola bandeja para las acciones de OPT, SI, VTAR, inspección y GCOM: responsable, vencimiento, aprobación, cierre, aviso por correo o Teams, escalamiento | 40 | 64 | 100 | 66 |
| F2 | Pedido de OT desde una acción | Exportar la acción para que se cree la OT en SAP; sin integración automática | 8 | 16 | 32 | 17 |
| | **Reportes** | | | | | |
| G1 | Tablero de liderazgo visible | Cantidad de OPT, SI, VTAR e inspecciones por persona, área y período, contra la meta; acciones vencidas | 32 | 56 | 90 | 58 |
| G2 | Informes para Glencore y PDF de cada registro | Exportación con el formato que hoy sale del Forms; PDF firmado de cada formulario para auditoría | 24 | 40 | 64 | 41 |
| G3 | Migración del histórico del Forms | Importar las respuestas guardadas en el Forms para no perder la serie | 16 | 32 | 56 | 33 |
| G4 | Envío de datos a los sistemas de Glencore | Entregar cada observación al mismo destino al que hoy llega el Forms, con el formato que espera Glencore | 24 | 60 | 140 | 67 |
| | **Proyecto** | | | | | |
| H1 | Diseño de pantallas | Diseño de cada pantalla, pruebas con supervisores, versión para celular | 40 | 64 | 100 | 66 |
| H2 | Relevamiento y validación con Seguridad | Reuniones para cerrar las preguntas abiertas y validar cada formulario antes de programarlo | 32 | 56 | 90 | 58 |
| H3 | Piloto, capacitación y puesta en marcha | Piloto en un área, ajustes, capacitación por rol, despliegue al resto de la mina | 32 | 56 | 90 | 58 |
| H4 | Documentación | Manual por rol y documentación técnica para TI | 16 | 24 | 40 | 25 |

| Bloque | Optimista | Probable | Pesimista | PERT |
|---|---:|---:|---:|---:|
| Plataforma | 128 | 236 | 408 | 247 |
| Formularios y catálogos | 148 | 244 | 384 | 251 |
| Sin conexión | 96 | 172 | 296 | 180 |
| Planificación | 350 | 558 | 894 | 579 |
| Verificación | 92 | 152 | 244 | 157 |
| Seguimiento | 48 | 80 | 132 | 83 |
| Reportes | 96 | 188 | 350 | 200 |
| Proyecto | 120 | 200 | 320 | 207 |
| Pruebas (15% del desarrollo) | | | | 255 |
| Gestión (10% del desarrollo) | | | | 170 |
| **Total** | | | | **2329** |

Desvío del total: 80 h si las piezas fueran independientes, 398 h con correlación total. Se usa el segundo.

- P50: 2329 h
- P80: 2663 h
- P90: 2838 h
