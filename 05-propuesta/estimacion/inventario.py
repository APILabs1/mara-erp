"""Inventario de piezas del módulo Seguridad con estimación PERT.

Cada pieza lleva tres estimaciones en horas: optimista (o), probable (p) y
pesimista (pe). PERT: media = (o + 4p + pe) / 6, desvío = (pe - o) / 6.
El desvío del total es la raíz de la suma de los cuadrados (piezas independientes).

Uso: python3 inventario.py > inventario-modulo-seguridad-tabla.md
"""
import math

# (código, bloque, pieza, qué incluye, fuente, o, p, pe)
PIEZAS = [
    # A. Plataforma
    ("A1", "Plataforma", "Ingreso con Entra ID y roles",
     "Login corporativo, roles (operador, supervisor, mando medio, coordinador, Seguridad, administrador), permisos por área",
     "Demo de junio (login ya resuelto)", 24, 40, 64),
    ("A2", "Plataforma", "Acceso de contratistas",
     "Usuarios externos sin cuenta en el Entra ID de MARA: invitados B2B o cuenta propia",
     "AR, PER 01, preguntas abiertas", 16, 32, 56),
    ("A3", "Plataforma", "Estructura de la organización",
     "Gerencias, superintendencias, áreas, empresas y personas; alta, baja e importación desde planilla",
     "Encabezados de todos los formularios", 24, 40, 64),
    ("A4", "Plataforma", "Firma electrónica y auditoría",
     "Firma con usuario, fecha, hora y huella del documento; historial de cambios de cada registro",
     "Todos los formularios llevan firmas", 16, 28, 48),
    ("A5", "Plataforma", "Infraestructura en Azure del cliente",
     "Ambientes de prueba y producción, despliegue continuo, copias, monitoreo, en la suscripción de MARA",
     "Demo de junio", 32, 56, 96),
    ("A6", "Plataforma", "Revisión de seguridad de Glencore",
     "Cuestionarios de seguridad, correcciones que pida el área de TI, documentación de arquitectura",
     "Supuesto: todo sistema en el tenant pasa por TI", 16, 40, 80),

    # B. Motor de formularios y catálogos
    ("B1", "Formularios y catálogos", "Motor de plantillas",
     "Plantilla con secciones, ítems, tipo de respuesta y versión; cada registro guarda con qué versión se completó",
     "modelo-inicial.md; formularios con código Glencore", 60, 100, 160),
    ("B2", "Formularios y catálogos", "Pantalla de llenado",
     "Muestra cualquier plantilla en computadora y celular, valida, adjunta fotos y documentos",
     "Todos los formularios", 40, 64, 100),
    ("B3", "Formularios y catálogos", "Catálogo único de peligros y controles críticos",
     "Una lista con niveles: 22 peligros, 13 del AR, 11 PPM y 3 estándares, cada PPM con sus controles críticos",
     "Guía de riesgos 22/07/2026; relaciones, hallazgo 6", 24, 40, 64),
    ("B4", "Formularios y catálogos", "Administración de catálogos",
     "Pantallas para que Seguridad edite peligros, controles, plantillas y versiones sin programar",
     "Guía de PPM pasó de 9 a 11 protocolos", 24, 40, 60),

    # C. Sin conexión
    ("C1", "Sin conexión", "Trabajo sin señal",
     "La app guarda formularios y fotos en el teléfono y sincroniza al volver la señal; resuelve conflictos; descarga catálogos y AR del día",
     "Decisión: hace falta sin conexión", 80, 140, 240),
    ("C2", "Sin conexión", "Pruebas en campo",
     "Pruebas en los dispositivos que usa MARA y en zonas sin señal",
     "Supuesto", 16, 32, 56),

    # D. Planificación
    ("D1", "Planificación", "GCOM",
     "Tareas críticas del turno, PPM de cada una, asignación de OPT, SI y VTAR con responsable, revisión del turno anterior, mejoras de la parte D, aptitud del personal",
     "Formulario GCOM; Meet 17/11", 40, 64, 100),
    ("D2", "Planificación", "Tarea crítica",
     "Entidad que une GCOM, AR, permisos y verificaciones; número de OT de SAP cargado a mano",
     "relaciones-seguridad.md", 16, 24, 40),
    ("D3", "Planificación", "Análisis de riesgo (AR)",
     "Pasos, matriz 5x5 con tres evaluaciones, peligros, permisos que aplican, firmas, revalidación diaria, bloqueo por la lista final, copia de un AR anterior para tareas repetitivas",
     "ANALISIS DE RIESGO-2025.xlsx", 80, 120, 180),
    ("D4", "Planificación", "Biblioteca de PETS",
     "PETS con versión y aprobación de gerencia; elección PETS o AR; AR adicional si cambian las condiciones",
     "PETS de pañol; relaciones, hallazgo 2", 24, 40, 64),
    ("D5", "Planificación", "Circuito de permisos de trabajo",
     "Solicitud, emisión, aislamientos, revalidación por turno, vigencias distintas (12 h, un turno, 7 días), suspensión y cierre; PER 01 como contenedor; roles de cada permiso mapeados a los del sistema",
     "10 formularios de permisos; relaciones, contradicción 5 y 6", 80, 120, 200),
    ("D6", "Planificación", "Diez permisos cargados",
     "PER 01, 02, 03, 04, 005, 006, 011, 012, 013 y 14 como plantillas, con sus reglas propias, probados uno por uno",
     "Listado de permisos 2025", 40, 70, 110),
    ("D7", "Planificación", "Legajo de habilitaciones",
     "Habilitaciones, inducciones y vencimientos por persona; credencial digital con QR que respalda la tarjeta física; aviso de vencimiento; control al firmar un permiso o un AR; carga inicial desde las tarjetas",
     "Pablo 30/11: hoy es una tarjeta personal; si se pierde, se rehacen las inducciones", 70, 120, 200),

    # E. Verificación en campo
    ("E1", "Verificación", "OPT",
     "Formulario G-S-FRM-0004 con la lista de controles a verificar armada desde el AR y los PPM de la tarea; fotos como evidencia",
     "Reunión 29/10; relaciones, hallazgo 1", 32, 56, 90),
    ("E2", "Verificación", "VTAR",
     "Formulario G-S-FRM-0025; toma del sistema el AR, los permisos y la OPT en lugar de pedir copias",
     "Formulario 5", 20, 32, 50),
    ("E3", "Verificación", "SI",
     "Formulario G-S-FRM-0003 con reglas de vida y causas",
     "Formulario 7", 16, 24, 40),
    ("E4", "Verificación", "Inspección de área",
     "55 ítems en cinco secciones con tabla de hallazgos",
     "Formulario 8", 12, 20, 32),
    ("E5", "Verificación", "Parada de tarea",
     "Registrar un desvío que para la tarea y avisar en el momento a quien corresponda",
     "Reunión 29/10, 22:15", 12, 20, 32),

    # F. Seguimiento
    ("F1", "Seguimiento", "Acciones",
     "Una sola bandeja para las acciones de OPT, SI, VTAR, inspección y GCOM: responsable, vencimiento, aprobación, cierre, aviso por correo o Teams, escalamiento",
     "Tablas de acciones de los formularios", 40, 64, 100),
    ("F2", "Seguimiento", "Pedido de OT desde una acción",
     "Exportar la acción para que se cree la OT en SAP; sin integración automática",
     "Meet 17/11", 8, 16, 32),

    # G. Reportes
    ("G1", "Reportes", "Tablero de liderazgo visible",
     "Cantidad de OPT, SI, VTAR e inspecciones por persona, área y período, contra la meta; acciones vencidas",
     "Preguntas de dimensionamiento 6 y 15", 32, 56, 90),
    ("G2", "Reportes", "Informes para Glencore y PDF de cada registro",
     "Exportación con el formato que hoy sale del Forms; PDF firmado de cada formulario para auditoría",
     "Reemplazo del Forms", 24, 40, 64),
    ("G3", "Reportes", "Migración del histórico del Forms",
     "Importar las respuestas guardadas en el Forms para no perder la serie",
     "Supuesto", 16, 32, 56),
    ("G4", "Reportes", "Envío de datos a los sistemas de Glencore",
     "Entregar cada observación al mismo destino al que hoy llega el Forms, con el formato que espera Glencore",
     "Pablo 30/11: el Forms alimenta sistemas de Glencore; destino desconocido", 24, 60, 140),

    # H. Proyecto
    ("H1", "Proyecto", "Diseño de pantallas",
     "Diseño de cada pantalla, pruebas con supervisores, versión para celular",
     "", 40, 64, 100),
    ("H2", "Proyecto", "Relevamiento y validación con Seguridad",
     "Reuniones para cerrar las preguntas abiertas y validar cada formulario antes de programarlo",
     "", 32, 56, 90),
    ("H3", "Proyecto", "Piloto, capacitación y puesta en marcha",
     "Piloto en un área, ajustes, capacitación por rol, despliegue al resto de la mina",
     "", 32, 56, 90),
    ("H4", "Proyecto", "Documentación",
     "Manual por rol y documentación técnica para TI",
     "", 16, 24, 40),
]

# Porcentajes que se suman sobre el desarrollo (bloques A a G)
PRUEBAS = 0.15   # pruebas y corrección antes de cada entrega
GESTION = 0.10   # coordinación, reuniones de avance, informes


def pert(o, p, pe):
    return (o + 4 * p + pe) / 6, (pe - o) / 6


def main():
    filas, bloques = [], {}
    for cod, bloque, pieza, incluye, fuente, o, p, pe in PIEZAS:
        m, s = pert(o, p, pe)
        filas.append((cod, bloque, pieza, incluye, fuente, o, p, pe, m))
        b = bloques.setdefault(bloque, [0, 0, 0, 0.0, 0.0])
        b[0] += o; b[1] += p; b[2] += pe; b[3] += m; b[4] += s * s

    dev = [v for k, v in bloques.items() if k != "Proyecto"]
    dev_m = sum(b[3] for b in dev)
    dev_var = sum(b[4] for b in dev)
    proy = bloques["Proyecto"]

    extra_m = dev_m * (PRUEBAS + GESTION)
    total_m = dev_m + proy[3] + extra_m
    # el desvío de los porcentajes escala con el del desarrollo
    total_s = math.sqrt(dev_var * (1 + PRUEBAS + GESTION) ** 2 + proy[4])

    print("| Código | Pieza | Qué incluye | Optimista | Probable | Pesimista | PERT |")
    print("|---|---|---|---:|---:|---:|---:|")
    actual = None
    for cod, bloque, pieza, incluye, fuente, o, p, pe, m in filas:
        if bloque != actual:
            actual = bloque
            print(f"| | **{bloque}** | | | | | |")
        print(f"| {cod} | {pieza} | {incluye} | {o} | {p} | {pe} | {m:.0f} |")

    print()
    print("| Bloque | Optimista | Probable | Pesimista | PERT |")
    print("|---|---:|---:|---:|---:|")
    for k, b in bloques.items():
        print(f"| {k} | {b[0]} | {b[1]} | {b[2]} | {b[3]:.0f} |")
    print(f"| Pruebas ({PRUEBAS:.0%} del desarrollo) | | | | {dev_m * PRUEBAS:.0f} |")
    print(f"| Gestión ({GESTION:.0%} del desarrollo) | | | | {dev_m * GESTION:.0f} |")
    print(f"| **Total** | | | | **{total_m:.0f}** |")
    print()
    # Las piezas no son independientes: las hace el mismo equipo y comparten
    # supuestos (sin conexión, roles, catálogos). Si una se desvía, las demás
    # tienden a desviarse igual. Por eso se informa también el desvío con
    # correlación total, que es la suma de los desvíos.
    dev_s_corr = sum((b[2] - b[0]) / 6 for b in dev)
    corr_s = dev_s_corr * (1 + PRUEBAS + GESTION) + (proy[2] - proy[0]) / 6
    print(f"Desvío del total: {total_s:.0f} h si las piezas fueran independientes, "
          f"{corr_s:.0f} h con correlación total. Se usa el segundo.")
    print()
    for z, nombre in [(0, "P50"), (0.84, "P80"), (1.28, "P90")]:
        print(f"- {nombre}: {total_m + z * corr_s:.0f} h")


if __name__ == "__main__":
    main()
