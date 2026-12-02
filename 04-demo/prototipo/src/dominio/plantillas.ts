// Carga las plantillas de 03-dominio/plantillas. Son la única fuente del contenido:
// si se corrige una pregunta allá, el prototipo cambia sin tocar código.
import ar from "@plantillas/analisis-de-riesgo.json";
import guia from "@plantillas/guia-ppm.json";
import lv from "@plantillas/liderazgo-visible-comun.json";
import opt from "@plantillas/opt.json";
import per01 from "@plantillas/per-01-autorizacion-de-trabajo.json";
import per02 from "@plantillas/per-02-aislamiento-grupal.json";
import per03 from "@plantillas/per-03-elevacion-compleja.json";
import per04 from "@plantillas/per-04-fuentes-de-alimentacion.json";
import per05 from "@plantillas/per-05-trabajo-en-caliente.json";
import per06 from "@plantillas/per-06-espacios-confinados.json";
import per11 from "@plantillas/per-011-trabajo-en-altura.json";
import per12 from "@plantillas/per-12-excavacion.json";
import per13 from "@plantillas/per-13-acceso-alto-voltaje.json";
import per14 from "@plantillas/per-14-deterioro-sistemas-criticos.json";
import type { Categoria, PlantillaPermiso } from "./tipos";

export const AR = ar as unknown as {
  peligros_mortales: { n: number; nombre: string; ppm: string | null }[];
  matriz: {
    probabilidad: { letra: string; nombre: string; descripcion: string }[];
    consecuencia: { valor: number; nombre: string; descripcion: string }[];
    celdas: Record<string, { valor: number; categoria: Categoria }>;
  };
  lista_de_control_final: { preguntas: string[]; texto_si: string; texto_no: string };
  permisos_catalogo: { codigo: string; nombre: string; recibido: boolean }[];
  registro_de_firmas: { declaracion_al_firmar: string };
};

export const GUIA = guia as unknown as {
  fuente: { version: string; vigencia: string };
  riesgos: { id: string; nombre: string; tipo: string; controles: { codigo: string; descripcion: string }[] }[];
};

export const LV = lv as unknown as {
  metodo_gestion_riesgos: { etiqueta: string; opciones: string[] };
  peligros: { etiqueta: string; lista: { n: number; nombre: string; clase: string; guia_mara: string | null }[] };
  clasificacion: { opciones: string[] };
  exportacion_forms: {
    nota: string;
    campos: { n: number; forms: string; traduccion?: Record<string, string> }[];
  };
};

export const OPT = opt as unknown as {
  fuente: { codigo: string; version: string };
  encabezado: { id: string; etiqueta: string; origen: string }[];
  verificacion: { id: string; etiqueta: string }[];
};

const lista = [per01, per02, per03, per04, per05, per06, per11, per12, per13, per14] as unknown as PlantillaPermiso[];

export const PERMISOS: Record<string, PlantillaPermiso> = Object.fromEntries(lista.map((p) => [p.id, p]));

export const nombrePermiso = (id: string) => {
  const p = PERMISOS[id];
  return p ? `${id.replace("-", " ")} ${p.nombre.replace(/^permiso (de |para )?/i, "")}` : id;
};

// Sugerencia de permisos según los peligros mortales marcados en el AR.
// Es nuestra lectura de los criterios de cada permiso: el cliente no la validó.
export const PERMISOS_POR_PELIGRO: Record<number, string[]> = {
  1: ["PER-02"],
  2: ["PER-11"],
  3: ["PER-06"],
  6: ["PER-04", "PER-13"],
  8: ["PER-03"],
  9: ["PER-05"],
};

// Permisos que, según su propio formulario, se usan junto con el PER 01.
export const USAN_PER01 = ["PER-03", "PER-06", "PER-14", "PER-02"];

// Peligro del AR (1 a 11) → riesgo de la guía con sus controles críticos.
export const riesgoGuiaDePeligro = (n: number) => GUIA.riesgos.find((r) => r.id === `PPM-${String(n).padStart(2, "0")}`);
