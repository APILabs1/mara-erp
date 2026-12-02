import { ClipboardListIcon, EyeIcon } from "lucide-react";
import { Link } from "react-router";
import { NavMain } from "@/components/layout/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Tareas del día", url: "/", icon: ClipboardListIcon },
  { title: "Observaciones y acciones", url: "/observaciones", icon: EyeIcon },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="offcanvas" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="h-auto py-2">
              <Link to="/">
                <span className="grid size-8 place-items-center rounded-md bg-blue-600 text-xs font-bold text-white">MS</span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-semibold">Seguridad operativa</span>
                  <span className="block text-xs text-muted-foreground">Prototipo · datos de ejemplo</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <p className="px-2 pb-2 text-xs text-muted-foreground">
          Los datos quedan solo en este navegador. Nada se envía a ningún servidor.
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
