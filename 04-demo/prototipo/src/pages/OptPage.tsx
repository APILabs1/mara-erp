import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { toast } from "sonner";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { useDatos, nuevoId } from "@/datos/store";
import { useSession } from "@/context/SessionContext";
import { GUIA, LV, OPT } from "@/dominio/plantillas";
import { diaDe, estadoObservacion } from "@/dominio/reglas";
import type { Accion, Clasificacion, Observacion, Opt, Tarea } from "@/dominio/tipos";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AreaTexto, Aviso, Escala, Insignia, Selector, Seccion } from "@/components/mara/ui";
import NotFoundPage from "./404Page";

/** Nombre en la lista de 22 peligros de Glencore para un peligro del AR (por su PPM en la guía). */
const peligroLV = (n: number) => LV.peligros.lista.find((p) => p.guia_mara?.startsWith(`PPM ${n} `))?.nombre;

const riesgoDe = (nombreLV: string) => {
  const g = LV.peligros.lista.find((p) => p.nombre === nombreLV)?.guia_mara;
  return g ? GUIA.riesgos.find((r) => r.nombre === g) : undefined;
};

export const crearOpt = (t: Tarea, inspectorId: string, ahora: number): Opt => ({
  id: nuevoId("opt"),
  tareaId: t.id,
  inspectorId,
  fecha: diaDe(ahora),
  hora: new Date(ahora).toTimeString().slice(0, 5),
  areaObservada: t.area,
  metodos: ["GCOM/Reunión Liderazgo", "Análisis de Riesgo", ...(t.permisos.length ? ["Permiso de trabajo"] : [])],
  peligros: t.peligros.map(peligroLV).filter((x): x is string => !!x),
  norma: ["Análisis de riesgo de la tarea", ...t.pets.map((p) => `PETS ${p}`), ...t.permisos.map((p) => p.replace("-", " "))].join(", "),
  controles: {},
  conforme: null,
  observaciones: [],
  acciones: [],
  registrada: false,
});

const nuevaObservacion = (o: Partial<Observacion> = {}): Observacion => ({
  id: nuevoId("obs"),
  clasificacion: "Condición insegura",
  peligro: "",
  descripcion: "",
  accionesInmediatas: "",
  factores: "",
  corregida: "Requiere otra acción",
  evidencia: [],
  ...o,
});

function Acciones({ opt, obs, editar }: { opt: Opt; obs: Observacion; editar: (fn: (o: Opt) => void) => void }) {
  const { estado } = useDatos();
  const propias = opt.acciones.filter((a) => a.observacionId === obs.id);
  const setA = (id: string, fn: (a: Accion) => void) => editar((o) => fn(o.acciones.find((a) => a.id === id)!));
  return (
    <div className="grid gap-2">
      {propias.map((a) => (
        <div key={a.id} className="grid gap-2 rounded-md border p-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="grid gap-1 sm:col-span-2">
            <Label className="text-xs" htmlFor={`${a.id}-req`}>Acción requerida</Label>
            <Input id={`${a.id}-req`} value={a.accionRequerida} onChange={(x) => setA(a.id, (y) => void (y.accionRequerida = x.target.value))} />
          </div>
          <div className="grid gap-1">
            <Label className="text-xs" htmlFor={`${a.id}-asig`}>Asignada a</Label>
            <Selector id={`${a.id}-asig`} value={a.asignadaA} onChange={(x) => setA(a.id, (y) => void (y.asignadaA = x.target.value))}>
              <option value="">—</option>
              {estado.personas.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </Selector>
          </div>
          <div className="grid gap-1">
            <Label className="text-xs" htmlFor={`${a.id}-venc`}>Vencimiento</Label>
            <Input id={`${a.id}-venc`} type="date" value={a.vencimiento} onChange={(x) => setA(a.id, (y) => void (y.vencimiento = x.target.value))} />
          </div>
          <div className="grid gap-1">
            <Label className="text-xs" htmlFor={`${a.id}-ap`}>Persona que aprueba</Label>
            <Selector id={`${a.id}-ap`} value={a.apruebaId} onChange={(x) => setA(a.id, (y) => void (y.apruebaId = x.target.value))}>
              <option value="">—</option>
              {estado.personas.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </Selector>
          </div>
          <div className="grid gap-1">
            <Label className="text-xs" htmlFor={`${a.id}-ot`}>Orden de trabajo</Label>
            <Input id={`${a.id}-ot`} placeholder="Si requiere recursos" value={a.ot} onChange={(x) => setA(a.id, (y) => void (y.ot = x.target.value))} />
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-6">
            <span className="text-xs text-muted-foreground">Acción aprobada</span>
            <Escala nombre="Acción aprobada" opciones={["SI", "NO"]} valor={a.aprobada} onChange={(v) => setA(a.id, (y) => void (y.aprobada = v as "SI" | "NO"))} />
            <Insignia tono={a.estado === "abierta" ? "ambar" : "verde"} className="ml-auto">{a.estado === "abierta" ? "Abierta" : "Cerrada"}</Insignia>
            <Button size="icon" variant="ghost" aria-label="Quitar la acción" onClick={() => editar((o) => void (o.acciones = o.acciones.filter((x) => x.id !== a.id)))}>
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      <div>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            editar((o) =>
              o.acciones.push({ id: nuevoId("acc"), observacionId: obs.id, accionRequerida: "", asignadaA: "", vencimiento: "", aprobada: null, apruebaId: "", estado: "abierta", ot: "" }),
            )
          }
        >
          <PlusIcon /> Agregar acción
        </Button>
      </div>
    </div>
  );
}

export default function OptPage() {
  const { tareaId } = useParams();
  const { estado, cambiar, ahora, persona } = useDatos();
  const { personaId } = useSession();
  const t = estado.tareas.find((x) => x.id === tareaId);
  const opt = estado.opts.find((o) => o.tareaId === tareaId);

  useEffect(() => {
    if (t && !opt) cambiar((b) => void b.opts.push(crearOpt(t, t.optAsignadaA ?? personaId ?? "", ahora())));
  }, [t, opt, cambiar, ahora, personaId]);

  if (!t) return <NotFoundPage />;
  if (!opt) return null;

  const editar = (fn: (o: Opt) => void) => cambiar((b) => fn(b.opts.find((o) => o.id === opt.id)!));
  const setObs = (id: string, fn: (o: Observacion) => void) => editar((o) => fn(o.observaciones.find((x) => x.id === id)!));
  const inspector = persona(opt.inspectorId);
  const riesgos = opt.peligros.map((n) => ({ n, r: riesgoDe(n) }));

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <div>
        <Link to={`/tareas/${t.id}?paso=verificacion`} className="text-sm text-muted-foreground hover:underline">← {t.titulo}</Link>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Observación de tareas planificadas</h1>
          <Insignia tono={opt.registrada ? "verde" : "neutro"}>{opt.registrada ? "Registrada" : "En curso"}</Insignia>
        </div>
        <p className="text-sm text-muted-foreground">
          {OPT.fuente.codigo} v{OPT.fuente.version} · Inspecciona {inspector?.nombre}
          {personaId !== opt.inspectorId && " · estás viendo la OPT de otra persona"}
        </p>
      </div>

      <Seccion titulo="Detalles" descripcion="Se completan solos desde la tarea; se pueden corregir.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="grid gap-1.5"><Label htmlFor="opt-fecha">Fecha</Label><Input id="opt-fecha" type="date" value={opt.fecha} onChange={(x) => editar((o) => void (o.fecha = x.target.value))} /></div>
          <div className="grid gap-1.5"><Label htmlFor="opt-hora">Hora</Label><Input id="opt-hora" type="time" value={opt.hora} onChange={(x) => editar((o) => void (o.hora = x.target.value))} /></div>
          <div className="grid gap-1.5"><Label>Tarea o actividad</Label><Input value={t.titulo} readOnly /></div>
          <div className="grid gap-1.5"><Label>Ubicación</Label><Input value={t.ubicacion} readOnly /></div>
          <div className="grid gap-1.5"><Label>Empresa contratada (si procede)</Label><Input value={/contratista/i.test(t.empresa) ? t.empresa : ""} readOnly /></div>
          <div className="grid gap-1.5 sm:col-span-2 lg:col-span-3">
            <Label htmlFor="opt-area">Área y superintendencia observada</Label>
            <Input id="opt-area" value={opt.areaObservada} onChange={(x) => editar((o) => void (o.areaObservada = x.target.value))} />
            <span className="text-xs text-muted-foreground">El Forms lo pide y el papel no lo tiene.</span>
          </div>
        </div>
        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-medium">{LV.metodo_gestion_riesgos.etiqueta}</legend>
          <div className="flex flex-wrap gap-2">
            {LV.metodo_gestion_riesgos.opciones.map((m) => (
              <label key={m} className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm">
                <input type="checkbox" checked={opt.metodos.includes(m)} onChange={(x) => editar((o) => void (o.metodos = x.target.checked ? [...o.metodos, m] : o.metodos.filter((y) => y !== m)))} />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-medium">{LV.peligros.etiqueta}: {opt.peligros.length ? opt.peligros.join(", ") : "ninguno"}</summary>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {LV.peligros.lista.map((p) => (
              <label key={p.n} className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm">
                <input type="checkbox" checked={opt.peligros.includes(p.nombre)} onChange={(x) => editar((o) => void (o.peligros = x.target.checked ? [...o.peligros, p.nombre] : o.peligros.filter((y) => y !== p.nombre)))} />
                {p.nombre}
              </label>
            ))}
          </div>
        </details>
      </Seccion>

      <Seccion titulo="Verificación contra lo planificado" descripcion={`Guía de riesgos ${GUIA.fuente.version}, vigencia ${GUIA.fuente.vigencia}.`}>
        <div className="grid gap-1.5">
          <Label htmlFor="opt-norma">Nombre de la norma, AR o procedimiento revisados</Label>
          <Input id="opt-norma" value={opt.norma} onChange={(x) => editar((o) => void (o.norma = x.target.value))} />
        </div>
        <h3 className="mt-5 text-sm font-medium">Controles críticos comprobados</h3>
        <p className="mb-2 text-xs text-muted-foreground">En el papel es texto libre. Acá se eligen de la guía para los peligros marcados.</p>
        <div className="grid gap-4">
          {riesgos.map(({ n, r }) =>
            r ? (
              <div key={n}>
                <p className="mb-1 text-sm font-medium">{r.nombre}</p>
                <ul className="grid gap-1.5">
                  {r.controles.map((c) => {
                    const k = `${r.id}.${c.codigo}`;
                    const v = opt.controles[k];
                    return (
                      <li key={k} className="flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-1.5">
                        <span className="text-sm"><span className="font-mono text-xs text-muted-foreground">{c.codigo}</span> {c.descripcion}</span>
                        <div className="flex items-center gap-2">
                          {v === "no_cumple" && !opt.observaciones.some((o) => o.descripcion.startsWith(`No cumple ${c.codigo}`)) && (
                            <Button size="sm" variant="outline" className="h-8" onClick={() => editar((o) => void o.observaciones.push(nuevaObservacion({ peligro: n, descripcion: `No cumple ${c.codigo} ${c.descripcion}. ` })))}>
                              Crear observación
                            </Button>
                          )}
                          <Escala
                            nombre={c.descripcion}
                            opciones={["Cumple", "No cumple", "N/A"]}
                            valor={v === "cumple" ? "Cumple" : v === "no_cumple" ? "No cumple" : v === "na" ? "N/A" : null}
                            onChange={(x) => editar((o) => void (o.controles[k] = x === "Cumple" ? "cumple" : x === "No cumple" ? "no_cumple" : "na"))}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <p key={n} className="text-sm text-muted-foreground">{n}: la guía de MARA no tiene controles críticos para este peligro.</p>
            ),
          )}
          {riesgos.length === 0 && <p className="text-sm text-muted-foreground">Marcá los peligros para ver sus controles críticos.</p>}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm">¿Se ha realizado la tarea de conformidad con la norma, el AR o el procedimiento?</span>
          <Escala nombre="Conformidad" opciones={["SI", "NO"]} valor={opt.conforme} onChange={(v) => editar((o) => void (o.conforme = v as "SI" | "NO"))} />
        </div>
      </Seccion>

      <Seccion
        titulo="Observaciones"
        descripcion="Cada desvío o acierto es una observación y sale como una fila del sistema de observaciones."
        accion={
          <Button size="sm" onClick={() => editar((o) => void o.observaciones.push(nuevaObservacion()))}>
            <PlusIcon /> Agregar observación
          </Button>
        }
      >
        {opt.observaciones.length === 0 && <p className="text-sm text-muted-foreground">Sin observaciones todavía. También se crean desde un control crítico que no cumple.</p>}
        <div className="grid gap-4">
          {opt.observaciones.map((obs, i) => {
            const est = estadoObservacion(obs, opt.acciones);
            return (
              <article key={obs.id} className="grid gap-3 rounded-lg border p-3 md:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-medium">Observación {i + 1}</h3>
                  <div className="flex items-center gap-2">
                    <Insignia tono={est === "abierta" ? "ambar" : "verde"}>{est === "abierta" ? "Abierta" : "Cerrada"}</Insignia>
                    <Button size="icon" variant="ghost" aria-label={`Quitar la observación ${i + 1}`} onClick={() => editar((o) => { o.observaciones = o.observaciones.filter((x) => x.id !== obs.id); o.acciones = o.acciones.filter((a) => a.observacionId !== obs.id); })}>
                      <Trash2Icon />
                    </Button>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="grid gap-1.5">
                    <Label htmlFor={`${obs.id}-cl`}>Clasificación</Label>
                    <Selector id={`${obs.id}-cl`} value={obs.clasificacion} onChange={(x) => setObs(obs.id, (o) => void (o.clasificacion = x.target.value as Clasificacion))}>
                      {LV.clasificacion.opciones.map((c) => <option key={c}>{c}</option>)}
                    </Selector>
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor={`${obs.id}-pe`}>PPM del que proviene</Label>
                    <Selector id={`${obs.id}-pe`} value={obs.peligro} onChange={(x) => setObs(obs.id, (o) => void (o.peligro = x.target.value))}>
                      <option value="">Ninguno</option>
                      {opt.peligros.map((p) => <option key={p}>{p}</option>)}
                    </Selector>
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor={`${obs.id}-co`}>¿Corregida en el momento?</Label>
                    <Selector id={`${obs.id}-co`} value={obs.corregida} onChange={(x) => setObs(obs.id, (o) => void (o.corregida = x.target.value as Observacion["corregida"]))}>
                      <option>Corregida en el momento</option>
                      <option>Requiere otra acción</option>
                    </Selector>
                  </div>
                  <div className="grid gap-1.5 sm:col-span-2 lg:col-span-3">
                    <Label htmlFor={`${obs.id}-de`}>Resumen de la observación</Label>
                    <AreaTexto id={`${obs.id}-de`} value={obs.descripcion} onChange={(x) => setObs(obs.id, (o) => void (o.descripcion = x.target.value))} />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor={`${obs.id}-ai`}>Acciones inmediatas realizadas</Label>
                    <AreaTexto id={`${obs.id}-ai`} value={obs.accionesInmediatas} onChange={(x) => setObs(obs.id, (o) => void (o.accionesInmediatas = x.target.value))} />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor={`${obs.id}-fa`}>Factores contribuyentes</Label>
                    <AreaTexto id={`${obs.id}-fa`} value={obs.factores} onChange={(x) => setObs(obs.id, (o) => void (o.factores = x.target.value))} />
                  </div>
                  <div className="grid content-start gap-1.5">
                    <Label htmlFor={`${obs.id}-ev`}>Evidencia (fotos o video)</Label>
                    <Input id={`${obs.id}-ev`} type="file" multiple accept="image/*,video/*" onChange={(x) => { const n = [...(x.target.files ?? [])].map((f) => f.name); setObs(obs.id, (o) => void (o.evidencia = [...o.evidencia, ...n])); }} />
                    {obs.evidencia.length > 0 && <span className="text-xs text-muted-foreground">{obs.evidencia.join(", ")} (el prototipo guarda solo el nombre)</span>}
                  </div>
                </div>
                {obs.corregida === "Requiere otra acción" && (
                  <div className="grid gap-2">
                    <h4 className="text-sm font-medium">Asignación de acciones</h4>
                    <Acciones opt={opt} obs={obs} editar={editar} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Seccion>

      <div className="flex flex-wrap items-center gap-3">
        {opt.registrada ? (
          <Aviso tono="verde">OPT registrada. Las observaciones ya están en el sistema de observaciones. <Link className="underline" to="/observaciones">Ver la exportación</Link></Aviso>
        ) : (
          <Button
            disabled={opt.observaciones.length === 0 || opt.conforme === null || opt.observaciones.some((o) => !o.descripcion.trim())}
            onClick={() => {
              editar((o) => void (o.registrada = true));
              toast.success("OPT registrada. Se generaron las filas para el sistema de observaciones.");
            }}
          >
            Registrar la OPT
          </Button>
        )}
        {!opt.registrada && <span className="text-sm text-muted-foreground">Hace falta al menos una observación con resumen y la respuesta de conformidad.</span>}
      </div>
    </div>
  );
}
