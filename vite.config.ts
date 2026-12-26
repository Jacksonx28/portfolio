import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  root: "app",
  publicDir: "../public",
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "../dist", emptyOutDir: true, assetsDir: "assets/site" },
});
