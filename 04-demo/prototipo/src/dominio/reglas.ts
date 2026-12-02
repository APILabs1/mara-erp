// Reglas del dominio. Las numéricas replican 03-dominio/plantillas/validar.py
// y leen los umbrales de las plantillas, no de constantes propias.
import { AR, LV, PERMISOS, PERMISOS_POR_PELIGRO, USAN_PER01 } from "./plantillas";
import type {
  Accion,
  Categoria,
  EstadoPermiso,
  Evaluacion,
  FilaVoltaje,
  FirmaPlantilla,
  FirmasDelDia,
  ItemPlantilla,
  Observacion,
  Opt,
  Paso,
  PermisoEmitido,
  Persona,
  PlantillaPermiso,
  SeccionPlantilla,
  Tarea,
} from "./tipos";

// --- Matriz de riesgo ---------------------------------------------------------

export const evaluar = (e: Evaluacion): { valor: number; categoria: Categoria } | null =>
  e.P && e.C ? AR.matriz.celdas[`${e.P}${e.C}`] ?? null : null;

/** La evaluación más avanzada que tenga datos: con controles adicionales, con existentes o sin controles. */
export const riesgoResidual = (p: Paso) => evaluar(p.adicional) ?? evaluar(p.con) ?? evaluar(p.sin);

export const esAlto = (c: Categoria | undefined) => c === "A" || c === "MA";

// --- PER 11 ----------------------------------------------------------------------

export const distanciaDeCaida = (a: number, b: number, c: number, f: number, d = 1) => {
  const e = a + b + c + d;
  return { e, adecuada: f > e };
};

export const viento = (kmh: number) =>
  kmh >= 40 ? "suspendido" : kmh > 20 ? "requiere_autorizacion" : "permitido";

// --- PER 04 ----------------------------------------------------------------------

export const distanciaMinimaPorVoltaje = (tabla: FilaVoltaje[], v: number) => {
  for (const fila of tabla) {
    if (fila.desde_v !== undefined && fila.hasta_v !== undefined && fila.desde_v <= v && v <= fila.hasta_v)
      return { personas: fila.personas_mm, maquinas: fila.maquinas_mm };
    if (fila.valores_v?.includes(v)) return { personas: fila.personas_mm, maquinas: fila.maquinas_mm };
    if (fila.mayor_que_v !== undefined && v > fila.mayor_que_v)
      return { personas: fila.personas_mm, maquinas: fila.maquinas_mm };
  }
  return null;
};

// --- PER 06 ----------------------------------------------------------------------

type RefAtmosfera = {
  oxigeno_pct: { minimo: number; maximo: number };
  lel_pct: { condicion: string; maximo?: number; menor_a?: number }[];
  co_ppm: { menor_a: number };
  h2s_ppm: { menor_a: number };
};
export type Lectura = { oxigeno_pct: number; lel_pct: number; co_ppm: number; h2s_ppm: number };
export type CondicionIngreso = "trabajo_en_caliente" | "entrada_normal" | "ocupacion";

/** El original no dice si los bordes son inclusivos: oxígeno inclusivo ("entre"), el resto estricto ("menos de"). */
export const atmosfera = (ref: RefAtmosfera, l: Lectura, condicion: CondicionIngreso) => {
  const fallas: string[] = [];
  if (l.oxigeno_pct < ref.oxigeno_pct.minimo || l.oxigeno_pct > ref.oxigeno_pct.maximo) fallas.push("oxígeno");
  const lel = ref.lel_pct.find((x) => x.condicion === condicion);
  if (lel?.maximo !== undefined && l.lel_pct > lel.maximo) fallas.push("LEL");
  if (lel?.menor_a !== undefined && !(l.lel_pct < lel.menor_a)) fallas.push("LEL");
  if (!(l.co_ppm < ref.co_ppm.menor_a)) fallas.push("CO");
  if (!(l.h2s_ppm < ref.h2s_ppm.menor_a)) fallas.push("H2S");
  return fallas;
};

// --- PER 05 ----------------------------------------------------------------------

export const puedeFinalizarCaliente = (umbral: Record<string, number>, horasDesdeFin: number) =>
  horasDesdeFin >= umbral["firma_de_finalizacion_minimo_horas_despues_de_la_tarea"];

// --- Lista final del AR ----------------------------------------------------------

export const listaFinalAprueba = (r: (string | null)[]) => r.length === 5 && r.every((x) => x === "SI");

// --- Permisos: evaluación de un permiso emitido -------------------------------------

export const claveItem = (sec: SeccionPlantilla, item: ItemPlantilla) => `${sec.id}.${item.n ?? item.id}`;
export const claveSub = (sec: SeccionPlantilla, sub: ItemPlantilla) => `${sec.id}.${sub.id ?? sub.n}`;

export const escalaDe = (p: PlantillaPermiso, sec: SeccionPlantilla, item: ItemPlantilla) =>
  item.escala ?? sec.escala ?? p.escala ?? ["SI", "NO", "N/A"];

export type Problema = { clave: string; nivel: "bloquea" | "advierte"; texto: string };

const num = (s: string | undefined) => (s === undefined || s.trim() === "" ? null : Number(s.replace(",", ".")));

export const condicionIngreso = (tarea: Tarea): CondicionIngreso =>
  tarea.permisos.includes("PER-05") ? "trabajo_en_caliente" : "entrada_normal";

export function evaluarPermiso(p: PlantillaPermiso, e: PermisoEmitido, tarea: Tarea) {
  let total = 0;
  let respondidas = 0;
  const problemas: Problema[] = [];
  const exige = new Set<string>();

  const revisarItem = (sec: SeccionPlantilla, item: ItemPlantilla, clave: string) => {
    if (item.subitems?.length) {
      for (const s of item.subitems) revisarItem(sec, s, claveSub(sec, s));
    }
    if (item.tipo === "grupo" && item.subitems?.length) return;
    total++;
    const r = e.respuestas[clave];
    if (r) respondidas++;
    if (r && item.respuestas_sombreadas?.includes(r) && !e.iniciales[clave])
      problemas.push({
        clave,
        nivel: "bloquea",
        texto: `Pregunta ${item.n ?? item.id}: la respuesta ${r} está sombreada. Hay que consultarla con el coordinador, que firma con iniciales.`,
      });
    if (r === "SI" && item.si_responde_si_exige) exige.add(item.si_responde_si_exige);
    if (r === "NO" && item.si_responde_no_exige) exige.add(item.si_responde_no_exige);

    if (item.regla === "reglas.distancia_de_caida") {
      const [a, b, c, f] = ["a", "b", "c", "f"].map((k) => num(e.valores[`${clave}.${k}`]));
      if (a !== null && b !== null && c !== null && f !== null) {
        const { e: req, adecuada } = distanciaDeCaida(a, b, c, f);
        if (!adecuada)
          problemas.push({ clave, nivel: "bloquea", texto: `Distancia de caída: f = ${f} m no supera los ${req.toFixed(2)} m requeridos.` });
        if (adecuada && r === "NO")
          problemas.push({ clave, nivel: "advierte", texto: "El cálculo da adecuado pero la respuesta es NO." });
      }
    }
    if (item.regla === "reglas.viento") {
      const v = num(e.valores[`${clave}.velocidad_viento`]);
      if (v !== null) {
        const res = viento(v);
        if (res === "suspendido")
          problemas.push({ clave, nivel: "bloquea", texto: `Viento de ${v} km/h: trabajo suspendido. No se debe elevar personal en canasta.` });
        if (res === "requiere_autorizacion")
          problemas.push({ clave, nivel: "advierte", texto: `Viento de ${v} km/h: requiere evaluación de riesgos específica y autorización.` });
      }
    }
  };

  for (const sec of p.secciones) {
    if (e.noAplica[sec.id]) continue;
    for (const item of sec.items ?? []) revisarItem(sec, item, claveItem(sec, item));

    if (sec.regla === "reglas.atmosfera" && sec.tabla_referencia) {
      const cond = condicionIngreso(tarea);
      (e.tablas[sec.id] ?? []).forEach((fila, i) => {
        const l = {
          oxigeno_pct: num(fila.oxigeno_pct),
          lel_pct: num(fila.lel_pct),
          co_ppm: num(fila.co_ppm),
          h2s_ppm: num(fila.h2s_ppm),
        };
        if (Object.values(l).some((x) => x === null)) return;
        const fallas = atmosfera(sec.tabla_referencia as RefAtmosfera, l as Lectura, cond);
        if (fallas.length)
          problemas.push({
            clave: `${sec.id}.fila${i}`,
            nivel: "bloquea",
            texto: `Medición ${i + 1}: ${fallas.join(", ")} fuera de límite para ${cond.replaceAll("_", " ")}. No se ingresa.`,
          });
      });
    }
    if (sec.distancias_minimas) {
      const v = num(e.valores[`${sec.id}.voltaje`]);
      if (v !== null && !distanciaMinimaPorVoltaje(sec.distancias_minimas.tabla_referencia, v))
        problemas.push({
          clave: `${sec.id}.voltaje`,
          nivel: "advierte",
          texto: `La tabla del PER 04 no indica distancia para ${v} V. Hay que definirla con el cliente.`,
        });
    }
  }
  return { total, respondidas, problemas, exige: [...exige] };
}

// --- Permisos: firmas, estados y validez -----------------------------------------------

export const esFirmaDeCierre = (f: FirmaPlantilla) => f.momento === "cierre";

/** Quién debería firmar según el rol de la plantilla. null: cualquiera de la tarea (p. ej. persona de apoyo). */
export function firmanteEsperado(rol: string, t: Tarea): string | null {
  const r = rol.toLowerCase();
  if (r.includes("coordinador") || r.includes("emisor") || r.includes("dueno") || r.includes("dueño")) return t.coordinadorId;
  if (r.includes("responsable") || r.includes("titular") || r.includes("solicitante") || r.includes("lider") || r.includes("líder"))
    return t.liderId;
  return null;
}

export const firmasDeApertura = (p: PlantillaPermiso) =>
  p.firmas.map((f, i) => ({ f, i })).filter(({ f }) => !esFirmaDeCierre(f) && !f.por_fila && f.momento !== "extension");

export const firmasDeCierre = (p: PlantillaPermiso) => p.firmas.map((f, i) => ({ f, i })).filter(({ f }) => esFirmaDeCierre(f));

export const HORA = 3600_000;
const DIA = 24 * HORA;

/** Validez según el formulario. null: el formulario no indica validez. */
export function calcularVencimiento(plantillaId: string, desde: number, hastaManual?: string): number | null {
  if (hastaManual) {
    const t = new Date(hastaManual).getTime();
    if (!Number.isNaN(t)) return plantillaId === "PER-01" ? Math.min(t, desde + 7 * DIA) : t;
  }
  if (plantillaId === "PER-01") return desde + 7 * DIA;
  if (plantillaId === "PER-05") return desde + 12 * HORA;
  if (plantillaId === "PER-12") return desde + 12 * HORA; // "el turno": suponemos 12 h, a confirmar
  return null;
}

export const textoValidez: Record<string, string> = {
  "PER-01": "Hasta la fecha que fija el coordinador, máximo 7 días.",
  "PER-04": "Desde y hasta, con hora y fecha. Sin máximo.",
  "PER-05": "12 horas o hasta que termine la jornada.",
  "PER-12": "El turno de trabajo (el prototipo supone 12 h).",
};

export const vencido = (e: PermisoEmitido, ahora: number) =>
  (e.estado === "autorizado" || e.estado === "activo") && e.venceEn !== null && e.venceEn < ahora;

export const NOMBRE_ESTADO: Record<EstadoPermiso | "vencido", string> = {
  borrador: "Borrador",
  en_revision: "En revisión",
  autorizado: "Autorizado",
  activo: "Activo",
  cerrado: "Cerrado",
  cancelado: "Cancelado",
  vencido: "Vencido",
};

export const estadoVisible = (e: PermisoEmitido, ahora: number) => (vencido(e, ahora) ? "vencido" : e.estado);

/** Qué le falta a un permiso en borrador para pasar a revisión. */
export function faltaParaRevision(p: PlantillaPermiso, e: PermisoEmitido, t: Tarea) {
  const ev = evaluarPermiso(p, e, t);
  const falta: string[] = [];
  if (ev.respondidas < ev.total) falta.push(`Responder ${ev.total - ev.respondidas} preguntas`);
  const bloq = ev.problemas.filter((x) => x.nivel === "bloquea").length;
  if (bloq) falta.push(`Resolver ${bloq} ${bloq === 1 ? "regla que bloquea" : "reglas que bloquean"}`);
  const resp = firmasDeApertura(p).filter(({ f }) => firmanteEsperado(f.rol, t) === t.liderId && !e.firmas[`f${firmasIndex(p, f)}`]);
  if (resp.length) falta.push("Firma de la persona responsable del trabajo");
  return falta;
}

export const firmasIndex = (p: PlantillaPermiso, f: FirmaPlantilla) => p.firmas.indexOf(f);

export function faltaParaAutorizar(p: PlantillaPermiso, e: PermisoEmitido, t: Tarea) {
  return firmasDeApertura(p)
    .filter(({ f }) => firmanteEsperado(f.rol, t) === t.coordinadorId && !e.firmas[`f${firmasIndex(p, f)}`])
    .map(({ f }) => `Firma: ${f.etiqueta ?? f.rol}`);
}

export function faltaParaCerrar(p: PlantillaPermiso, e: PermisoEmitido, ahora: number) {
  const falta = firmasDeCierre(p)
    .filter(({ i }) => !e.firmas[`f${i}`])
    .map(({ f }) => `Firma de cierre: ${f.etiqueta ?? f.rol}`);
  if (p.id === "PER-05") {
    const fin = e.valores["fin_tarea"] ? new Date(e.valores["fin_tarea"]).getTime() : null;
    const umbral = p.secciones.find((s) => s.umbral)?.umbral;
    if (!fin) falta.push("Hora de fin de la tarea");
    else if (umbral && !puedeFinalizarCaliente(umbral, (ahora - fin) / HORA))
      falta.push("Esperar 2 horas desde el fin de la tarea (vigilancia)");
  }
  return falta;
}

// --- Habilitación de la tarea ---------------------------------------------------------

export const diaDe = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export const encabezadoCompleto = (t: Tarea) =>
  [t.titulo, t.area, t.gerencia, t.empresa, t.liderId, t.supervisorId].every(Boolean) && t.peligros.length > 0;

export function permisosSugeridos(t: Tarea) {
  const s = new Set<string>();
  for (const n of t.peligros) for (const p of PERMISOS_POR_PELIGRO[n] ?? []) s.add(p);
  if ([...s].some((p) => USAN_PER01.includes(p))) s.add("PER-01");
  return [...s].filter((id) => PERMISOS[id]);
}

export type Chequeo = { id: string; texto: string; ok: boolean; detalle?: string };

export function chequeosHabilitacion(
  t: Tarea,
  permisos: PermisoEmitido[],
  firmas: FirmasDelDia | undefined,
  ahora: number,
): Chequeo[] {
  const altos = t.pasos.filter((p) => esAlto(riesgoResidual(p)?.categoria)).length;
  const propios = permisos.filter((p) => p.tareaId === t.id);
  const pendientes = t.permisos.filter((id) => {
    const e = propios.find((p) => p.plantillaId === id && p.estado !== "cancelado");
    return !e || !["autorizado", "activo"].includes(e.estado) || vencido(e, ahora);
  });
  const faltanFirmas = t.participantes.filter((id) => !firmas?.participantes[id]);
  return [
    { id: "encabezado", texto: "Encabezado del análisis de riesgo completo", ok: encabezadoCompleto(t) },
    {
      id: "pasos",
      texto: "Pasos evaluados y ninguno en riesgo alto",
      ok: t.pasos.length > 0 && t.pasos.every((p) => riesgoResidual(p)) && altos === 0,
      detalle: altos ? `${altos} ${altos === 1 ? "paso queda" : "pasos quedan"} en riesgo alto: reanalizar y agregar controles.` : undefined,
    },
    {
      id: "permisos",
      texto: "Permisos autorizados y vigentes",
      ok: pendientes.length === 0,
      detalle: pendientes.length ? `Pendientes: ${pendientes.map((x) => x.replace("-", " ")).join(", ")}` : undefined,
    },
    { id: "lista", texto: "Lista final de control con cinco SÍ", ok: listaFinalAprueba(t.listaFinal) },
    {
      id: "firmas",
      texto: "Registro de firmas del día completo",
      ok: faltanFirmas.length === 0 && !!firmas?.supervisor,
      detalle:
        faltanFirmas.length || !firmas?.supervisor
          ? `Faltan ${faltanFirmas.length} participantes${firmas?.supervisor ? "" : " y el supervisor"}`
          : undefined,
    },
  ];
}

// --- Observaciones -------------------------------------------------------------------

export function estadoObservacion(o: Observacion, acciones: Accion[]) {
  if (o.corregida === "Corregida en el momento") return "cerrada";
  const propias = acciones.filter((a) => a.observacionId === o.id);
  return propias.length && propias.every((a) => a.estado === "cerrada") ? "cerrada" : "abierta";
}

const traduccion = LV.exportacion_forms.campos.find((c) => c.n === 7)?.traduccion ?? {};

export const COLUMNAS_FORMS = LV.exportacion_forms.campos.map((c) => c.forms);

export function exportarObservacion(opt: Opt, o: Observacion, inspector: Persona | undefined, empresa: string) {
  const fila: Record<string, string> = {
    Fecha: opt.fecha,
    Empresa: empresa || "Alumbrera",
    "Observador (DNI o legajo)": inspector?.legajo ?? "",
    "Espontánea o de liderazgo visible": "Liderazgo visible",
    "Tipo de liderazgo visible": "OPT",
    "PPM del que proviene": o.peligro,
    "Tipo de observación": traduccion[o.clasificacion] ?? o.clasificacion,
    "Área y superintendencia observada": opt.areaObservada,
    "Descripción de la observación": o.descripcion,
    "Factores contribuyentes": o.factores,
    "Corregida en el momento o requiere otra acción": o.corregida,
    "Área del observador y a quién reporta": inspector ? `${inspector.area} / ${inspector.reportaA}` : "",
    "Abierta o cerrada": estadoObservacion(o, opt.acciones),
  };
  return COLUMNAS_FORMS.map((c) => fila[c] ?? "");
}

export const aCsv = (filas: string[][]) =>
  filas.map((f) => f.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(";")).join("\r\n");
