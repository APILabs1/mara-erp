import { createContext, use, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import supabase from "../supabase";
import LoadingPage from "../pages/LoadingPage";

// Dos modos:
// - Demostración (sin variables de Supabase): se entra eligiendo una persona de ejemplo.
// - Supabase: login real del template; después se elige con qué persona del prototipo actuar.
// En los dos, la persona elegida es la que firma y aprueba.

type Ctx = {
  session: Session | null;
  personaId: string | null;
  entrar: (personaId: string) => void;
  salir: () => Promise<void>;
};

const SessionContext = createContext<Ctx | null>(null);
const CLAVE = "mara-persona";

export const useSession = () => {
  const context = use(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};

const leerPersona = () => {
  try {
    return localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
};

type Props = { children: React.ReactNode };
export const SessionProvider = ({ children }: Props) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(!!supabase);
  const [personaId, setPersonaId] = useState<string | null>(leerPersona);

  useEffect(() => {
    if (!supabase) return;
    // Fires INITIAL_SESSION on subscribe, then on every sign in / out / refresh.
    // Keep this callback synchronous: awaiting other Supabase calls inside it can deadlock.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setIsLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const guardar = (id: string | null) => {
    setPersonaId(id);
    try {
      if (id) localStorage.setItem(CLAVE, id);
      else localStorage.removeItem(CLAVE);
    } catch {
      // sin almacenamiento: la persona dura lo que dure la pestaña
    }
  };

  const valor: Ctx = {
    session,
    personaId: supabase && !session ? null : personaId,
    entrar: guardar,
    salir: async () => {
      guardar(null);
      if (supabase) await supabase.auth.signOut();
    },
  };

  return <SessionContext value={valor}>{isLoading ? <LoadingPage /> : children}</SessionContext>;
};
