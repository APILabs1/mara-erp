import { describe, expect, it } from "vitest";
import { PERMISOS } from "./plantillas";
import {
  atmosfera,
  calcularVencimiento,
  distanciaDeCaida,
  distanciaMinimaPorVoltaje,
  evaluar,
  evaluarPermiso,
  listaFinalAprueba,
  permisosSugeridos,
  puedeFinalizarCaliente,
  viento,
} from "./reglas";
import type { FilaVoltaje, PermisoEmitido, Tarea } from "./tipos";

// Mismos casos que 03-dominio/plantillas/validar.py.

describe("matriz", () => {
  it("toma el valor de la celda, no P por C", () => {
    expect(evaluar({ P: "C", C: 4 })).toEqual({ valor: 18, categoria: "A" });
    expect(evaluar({ P: "A", C: 5 })).toEqual({ valor: 25, categoria: "MA" });
    expect(evaluar({ P: "E", C: 1 })).toEqual({ valor: 1, categoria: "B" });
    expect(evaluar({ P: null, C: 3 })).toBeNull();
  });
});

describe("PER 11", () => {
  it("distancia de caída: f tiene que ser mayor que e", () => {
    expect(distanciaDeCaida(1.5, 1.2, 1.8, 6)).toEqual({ e: 5.5, adecuada: true });
    expect(distanciaDeCaida(1.5, 1.2, 1.8, 5.5).adecuada).toBe(false);
  });
  it.each([
    [0, "permitido"],
    [20, "permitido"],
    [21, "requiere_autorizacion"],
    [39, "requiere_autorizacion"],
    [40, "suspendido"],
  ])("viento %i km/h → %s", (kmh, esperado) => expect(viento(kmh)).toBe(esperado));
});

describe("PER 04", () => {
  const tabla = (PERMISOS["PER-04"].secciones[0].distancias_minimas!.tabla_referencia) as FilaVoltaje[];
  it.each([
    [1000, { personas: 1200, maquinas: 3000 }],
    [11000, { personas: 1200, maquinas: 3000 }],
    [33000, { personas: 1500, maquinas: 3000 }],
    [66001, { personas: 6000, maquinas: 6000 }],
    [500, null],
    [13200, null],
  ])("%i V", (v, esperado) => expect(distanciaMinimaPorVoltaje(tabla, v)).toEqual(esperado));
});

describe("PER 06", () => {
  const ref = PERMISOS["PER-06"].secciones[4].tabla_referencia as Parameters<typeof atmosfera>[0];
  const ok = { oxigeno_pct: 20.9, lel_pct: 0, co_ppm: 5, h2s_ppm: 0 };
  it("aire normal habilita trabajo en caliente", () => expect(atmosfera(ref, ok, "trabajo_en_caliente")).toEqual([]));
  it("LEL 3 % no habilita caliente pero sí entrada normal", () => {
    expect(atmosfera(ref, { ...ok, lel_pct: 3 }, "trabajo_en_caliente")).toEqual(["LEL"]);
    expect(atmosfera(ref, { ...ok, lel_pct: 3 }, "entrada_normal")).toEqual([]);
  });
  it("bordes", () => {
    expect(atmosfera(ref, { ...ok, oxigeno_pct: 19.4 }, "entrada_normal")).toEqual(["oxígeno"]);
    expect(atmosfera(ref, { ...ok, co_ppm: 30 }, "entrada_normal")).toEqual(["CO"]);
    expect(atmosfera(ref, { ...ok, h2s_ppm: 10 }, "entrada_normal")).toEqual(["H2S"]);
  });
});

describe("PER 05", () => {
  const umbral = PERMISOS["PER-05"].secciones.find((s) => s.umbral)!.umbral!;
  it("la finalización se firma a partir de las 2 h", () => {
    expect(puedeFinalizarCaliente(umbral, 1.5)).toBe(false);
    expect(puedeFinalizarCaliente(umbral, 2)).toBe(true);
  });
});

describe("validez", () => {
  it("PER 01 no pasa de 7 días aunque el coordinador ponga más", () => {
    const desde = Date.UTC(2026, 11, 2);
    expect(calcularVencimiento("PER-01", desde, "2026-12-20")).toBe(desde + 7 * 86400_000);
  });
  it("PER 05 vence a las 12 h y PER 11 no tiene validez escrita", () => {
    expect(calcularVencimiento("PER-05", 0)).toBe(12 * 3600_000);
    expect(calcularVencimiento("PER-11", 0)).toBeNull();
  });
});

describe("AR", () => {
  it("lista final: un NO bloquea", () => {
    expect(listaFinalAprueba(["SI", "SI", "SI", "SI", "SI"])).toBe(true);
    expect(listaFinalAprueba(["SI", "SI", "NO", "SI", "SI"])).toBe(false);
  });
});

const tareaBase = (o: Partial<Tarea> = {}): Tarea => ({
  id: "t",
  titulo: "x",
  area: "a",
  gerencia: "g",
  empresa: "e",
  ubicacion: "u",
  origen: "GCOM",
  fecha: "2026-12-02",
  liderId: "l",
  supervisorId: "s",
  coordinadorId: "c",
  optAsignadaA: null,
  participantes: [],
  habilitacionesRequeridas: [],
  pets: [],
  epp: [],
  peligros: [],
  pasos: [],
  listaFinal: [null, null, null, null, null],
  permisos: [],
  iniciada: false,
  cerrada: false,
  ...o,
});

const emitido = (plantillaId: string, o: Partial<PermisoEmitido> = {}): PermisoEmitido => ({
  id: "p",
  tareaId: "t",
  plantillaId,
  estado: "borrador",
  respuestas: {},
  valores: {},
  noAplica: {},
  tablas: {},
  firmas: {},
  iniciales: {},
  venceEn: null,
  historial: [],
  ...o,
});

describe("permisos sugeridos", () => {
  it("altura sugiere PER 11; espacio confinado suma el PER 01", () => {
    expect(permisosSugeridos(tareaBase({ peligros: [2] }))).toEqual(["PER-11"]);
    expect(permisosSugeridos(tareaBase({ peligros: [3] }))).toEqual(["PER-06", "PER-01"]);
  });
});

describe("evaluación de un permiso", () => {
  it("PER 11: 22 preguntas más las 5 subpreguntas de la 11", () => {
    const ev = evaluarPermiso(PERMISOS["PER-11"], emitido("PER-11"), tareaBase());
    expect(ev.total).toBe(26);
  });
  it("PER 11: viento de 45 km/h bloquea y la pregunta 22 en SÍ exige PER 04", () => {
    const ev = evaluarPermiso(
      PERMISOS["PER-11"],
      emitido("PER-11", { valores: { "s1b.17.velocidad_viento": "45" }, respuestas: { "s1b.22": "SI" } }),
      tareaBase(),
    );
    expect(ev.problemas.some((p) => p.nivel === "bloquea" && p.texto.includes("suspendido"))).toBe(true);
    expect(ev.exige).toEqual(["PER-04"]);
  });
  it("PER 04: una respuesta sombreada bloquea hasta que el coordinador pone iniciales", () => {
    const sin = evaluarPermiso(PERMISOS["PER-04"], emitido("PER-04", { respuestas: { "s2.1": "NO" } }), tareaBase());
    expect(sin.problemas.filter((p) => p.nivel === "bloquea")).toHaveLength(1);
    const con = evaluarPermiso(
      PERMISOS["PER-04"],
      emitido("PER-04", { respuestas: { "s2.1": "NO" }, iniciales: { "s2.1": { personaId: "c", en: 0 } } }),
      tareaBase(),
    );
    expect(con.problemas.filter((p) => p.nivel === "bloquea")).toHaveLength(0);
  });
  it("PER 06: una medición con LEL 3 % bloquea si la tarea también tiene trabajo en caliente", () => {
    const fila = { oxigeno_pct: "20.9", lel_pct: "3", co_ppm: "5", h2s_ppm: "0" };
    const e = emitido("PER-06", { tablas: { s4: [fila] } });
    expect(evaluarPermiso(PERMISOS["PER-06"], e, tareaBase()).problemas).toHaveLength(0);
    expect(
      evaluarPermiso(PERMISOS["PER-06"], e, tareaBase({ permisos: ["PER-05", "PER-06"] })).problemas.filter((p) => p.nivel === "bloquea"),
    ).toHaveLength(1);
  });
});
