// Datos de ejemplo. Personas y tareas inventadas para probar el flujo; no son datos de MARA.
import type { Paso, Persona, Tarea } from "@/dominio/tipos";

export const PERSONAS: Persona[] = [
  { id: "p-lider", nombre: "Martín Sosa", legajo: "C-2041", empresa: "Montajes del Norte (contratista)", area: "Mantenimiento eléctrico", reportaA: "Diego Herrera", roles: ["lider"], habilitaciones: ["Operación de hidrogrúa", "Conducción en el área", "Trabajo en altura"] },
  { id: "p-coord", nombre: "Laura Gómez", legajo: "M-1187", empresa: "Minera Alumbrera", area: "Seguridad – Mineraloducto", reportaA: "Sofía Díaz", roles: ["coordinador"], habilitaciones: ["Conducción en el área"] },
  { id: "p-sup", nombre: "Diego Herrera", legajo: "M-0932", empresa: "Minera Alumbrera", area: "Operaciones – Mineraloducto", reportaA: "Sofía Díaz", roles: ["supervisor"], habilitaciones: ["Conducción en el área"] },
  { id: "p-mm", nombre: "Sofía Díaz", legajo: "M-0410", empresa: "Minera Alumbrera", area: "Superintendencia Mineraloducto", reportaA: "Gerencia de Operaciones", roles: ["mando_medio", "supervisor"], habilitaciones: ["Conducción en el área"] },
  { id: "p-op1", nombre: "Carlos Ríos", legajo: "C-2077", empresa: "Montajes del Norte (contratista)", area: "Mantenimiento eléctrico", reportaA: "Martín Sosa", roles: ["participante"], habilitaciones: ["Trabajo en altura", "Conducción en el área"] },
  { id: "p-op2", nombre: "Ana Vera", legajo: "C-2090", empresa: "Montajes del Norte (contratista)", area: "Mantenimiento eléctrico", reportaA: "Martín Sosa", roles: ["participante"], habilitaciones: ["Trabajo en altura"] },
  { id: "p-op3", nombre: "Pedro Luna", legajo: "M-1502", empresa: "Minera Alumbrera", area: "Operaciones – Mineraloducto", reportaA: "Diego Herrera", roles: ["participante"], habilitaciones: ["Espacios confinados", "Conducción en el área"] },
  { id: "p-op4", nombre: "Lucía Paz", legajo: "M-1533", empresa: "Minera Alumbrera", area: "Operaciones – Mineraloducto", reportaA: "Diego Herrera", roles: ["participante"], habilitaciones: ["Espacios confinados", "Soldadura"] },
];

const vacio = { P: null, C: null } as const;
const paso = (id: string, descripcion: string, riesgos: string, sin: Paso["sin"], controles: string, con: Paso["con"], acciones = "", adicional: Paso["adicional"] = vacio): Paso => ({
  id, descripcion, riesgos, sin, controlesExistentes: controles, con, accionesRequeridas: acciones, adicional,
});

const base = {
  gerencia: "Gerencia de Operaciones",
  coordinadorId: "p-coord",
  supervisorId: "p-sup",
  listaFinal: [null, null, null, null, null],
  iniciada: false,
  cerrada: false,
} as const;

export const tareasIniciales = (fecha: string): Tarea[] => [
  {
    ...base,
    listaFinal: [...base.listaFinal],
    id: "t-bc2",
    titulo: "Cambio de luminaria en la BC2",
    area: "Planta – BC2",
    empresa: "Montajes del Norte (contratista)",
    ubicacion: "Cinta BC2, tramo sobre pista",
    origen: "GCOM",
    fecha,
    liderId: "p-lider",
    optAsignadaA: "p-mm",
    participantes: ["p-lider", "p-op1", "p-op2"],
    habilitacionesRequeridas: ["Operación de hidrogrúa", "Conducción en el área", "Trabajo en altura"],
    pets: ["Conducción por pista", "Operación de equipo de izaje"],
    epp: ["Arnés con doble cola de amarre", "Protector auditivo"],
    peligros: [2, 4, 5, 8],
    pasos: [
      paso("s1", "Traslado de la hidrogrúa por pista hasta la BC2", "Choque o vuelco con equipos móviles", { P: "C", C: 4 }, "PETS de conducción por pista, radio canal 3", { P: "D", C: 4 }),
      paso("s2", "Posicionamiento y estabilización de la hidrogrúa", "Falla del terreno, vuelco del equipo", { P: "C", C: 4 }, "Inspección del suelo, estabilizadores con placas", { P: "D", C: 3 }),
      paso("s3", "Elevación del personal en canasta y cambio de la luminaria", "Caída de altura, caída de objetos", { P: "B", C: 4 }, "Arnés con doble cola, zona de exclusión", { P: "C", C: 4 }, "Medir viento con anemómetro antes de elevar; bolsa porta herramientas", { P: "D", C: 4 }),
    ],
    permisos: ["PER-11"],
  },
  {
    ...base,
    listaFinal: [...base.listaFinal],
    id: "t-tanque",
    titulo: "Limpieza interior del tanque de la estación de bombeo 2",
    area: "Mineraloducto – EB2",
    empresa: "Minera Alumbrera",
    ubicacion: "Estación de bombeo 2, tanque de agua de proceso",
    origen: "Planificación",
    fecha,
    liderId: "p-op3",
    optAsignadaA: null,
    participantes: ["p-op3", "p-op4"],
    habilitacionesRequeridas: ["Espacios confinados"],
    pets: [],
    epp: ["Equipo de respiración autónomo", "Detector multigás personal"],
    peligros: [1, 3],
    pasos: [],
    permisos: [],
  },
  {
    ...base,
    listaFinal: [...base.listaFinal],
    id: "t-soldadura",
    titulo: "Soldadura de soporte de cañería, km 42",
    area: "Mineraloducto – km 42",
    empresa: "Minera Alumbrera",
    ubicacion: "Traza del mineraloducto, km 42",
    origen: "Espontánea",
    fecha,
    liderId: "p-op4",
    optAsignadaA: "p-sup",
    participantes: ["p-op4", "p-op3"],
    habilitacionesRequeridas: ["Soldadura"],
    pets: [],
    epp: ["Careta de soldar", "Guantes de soldador"],
    peligros: [9],
    pasos: [
      paso("s1", "Preparación del área y retiro de combustibles en 15 m", "Incendio por material combustible", { P: "C", C: 3 }, "Inspección previa, extintor ABC 10 kg", { P: "D", C: 3 }),
    ],
    permisos: ["PER-05"],
  },
];
