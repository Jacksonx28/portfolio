import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  root: "app",
  publicDir: "../public",
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    assetsDir: "assets/site",
    // Keep React cacheable across portfolio content and illustration updates.
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom/client", "react/jsx-runtime"],
        },
      },
    },
  },
});
