// Estado del prototipo. Vive solo en el navegador de quien lo usa (localStorage):
// no hay servidor, como se acordó el 1/12 para la etapa de prueba.
import { createContext, use, useCallback, useEffect, useMemo, useState } from "react";
import { diaDe } from "@/dominio/reglas";
import type { FirmasDelDia, Opt, PermisoEmitido, Persona, Tarea } from "@/dominio/tipos";
import { PERSONAS, tareasIniciales } from "./semilla";

const CLAVE = "mara-prototipo-v1";
const DIA = 86400_000;

export type Estado = {
  version: 1;
  /** Desplazamiento del reloj, para simular el día siguiente. */
  desfase: number;
  personas: Persona[];
  tareas: Tarea[];
  permisos: PermisoEmitido[];
  firmas: FirmasDelDia[];
  opts: Opt[];
};

const inicial = (): Estado => ({
  version: 1,
  desfase: 0,
  personas: PERSONAS,
  tareas: tareasIniciales(diaDe(Date.now())),
  permisos: [],
  firmas: [],
  opts: [],
});

const leer = (): Estado => {
  try {
    const s = localStorage.getItem(CLAVE);
    if (s) {
      const e = JSON.parse(s) as Estado;
      if (e.version === 1) return e;
    }
  } catch {
    // sin almacenamiento: se arranca con los datos de ejemplo
  }
  return inicial();
};

type Ctx = {
  estado: Estado;
  ahora: () => number;
  cambiar: (fn: (borrador: Estado) => void) => void;
  reiniciar: () => void;
  pasarDia: () => void;
  persona: (id: string | null | undefined) => Persona | undefined;
};

const DatosContext = createContext<Ctx | null>(null);

export const useDatos = () => {
  const c = use(DatosContext);
  if (!c) throw new Error("useDatos fuera de DatosProvider");
  return c;
};

export const nuevoId = (prefijo: string) => `${prefijo}-${Math.random().toString(36).slice(2, 9)}`;

export function DatosProvider({ children }: { children: React.ReactNode }) {
  const [estado, setEstado] = useState<Estado>(leer);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch {
      // modo privado o almacenamiento lleno: el prototipo sigue funcionando en memoria
    }
  }, [estado]);

  const cambiar = useCallback((fn: (b: Estado) => void) => {
    setEstado((prev) => {
      const b = structuredClone(prev);
      fn(b);
      return b;
    });
  }, []);

  const valor = useMemo<Ctx>(
    () => ({
      estado,
      ahora: () => Date.now() + estado.desfase,
      cambiar,
      reiniciar: () => setEstado(inicial()),
      // La tarea sigue: el AR se reutiliza y las firmas del día nuevo empiezan vacías.
      pasarDia: () => cambiar((b) => void (b.desfase += DIA)),
      persona: (id) => estado.personas.find((p) => p.id === id),
    }),
    [estado, cambiar],
  );

  return <DatosContext value={valor}>{children}</DatosContext>;
}
