import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { toast } from "sonner";
import { ArrowRightIcon, CheckIcon, CircleIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useDatos, nuevoId } from "@/datos/store";
import { useSession } from "@/context/SessionContext";
import { AR, PERMISOS, nombrePermiso } from "@/dominio/plantillas";
import {
  chequeosHabilitacion,
  diaDe,
  estadoVisible,
  evaluar,
  evaluarPermiso,
  NOMBRE_ESTADO,
  permisosSugeridos,
  riesgoResidual,
  esAlto,
} from "@/dominio/reglas";
import type { Categoria, Evaluacion, Letra, Paso, PermisoEmitido, Tarea } from "@/dominio/tipos";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AreaTexto, Aviso, Escala, Firma, Insignia, Selector, Seccion } from "@/components/mara/ui";
import { TONO_ESTADO } from "./TableroPage";
import NotFoundPage from "./404Page";

const COLOR_CAT: Record<Categoria, string> = {
  B: "bg-emerald-600 text-white",
  M: "bg-yellow-400 text-black",
  A: "bg-orange-600 text-white",
  MA: "bg-red-700 text-white",
};
const NOMBRE_CAT: Record<Categoria, string> = { B: "Bajo", M: "Medio", A: "Alto", MA: "Muy alto" };

export function Celda({ e }: { e: Evaluacion }) {
  const r = evaluar(e);
  if (!r) return <span className="text-xs text-muted-foreground">sin evaluar</span>;
  return (
    <span className={`inline-flex min-w-16 justify-center rounded px-2 py-0.5 text-xs font-semibold tabular-nums ${COLOR_CAT[r.categoria]}`}>
      {r.valor} · {NOMBRE_CAT[r.categoria]}
    </span>
  );
}

function EvaluacionPCR({ titulo, e, onChange }: { titulo: string; e: Evaluacion; onChange: (e: Evaluacion) => void }) {
  return (
    <fieldset className="grid gap-1.5">
      <legend className="mb-1 text-xs font-medium text-muted-foreground">{titulo}</legend>
      <div className="flex flex-wrap items-center gap-2">
        <Selector aria-label={`${titulo}: probabilidad`} className="w-auto" value={e.P ?? ""} onChange={(x) => onChange({ ...e, P: (x.target.value || null) as Letra | null })}>
          <option value="">P</option>
          {AR.matriz.probabilidad.map((p) => (
            <option key={p.letra} value={p.letra}>
              {p.letra} · {p.nombre}
            </option>
          ))}
        </Selector>
        <Selector aria-label={`${titulo}: consecuencia`} className="w-auto" value={e.C ?? ""} onChange={(x) => onChange({ ...e, C: x.target.value ? Number(x.target.value) : null })}>
          <option value="">C</option>
          {AR.matriz.consecuencia.map((c) => (
            <option key={c.valor} value={c.valor}>
              {c.valor} · {c.nombre}
            </option>
          ))}
        </Selector>
        <Celda e={e} />
      </div>
    </fieldset>
  );
}

function Matriz() {
  const ps = [...AR.matriz.probabilidad];
  const cs = [...AR.matriz.consecuencia].reverse();
  return (
    <details className="rounded-md border p-3 text-sm">
      <summary className="cursor-pointer font-medium">Ver la matriz de riesgo 5×5</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="text-xs">
          <thead>
            <tr>
              <th />
              {ps.map((p) => (
                <th key={p.letra} className="px-1 pb-1 font-medium">
                  {p.letra}
                  <span className="block font-normal text-muted-foreground">{p.nombre}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cs.map((c) => (
              <tr key={c.valor}>
                <th className="pr-2 text-right font-medium">
                  {c.valor} <span className="font-normal text-muted-foreground">{c.nombre}</span>
                </th>
                {ps.map((p) => {
                  const cel = AR.matriz.celdas[`${p.letra}${c.valor}`];
                  return (
                    <td key={p.letra} className="p-0.5">
                      <span className={`block w-14 rounded py-1 text-center font-semibold ${COLOR_CAT[cel.categoria]}`}>
                        {cel.valor} ({cel.categoria})
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-muted-foreground">El valor es una posición en la tabla, no el producto de P por C.</p>
    </details>
  );
}

const lista = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

function Encabezado({ t, editar }: { t: Tarea; editar: (fn: (t: Tarea) => void) => void }) {
  const { estado, persona } = useDatos();
  const faltantes = (hab: string) => t.participantes.filter((id) => !persona(id)?.habilitaciones.includes(hab));
  const campo = (k: "titulo" | "area" | "gerencia" | "empresa" | "ubicacion", etiqueta: string) => (
    <div className="grid gap-1.5">
      <Label htmlFor={`enc-${k}`}>{etiqueta}</Label>
      <Input id={`enc-${k}`} value={t[k]} onChange={(e) => editar((x) => void (x[k] = e.target.value))} />
    </div>
  );
  const quien = (k: "liderId" | "supervisorId" | "coordinadorId", etiqueta: string) => (
    <div className="grid gap-1.5">
      <Label htmlFor={`enc-${k}`}>{etiqueta}</Label>
      <Selector id={`enc-${k}`} value={t[k]} onChange={(e) => editar((x) => void (x[k] = e.target.value))}>
        {estado.personas.map((p) => (
          <option key={p.id} value={p.id}>
            {p.nombre}
          </option>
        ))}
      </Selector>
    </div>
  );
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {campo("titulo", "Título de la actividad")}
        {campo("area", "Área")}
        {campo("gerencia", "Gerencia")}
        {campo("empresa", "Empresa")}
        {campo("ubicacion", "Ubicación")}
        <div className="grid gap-1.5">
          <Label>Fecha</Label>
          <Input value={t.fecha} readOnly />
        </div>
        {quien("liderId", "Líder de la tarea")}
        {quien("supervisorId", "Supervisor responsable")}
        {quien("coordinadorId", "Coordinador de tareas (permisos)")}
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Participantes</legend>
        <div className="flex flex-wrap gap-2">
          {estado.personas.map((p) => (
            <label key={p.id} className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm">
              <input
                type="checkbox"
                checked={t.participantes.includes(p.id)}
                onChange={(e) =>
                  editar((x) => void (x.participantes = e.target.checked ? [...x.participantes, p.id] : x.participantes.filter((i) => i !== p.id)))
                }
              />
              {p.nombre}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid content-start gap-1.5">
          <Label htmlFor="enc-hab">Capacitación o habilitación requerida</Label>
          <Input id="enc-hab" defaultValue={t.habilitacionesRequeridas.join(", ")} onBlur={(e) => editar((x) => void (x.habilitacionesRequeridas = lista(e.target.value)))} />
          <ul className="grid gap-1 text-sm">
            {t.habilitacionesRequeridas.map((h) => {
              const sin = faltantes(h);
              return (
                <li key={h} className="flex items-start gap-1.5">
                  {sin.length ? <CircleIcon className="mt-0.5 size-4 shrink-0 text-red-600" aria-hidden="true" /> : <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />}
                  <span>
                    {h}
                    {sin.length > 0 && <span className="block text-xs text-red-700 dark:text-red-300">Sin habilitación: {sin.map((id) => persona(id)?.nombre).join(", ")}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="text-xs text-muted-foreground">Separadas por coma. Se comparan con las habilitaciones de cada participante (ejemplo).</p>
        </div>
        <div className="grid content-start gap-1.5">
          <Label htmlFor="enc-pets">PETS asociados</Label>
          <Input id="enc-pets" defaultValue={t.pets.join(", ")} onBlur={(e) => editar((x) => void (x.pets = lista(e.target.value)))} />
          <p className="text-xs text-muted-foreground">Pueden ser varios: se citan para no repetir el análisis de una tarea repetitiva.</p>
        </div>
        <div className="grid content-start gap-1.5">
          <Label htmlFor="enc-epp">EPP específico</Label>
          <Input id="enc-epp" defaultValue={t.epp.join(", ")} onBlur={(e) => editar((x) => void (x.epp = lista(e.target.value)))} />
          <p className="text-xs text-muted-foreground">Fuera del básico (ropa, gafas, casco).</p>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Peligros mortales</legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {AR.peligros_mortales.map((p) => (
            <label key={p.n} className="flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm">
              <input
                type="checkbox"
                checked={t.peligros.includes(p.n)}
                onChange={(e) => editar((x) => void (x.peligros = e.target.checked ? [...x.peligros, p.n].sort((a, b) => a - b) : x.peligros.filter((i) => i !== p.n)))}
              />
              {p.nombre}
            </label>
          ))}
        </div>
      </fieldset>
      <Aviso tono="azul">
        El encabezado completo (habilitaciones, PETS, EPP, líder y supervisor) sale de la reunión del 1/12; la planilla que recibimos solo trae fecha y ubicación. A confirmar con el cliente.
      </Aviso>
    </div>
  );
}

function Pasos({ t, editar }: { t: Tarea; editar: (fn: (t: Tarea) => void) => void }) {
  const set = (i: number, fn: (p: Paso) => void) => editar((x) => fn(x.pasos[i]));
  return (
    <div className="grid gap-4">
      {t.pasos.length === 0 && <p className="text-sm text-muted-foreground">Todavía no hay pasos. Descomponé la tarea y evaluá los riesgos de cada uno.</p>}
      {t.pasos.map((p, i) => {
        const res = riesgoResidual(p);
        return (
          <article key={p.id} className="grid gap-3 rounded-lg border p-3 md:p-4">
            <div className="flex items-start gap-2">
              <span className="mt-1.5 grid size-6 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{i + 1}</span>
              <div className="grid flex-1 gap-3 md:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor={`${p.id}-d`}>Descripción de la tarea</Label>
                  <AreaTexto id={`${p.id}-d`} value={p.descripcion} onChange={(e) => set(i, (x) => void (x.descripcion = e.target.value))} />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor={`${p.id}-r`}>Riesgos</Label>
                  <AreaTexto id={`${p.id}-r`} value={p.riesgos} onChange={(e) => set(i, (x) => void (x.riesgos = e.target.value))} />
                </div>
              </div>
              <Button variant="ghost" size="icon" aria-label={`Quitar el paso ${i + 1}`} onClick={() => editar((x) => void x.pasos.splice(i, 1))}>
                <Trash2Icon />
              </Button>
            </div>
            <div className="grid gap-3 md:grid-cols-3 md:pl-8">
              <div className="grid content-start gap-2">
                <EvaluacionPCR titulo="Sin controles" e={p.sin} onChange={(e) => set(i, (x) => void (x.sin = e))} />
              </div>
              <div className="grid content-start gap-2">
                <Label htmlFor={`${p.id}-ce`}>Controles existentes</Label>
                <AreaTexto id={`${p.id}-ce`} value={p.controlesExistentes} onChange={(e) => set(i, (x) => void (x.controlesExistentes = e.target.value))} />
                <EvaluacionPCR titulo="Con controles existentes" e={p.con} onChange={(e) => set(i, (x) => void (x.con = e))} />
              </div>
              <div className="grid content-start gap-2">
                <Label htmlFor={`${p.id}-ar`}>Acciones requeridas (controles adicionales)</Label>
                <AreaTexto id={`${p.id}-ar`} value={p.accionesRequeridas} onChange={(e) => set(i, (x) => void (x.accionesRequeridas = e.target.value))} />
                <EvaluacionPCR titulo="Con controles adicionales" e={p.adicional} onChange={(e) => set(i, (x) => void (x.adicional = e))} />
              </div>
            </div>
            {esAlto(res?.categoria) && (
              <Aviso tono="rojo" className="md:ml-8">
                El riesgo queda {NOMBRE_CAT[res!.categoria].toLowerCase()}. Hay que reanalizar y agregar controles hasta bajarlo; lo ideal es trabajar en verde. El prototipo no habilita la tarea así (duda: ¿bloquea o solo advierte?).
              </Aviso>
            )}
          </article>
        );
      })}
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() =>
            editar((x) =>
              x.pasos.push({
                id: nuevoId("s"),
                descripcion: "",
                riesgos: "",
                sin: { P: null, C: null },
                controlesExistentes: "",
                con: { P: null, C: null },
                accionesRequeridas: "",
                adicional: { P: null, C: null },
              }),
            )
          }
        >
          <PlusIcon /> Agregar paso
        </Button>
      </div>
      <Matriz />
    </div>
  );
}

function Permisos({ t, editar }: { t: Tarea; editar: (fn: (t: Tarea) => void) => void }) {
  const { estado, cambiar, ahora } = useDatos();
  const { personaId } = useSession();
  const navigate = useNavigate();
  const propios = estado.permisos.filter((p) => p.tareaId === t.id && p.estado !== "cancelado");
  const sugeridos = permisosSugeridos(t).filter((id) => !t.permisos.includes(id));
  const exigidos = [...new Set(propios.flatMap((e) => evaluarPermiso(PERMISOS[e.plantillaId], e, t).exige))].filter((id) => !t.permisos.includes(id));

  const abrir = (id: string) => {
    const e = propios.find((p) => p.plantillaId === id);
    if (e) return navigate(`/tareas/${t.id}/permisos/${e.id}`);
    const nuevo: PermisoEmitido = {
      id: nuevoId("per"),
      tareaId: t.id,
      plantillaId: id,
      estado: "borrador",
      respuestas: {},
      valores: {},
      noAplica: {},
      tablas: {},
      firmas: {},
      iniciales: {},
      venceEn: null,
      historial: [{ estado: "borrador", en: ahora(), personaId: personaId ?? "" }],
    };
    cambiar((b) => void b.permisos.push(nuevo));
    navigate(`/tareas/${t.id}/permisos/${nuevo.id}`);
  };

  const agregar = (id: string) => editar((x) => void (x.permisos = [...x.permisos, id]));

  return (
    <div className="grid gap-4">
      <p className="text-sm text-muted-foreground">
        Los permisos se desprenden del análisis de riesgo como una medida de control más. Cada uno es un checklist que se completa ítem por ítem, con el texto del formulario original.
      </p>
      {exigidos.map((id) => (
        <Aviso key={id} tono="rojo">
          Un permiso de esta tarea exige el {nombrePermiso(id)} (por ejemplo, trabajo a menos de 20 m de una línea aérea).{" "}
          <Button size="sm" variant="outline" className="ml-1 h-7" onClick={() => agregar(id)}>
            Agregarlo
          </Button>
        </Aviso>
      ))}
      <ul className="grid gap-2">
        {t.permisos.map((id) => {
          const e = propios.find((p) => p.plantillaId === id);
          const ev = e ? evaluarPermiso(PERMISOS[id], e, t) : null;
          const est = e ? estadoVisible(e, ahora()) : null;
          return (
            <li key={id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3">
              <div className="min-w-0">
                <div className="font-medium">{nombrePermiso(id)}</div>
                <div className="text-xs text-muted-foreground">
                  {ev ? `${ev.respondidas} de ${ev.total} preguntas respondidas` : "Sin iniciar"}
                  {PERMISOS[id].ppm_asociado ? ` · ${PERMISOS[id].ppm_asociado}` : ""}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Insignia tono={est ? TONO_ESTADO[est] : "neutro"}>{est ? NOMBRE_ESTADO[est] : "Sin iniciar"}</Insignia>
                <Button size="sm" onClick={() => abrir(id)}>
                  {e ? "Abrir" : "Completar"} <ArrowRightIcon />
                </Button>
                {!e && (
                  <Button size="icon" variant="ghost" aria-label={`Quitar ${nombrePermiso(id)}`} onClick={() => editar((x) => void (x.permisos = x.permisos.filter((p) => p !== id)))}>
                    <Trash2Icon />
                  </Button>
                )}
              </div>
            </li>
          );
        })}
        {t.permisos.length === 0 && <li className="text-sm text-muted-foreground">Todavía no hay permisos requeridos.</li>}
      </ul>
      {sugeridos.length > 0 && (
        <div className="rounded-lg border border-dashed p-3">
          <h3 className="text-sm font-medium">Sugeridos por los peligros mortales marcados</h3>
          <p className="mb-2 text-xs text-muted-foreground">Es nuestra lectura de los criterios de cada permiso; el cliente no la validó. El PER 01 aparece porque varios formularios dicen que se usan junto con él.</p>
          <div className="flex flex-wrap gap-2">
            {sugeridos.map((id) => (
              <Button key={id} size="sm" variant="outline" onClick={() => agregar(id)}>
                <PlusIcon /> {nombrePermiso(id)}
              </Button>
            ))}
          </div>
        </div>
      )}
      <details className="text-sm">
        <summary className="cursor-pointer text-muted-foreground">Agregar otro permiso del catálogo</summary>
        <div className="mt-2 flex flex-wrap gap-2">
          {AR.permisos_catalogo
            .map((p) => p.codigo.replace(" ", "-"))
            .filter((id) => !t.permisos.includes(id))
            .map((id) =>
              PERMISOS[id] ? (
                <Button key={id} size="sm" variant="ghost" onClick={() => agregar(id)}>
                  <PlusIcon /> {nombrePermiso(id)}
                </Button>
              ) : (
                <span key={id} className="rounded-md px-3 py-1.5 text-xs text-muted-foreground">
                  {id.replace("-", " ")} (no recibido)
                </span>
              ),
            )}
        </div>
      </details>
    </div>
  );
}

function ListaFinal({ t, editar }: { t: Tarea; editar: (fn: (t: Tarea) => void) => void }) {
  const lf = AR.lista_de_control_final;
  const hayNo = t.listaFinal.includes("NO");
  return (
    <div className="grid gap-3">
      <ol className="grid gap-2">
        {lf.preguntas.map((q, i) => (
          <li key={q} className="flex flex-wrap items-center justify-between gap-3 rounded-md border px-3 py-2">
            <span className="text-sm">{q}</span>
            <Escala nombre={q} opciones={["SI", "NO"]} valor={t.listaFinal[i]} onChange={(v) => editar((x) => void (x.listaFinal[i] = v as "SI" | "NO"))} />
          </li>
        ))}
      </ol>
      {hayNo ? <Aviso tono="rojo">{lf.texto_no}</Aviso> : <p className="text-sm text-muted-foreground">{lf.texto_si}</p>}
    </div>
  );
}

function FirmasDia({ t }: { t: Tarea }) {
  const { estado, cambiar, ahora } = useDatos();
  const { personaId } = useSession();
  const hoy = diaDe(ahora());
  const f = estado.firmas.find((x) => x.tareaId === t.id && x.dia === hoy);
  const dias = estado.firmas.filter((x) => x.tareaId === t.id && x.dia !== hoy).length;
  const asegurar = (b: typeof estado) => {
    let r = b.firmas.find((x) => x.tareaId === t.id && x.dia === hoy);
    if (!r) {
      r = { tareaId: t.id, dia: hoy, participantes: {}, supervisor: null };
      b.firmas.push(r);
    }
    return r;
  };
  return (
    <div className="grid gap-3">
      <Aviso tono="azul">
        {AR.registro_de_firmas.declaracion_al_firmar} Documentos: análisis de riesgo
        {t.pets.length ? `, PETS ${t.pets.join(", ")}` : ""}
        {t.permisos.length ? `, ${t.permisos.map((x) => x.replace("-", " ")).join(", ")}` : ""}.
      </Aviso>
      <div className="grid gap-2 md:grid-cols-2">
        {t.participantes.map((id) => (
          <Firma
            key={id}
            etiqueta={estado.personas.find((p) => p.id === id)?.nombre ?? id}
            esperadoId={id}
            registro={f?.participantes[id] ? { personaId: id, en: f.participantes[id] } : undefined}
            onFirmar={() => cambiar((b) => void (asegurar(b).participantes[id] = ahora()))}
          />
        ))}
      </div>
      <Firma
        etiqueta="Supervisor de MARA (fecha y hora)"
        esperadoId={t.supervisorId}
        registro={f?.supervisor ?? undefined}
        deshabilitado={t.participantes.some((id) => !f?.participantes[id])}
        motivo={t.participantes.some((id) => !f?.participantes[id]) ? "firma después de los participantes" : undefined}
        onFirmar={() => cambiar((b) => void (asegurar(b).supervisor = { personaId: personaId ?? "", en: ahora(), observaciones: "" }))}
      />
      <p className="text-xs text-muted-foreground">
        La firma se repite cada día que dure la tarea. {dias > 0 ? `Hay firmas de ${dias} ${dias === 1 ? "día anterior" : "días anteriores"}.` : "Usá «Pasar al día siguiente» arriba para verlo."}
      </p>
    </div>
  );
}

function Ejecucion({ t, editar }: { t: Tarea; editar: (fn: (t: Tarea) => void) => void }) {
  const { estado, cambiar, ahora } = useDatos();
  const { personaId } = useSession();
  const firmas = estado.firmas.find((x) => x.tareaId === t.id && x.dia === diaDe(ahora()));
  const checks = chequeosHabilitacion(t, estado.permisos, firmas, ahora());
  const habilitada = checks.every((c) => c.ok);
  const propios = estado.permisos.filter((p) => p.tareaId === t.id);
  const abiertos = propios.filter((p) => !["cerrado", "cancelado"].includes(p.estado));

  const cambiarEstados = (de: string, a: PermisoEmitido["estado"], nota?: string) =>
    cambiar((b) => {
      for (const p of b.permisos)
        if (p.tareaId === t.id && p.estado === de) {
          p.estado = a;
          p.historial.push({ estado: a, en: ahora(), personaId: personaId ?? "", nota });
        }
    });

  return (
    <div className="grid gap-4">
      <ul className="grid gap-2">
        {checks.map((c) => (
          <li key={c.id} className="flex items-start gap-2 text-sm">
            {c.ok ? <CheckIcon className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-label="Cumplido" /> : <CircleIcon className="mt-0.5 size-4 shrink-0 text-red-600" aria-label="Pendiente" />}
            <span>
              {c.texto}
              {c.detalle && <span className="block text-xs text-muted-foreground">{c.detalle}</span>}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {!t.iniciada && (
          <Button
            disabled={!habilitada}
            onClick={() => {
              editar((x) => void (x.iniciada = true));
              cambiarEstados("autorizado", "activo");
              toast.success("Tarea iniciada. Los permisos autorizados pasaron a activos.");
            }}
          >
            Iniciar la tarea
          </Button>
        )}
        {t.iniciada && !t.cerrada && (
          <>
            <Button
              variant="outline"
              onClick={() => {
                editar((x) => void (x.iniciada = false));
                cambiarEstados("activo", "en_revision", "Cambio de condiciones");
                toast.warning("Cambio de condiciones: los permisos activos volvieron a revisión.");
              }}
            >
              Registrar cambio de condiciones
            </Button>
            <Button
              disabled={abiertos.length > 0}
              title={abiertos.length ? "Primero hay que cerrar o cancelar los permisos" : undefined}
              onClick={() => editar((x) => void (x.cerrada = true))}
            >
              Cerrar la tarea
            </Button>
          </>
        )}
        {t.cerrada && <Insignia tono="neutro">Tarea cerrada</Insignia>}
      </div>
      {t.iniciada && abiertos.length > 0 && (
        <p className="text-sm text-muted-foreground">Para cerrar la tarea, cerrá cada permiso desde su pantalla (firmas de cierre) o cancelalo.</p>
      )}
    </div>
  );
}

export default function TareaPage() {
  const { tareaId } = useParams();
  const { estado, cambiar, persona } = useDatos();
  const [params, setParams] = useSearchParams();
  const t = estado.tareas.find((x) => x.id === tareaId);
  if (!t) return <NotFoundPage />;
  const editar = (fn: (t: Tarea) => void) =>
    cambiar((b) => {
      const x = b.tareas.find((y) => y.id === t.id);
      if (x) fn(x);
    });
  const opt = estado.opts.find((o) => o.tareaId === t.id);
  const paso = params.get("paso") ?? "encabezado";

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <div>
        <Link to="/" className="text-sm text-muted-foreground hover:underline">
          ← Tareas del día
        </Link>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{t.titulo}</h1>
        <p className="text-sm text-muted-foreground">
          {t.area} · Líder: {persona(t.liderId)?.nombre} · Supervisor: {persona(t.supervisorId)?.nombre}
        </p>
      </div>
      <Tabs value={paso} onValueChange={(v) => setParams({ paso: v }, { replace: true })}>
        <div className="overflow-x-auto">
          <TabsList className="w-max">
            <TabsTrigger value="encabezado">1. Encabezado</TabsTrigger>
            <TabsTrigger value="pasos">2. Pasos y matriz</TabsTrigger>
            <TabsTrigger value="permisos">3. Permisos</TabsTrigger>
            <TabsTrigger value="lista">4. Lista final</TabsTrigger>
            <TabsTrigger value="firmas">5. Firmas del día</TabsTrigger>
            <TabsTrigger value="ejecucion">6. Ejecución</TabsTrigger>
            <TabsTrigger value="verificacion">7. Verificación</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="encabezado">
          <Seccion titulo="Análisis de riesgo: encabezado" descripcion="Lo completa el líder de la tarea.">
            <Encabezado t={t} editar={editar} />
          </Seccion>
        </TabsContent>
        <TabsContent value="pasos">
          <Seccion titulo="Pasos, riesgos y controles" descripcion="Tres evaluaciones por paso: sin controles, con los existentes y con los adicionales.">
            <Pasos t={t} editar={editar} />
          </Seccion>
        </TabsContent>
        <TabsContent value="permisos">
          <Seccion titulo="Permisos de trabajo">
            <Permisos t={t} editar={editar} />
          </Seccion>
        </TabsContent>
        <TabsContent value="lista">
          <Seccion titulo="Lista de control final" descripcion="Si alguna respuesta es NO, la tarea no comienza.">
            <ListaFinal t={t} editar={editar} />
          </Seccion>
        </TabsContent>
        <TabsContent value="firmas">
          <Seccion titulo="Registro de firmas del día" descripcion="Habilita la tarea. Primero firman los participantes, después el supervisor.">
            <FirmasDia t={t} />
          </Seccion>
        </TabsContent>
        <TabsContent value="ejecucion">
          <Seccion titulo="Habilitación y ejecución">
            <Ejecucion t={t} editar={editar} />
          </Seccion>
        </TabsContent>
        <TabsContent value="verificacion">
          <Seccion titulo="Verificación en campo" descripcion="El supervisor asignado en la GCOM observa la ejecución contra lo planificado.">
            <div className="grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3">
                <div>
                  <div className="font-medium">OPT: observación de tareas planificadas</div>
                  <div className="text-xs text-muted-foreground">
                    {t.optAsignadaA ? `Asignada a ${persona(t.optAsignadaA)?.nombre}` : "Sin asignar en la GCOM"}
                    {opt ? ` · ${opt.observaciones.length} observaciones` : ""}
                  </div>
                </div>
                <Button asChild>
                  <Link to={`/tareas/${t.id}/opt`}>
                    {opt ? "Abrir la OPT" : "Empezar la OPT"} <ArrowRightIcon />
                  </Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">La VTAR y la interacción de seguridad (SI) ya están transcriptas pero no entran en este prototipo.</p>
            </div>
          </Seccion>
        </TabsContent>
      </Tabs>
    </div>
  );
}
