"""Segundo método de estimación: por conteo de unidades.

Cuenta en los documentos de MARA las unidades que generan trabajo (campos,
reglas, transiciones de estado, entidades, pantallas) y les aplica una tarifa
en horas por unidad. Sirve para contrastar la estimación PERT de inventario.py,
que se hizo pieza por pieza con criterio.

Uso: python3 conteo.py
"""
import re
import zipfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2] / "01-fuentes" / "cliente"


def celdas_con_texto(docx):
    """Celdas de tabla con texto: aproxima los campos y rótulos del formulario.
    Las celdas vacías no se cuentan porque son filas repetidas para completar."""
    x = zipfile.ZipFile(docx).read("word/document.xml").decode()
    n = 0
    for c in re.findall(r"<w:tc[ >].*?</w:tc>", x, flags=re.S):
        if "".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", c)).strip():
            n += 1
    return n


def campos():
    filas = []
    for d in sorted((RAIZ / "2026-11-26-seguridad" / "Permisos de trabajo").glob("*.docx")):
        filas.append((d.stem[:45], celdas_con_texto(d)))
    filas.append(("PER 005 Trabajo en caliente (PDF, líneas con texto)", 88))
    filas.append(("Formulario GCOM", celdas_con_texto(RAIZ / "2026-11-26-seguridad" / "Formulario GCOM MARA - 2026.docx")))
    for d in sorted((RAIZ / "2026-11-03-liderazgo-visible").glob("*.docx")):
        filas.append((d.stem[:45], celdas_con_texto(d)))
    filas.append(("Inspección de área (55 ítems + encabezado y hallazgos)", 70))
    filas.append(("AR (encabezado, paso tipo, peligros, permisos, EPP, firmas)", 90))
    return filas


# Reglas propias: lógica que el motor genérico no resuelve y hay que programar.
REGLAS = [
    ("AR", 10, "matriz 5x5 por posición, tres evaluaciones, bloqueo por la lista final, revalidación diaria, copia de AR anterior, permisos que dispara, PETS o AR, firmas por rol, PPM marcados, controles de la guía"),
    ("Permisos (10)", 40, "unas cuatro por permiso: vigencia propia, roles que firman, condición previa (AR, PER 04, aislamiento), control de habilitación"),
    ("PER 01 contenedor", 4, "adjunta permisos específicos, adjunta PETS, obligatorio para contratistas, vigencia de 7 días"),
    ("GCOM", 4, "tareas críticas del turno, asignación de verificaciones, arrastre del turno anterior, mejoras"),
    ("OPT", 3, "lista de controles desde el AR y los PPM, evidencia, desvío que para la tarea"),
    ("VTAR", 3, "trae AR, permisos y OPT del sistema"),
    ("Legajo", 4, "vencimientos, bloqueo o aviso al firmar, credencial QR, reposición de tarjeta"),
]

# Transiciones de estado: cada una lleva validación, permiso de rol, aviso y prueba.
TRANSICIONES = [
    ("Permiso", 10, "solicitado, emitido, en ejecución, suspendido, revalidado, cerrado, cancelado"),
    ("Acción", 6, "abierta, asignada, en curso, aprobada, cerrada, vencida"),
    ("AR", 5, "borrador, firmado, revalidado, bloqueado, cerrado"),
    ("Tarea crítica", 4, "planificada, liberada, parada, terminada"),
    ("Habilitación", 3, "vigente, por vencer, vencida"),
]

ENTIDADES = 30   # ver lista en justificacion.md
PANTALLAS = 20   # pantallas que el motor no genera; ver justificacion.md

TARIFA = {
    "campo": 0.15,       # cargar, rotular y validar un campo en el motor
    "regla": 4,          # programar y probar una regla propia
    "transicion": 4,     # una transición de estado con rol y aviso
    "entidad": 6,        # tabla, alta, baja, modificación y listado
    "pantalla": 12,      # pantalla específica, computadora y celular
}

# Piezas que no se pueden contar en unidades y se toman de inventario.py
FIJAS = [
    ("Motor de plantillas, núcleo", 100),
    ("Trabajo sin conexión y pruebas en campo", 172),
    ("Entra ID, roles y contratistas", 72),
    ("Envío a Glencore", 60),
    ("Correo y Teams, exportación a SAP", 32),
    ("Infraestructura en Azure y revisión de TI", 96),
    ("Firma electrónica y auditoría", 28),
    ("Reportes (4), PDF por registro, migración del Forms", 120),
]


def main():
    c = campos()
    n_campos = sum(n for _, n in c)
    n_reglas = sum(n for _, n, _ in REGLAS)
    n_trans = sum(n for _, n, _ in TRANSICIONES)

    print("Campos y rótulos por formulario:")
    for nombre, n in c:
        print(f"  {n:4d}  {nombre}")
    print(f"  {n_campos:4d}  total\n")

    contadas = [
        ("Campos", n_campos, TARIFA["campo"]),
        ("Reglas propias", n_reglas, TARIFA["regla"]),
        ("Transiciones de estado", n_trans, TARIFA["transicion"]),
        ("Entidades", ENTIDADES, TARIFA["entidad"]),
        ("Pantallas específicas", PANTALLAS, TARIFA["pantalla"]),
    ]
    print("| Unidad | Cantidad | Horas por unidad | Horas |")
    print("|---|---:|---:|---:|")
    sub_c = 0
    for nombre, n, t in contadas:
        sub_c += n * t
        print(f"| {nombre} | {n} | {t} | {n * t:.0f} |")
    sub_f = 0
    for nombre, h in FIJAS:
        sub_f += h
        print(f"| {nombre} | | | {h} |")
    dev = sub_c + sub_f
    print(f"| **Desarrollo** | | | **{dev:.0f}** |")
    print(f"\nContado: {sub_c:.0f} h. Fijo: {sub_f} h ({sub_f / dev:.0%}).")
    proyecto = 207
    total = dev * 1.25 + proyecto
    print(f"Con pruebas y gestión (25 %) y proyecto ({proyecto} h): {total:.0f} h")


if __name__ == "__main__":
    main()
