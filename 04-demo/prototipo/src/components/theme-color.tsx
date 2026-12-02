import { useEffect } from "react";
import { useTheme } from "next-themes";

// Matches the browser UI color to the chosen theme, including a manual toggle
// that differs from the system setting. Values equal --background in index.css.
const colors = { light: "#ffffff", dark: "#09090b" };

export function ThemeColor() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (resolvedTheme !== "light" && resolvedTheme !== "dark") return;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute("content", colors[resolvedTheme]);
    }
  }, [resolvedTheme]);

  return null;
}
