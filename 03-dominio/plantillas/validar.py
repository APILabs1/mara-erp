"""Valida las plantillas de esta carpeta y prueba las reglas calculadas.

Uso, desde cualquier carpeta:
    python3 -I 03-dominio/plantillas/validar.py

Solo usa la biblioteca estándar. Sale con código 1 si algo falla.
Los umbrales de las reglas salen de los formularios del cliente; si un
formulario cambia, el cambio se hace acá y en la plantilla a la vez.
"""
import json
import sys
from pathlib import Path

CARPETA = Path(__file__).resolve().parent
errores = []


def chequear(condicion, mensaje):
    if not condicion:
        errores.append(mensaje)


def cargar(nombre):
    return json.loads((CARPETA / nombre).read_text(encoding="utf-8"))


# --- Reglas calculadas -------------------------------------------------------

def distancia_de_caida(a, b, c, f, d=1.0):
    """PER 011, pregunta 8. e = a + b + c + d; es adecuada si f > e."""
    e = a + b + c + d
    return {"e": e, "adecuada": f > e}


def viento(kmh):
    """PER 011, pregunta 17. Hasta 20 normal, 21 a 39 autorización, 40 o más suspendido."""
    if kmh >= 40:
        return "suspendido"
    if kmh > 20:
        return "requiere_autorizacion"
    return "permitido"


def categoria_de_riesgo(matriz, probabilidad, consecuencia):
    """AR. Devuelve (valor, categoría) de la celda; el valor es una posición, no P por C."""
    celda = matriz["celdas"][f"{probabilidad}{consecuencia}"]
    return celda["valor"], celda["categoria"]


def lista_final_aprueba(respuestas):
    """AR. La tarea solo puede comenzar si las cinco respuestas son SI."""
    return len(respuestas) == 5 and all(r == "SI" for r in respuestas)


# --- PER 011 -----------------------------------------------------------------

per = cargar("per-011-trabajo-en-altura.json")
items = [i for s in per["secciones"] if "items" in s for i in s["items"]]
numeros = [i["n"] for i in items]
chequear(numeros == list(range(1, 23)), f"PER 011: preguntas {numeros}, se esperaban 1 a 22 sin saltos")
chequear(len(items) == 22, "PER 011: tiene que tener 22 preguntas")
p11 = next(i for i in items if i["n"] == 11)
chequear(len(p11["subitems"]) == 5, "PER 011: la pregunta 11 tiene 5 subpreguntas")
chequear(per["escala"] == ["SI", "NO", "N/A"], "PER 011: escala SI/NO/N/A")
chequear(
    {f["rol"] for f in per["firmas"]} == {"persona_de_apoyo", "persona_responsable_del_trabajo", "coordinador_de_tareas"},
    "PER 011: roles de firma",
)
chequear(next(i for i in items if i["n"] == 22)["si_responde_si_exige"] == "PER-04", "PER 011: la pregunta 22 deriva al PER 04")

# regla de caída: 1,5 + 1,2 + 1,8 + 1 = 5,5 m requeridos
chequear(distancia_de_caida(1.5, 1.2, 1.8, f=6.0) == {"e": 5.5, "adecuada": True}, "caída: 6,0 m sobre 5,5 m requeridos es adecuada")
chequear(not distancia_de_caida(1.5, 1.2, 1.8, f=5.5)["adecuada"], "caída: f igual a e no es adecuada (tiene que ser mayor)")
chequear(not distancia_de_caida(1.5, 1.2, 1.8, f=4.0)["adecuada"], "caída: 4,0 m sobre 5,5 requeridos no es adecuada")

# regla de viento, en los bordes de la tabla
for kmh, esperado in [(0, "permitido"), (20, "permitido"), (21, "requiere_autorizacion"), (39, "requiere_autorizacion"), (40, "suspendido"), (65, "suspendido")]:
    chequear(viento(kmh) == esperado, f"viento: {kmh} km/h debería dar {esperado}")

# --- Análisis de riesgo ------------------------------------------------------

ar = cargar("analisis-de-riesgo.json")
m = ar["matriz"]
chequear(len(m["celdas"]) == 25, "AR: la matriz tiene 25 celdas")
valores = sorted(c["valor"] for c in m["celdas"].values())
chequear(valores == list(range(1, 26)), "AR: los valores de la matriz van de 1 a 25 sin repetir")
for c in m["celdas"].values():
    chequear(c["categoria"] in ("B", "M", "A", "MA"), "AR: categoría inválida en la matriz")
# la matriz sube hacia más probabilidad y más consecuencia
orden = ["E", "D", "C", "B", "A"]
for cons in range(1, 6):
    fila = [m["celdas"][f"{p}{cons}"]["valor"] for p in orden]
    chequear(fila == sorted(fila), f"AR: la fila de consecuencia {cons} no es creciente")
for p in orden:
    col = [m["celdas"][f"{p}{c}"]["valor"] for c in range(1, 6)]
    chequear(col == sorted(col), f"AR: la columna {p} no es creciente")
chequear(categoria_de_riesgo(m, "C", 4) == (18, "A"), "AR: posible y grave da 18 (A)")
chequear(categoria_de_riesgo(m, "A", 5) == (25, "MA"), "AR: casi seguro y catastrófico da 25 (MA)")
chequear(categoria_de_riesgo(m, "E", 1) == (1, "B"), "AR: inusual e insignificante da 1 (B)")

chequear(len(ar["peligros_mortales"]) == 13, "AR: 13 peligros mortales")
chequear(len(ar["permisos_catalogo"]) == 14, "AR: 14 permisos en el catálogo")
chequear(sum(p["recibido"] for p in ar["permisos_catalogo"]) == 10, "AR: 10 permisos recibidos")
chequear(len(ar["lista_de_control_final"]["preguntas"]) == 5, "AR: lista final de 5 preguntas")
chequear(lista_final_aprueba(["SI"] * 5), "AR: cinco SI habilitan")
chequear(not lista_final_aprueba(["SI", "SI", "NO", "SI", "SI"]), "AR: un NO bloquea")
chequear(ar["registro_de_firmas"]["firma_supervisor"]["cantidad_en_planilla"] == 7, "AR: siete firmas de supervisor")

# --- Resultado ---------------------------------------------------------------

if errores:
    print("FALLÓ:")
    for e in errores:
        print(" -", e)
    sys.exit(1)
print("OK: plantillas y reglas válidas")
