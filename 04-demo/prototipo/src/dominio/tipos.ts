// Tipos del prototipo. Las plantillas se tipan solo en lo que el prototipo usa:
// el resto de sus claves se conserva y se ignora.

export type Respuesta = "SI" | "NO" | "N/A";
export type Letra = "A" | "B" | "C" | "D" | "E";
export type Categoria = "B" | "M" | "A" | "MA";

export type Rol = "lider" | "coordinador" | "supervisor" | "participante" | "mando_medio";

export type Persona = {
  id: string;
  nombre: string;
  legajo: string;
  empresa: string;
  area: string;
  reportaA: string;
  roles: Rol[];
  habilitaciones: string[];
};

// --- Plantillas (03-dominio/plantillas) ---

export type CampoRegistro = {
  id: string;
  etiqueta?: string;
  tipo?: string;
  unidad?: string;
  opciones?: (string | { id: string; etiqueta: string })[];
};

export type ItemPlantilla = {
  n?: number;
  id?: string;
  texto: string;
  nota?: string;
  tipo: string;
  escala?: string[];
  registro?: CampoRegistro[];
  subitems?: ItemPlantilla[];
  respuestas_sombreadas?: string[];
  si_responde_si_exige?: string;
  si_responde_no_exige?: string;
  regla?: string;
  entradas?: { id: string; etiqueta: string; unidad?: string; valor_fijo?: number }[];
  tabla_referencia?: { desde_kmh: number; hasta_kmh: number | null; accion: string; resultado: string }[];
};

export type ColumnaTabla = string | { id?: string; etiqueta?: string; tipo?: string };

/** Las plantillas guardan algunos textos como cadena, lista u objeto. Se muestran con <Texto>. */
export type Textual = unknown;

export type SeccionPlantilla = {
  id: string;
  titulo: string;
  subtitulo?: Textual;
  texto?: Textual;
  nota?: Textual;
  declaracion?: Textual;
  completa?: Textual;
  aplica_si?: Textual;
  escala?: string[];
  momento?: string;
  items?: ItemPlantilla[];
  registro?: CampoRegistro[] | unknown;
  tabla?: { columnas: ColumnaTabla[]; filas_en_papel?: number | null; filas_fijas?: unknown[] };
  regla?: string;
  tabla_referencia?: unknown;
  umbral?: Record<string, number>;
  distancias_minimas?: { tabla_referencia: FilaVoltaje[]; texto?: string };
};

export type FirmaPlantilla = {
  seccion: string;
  rol: string;
  etiqueta?: string;
  titulo?: string;
  campos: string[];
  momento?: string;
  por_fila?: boolean;
  opcional?: boolean;
};

export type PlantillaPermiso = {
  id: string;
  nombre: string;
  ppm_asociado: string | null;
  fuente: { archivo?: string; version?: string | null; vigencia?: string | null };
  transcripcion: { estado: string; notas: string[] };
  criterio_aplicacion?: Textual;
  encabezado: CampoRegistro[];
  escala: string[] | null;
  secciones: SeccionPlantilla[];
  firmas: FirmaPlantilla[];
  validez: unknown;
  cierre: unknown;
};

export type FilaVoltaje = {
  voltaje_texto: string;
  desde_v?: number;
  hasta_v?: number;
  valores_v?: number[];
  mayor_que_v?: number;
  personas_mm: number;
  maquinas_mm: number;
};

// --- Datos del prototipo ---

export type Evaluacion = { P: Letra | null; C: number | null };

export type Paso = {
  id: string;
  descripcion: string;
  riesgos: string;
  sin: Evaluacion;
  controlesExistentes: string;
  con: Evaluacion;
  accionesRequeridas: string;
  adicional: Evaluacion;
};

export type Tarea = {
  id: string;
  titulo: string;
  area: string;
  gerencia: string;
  empresa: string;
  ubicacion: string;
  origen: "GCOM" | "Planificación" | "Espontánea";
  fecha: string;
  liderId: string;
  supervisorId: string;
  coordinadorId: string;
  optAsignadaA: string | null;
  participantes: string[];
  habilitacionesRequeridas: string[];
  pets: string[];
  epp: string[];
  peligros: number[];
  pasos: Paso[];
  listaFinal: (Respuesta | null)[];
  permisos: string[];
  iniciada: boolean;
  cerrada: boolean;
};

export type EstadoPermiso =
  | "borrador"
  | "en_revision"
  | "autorizado"
  | "activo"
  | "cerrado"
  | "cancelado";

export type RegistroFirma = { personaId: string; en: number };

export type PermisoEmitido = {
  id: string;
  tareaId: string;
  plantillaId: string;
  estado: EstadoPermiso;
  respuestas: Record<string, Respuesta>;
  valores: Record<string, string>;
  noAplica: Record<string, boolean>;
  tablas: Record<string, Record<string, string>[]>;
  firmas: Record<string, RegistroFirma>;
  iniciales: Record<string, RegistroFirma>;
  venceEn: number | null;
  historial: { estado: EstadoPermiso; en: number; personaId: string; nota?: string }[];
};

export type FirmasDelDia = {
  tareaId: string;
  dia: string;
  participantes: Record<string, number>;
  supervisor: (RegistroFirma & { observaciones: string }) | null;
};

export type Clasificacion =
  | "Comportamientos seguros"
  | "Comportamientos inseguros"
  | "Condición segura"
  | "Condición insegura";

export type Observacion = {
  id: string;
  clasificacion: Clasificacion;
  peligro: string;
  descripcion: string;
  accionesInmediatas: string;
  factores: string;
  corregida: "Corregida en el momento" | "Requiere otra acción";
  evidencia: string[];
};

export type Accion = {
  id: string;
  observacionId: string;
  accionRequerida: string;
  asignadaA: string;
  vencimiento: string;
  aprobada: "SI" | "NO" | null;
  apruebaId: string;
  estado: "abierta" | "cerrada";
  ot: string;
};

export type Opt = {
  id: string;
  tareaId: string;
  inspectorId: string;
  fecha: string;
  hora: string;
  areaObservada: string;
  metodos: string[];
  peligros: string[];
  norma: string;
  controles: Record<string, "cumple" | "no_cumple" | "na">;
  conforme: "SI" | "NO" | null;
  observaciones: Observacion[];
  acciones: Accion[];
  registrada: boolean;
};
