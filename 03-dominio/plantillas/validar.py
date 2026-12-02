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

# --- Liderazgo visible: OPT, VTAR y SI ---------------------------------------------------------------------

def estado_observacion(observacion, acciones):
    """OPT (propuesta). Cerrada si se corrigió en el momento o si todas sus acciones están cerradas."""
    if observacion.get("corregida_en_el_momento") == "Corregida en el momento":
        return "cerrada"
    propias = [a for a in acciones if a.get("observacion") == observacion["id"]]
    if propias and all(a.get("estado") == "cerrada" for a in propias):
        return "cerrada"
    return "abierta"


def exportar_observacion(comun, plantilla, registro, observacion):
    """Liderazgo visible. Arma la fila del Forms de observaciones para una observación."""
    traduccion = next(c for c in comun["exportacion_forms"]["campos"] if c["n"] == 7)["traduccion"]
    enc = registro["encabezado"]
    return {
        "Fecha": enc["fecha"],
        "Empresa": enc.get("empresa_contratada") or enc.get("empresa_inspeccionada") or "Alumbrera",
        "Observador (DNI o legajo)": enc["inspector"]["legajo"],
        "Espontánea o de liderazgo visible": "Liderazgo visible",
        "Tipo de liderazgo visible": plantilla["tipo_forms"],
        "PPM del que proviene": observacion.get("peligro"),
        "Tipo de observación": traduccion[observacion["clasificacion"]],
        "Área y superintendencia observada": enc["area_superintendencia_observada"],
        "Descripción de la observación": observacion["descripcion"],
        "Factores contribuyentes": observacion.get("factores_contribuyentes"),
        "Corregida en el momento o requiere otra acción": observacion["corregida_en_el_momento"],
        "Área del observador y a quién reporta": f'{enc["inspector"]["area"]} / {enc["inspector"]["reporta_a"]}',
        "Abierta o cerrada": estado_observacion(observacion, registro["acciones"]),
    }


comun = cargar("liderazgo-visible-comun.json")
opt = cargar("opt.json")
vtar = cargar("vtar.json")
si = cargar("si.json")

for pl in (opt, vtar, si):
    for bloque in pl["usa_comun"]:
        chequear(bloque in comun, f'{pl["id"]}: usa el bloque común {bloque}, que no existe')
    chequear(pl["tipo_forms"], f'{pl["id"]}: falta tipo_forms')
tipos_forms = {"OPT", "Interacción de seguridad", "Verificación de trabajo de alto riesgo"}
chequear({p["tipo_forms"] for p in (opt, vtar, si)} == tipos_forms, "LV: los tres tipos de liderazgo visible del Forms")

peligros = comun["peligros"]["lista"]
chequear([p["n"] for p in peligros] == list(range(1, 23)), "LV: 22 peligros numerados sin saltos")
chequear(sum(p["clase"] == "mortal" for p in peligros) == 13, "LV: 13 peligros mortales")
chequear(len(comun["metodo_gestion_riesgos"]["opciones"]) == 5, "LV: 5 métodos de gestión de riesgos")
clasif = comun["clasificacion"]["opciones"]
chequear(len(clasif) == 4, "LV: 4 clasificaciones")
chequear(
    {c["id"] for c in comun["acciones"]["campos"] if c["origen"] == "formulario"}
    == {"accion_requerida", "asignada_a", "vencimiento", "aprobada", "aprueba"},
    "LV: los 5 campos de acción del papel",
)
chequear(comun["acciones"]["filas_en_papel"] == {"OPT": 11, "SI": 8, "VTAR": 0}, "LV: filas de acciones en papel")
chequear([c["n"] for c in comun["exportacion_forms"]["campos"]] == list(range(1, 14)), "LV: 13 campos del Forms")
traduccion = next(c for c in comun["exportacion_forms"]["campos"] if c["n"] == 7)["traduccion"]
chequear(set(traduccion) == set(clasif), "LV: la traducción al Forms cubre las 4 clasificaciones")

# VTAR
chequear([q["n"] for q in vtar["preguntas"]] == list(range(1, 19)), "VTAR: 18 preguntas sin saltos")
chequear(vtar["escala"] == ["SI", "NO"], "VTAR: escala SI/NO, sin N/A")
chequear("acciones" not in vtar["usa_comun"], "VTAR: el papel no tiene tabla de acciones")
chequear(
    {q["n"] for q in vtar["preguntas"] if "registro" in q} == {1, 2, 3, 9, 10, 17},
    "VTAR: las preguntas que piden registrar algo son 1, 2, 3, 9, 10 y 17",
)

# SI
chequear(len(si["comportamiento"]["reglas_de_vida"]["opciones"]) == 9, "SI: 9 reglas de vida")
chequear(len(si["comportamiento"]["relacionado_con"]["opciones"]) + 1 == 11, "SI: 11 causas contando Otro")
chequear(
    [c["id"] for c in si["encabezado"] if c["origen"] == "formulario"]
    == ["fecha", "hora", "tarea", "ubicacion", "inspector", "equipo_inspeccion", "empresa_inspeccionada", "equipo_sector_actividad"],
    "SI: encabezado del papel",
)

# las equivalencias con la guía tienen que existir en el catálogo de PPM del AR
nombres_guia = {p["ppm"] for p in ar["peligros_mortales"] if p["ppm"]}
for p in peligros:
    g = p["guia_mara"]
    if g and g.startswith("PPM"):
        chequear(" ".join(g.split(" ")[:2]) in nombres_guia, f"LV: {g} no está en el catálogo")

# caso de ejemplo: una SI con un comportamiento inseguro; la causa va a factores contribuyentes
ejemplo_si = {
    "encabezado": {
        "fecha": "2026-12-02",
        "inspector": {"legajo": "12345", "area": "Mineraloducto", "reporta_a": "Superintendente"},
        "empresa_inspeccionada": "Contratista X",
        "area_superintendencia_observada": "Mineraloducto",
    },
    "acciones": [],
}
obs_si = {"id": "s1", "clasificacion": "Comportamientos inseguros", "descripcion": "Operario sin protección auditiva",
          "factores_contribuyentes": "Herramientas y equipos", "corregida_en_el_momento": "Corregida en el momento"}
fila_si = exportar_observacion(comun, si, ejemplo_si, obs_si)
chequear(fila_si["Tipo de liderazgo visible"] == "Interacción de seguridad", "SI: se exporta con su tipo de liderazgo visible")
chequear(fila_si["Empresa"] == "Contratista X", "SI: la empresa inspeccionada va a la columna Empresa")
chequear(fila_si["Factores contribuyentes"] == "Herramientas y equipos", "SI: la causa va a factores contribuyentes")
chequear(obs_si["factores_contribuyentes"] in si["comportamiento"]["relacionado_con"]["opciones"], "SI: la causa del ejemplo es una opción válida")

# caso de ejemplo: una OPT con un desvío y un acierto
ejemplo = {
    "encabezado": {
        "fecha": "2026-12-02",
        "inspector": {"legajo": "12345", "area": "Mineraloducto", "reporta_a": "Superintendente"},
        "empresa_contratada": None,
        "area_superintendencia_observada": "Mineraloducto",
    },
    "observaciones": [
        {"id": "o1", "clasificacion": "Comportamientos inseguros", "peligro": "Trabajos en altura",
         "descripcion": "Cola de amarre retráctil; el AR indicaba fija", "corregida_en_el_momento": "Requiere otra acción"},
        {"id": "o2", "clasificacion": "Condición segura", "descripcion": "Zona señalizada y con barreras",
         "corregida_en_el_momento": "Corregida en el momento"},
    ],
    "acciones": [{"observacion": "o1", "accion_requerida": "Reponer colas de amarre fijas", "estado": "abierta"}],
}
fila1 = exportar_observacion(comun, opt, ejemplo, ejemplo["observaciones"][0])
fila2 = exportar_observacion(comun, opt, ejemplo, ejemplo["observaciones"][1])
chequear(len(fila1) == 13, "OPT: la fila exportada tiene 13 columnas")
chequear(fila1["Tipo de observación"] == "Acción insegura", "OPT: comportamiento inseguro se exporta como acción insegura")
chequear(fila1["Abierta o cerrada"] == "abierta", "OPT: con una acción abierta la observación queda abierta")
chequear(fila2["Abierta o cerrada"] == "cerrada", "OPT: corregida en el momento queda cerrada")
ejemplo["acciones"][0]["estado"] = "cerrada"
chequear(estado_observacion(ejemplo["observaciones"][0], ejemplo["acciones"]) == "cerrada", "OPT: al cerrar su acción se cierra")
chequear(
    estado_observacion({"id": "o3", "corregida_en_el_momento": "Requiere otra acción"}, []) == "abierta",
    "OPT: requiere acción y no tiene ninguna cargada queda abierta",
)

# --- Los diez permisos ---------------------------------------------------------

def distancia_minima_por_voltaje(tabla, voltios):
    """PER 04. Distancias mínimas (personas, máquinas) en mm. None si la tabla no cubre ese voltaje."""
    for fila in tabla:
        if "desde_v" in fila and fila["desde_v"] <= voltios <= fila["hasta_v"]:
            return fila["personas_mm"], fila["maquinas_mm"]
        if voltios in fila.get("valores_v", []):
            return fila["personas_mm"], fila["maquinas_mm"]
        if "mayor_que_v" in fila and voltios > fila["mayor_que_v"]:
            return fila["personas_mm"], fila["maquinas_mm"]
    return None


def atmosfera(ref, lectura, condicion):
    """PER 06. True si la lectura está dentro de los límites para la condición de ingreso.
    El original no dice si los bordes son inclusivos: el oxígeno se toma inclusivo ("entre") y el resto estricto ("menos de")."""
    o2 = ref["oxigeno_pct"]
    if not o2["minimo"] <= lectura["oxigeno_pct"] <= o2["maximo"]:
        return False
    lel = next(l for l in ref["lel_pct"] if l["condicion"] == condicion)
    if "maximo" in lel and lectura["lel_pct"] > lel["maximo"]:
        return False
    if "menor_a" in lel and not lectura["lel_pct"] < lel["menor_a"]:
        return False
    return lectura["co_ppm"] < ref["co_ppm"]["menor_a"] and lectura["h2s_ppm"] < ref["h2s_ppm"]["menor_a"]


def finalizacion_trabajo_en_caliente(umbral, horas_desde_fin_de_tarea):
    """PER 05. La finalización se firma como mínimo 2 horas después de terminar la tarea."""
    return horas_desde_fin_de_tarea >= umbral["firma_de_finalizacion_minimo_horas_despues_de_la_tarea"]


REGLAS = {"distancia_de_caida", "viento", "distancia_minima_por_voltaje", "atmosfera",
          "finalizacion_trabajo_en_caliente", "zona_sombreada"}
# zona_sombreada (PER 04): marcar una respuesta sombreada obliga a discutirla con el ingeniero
# eléctrico y el coordinador, que firma con iniciales. Es un flujo, no un cálculo: se prueba en el motor.

import re

permisos = {}
for archivo in sorted(CARPETA.glob("per-*.json")):
    d = json.loads(archivo.read_text(encoding="utf-8"))
    permisos[d["id"]] = d
    chequear(re.fullmatch(r"PER-\d\d", d["id"]), f"{archivo.name}: id {d['id']} no sigue PER-NN")
    num_archivo = int(re.match(r"per-0*(\d+)", archivo.name).group(1))
    chequear(int(d["id"][4:]) == num_archivo, f"{archivo.name}: el id no coincide con el nombre del archivo")
    texto = json.dumps(d, ensure_ascii=False)
    for r in re.findall(r"reglas\.(\w+)", texto):
        chequear(r in REGLAS, f"{d['id']}: la regla {r} no está implementada")
    for ref in re.findall(r'"(?:si_responde_si_exige|si_responde_no_exige|exige_permiso|requiere_permiso)": "([^"]+)"', texto):
        chequear(ref in {p["codigo"].replace(" ", "-") for p in ar["permisos_catalogo"]}, f"{d['id']}: deriva a {ref}, que no está en el catálogo")
    for sec in d.get("secciones", []):
        ns = [i["n"] for i in sec.get("items", []) if isinstance(i.get("n"), int)]
        if ns:
            chequear(ns == list(range(ns[0], ns[0] + len(ns))), f"{d['id']} {sec['id']}: numeración con saltos {ns}")

recibidos = {p["codigo"].replace(" ", "-") for p in ar["permisos_catalogo"] if p["recibido"]}
chequear(set(permisos) == recibidos, f"permisos: hay plantilla para {sorted(permisos)}, se recibieron {sorted(recibidos)}")


def preguntas(pid, *secciones):
    if pid not in permisos:
        return None
    return sum(len(sec.get("items", [])) for sec in permisos[pid]["secciones"] if sec["id"] in secciones)


# cantidades contadas en los originales
for pid, secs, esperado in [
    ("PER-01", ("s5",), 13), ("PER-01", ("s11",), 7),
    ("PER-03", ("s1", "s1b"), 20),
    ("PER-04", ("s2",), 9),
    ("PER-05", ("s1",), 10), ("PER-05", ("s2",), 7),
    ("PER-06", ("s1",), 15),
    ("PER-11", ("s1", "s1b"), 22),
    ("PER-12", ("s1",), 10),
    ("PER-13", ("s2",), 16), ("PER-13", ("s5",), 7), ("PER-13", ("s6",), 3),
    ("PER-14", ("s1",), 14),
]:
    chequear(preguntas(pid, *secs) == esperado, f"{pid} {secs}: {preguntas(pid, *secs)} preguntas, se esperaban {esperado}")

# PER 04: distancias mínimas, con los huecos que deja el original
tabla_v = permisos["PER-04"]["secciones"][0]["distancias_minimas"]["tabla_referencia"]
for v, esperado in [(1000, (1200, 3000)), (11000, (1200, 3000)), (22000, (1500, 3000)), (66000, (1500, 3000)),
                    (66001, (6000, 6000)), (500, None), (13200, None)]:
    chequear(distancia_minima_por_voltaje(tabla_v, v) == esperado, f"PER 04: {v} V debería dar {esperado}")

# PER 06: atmósfera
ref_atm = permisos["PER-06"]["secciones"][4]["tabla_referencia"]
ok = {"oxigeno_pct": 20.9, "lel_pct": 0, "co_ppm": 5, "h2s_ppm": 0}
chequear(atmosfera(ref_atm, ok, "trabajo_en_caliente"), "PER 06: aire normal habilita trabajo en caliente")
chequear(not atmosfera(ref_atm, {**ok, "lel_pct": 3}, "trabajo_en_caliente"), "PER 06: LEL 3 % no habilita trabajo en caliente")
chequear(atmosfera(ref_atm, {**ok, "lel_pct": 3}, "entrada_normal"), "PER 06: LEL 3 % habilita entrada normal")
chequear(not atmosfera(ref_atm, {**ok, "lel_pct": 5}, "entrada_normal"), "PER 06: LEL 5 % no habilita entrada normal")
chequear(atmosfera(ref_atm, {**ok, "lel_pct": 9}, "ocupacion"), "PER 06: LEL 9 % habilita ocupación")
chequear(not atmosfera(ref_atm, {**ok, "oxigeno_pct": 19.4}, "entrada_normal"), "PER 06: oxígeno 19,4 % no habilita")
chequear(not atmosfera(ref_atm, {**ok, "co_ppm": 30}, "entrada_normal"), "PER 06: CO 30 ppm no habilita")
chequear(not atmosfera(ref_atm, {**ok, "h2s_ppm": 10}, "entrada_normal"), "PER 06: H2S 10 ppm no habilita")

# PER 05: firma de finalización
umbral_05 = next(s for s in permisos["PER-05"]["secciones"] if s["id"] == "s5")["umbral"]
chequear(not finalizacion_trabajo_en_caliente(umbral_05, 1.5), "PER 05: no se finaliza a 1,5 h")
chequear(finalizacion_trabajo_en_caliente(umbral_05, 2), "PER 05: se finaliza a las 2 h")

# --- Resultado ---------------------------------------------------------------

if errores:
    print("FALLÓ:")
    for e in errores:
        print(" -", e)
    sys.exit(1)
print("OK: plantillas y reglas válidas")
