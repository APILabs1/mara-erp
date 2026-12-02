import { CheckIcon, PenLineIcon, TriangleAlertIcon, OctagonXIcon, InfoIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useDatos } from "@/datos/store";
import { useSession } from "@/context/SessionContext";
import type { RegistroFirma } from "@/dominio/tipos";

export const fechaHora = (ms: number) =>
  new Intl.DateTimeFormat("es-AR", { dateStyle: "short", timeStyle: "short" }).format(new Date(ms));

export const fechaLarga = (ms: number) =>
  new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(ms));

const TONOS = {
  neutro: "bg-muted text-foreground border-border",
  azul: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-900",
  verde: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-900",
  ambar: "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-900",
  rojo: "bg-red-50 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200 dark:border-red-900",
} as const;
export type Tono = keyof typeof TONOS;

export function Insignia({ tono = "neutro", children, className }: { tono?: Tono; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap", TONOS[tono], className)}>
      {children}
    </span>
  );
}

export function Aviso({ tono = "ambar", children, className }: { tono?: "ambar" | "rojo" | "azul" | "verde"; children: React.ReactNode; className?: string }) {
  const Icono = tono === "rojo" ? OctagonXIcon : tono === "azul" ? InfoIcon : tono === "verde" ? CheckIcon : TriangleAlertIcon;
  return (
    <div className={cn("flex gap-2 rounded-md border px-3 py-2 text-sm", TONOS[tono], className)} role={tono === "rojo" ? "alert" : undefined}>
      <Icono className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function AreaTexto({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export function Selector({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-9 w-full rounded-md border border-input bg-transparent px-2 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm dark:bg-input/30",
        className,
      )}
      {...props}
    />
  );
}

/** Botones SÍ / NO / N/A. Las respuestas sombreadas del formulario se ven con trama. */
export function Escala({
  opciones,
  valor,
  onChange,
  sombreadas = [],
  deshabilitado,
  nombre,
}: {
  opciones: string[];
  valor: string | undefined | null;
  onChange: (v: string) => void;
  sombreadas?: string[];
  deshabilitado?: boolean;
  nombre: string;
}) {
  return (
    <div role="radiogroup" aria-label={nombre} className="inline-flex shrink-0 overflow-hidden rounded-md border">
      {opciones.map((o) => {
        const activo = valor === o;
        const sombra = sombreadas.includes(o);
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={activo}
            disabled={deshabilitado}
            onClick={() => onChange(o)}
            title={sombra ? "Respuesta sombreada en el formulario: requiere consultar al coordinador" : undefined}
            className={cn(
              "h-9 min-w-12 border-l px-3 text-sm font-medium first:border-l-0 disabled:cursor-not-allowed disabled:opacity-60",
              sombra && !activo && "bg-[repeating-linear-gradient(135deg,transparent_0_4px,var(--muted)_4px_8px)]",
              activo && o === "SI" && "bg-emerald-600 text-white",
              activo && o === "NO" && "bg-red-600 text-white",
              activo && o !== "SI" && o !== "NO" && "bg-foreground text-background",
              !activo && "hover:bg-accent",
            )}
          >
            {o === "SI" ? "SÍ" : o}
          </button>
        );
      })}
    </div>
  );
}

/** Firma con la persona activa. Si la firma corresponde a otra persona, explica a quién. */
export function Firma({
  etiqueta,
  registro,
  esperadoId,
  onFirmar,
  deshabilitado,
  motivo,
}: {
  etiqueta: string;
  registro: RegistroFirma | undefined;
  esperadoId?: string | null;
  onFirmar: () => void;
  deshabilitado?: boolean;
  motivo?: string;
}) {
  const { persona } = useDatos();
  const { personaId } = useSession();
  const otro = !!esperadoId && esperadoId !== personaId;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2">
      <div className="min-w-0">
        <div className="text-sm font-medium">{etiqueta}</div>
        {registro ? (
          <div className="text-xs text-muted-foreground">
            Firmó {persona(registro.personaId)?.nombre} · {fechaHora(registro.en)}
          </div>
        ) : (
          <div className="text-xs text-muted-foreground">
            {esperadoId ? `Firma: ${persona(esperadoId)?.nombre}` : "Sin firmar"}
            {motivo ? ` · ${motivo}` : ""}
          </div>
        )}
      </div>
      {registro ? (
        <Insignia tono="verde">
          <CheckIcon className="size-3" aria-hidden="true" /> Firmado
        </Insignia>
      ) : (
        <Button
          size="sm"
          variant="outline"
          disabled={deshabilitado || otro}
          onClick={onFirmar}
          title={otro ? `Cambiá a ${persona(esperadoId)?.nombre} arriba a la derecha para firmar` : undefined}
        >
          <PenLineIcon aria-hidden="true" /> Firmar
        </Button>
      )}
    </div>
  );
}

export function Seccion({ titulo, descripcion, accion, children, className }: { titulo: string; descripcion?: React.ReactNode; accion?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-xl border bg-card p-4 md:p-5", className)}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold tracking-tight">{titulo}</h2>
          {descripcion && <p className="text-sm text-muted-foreground">{descripcion}</p>}
        </div>
        {accion}
      </div>
      {children}
    </section>
  );
}

/** Pasa a texto lo que venga de una plantilla: cadena, número, lista u objeto. */
export function aTexto(x: unknown): string {
  if (x === null || x === undefined) return "";
  if (typeof x === "string") return x;
  if (typeof x === "number" || typeof x === "boolean") return String(x);
  if (Array.isArray(x)) return x.map(aTexto).filter(Boolean).join(" · ");
  if (typeof x === "object") {
    const o = x as Record<string, unknown>;
    if (typeof o.texto === "string") return o.texto;
    return Object.values(o).map(aTexto).filter(Boolean).join(" · ");
  }
  return "";
}

/** Muestra un texto de plantilla; si es una lista, como lista. */
export function Texto({ valor, className }: { valor: unknown; className?: string }) {
  if (Array.isArray(valor))
    return (
      <ul className={cn("list-disc pl-5", className)}>
        {valor.map((v, i) => (
          <li key={i}>{aTexto(v)}</li>
        ))}
      </ul>
    );
  const t = aTexto(valor);
  return t ? <p className={className}>{t}</p> : null;
}
