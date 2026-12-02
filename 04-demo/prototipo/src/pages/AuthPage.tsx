import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Loader2Icon } from "lucide-react";
import { Navigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ModeToggle } from "@/components/mode-toggle";
import { useSession } from "@/context/SessionContext";
import { useDatos } from "@/datos/store";
import supabase from "@/supabase";

const NOMBRE_ROL = {
  lider: "Líder de la tarea",
  coordinador: "Coordinador de tareas",
  supervisor: "Supervisor responsable",
  participante: "Participante",
  mando_medio: "Mando medio",
} as const;

export const nombreRol = (r: keyof typeof NOMBRE_ROL) => NOMBRE_ROL[r];

function LoginSupabase() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const entrar = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err) {
      toast.error((err as Error).message || "No se pudo ingresar. Revisá el correo y la contraseña.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="grid gap-4" onSubmit={entrar}>
      <div className="grid gap-2">
        <Label htmlFor="login-email">Correo</Label>
        <Input id="login-email" type="email" autoComplete="email" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="login-password">Contraseña</Label>
        <Input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <Button type="submit" disabled={loading}>
        {loading && <Loader2Icon className="animate-spin" />}
        Ingresar
      </Button>
    </form>
  );
}

export function AuthPage() {
  const { session, personaId, entrar } = useSession();
  const { estado } = useDatos();

  if (personaId) return <Navigate to="/" replace />;

  const necesitaLogin = !!supabase && !session;

  return (
    <main className="relative grid min-h-svh place-items-center bg-muted p-4 sm:p-6">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      <div className="w-full max-w-xl rounded-xl border bg-card p-5 text-card-foreground shadow-sm sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight">Seguridad operativa · prototipo</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Análisis de riesgo, permisos de trabajo y OPT. Los datos son de ejemplo y quedan solo en este navegador.
        </p>
        {necesitaLogin ? (
          <div className="mt-6">
            <LoginSupabase />
          </div>
        ) : (
          <>
            <h2 className="mt-6 mb-2 text-sm font-medium">¿Con quién querés entrar?</h2>
            <p className="mb-3 text-sm text-muted-foreground">
              Cada persona tiene su rol en el flujo. Podés cambiar de persona en cualquier momento desde arriba a la derecha.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {estado.personas.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => entrar(p.id)}
                    className="w-full rounded-lg border px-3 py-2.5 text-left hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span className="block text-sm font-medium">{p.nombre}</span>
                    <span className="block text-xs text-muted-foreground">
                      {p.roles.map(nombreRol).join(", ")} · {p.empresa}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </main>
  );
}
