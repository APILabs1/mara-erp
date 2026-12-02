import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Las plantillas viven en 03-dominio/plantillas y son la única fuente:
// el prototipo las importa tal cual, sin copiarlas.
const plantillas = path.resolve(import.meta.dirname, "../../03-dominio/plantillas");

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: el build se puede servir desde cualquier carpeta o publicar como página estática.
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "@plantillas": plantillas,
    },
  },
  server: {
    fs: { allow: [import.meta.dirname, plantillas] },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
  },
});
