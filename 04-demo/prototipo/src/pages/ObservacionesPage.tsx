import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { useDatos } from "@/datos/store";
import { useSession } from "@/context/SessionContext";
import { LV } from "@/dominio/plantillas";
import { aCsv, COLUMNAS_FORMS, diaDe, estadoObservacion, exportarObservacion } from "@/dominio/reglas";
import { Button } from "@/components/ui/button";
import { Aviso, Insignia, Seccion } from "@/components/mara/ui";

export default function ObservacionesPage() {
  const { estado, cambiar, persona, ahora } = useDatos();
  const { personaId } = useSession();
  const [soloRegistradas, setSoloRegistradas] = useState(true);
  const hoy = diaDe(ahora());

  const opts = estado.opts.filter((o) => !soloRegistradas || o.registrada);
  const filas = opts.flatMap((o) => {
    const t = estado.tareas.find((x) => x.id === o.tareaId);
    const empresa = t && /contratista/i.test(t.empresa) ? t.empresa : "Alumbrera";
    return o.observaciones.map((obs) => exportarObservacion(o, obs, persona(o.inspectorId), empresa));
  });
  const acciones = estado.opts.flatMap((o) =>
    o.acciones.map((a) => ({ a, o, obs: o.observaciones.find((x) => x.id === a.observacionId) })),
  );
  const csv = aCsv([COLUMNAS_FORMS, ...filas]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(csv);
      toast.success("Copiado. Se puede pegar en Excel.");
    } catch {
      toast.error("No se pudo copiar desde esta página.");
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-5 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Observaciones y acciones</h1>
        <p className="text-sm text-muted-foreground">Lo que hoy se carga a mano en el Forms, generado desde las OPT, con el seguimiento de cada acción.</p>
      </div>

      <Seccion titulo="Acciones" descripcion="Una observación queda abierta hasta que se cierran todas sus acciones.">
        {acciones.length === 0 ? (
          <p className="text-sm text-muted-foreground">Todavía no hay acciones. Se crean desde una observación que requiere otra acción.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th className="py-2 pr-3 font-medium">Acción</th>
                  <th className="py-2 pr-3 font-medium">Asignada a</th>
                  <th className="py-2 pr-3 font-medium">Vence</th>
                  <th className="py-2 pr-3 font-medium">OT</th>
                  <th className="py-2 pr-3 font-medium">Estado</th>
                  <th className="py-2 font-medium" />
                </tr>
              </thead>
              <tbody>
                {acciones.map(({ a, o, obs }) => {
                  const vencida = a.estado === "abierta" && !!a.vencimiento && a.vencimiento < hoy;
                  return (
                    <tr key={a.id} className="border-b align-top">
                      <td className="py-2 pr-3">
                        {a.accionRequerida || <span className="text-muted-foreground">Sin descripción</span>}
                        <Link to={`/tareas/${o.tareaId}/opt`} className="block text-xs text-muted-foreground hover:underline">
                          {obs?.descripcion.slice(0, 70)}
                        </Link>
                      </td>
                      <td className="py-2 pr-3 whitespace-nowrap">{persona(a.asignadaA)?.nombre ?? "—"}</td>
                      <td className={`py-2 pr-3 whitespace-nowrap tabular-nums ${vencida ? "font-medium text-red-600" : ""}`}>{a.vencimiento || "—"}</td>
                      <td className="py-2 pr-3">{a.ot || "—"}</td>
                      <td className="py-2 pr-3">
                        <Insignia tono={a.estado === "cerrada" ? "verde" : vencida ? "rojo" : "ambar"}>{a.estado === "cerrada" ? "Cerrada" : vencida ? "Vencida" : "Abierta"}</Insignia>
                      </td>
                      <td className="py-2 text-right">
                        {a.estado === "abierta" && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={a.asignadaA !== personaId && a.apruebaId !== personaId}
                            title={a.asignadaA !== personaId && a.apruebaId !== personaId ? "La cierra quien la tiene asignada o quien la aprueba" : undefined}
                            onClick={() => cambiar((b) => void (b.opts.find((x) => x.id === o.id)!.acciones.find((x) => x.id === a.id)!.estado = "cerrada"))}
                          >
                            Cerrar
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Seccion>

      <Seccion
        titulo="Exportación al sistema de observaciones"
        descripcion={LV.exportacion_forms.nota}
        accion={
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={soloRegistradas} onChange={(e) => setSoloRegistradas(e.target.checked)} />
              Solo OPT registradas
            </label>
            <Button size="sm" variant="outline" disabled={!filas.length} onClick={copiar}>
              Copiar para Excel
            </Button>
          </div>
        }
      >
        {filas.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay observaciones {soloRegistradas ? "en OPT registradas" : ""} todavía.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-max text-xs">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  {COLUMNAS_FORMS.map((c) => (
                    <th key={c} className="max-w-48 py-2 pr-3 align-bottom font-medium">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filas.map((f, i) => (
                  <tr key={i} className="border-b align-top">
                    {f.map((v, j) => (
                      <td key={j} className="max-w-64 py-2 pr-3">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Aviso tono="azul" className="mt-3">
          {estado.opts.reduce((n, o) => n + o.observaciones.filter((x) => estadoObservacion(x, o.acciones) === "abierta").length, 0)} observaciones abiertas. Cuando se cierra una acción, la columna «Abierta o cerrada» se actualiza sola.
        </Aviso>
      </Seccion>
    </div>
  );
}
