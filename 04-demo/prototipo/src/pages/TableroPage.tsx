import { Link } from "react-router";
import { ArrowRightIcon, CheckIcon, CircleIcon } from "lucide-react";
import { useDatos } from "@/datos/store";
import { useSession } from "@/context/SessionContext";
import { chequeosHabilitacion, diaDe, estadoObservacion, estadoVisible, NOMBRE_ESTADO, vencido, HORA } from "@/dominio/reglas";
import { nombrePermiso } from "@/dominio/plantillas";
import { Insignia, type Tono } from "@/components/mara/ui";
import type { EstadoPermiso, Tarea } from "@/dominio/tipos";

export const TONO_ESTADO: Record<EstadoPermiso | "vencido", Tono> = {
  borrador: "neutro",
  en_revision: "ambar",
  autorizado: "azul",
  activo: "verde",
  cerrado: "neutro",
  cancelado: "neutro",
  vencido: "rojo",
};

function useTareaResumen(t: Tarea) {
  const { estado, ahora } = useDatos();
  const firmas = estado.firmas.find((f) => f.tareaId === t.id && f.dia === diaDe(ahora()));
  const checks = chequeosHabilitacion(t, estado.permisos, firmas, ahora());
  return { checks, habilitada: checks.every((c) => c.ok), firmas };
}

function FilaTarea({ t }: { t: Tarea }) {
  const { estado, ahora, persona } = useDatos();
  const { checks, habilitada } = useTareaResumen(t);
  const permisos = estado.permisos.filter((p) => p.tareaId === t.id && p.estado !== "cancelado");
  const opt = estado.opts.find((o) => o.tareaId === t.id);
  const estadoTarea = t.cerrada ? "Cerrada" : t.iniciada && habilitada ? "En ejecución" : habilitada ? "Habilitada hoy" : "En preparación";
  const tono: Tono = t.cerrada ? "neutro" : habilitada ? "verde" : "ambar";
  return (
    <li className="rounded-xl border bg-card">
      <Link to={`/tareas/${t.id}`} className="block rounded-xl p-4 hover:bg-accent/50 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-base font-semibold md:text-lg">{t.titulo}</h2>
            <p className="text-sm text-muted-foreground">
              {t.area} · Líder: {persona(t.liderId)?.nombre} · Origen: {t.origen}
            </p>
          </div>
          <Insignia tono={tono}>{estadoTarea}</Insignia>
        </div>
        <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
          {checks.map((c) => (
            <li key={c.id} className="flex items-start gap-1.5 text-sm">
              {c.ok ? (
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-label="Cumplido" />
              ) : (
                <CircleIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-label="Pendiente" />
              )}
              <span className={c.ok ? "" : "text-muted-foreground"}>{c.texto}</span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {t.permisos.length === 0 && <span className="text-sm text-muted-foreground">Sin permisos requeridos todavía</span>}
          {t.permisos.map((id) => {
            const e = permisos.find((p) => p.plantillaId === id);
            const ev = e ? estadoVisible(e, ahora()) : null;
            return (
              <Insignia key={id} tono={ev ? TONO_ESTADO[ev] : "neutro"}>
                {nombrePermiso(id)}: {ev ? NOMBRE_ESTADO[ev] : "sin iniciar"}
              </Insignia>
            );
          })}
          {t.optAsignadaA && (
            <Insignia tono={opt?.registrada ? "verde" : "neutro"}>
              OPT: {opt?.registrada ? "registrada" : `asignada a ${persona(t.optAsignadaA)?.nombre}`}
            </Insignia>
          )}
          <ArrowRightIcon className="ml-auto size-4 text-muted-foreground" aria-hidden="true" />
        </div>
      </Link>
    </li>
  );
}

export default function TableroPage() {
  const { estado, ahora, persona } = useDatos();
  const { personaId } = useSession();
  const yo = persona(personaId);
  const hoy = diaDe(ahora());
  const t0 = ahora();

  const activos = estado.permisos.filter((p) => p.estado === "activo" && !vencido(p, t0)).length;
  const porVencer = estado.permisos.filter((p) => p.estado === "activo" && p.venceEn && !vencido(p, t0) && p.venceEn - t0 < 4 * HORA).length;
  const vencidos = estado.permisos.filter((p) => vencido(p, t0)).length;
  const obsAbiertas = estado.opts.flatMap((o) => o.observaciones.filter((x) => estadoObservacion(x, o.acciones) === "abierta")).length;
  const accVencidas = estado.opts.flatMap((o) => o.acciones).filter((a) => a.estado === "abierta" && a.vencimiento && a.vencimiento < hoy).length;

  // Lo que le toca a la persona activa
  const pendientes: { texto: string; a: string }[] = [];
  for (const t of estado.tareas.filter((x) => !x.cerrada)) {
    const firmas = estado.firmas.find((f) => f.tareaId === t.id && f.dia === hoy);
    if (t.participantes.includes(personaId ?? "") && !firmas?.participantes[personaId ?? ""])
      pendientes.push({ texto: `Firmar el registro del día: ${t.titulo}`, a: `/tareas/${t.id}?paso=firmas` });
    if (t.supervisorId === personaId && !firmas?.supervisor)
      pendientes.push({ texto: `Firma de supervisor del día: ${t.titulo}`, a: `/tareas/${t.id}?paso=firmas` });
    if (t.coordinadorId === personaId)
      for (const p of estado.permisos.filter((x) => x.tareaId === t.id && x.estado === "en_revision"))
        pendientes.push({ texto: `Autorizar ${nombrePermiso(p.plantillaId)}: ${t.titulo}`, a: `/tareas/${t.id}/permisos/${p.id}` });
    if (t.optAsignadaA === personaId && !estado.opts.find((o) => o.tareaId === t.id)?.registrada)
      pendientes.push({ texto: `Hacer la OPT: ${t.titulo}`, a: `/tareas/${t.id}/opt` });
  }
  for (const a of estado.opts.flatMap((o) => o.acciones))
    if (a.asignadaA === personaId && a.estado === "abierta") pendientes.push({ texto: `Acción asignada: ${a.accionRequerida}`, a: "/observaciones" });

  const cifras = [
    { n: estado.tareas.filter((t) => !t.cerrada).length, t: "tareas críticas abiertas" },
    { n: activos, t: "permisos activos" },
    { n: porVencer + vencidos, t: "permisos vencidos o por vencer", alerta: vencidos > 0 },
    { n: obsAbiertas, t: "observaciones abiertas" },
    { n: accVencidas, t: "acciones vencidas", alerta: accVencidas > 0 },
  ];

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Tareas críticas del día</h1>
        <p className="text-sm text-muted-foreground">Definidas en la GCOM o la planificación. Cada tarea arranca con su análisis de riesgo.</p>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cifras.map((c) => (
          <div key={c.t} className="rounded-xl border bg-card px-4 py-3">
            <dd className={`text-3xl font-semibold tabular-nums ${c.alerta ? "text-red-600" : ""}`}>{c.n}</dd>
            <dt className="text-sm text-muted-foreground">{c.t}</dt>
          </div>
        ))}
      </dl>

      <section className="rounded-xl border bg-card p-4 md:p-5">
        <h2 className="font-semibold">Pendiente para {yo?.nombre}</h2>
        {pendientes.length === 0 ? (
          <p className="mt-1 text-sm text-muted-foreground">Nada pendiente. Cambiá de persona arriba para ver lo que le toca a cada rol.</p>
        ) : (
          <ul className="mt-2 divide-y">
            {pendientes.map((p) => (
              <li key={p.texto}>
                <Link to={p.a} className="flex items-center justify-between gap-2 py-2 text-sm hover:underline">
                  {p.texto}
                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ul className="grid gap-4">
        {estado.tareas.map((t) => (
          <FilaTarea key={t.id} t={t} />
        ))}
      </ul>
    </div>
  );
}
