// Changes: VITE_BASE supports Lode operator reverse-proxy mount at /admin/paperclip (assets + router).
import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function viteBase(): string {
  const raw = (process.env.VITE_BASE ?? "/").trim() || "/";
  return raw.endsWith("/") ? raw : `${raw}/`;
}

export default defineConfig({
  base: viteBase(),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      lexical: path.resolve(__dirname, "./node_modules/lexical/Lexical.mjs"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3100",
        ws: true,
      },
    },
  },
});
