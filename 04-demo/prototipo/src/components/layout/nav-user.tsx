import { ChevronDownIcon, LogOutIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "@/context/SessionContext";
import { useDatos } from "@/datos/store";
import { nombreRol } from "@/pages/AuthPage";

const iniciales = (nombre: string) =>
  nombre
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("");

/** "Ver como": cambia la persona que firma y aprueba. */
export function SelectorPersona() {
  const { personaId, entrar, salir } = useSession();
  const { estado, persona } = useDatos();
  const navigate = useNavigate();
  const actual = persona(personaId);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-2">
          <Avatar className="size-6 rounded-md">
            <AvatarFallback className="rounded-md text-[11px]">{iniciales(actual?.nombre ?? "?")}</AvatarFallback>
          </Avatar>
          <span className="hidden max-w-40 truncate text-left sm:inline">
            {actual?.nombre}
            <span className="block text-[11px] leading-tight font-normal text-muted-foreground">
              {actual?.roles.map(nombreRol).join(", ")}
            </span>
          </span>
          <ChevronDownIcon className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="font-normal text-muted-foreground">Actuar como</DropdownMenuLabel>
        {estado.personas.map((p) => (
          <DropdownMenuItem key={p.id} onSelect={() => entrar(p.id)} className={p.id === personaId ? "bg-accent" : ""}>
            <div className="min-w-0">
              <div className="truncate text-sm">{p.nombre}</div>
              <div className="truncate text-xs text-muted-foreground">{p.roles.map(nombreRol).join(", ")}</div>
            </div>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={async () => {
            await salir();
            navigate("/auth");
          }}
        >
          <LogOutIcon /> Salir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
