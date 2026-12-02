import { useState } from "react";
import { Navigate, Outlet } from "react-router";
import { CalendarClockIcon, RotateCcwIcon } from "lucide-react";
import { useSession } from "../context/SessionContext";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { ModeToggle } from "@/components/mode-toggle";
import { SkipLink } from "@/components/skip-link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useDatos } from "@/datos/store";
import { fechaLarga } from "@/components/mara/ui";
import { SelectorPersona } from "@/components/layout/nav-user";

const AuthProtectedRoute = () => {
  const { personaId } = useSession();
  const { ahora, pasarDia, reiniciar, estado } = useDatos();
  const [confirmar, setConfirmar] = useState(false);
  if (!personaId) return <Navigate to="/auth" replace />;
  return (
    <SidebarProvider>
      <SkipLink />
      <AppSidebar />
      <SidebarInset id="main">
        <header className="flex min-h-16 shrink-0 flex-wrap items-center gap-2 border-b px-4 py-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-4" />
          <span className="flex items-center gap-1.5 text-sm font-medium capitalize">
            <CalendarClockIcon className="size-4 text-muted-foreground" aria-hidden="true" />
            {fechaLarga(ahora())}
            {estado.desfase > 0 && <span className="text-xs font-normal normal-case text-muted-foreground">(simulado)</span>}
          </span>
          <Button size="sm" variant="ghost" onClick={pasarDia} title="Avanza el reloj un día para ver la firma diaria y los vencimientos">
            Pasar al día siguiente
          </Button>
          <div className="ml-auto flex items-center gap-1">
            <Button
              size="sm"
              variant={confirmar ? "destructive" : "ghost"}
              onClick={() => {
                if (confirmar) {
                  reiniciar();
                  setConfirmar(false);
                } else setConfirmar(true);
              }}
              onBlur={() => setConfirmar(false)}
              title="Borra lo cargado y vuelve a los datos de ejemplo"
            >
              <RotateCcwIcon aria-hidden="true" />
              <span className={confirmar ? "" : "sr-only md:not-sr-only"}>{confirmar ? "¿Borrar todo?" : "Reiniciar ejemplo"}</span>
            </Button>
            <SelectorPersona />
            <ModeToggle />
          </div>
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
};

export default AuthProtectedRoute;
