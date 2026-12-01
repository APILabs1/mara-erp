# Estimación del módulo Seguridad

Borrador del 30/11/2026. El módulo Seguridad, para toda la mina, lleva unas 2.300 horas de trabajo como valor central y 2.650 horas con un 80 % de confianza. El número sale de 33 piezas estimadas una por una, más pruebas y gestión. La tabla completa está en `tabla.md` y se regenera con `python3 inventario.py > tabla.md`.

## Supuestos

Los fijó Pablo el 30/11, a falta de respuesta de MARA. El piloto arranca en PS2 y PS3, y después se extiende a todas las áreas donde se ejecutan tareas.

1. El sistema es para toda la mina, no solo para el Mineraloducto.
2. Se digitalizan todos los documentos recibidos, salvo los checklists de equipos y de herramientas, que quedan para una etapa siguiente.
3. El sistema reemplaza al Microsoft Forms de observaciones.
4. La aplicación funciona sin conexión.
5. El legajo de habilitaciones no existe: hoy cada persona tiene una tarjeta física, y si la pierde rehace las inducciones y capacitaciones. El sistema guarda el legajo y emite una credencial digital que respalda la tarjeta.
6. El Forms de observaciones alimenta sistemas de Glencore. El sistema nuevo tiene que entregar los datos al mismo destino, que todavía no conocemos.

Si alguno cambia, cambia el número. Los que más pesan son el trabajo sin conexión (180 horas), el legajo (125 horas) y el envío de datos a Glencore (67 horas, con el rango más ancho de la tabla: de 24 a 140).

## Resultado

| Bloque | Horas (PERT) |
|---|---:|
| Planificación: GCOM, tarea crítica, AR, PETS, permisos, legajo | 579 |
| Formularios y catálogos | 251 |
| Plataforma: ingreso, contratistas, organización, firma, Azure, revisión de TI | 247 |
| Proyecto: diseño, relevamiento, piloto, documentación | 207 |
| Sin conexión | 180 |
| Verificación: OPT, VTAR, SI, inspección, parada de tarea | 157 |
| Reportes y envío de datos a Glencore | 200 |
| Seguimiento de acciones | 83 |
| Pruebas, 15 % del desarrollo | 255 |
| Gestión, 10 % del desarrollo | 170 |
| **Total** | **2.329** |

PERT (técnica de evaluación y revisión de programas) combina tres estimaciones por pieza: optimista, probable y pesimista. La media es (optimista + 4 × probable + pesimista) / 6, y el desvío es (pesimista − optimista) / 6. Los percentiles dicen con qué probabilidad el trabajo termina por debajo de ese número: el P80 de 2.663 horas se cumple ocho de cada diez veces.

El desvío del total se calcula como si todas las piezas se desviaran juntas, porque las hace el mismo equipo y comparten supuestos. Si se las tratara como independientes, el desvío bajaría de 398 a 80 horas, y esa precisión no la tenemos.

## Fuera de esta estimación

- Checklists de equipos y de herramientas.
- Inspección de vehículos y declaración de fatiga, que gestiona Seguridad en otros formularios.
- Integración automática con SAP. La OT se carga a mano y las acciones se exportan.
- El módulo de Órdenes de trabajo que propuso Orlando el 3/11.

## Cómo se defiende

Cada pieza tiene en la tabla qué incluye y de qué documento de MARA sale. Si MARA pide bajar el precio, la discusión es qué pieza sacar o postergar, no cuánto vale la hora. Las candidatas a postergar sin romper el circuito son la migración del histórico del Forms (33 horas), el tablero (58) y el legajo (125).

Las estimaciones por pieza son mías y no están calibradas con un proyecto anterior medido. Antes de cotizar, que las revise quien va a programar.

## Precio y licencia

El modelo es licencia: Blackbrand conserva la propiedad del software y MARA paga por usarlo. La Ley 11.723 protege el código y no el proceso. El proceso y los formularios son de MARA y de Glencore, y el sistema los carga como configuración. Esta estructura deja a Blackbrand revender el módulo a otras operaciones.

Separada en lo que compra MARA con cada pago:

| Pago | Qué compra MARA | Cuándo |
|---|---|---|
| Implementación | El sistema funcionando en su mina: formularios, catálogos y permisos de MARA cargados, el piloto, la capacitación y la migración | Una vez, atado a entregas |
| Licencia | El derecho a usarlo, con el mantenimiento correctivo, preventivo y adaptativo incluido, y las versiones nuevas del producto | Por mes, mientras lo use |
| Desarrollo a pedido | Funciones que el sistema no tiene, presupuestadas antes de empezar | Por pedido o bolsa de horas prepaga |
| Servidores | La suscripción de Azure donde corre el sistema | MARA la paga directo a Microsoft |

Las categorías de mantenimiento siguen la norma ISO/IEC 14764, que ya usamos en el contrato de Alba. Correctivo es arreglar lo que no funciona como se acordó. Preventivo es evitar fallas: parches, copias, monitoreo. Adaptativo es ajustar el sistema a un cambio externo, por ejemplo una versión nueva de un PPM de Glencore. Perfectivo es agregar o cambiar funciones. Los tres primeros van en la licencia y el perfectivo es desarrollo a pedido. Esa línea es la que faltó en la mensualidad de Alba, donde las mismas 4 horas cubrían cualquiera de las cuatro.

Con licencia, la implementación no tiene que cubrir las 2.200 horas: una parte se recupera con la licencia a lo largo del contrato. El reparto depende de la tarifa horaria y del plazo mínimo del contrato, que están sin definir. Faltan tres datos para fijar precios: la tarifa horaria de mercado para un cliente corporativo, cuánto cobran por usuario los productos de gestión de seguridad que compiten, y si el área de compras de Glencore acepta licencias o exige ceder el código.

Las empresas que compran por licencia suelen pedir un depósito del código con un tercero (escrow), que se libera si Blackbrand deja de dar el servicio. Hay que incluirlo en la propuesta.

## Venta a otras operaciones de Glencore

La OPT, la SI y la VTAR son formularios corporativos de Glencore, con código G-S-FRM. Los permisos PER 01, 02 y 14 tienen código corporativo GRP-FRM-HSEC, y la guía de PPM sigue el estándar del grupo. Lo específico de MARA es una parte chica: las versiones locales de algunos permisos, la estructura de áreas y el legajo. El sistema sirve, casi sin cambios, en cualquier operación de Glencore.

Fuera de Glencore, el motor también sirve. La gestión de controles críticos es una práctica de toda la industria minera, descrita en la guía del ICMM (Consejo Internacional de Minería y Metales) de 2015. Lo que no se puede llevar a otra minera es el contenido de Glencore: sus formularios, la marca SafeWork y su guía. Por eso los formularios y catálogos se cargan como configuración (piezas B1, B3 y B4) y no se programan.

El modelo para cobrar por operación:

| Pago | Primera operación (MARA) | Cada operación siguiente |
|---|---|---|
| Implementación | El desarrollo del producto, total o en parte | Configuración, permisos locales, estructura, Azure del sitio, piloto, capacitación. Una fracción del primero |
| Licencia | Por mes, por tramos de usuarios | Igual, por operación |
| Desarrollo a pedido | Por pedido | Por pedido. Lo que se desarrolla para una operación pasa al producto |

Para venderle a varias operaciones del grupo, lo habitual es un contrato marco con Glencore, que fija precios y condiciones, y una orden de compra por operación. Ese contrato lo firma el área de compras regional o corporativa, no la operación, y el camino para llegar ahí es que MARA funcione y lo recomiende. Una operación en inglés (Australia, Canadá, África) agrega la traducción del sistema, que no está en esta estimación.

El contrato con MARA tiene que decir por escrito que Blackbrand conserva la propiedad del software y puede ofrecerlo a otras operaciones, y que los datos y la configuración propia de MARA son de MARA. Si MARA paga todo el desarrollo, va a pedir algo a cambio de esa cláusula: un descuento en la licencia como cliente fundador, o una parte de lo que se cobre en otras operaciones.
