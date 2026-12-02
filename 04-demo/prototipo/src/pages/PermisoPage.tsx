import { Link, useParams } from "react-router";
import { toast } from "sonner";
import { PlusIcon } from "lucide-react";
import { useDatos } from "@/datos/store";
import { useSession } from "@/context/SessionContext";
import { PERMISOS, nombrePermiso } from "@/dominio/plantillas";
import {
  calcularVencimiento,
  claveItem,
  claveSub,
  distanciaDeCaida,
  distanciaMinimaPorVoltaje,
  escalaDe,
  estadoVisible,
  evaluarPermiso,
  faltaParaAutorizar,
  faltaParaCerrar,
  faltaParaRevision,
  firmanteEsperado,
  NOMBRE_ESTADO,
  textoValidez,
  viento,
  type Problema,
} from "@/dominio/reglas";
import type { CampoRegistro, ColumnaTabla, EstadoPermiso, ItemPlantilla, PermisoEmitido, PlantillaPermiso, Respuesta, SeccionPlantilla, Tarea } from "@/dominio/tipos";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { aTexto, AreaTexto, Aviso, Escala, Firma, fechaHora, Insignia, Texto } from "@/components/mara/ui";
import { TONO_ESTADO } from "./TableroPage";
import NotFoundPage from "./404Page";

type Editar = (fn: (e: PermisoEmitido) => void) => void;
type Ctx = { p: PlantillaPermiso; e: PermisoEmitido; t: Tarea; editar: Editar; bloqueado: boolean; problemas: Problema[] };

const etiquetaCol = (c: ColumnaTabla) => (typeof c === "string" ? c : c.etiqueta ?? c.id ?? "");
const idCol = (c: ColumnaTabla, i: number) => (typeof c === "string" ? `c${i}` : c.id ?? `c${i}`);
const esFirmaCol = (c: ColumnaTabla) => /firma/i.test(typeof c === "string" ? c : `${c.tipo ?? ""} ${c.id ?? ""}`);

function Campo({ c, clave, ctx }: { c: CampoRegistro; clave: string; ctx: Ctx }) {
  const v = ctx.e.valores[clave] ?? "";
  const set = (x: string) => ctx.editar((e) => void (e.valores[clave] = x));
  const id = `campo-${clave}`;
  const etiqueta = c.etiqueta ?? c.id;
  if (c.tipo === "texto_largo" || c.tipo === "dibujo")
    return (
      <div className="grid gap-1.5">
        <Label htmlFor={id}>{etiqueta}</Label>
        <AreaTexto id={id} value={v} disabled={ctx.bloqueado} onChange={(x) => set(x.target.value)} />
      </div>
    );
  if (c.tipo === "si_no")
    return (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm">{etiqueta}</span>
        <Escala nombre={etiqueta} opciones={["SI", "NO"]} valor={v} deshabilitado={ctx.bloqueado} onChange={set} />
      </div>
    );
  if (c.tipo === "adjunto")
    return (
      <div className="grid gap-1.5">
        <Label htmlFor={id}>{etiqueta}</Label>
        <Input id={id} type="file" disabled={ctx.bloqueado} onChange={(x) => set(x.target.files?.[0]?.name ?? "")} />
        {v && <span className="text-xs text-muted-foreground">Adjunto: {v} (en el prototipo solo se guarda el nombre)</span>}
      </div>
    );
  const tipo = c.tipo === "fecha" ? "date" : c.tipo === "hora" ? "time" : c.tipo === "numero" ? "text" : "text";
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>
        {etiqueta}
        {c.unidad ? ` (${c.unidad})` : ""}
      </Label>
      <Input id={id} type={tipo} inputMode={c.tipo === "numero" ? "decimal" : undefined} value={v} disabled={ctx.bloqueado} onChange={(x) => set(x.target.value)} />
    </div>
  );
}

const Problemas = ({ lista }: { lista: Problema[] }) =>
  lista.length ? (
    <div className="mt-2 grid gap-1.5">
      {lista.map((x) => (
        <Aviso key={x.texto} tono={x.nivel === "bloquea" ? "rojo" : "ambar"}>
          {x.texto}
        </Aviso>
      ))}
    </div>
  ) : null;

function Item({ sec, item, clave, ctx }: { sec: SeccionPlantilla; item: ItemPlantilla; clave: string; ctx: Ctx }) {
  const { t, e, p, editar, bloqueado } = ctx;
  const { cambiar, ahora, persona } = useDatos();
  const { personaId } = useSession();
  const r = e.respuestas[clave];
  const propios = ctx.problemas.filter((x) => x.clave === clave);
  const sombreada = !!r && !!item.respuestas_sombreadas?.includes(r);
  const esGrupo = item.tipo === "grupo" && item.subitems?.length;
  const vNum = (k: string) => {
    const s = e.valores[`${clave}.${k}`];
    return s ? Number(s.replace(",", ".")) : null;
  };

  return (
    <li className="grid gap-2 border-t py-3 first:border-t-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 basis-80">
          <p className="text-sm">
            {item.n !== undefined && <span className="mr-1 font-semibold tabular-nums">{item.n}.</span>}
            {item.texto}
          </p>
          {item.nota && <p className="mt-1 text-xs text-muted-foreground">Nota: {item.nota}</p>}
        </div>
        {!esGrupo && (
          <Escala
            nombre={`Pregunta ${item.n ?? item.id}`}
            opciones={escalaDe(p, sec, item)}
            sombreadas={item.respuestas_sombreadas}
            valor={r}
            deshabilitado={bloqueado}
            onChange={(v) => editar((x) => void (x.respuestas[clave] = v as Respuesta))}
          />
        )}
      </div>

      {item.tipo === "calculo" && item.entradas && (
        <div className="grid gap-2 rounded-md bg-muted/50 p-3">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {item.entradas.map((en) => (
              <div key={en.id} className="grid gap-1">
                <Label htmlFor={`${clave}-${en.id}`} className="text-xs">
                  {en.etiqueta} ({en.unidad})
                </Label>
                <Input
                  id={`${clave}-${en.id}`}
                  inputMode="decimal"
                  disabled={bloqueado || en.valor_fijo !== undefined}
                  value={en.valor_fijo !== undefined ? String(en.valor_fijo) : e.valores[`${clave}.${en.id}`] ?? ""}
                  onChange={(x) => editar((y) => void (y.valores[`${clave}.${en.id}`] = x.target.value))}
                />
              </div>
            ))}
          </div>
          {(() => {
            const [a, b, c, f] = ["a", "b", "c", "f"].map(vNum);
            if ([a, b, c, f].some((x) => x === null || Number.isNaN(x))) return <p className="text-xs text-muted-foreground">e = a + b + c + d. Completá los valores para calcular.</p>;
            const res = distanciaDeCaida(a!, b!, c!, f!);
            return (
              <p className="text-sm">
                e = {res.e.toFixed(2)} m requeridos · f = {f} m ·{" "}
                <strong className={res.adecuada ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}>{res.adecuada ? "adecuada" : "no adecuada"}</strong>
              </p>
            );
          })()}
        </div>
      )}

      {item.tipo === "medicion" && item.regla === "reglas.viento" && (
        <div className="grid gap-2 rounded-md bg-muted/50 p-3 sm:grid-cols-[12rem_1fr] sm:items-start">
          <div className="grid gap-1">
            <Label htmlFor={`${clave}-viento`} className="text-xs">
              Velocidad del viento (km/h)
            </Label>
            <Input id={`${clave}-viento`} inputMode="decimal" disabled={bloqueado} value={e.valores[`${clave}.velocidad_viento`] ?? ""} onChange={(x) => editar((y) => void (y.valores[`${clave}.velocidad_viento`] = x.target.value))} />
          </div>
          <ul className="grid gap-1 text-xs">
            {item.tabla_referencia?.map((f) => {
              const v = vNum("velocidad_viento");
              const activo = v !== null && !Number.isNaN(v) && viento(v) === f.resultado;
              return (
                <li key={f.resultado} className={`rounded px-2 py-1 ${activo ? "bg-foreground text-background" : ""}`}>
                  {f.hasta_kmh === null ? `${f.desde_kmh} km/h o más` : `${f.desde_kmh} a ${f.hasta_kmh} km/h`}: {f.accion}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {item.registro && item.tipo !== "medicion" && (
        <div className="grid gap-2 sm:grid-cols-2">
          {item.registro.map((c) => (
            <Campo key={c.id} c={c} clave={`${clave}.${c.id}`} ctx={ctx} />
          ))}
        </div>
      )}

      {esGrupo && (
        <ul className="ml-4 border-l pl-3">
          {item.subitems!.map((s) => (
            <Item key={s.id} sec={sec} item={s} clave={claveSub(sec, s)} ctx={ctx} />
          ))}
        </ul>
      )}

      {sombreada && (
        <div className="flex flex-wrap items-center gap-2">
          {e.iniciales[clave] ? (
            <Insignia tono="verde">Consultado: iniciales de {persona(e.iniciales[clave].personaId)?.nombre}</Insignia>
          ) : (
            <Button
              size="sm"
              variant="outline"
              disabled={personaId !== t.coordinadorId}
              title={personaId !== t.coordinadorId ? "Las iniciales las pone el coordinador de tareas" : undefined}
              onClick={() => cambiar((b) => void (b.permisos.find((x) => x.id === e.id)!.iniciales[clave] = { personaId: personaId ?? "", en: ahora() }))}
            >
              Iniciales del coordinador
            </Button>
          )}
        </div>
      )}
      <Problemas lista={propios} />
    </li>
  );
}

function Tabla({ sec, ctx }: { sec: SeccionPlantilla; ctx: Ctx }) {
  const { persona, ahora } = useDatos();
  const { personaId } = useSession();
  const tabla = sec.tabla!;
  const cols = tabla.columnas;
  const filas = ctx.e.tablas[sec.id] ?? [];
  const minimo = tabla.filas_fijas?.length ?? Math.min(tabla.filas_en_papel ?? 1, 3);
  const vista = filas.length >= minimo ? filas : [...filas, ...Array.from({ length: minimo - filas.length }, () => ({}))];
  const set = (i: number, k: string, v: string) =>
    ctx.editar((e) => {
      const t = (e.tablas[sec.id] ??= []);
      while (t.length <= i) t.push({});
      t[i][k] = v;
    });
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-max border-collapse text-sm">
        <thead>
          <tr>
            {tabla.filas_fijas && <th className="border-b px-2 py-1.5 text-left font-medium text-muted-foreground" />}
            {cols.map((c, i) => (
              <th key={i} className="max-w-48 border-b px-2 py-1.5 text-left align-bottom text-xs font-medium text-muted-foreground">
                {etiquetaCol(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {vista.map((fila, i) => {
            const mal = ctx.problemas.some((x) => x.clave === `${sec.id}.fila${i}`);
            return (
              <tr key={i} className={mal ? "bg-red-50 dark:bg-red-950/40" : ""}>
                {tabla.filas_fijas && <th className="border-b px-2 py-1 text-left text-xs font-medium">{aTexto(tabla.filas_fijas[i])}</th>}
                {cols.map((c, j) => {
                  const k = idCol(c, j);
                  const v = (fila as Record<string, string>)[k] ?? "";
                  return (
                    <td key={j} className="border-b px-1 py-1">
                      {esFirmaCol(c) ? (
                        v ? (
                          <span className="text-xs whitespace-nowrap">{v}</span>
                        ) : (
                          <Button size="sm" variant="ghost" className="h-8" disabled={ctx.bloqueado} onClick={() => set(i, k, `${persona(personaId)?.nombre} · ${fechaHora(ahora())}`)}>
                            Firmar
                          </Button>
                        )
                      ) : (
                        <Input aria-label={`${etiquetaCol(c)}, fila ${i + 1}`} className="h-8 min-w-24" value={v} disabled={ctx.bloqueado} onChange={(x) => set(i, k, x.target.value)} />
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      {!tabla.filas_fijas && (
        <Button size="sm" variant="ghost" className="mt-1" disabled={ctx.bloqueado} onClick={() => ctx.editar((e) => void (e.tablas[sec.id] = [...vista, {}]))}>
          <PlusIcon /> Agregar fila
        </Button>
      )}
      {tabla.filas_en_papel ? <p className="text-xs text-muted-foreground">El formulario en papel trae {tabla.filas_en_papel} filas.</p> : null}
    </div>
  );
}

function Firmas({ lista, ctx }: { lista: { i: number }[]; ctx: Ctx }) {
  const { cambiar, ahora } = useDatos();
  const { personaId } = useSession();
  const { p, e, t } = ctx;
  if (!lista.length) return null;
  return (
    <div className="mt-3 grid gap-2 md:grid-cols-2">
      {lista.map(({ i }) => {
        const f = p.firmas[i];
        const cierre = f.momento === "cierre";
        const esperado = firmanteEsperado(f.rol, t);
        const esCoord = esperado === t.coordinadorId;
        const habilitada = cierre ? e.estado === "activo" : esCoord ? e.estado === "en_revision" : e.estado === "borrador";
        const motivo = cierre ? "al cerrar el permiso" : esCoord ? "al autorizar" : f.momento && f.momento !== "apertura" ? f.momento.replace("_", " ") : undefined;
        return (
          <Firma
            key={i}
            etiqueta={`${f.etiqueta ?? f.titulo ?? f.rol.replaceAll("_", " ")}${cierre ? " (cierre)" : ""}`}
            esperadoId={esperado}
            registro={e.firmas[`f${i}`]}
            deshabilitado={!habilitada}
            motivo={habilitada ? undefined : motivo}
            onFirmar={() => cambiar((b) => void (b.permisos.find((x) => x.id === e.id)!.firmas[`f${i}`] = { personaId: personaId ?? "", en: ahora() }))}
          />
        );
      })}
    </div>
  );
}

function Seccion({ sec, ctx }: { sec: SeccionPlantilla; ctx: Ctx }) {
  const noAplica = !!ctx.e.noAplica[sec.id];
  const registro = Array.isArray(sec.registro) ? (sec.registro as CampoRegistro[]).filter((c) => c && typeof c === "object" && "id" in c) : [];
  const firmas = ctx.p.firmas.map((f, i) => ({ f, i })).filter(({ f }) => f.seccion === sec.id && !f.por_fila);
  const dm = sec.distancias_minimas;
  const v = Number((ctx.e.valores[`${sec.id}.voltaje`] ?? "").replace(",", "."));
  const dist = dm && v ? distanciaMinimaPorVoltaje(dm.tabla_referencia, v) : null;
  return (
    <section className="rounded-xl border bg-card p-4 md:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-semibold">{sec.titulo}</h2>
          <Texto valor={sec.subtitulo} className="text-sm text-muted-foreground" />
          {!!sec.completa && <p className="text-xs text-muted-foreground">Completa: {aTexto(sec.completa).replaceAll("_", " ")}</p>}
        </div>
        {!!sec.aplica_si && (
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!noAplica} disabled={ctx.bloqueado} onChange={(x) => ctx.editar((e) => void (e.noAplica[sec.id] = !x.target.checked))} />
            Aplica
          </label>
        )}
      </div>
      {!!sec.aplica_si && <p className="mt-1 text-xs text-muted-foreground">Solo si {aTexto(sec.aplica_si)}.</p>}
      {noAplica ? (
        <p className="mt-3 text-sm text-muted-foreground">Marcada como que no aplica a esta tarea.</p>
      ) : (
        <>
          {[sec.texto, sec.declaracion, sec.nota].filter(Boolean).map((x, i) => (
            <Texto key={i} valor={x} className="mt-2 text-sm text-muted-foreground" />
          ))}
          {registro.length > 0 && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {registro.map((c) => (
                <Campo key={c.id} c={c} clave={`${sec.id}.${c.id}`} ctx={ctx} />
              ))}
            </div>
          )}
          {dm && (
            <div className="mt-3 grid gap-3 rounded-md bg-muted/50 p-3 md:grid-cols-[14rem_1fr]">
              <div className="grid content-start gap-1">
                <Label htmlFor={`${sec.id}-voltaje`}>Voltaje del sistema (V)</Label>
                <Input id={`${sec.id}-voltaje`} inputMode="numeric" disabled={ctx.bloqueado} value={ctx.e.valores[`${sec.id}.voltaje`] ?? ""} onChange={(x) => ctx.editar((e) => void (e.valores[`${sec.id}.voltaje`] = x.target.value))} />
                {dist && (
                  <p className="text-sm">
                    Distancia mínima: <strong>{dist.personas} mm</strong> personas, <strong>{dist.maquinas} mm</strong> máquinas
                  </p>
                )}
              </div>
              <table className="text-sm">
                <thead>
                  <tr className="text-left text-xs text-muted-foreground">
                    <th className="pb-1 font-medium">Voltaje</th>
                    <th className="pb-1 font-medium">Personas</th>
                    <th className="pb-1 font-medium">Máquinas</th>
                  </tr>
                </thead>
                <tbody>
                  {dm.tabla_referencia.map((f) => (
                    <tr key={f.voltaje_texto}>
                      <td className="pr-3">{f.voltaje_texto}</td>
                      <td className="pr-3 tabular-nums">{f.personas_mm} mm</td>
                      <td className="tabular-nums">{f.maquinas_mm} mm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {sec.items && sec.items.length > 0 && (
            <ul className="mt-2">
              {sec.items.map((it) => (
                <Item key={claveItem(sec, it)} sec={sec} item={it} clave={claveItem(sec, it)} ctx={ctx} />
              ))}
            </ul>
          )}
          {sec.tabla && <Tabla sec={sec} ctx={ctx} />}
          <Problemas lista={ctx.problemas.filter((x) => x.clave === `${sec.id}.voltaje`)} />
        </>
      )}
      <Firmas lista={firmas} ctx={ctx} />
    </section>
  );
}

const Faltantes = ({ titulo, lista }: { titulo: string; lista: string[] }) =>
  lista.length ? (
    <div className="text-sm">
      <p className="font-medium">{titulo}</p>
      <ul className="list-disc pl-5 text-muted-foreground">
        {lista.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  ) : null;

export default function PermisoPage() {
  const { tareaId, permisoId } = useParams();
  const { estado, cambiar, ahora, persona } = useDatos();
  const { personaId } = useSession();
  const t = estado.tareas.find((x) => x.id === tareaId);
  const e = estado.permisos.find((x) => x.id === permisoId);
  const p = e && PERMISOS[e.plantillaId];
  if (!t || !e || !p) return <NotFoundPage />;

  const editar: Editar = (fn) => cambiar((b) => fn(b.permisos.find((x) => x.id === e.id)!));
  const mover = (a: EstadoPermiso, extra?: (x: PermisoEmitido) => void, nota?: string) =>
    editar((x) => {
      x.estado = a;
      x.historial.push({ estado: a, en: ahora(), personaId: personaId ?? "", nota });
      extra?.(x);
    });

  const ev = evaluarPermiso(p, e, t);
  const bloqueado = !["borrador"].includes(e.estado);
  const ctx: Ctx = { p, e, t, editar, bloqueado, problemas: ev.problemas };
  const est = estadoVisible(e, ahora());
  const ids = new Set(p.secciones.map((s) => s.id));
  const sueltas = p.firmas.map((f, i) => ({ f, i })).filter(({ f }) => !ids.has(f.seccion) && !f.por_fila);
  const criterio = p.criterio_aplicacion;
  const esCoord = personaId === t.coordinadorId;
  const esLider = personaId === t.liderId;
  const paraRevision = faltaParaRevision(p, e, t);
  const paraAutorizar = faltaParaAutorizar(p, e, t);
  const paraCerrar = faltaParaCerrar(p, e, ahora());

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pb-40 md:p-6 md:pb-40">
      <div>
        <Link to={`/tareas/${t.id}?paso=permisos`} className="text-sm text-muted-foreground hover:underline">
          ← {t.titulo}
        </Link>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{nombrePermiso(p.id)}</h1>
          <Insignia tono={TONO_ESTADO[est]}>{NOMBRE_ESTADO[est]}</Insignia>
        </div>
        <p className="text-sm text-muted-foreground">
          {p.ppm_asociado ? `${p.ppm_asociado} · ` : ""}
          {p.fuente.version ? `Versión ${p.fuente.version}` : "Sin versión en el pie"}
          {p.fuente.vigencia ? ` · vigencia ${p.fuente.vigencia}` : ""} · Validez: {textoValidez[p.id] ?? "el formulario no la indica"}
          {e.venceEn ? ` · vence ${fechaHora(e.venceEn)}` : ""}
        </p>
      </div>

      {!!criterio && (
        <Aviso tono="azul">
          <p className="font-medium">Cuándo aplica</p>
          {typeof criterio === "object" && !Array.isArray(criterio) ? (
            <>
              <Texto valor={(criterio as Record<string, unknown>).texto} />
              <Texto valor={(criterio as Record<string, unknown>).condiciones} />
              <Texto valor={(criterio as Record<string, unknown>).requisitos} className="mt-1 font-medium" />
            </>
          ) : (
            <Texto valor={criterio} />
          )}
        </Aviso>
      )}

      {p.encabezado.length > 0 && (
        <section className="grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-2 md:grid-cols-4 md:p-5">
          {p.encabezado.map((c) => (
            <Campo key={c.id} c={c} clave={`enc.${c.id}`} ctx={ctx} />
          ))}
        </section>
      )}

      {p.secciones.map((s) => (
        <Seccion key={s.id} sec={s} ctx={ctx} />
      ))}

      {sueltas.length > 0 && (
        <section className="rounded-xl border bg-card p-4 md:p-5">
          <h2 className="font-semibold">Aprobación del permiso</h2>
          <Firmas lista={sueltas} ctx={ctx} />
        </section>
      )}

      {e.estado === "activo" && p.id === "PER-05" && (
        <section className="grid gap-2 rounded-xl border bg-card p-4 md:p-5">
          <Label htmlFor="fin-tarea">Hora de fin de la tarea en caliente</Label>
          <Input id="fin-tarea" type="datetime-local" className="max-w-64" value={e.valores["fin_tarea"] ?? ""} onChange={(x) => editar((y) => void (y.valores["fin_tarea"] = x.target.value))} />
          <p className="text-xs text-muted-foreground">La finalización se firma como mínimo 2 horas después, con vigilancia.</p>
        </section>
      )}

      <details className="rounded-xl border bg-card p-4 text-sm md:p-5">
        <summary className="cursor-pointer font-medium">Historial y notas de la transcripción</summary>
        <ul className="mt-2 grid gap-1">
          {e.historial.map((h, i) => (
            <li key={i}>
              {fechaHora(h.en)} · {NOMBRE_ESTADO[h.estado]} · {persona(h.personaId)?.nombre}
              {h.nota ? ` · ${h.nota}` : ""}
            </li>
          ))}
        </ul>
        <p className="mt-3 font-medium">Transcripción: {p.transcripcion.estado}</p>
        <ul className="mt-1 list-disc pl-5 text-muted-foreground">
          {p.transcripcion.notas.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </details>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 px-4 py-3 backdrop-blur md:left-(--sidebar-width) md:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground tabular-nums">
            {ev.respondidas}/{ev.total} respondidas
            {ev.problemas.some((x) => x.nivel === "bloquea") ? " · hay reglas que bloquean" : ""}
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {e.estado === "borrador" && (
              <Button
                disabled={paraRevision.length > 0 || !esLider}
                title={!esLider ? "Lo envía la persona responsable del trabajo" : paraRevision.join(" · ")}
                onClick={() => {
                  mover("en_revision");
                  toast.success("Enviado al coordinador para autorizar.");
                }}
              >
                Enviar a revisión
              </Button>
            )}
            {e.estado === "en_revision" && (
              <>
                {(p.id === "PER-01" || p.id === "PER-04") && (
                  <div className="flex items-center gap-2">
                    <Label htmlFor="valido-hasta" className="text-xs">
                      Válido hasta
                    </Label>
                    <Input id="valido-hasta" type="datetime-local" className="h-9 w-auto" disabled={!esCoord} value={e.valores["validez.hasta"] ?? ""} onChange={(x) => editar((y) => void (y.valores["validez.hasta"] = x.target.value))} />
                  </div>
                )}
                <Button variant="outline" disabled={!esCoord} onClick={() => mover("borrador", undefined, "Devuelto por el coordinador")}>
                  Devolver
                </Button>
                <Button
                  disabled={!esCoord || paraAutorizar.length > 0 || ev.problemas.some((x) => x.nivel === "bloquea")}
                  title={!esCoord ? "Autoriza el coordinador de tareas" : paraAutorizar.join(" · ")}
                  onClick={() => {
                    mover("autorizado", (x) => void (x.venceEn = calcularVencimiento(p.id, ahora(), x.valores["validez.hasta"])));
                    toast.success("Permiso autorizado. Se activa al iniciar la tarea.");
                  }}
                >
                  Autorizar
                </Button>
              </>
            )}
            {e.estado === "activo" && (
              <Button disabled={paraCerrar.length > 0} title={paraCerrar.join(" · ")} onClick={() => mover("cerrado")}>
                Cerrar el permiso
              </Button>
            )}
            {!["cerrado", "cancelado"].includes(e.estado) && (
              <Button variant="ghost" onClick={() => mover("cancelado", undefined, "Cancelado")}>
                Cancelar
              </Button>
            )}
          </div>
        </div>
        {e.estado === "borrador" && <Faltantes titulo="Para enviar a revisión falta:" lista={paraRevision} />}
        {e.estado === "en_revision" && <Faltantes titulo="Para autorizar falta:" lista={paraAutorizar} />}
        {e.estado === "autorizado" && <p className="text-sm text-muted-foreground">Autorizado. Pasa a activo cuando se inicia la tarea, con las firmas del día completas.</p>}
        {e.estado === "activo" && <Faltantes titulo="Para cerrar falta:" lista={paraCerrar} />}
      </div>
    </div>
  );
}
