import { Outlet } from "react-router";
import { ThemeProvider } from "next-themes";
import { ThemeColor } from "@/components/theme-color";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "@/context/SessionContext";
import { DatosProvider } from "@/datos/store";

const Providers = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <ThemeColor />
      <DatosProvider>
        <SessionProvider>
          <Outlet />
        </SessionProvider>
      </DatosProvider>
      <Toaster />
    </ThemeProvider>
  );
};

export default Providers;
