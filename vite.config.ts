import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const src = path.resolve(import.meta.dirname, "src");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@workspace/api-client-react": path.resolve(src, "api-client/index.ts"),
      "@assets": path.resolve(src, "assets-brand"),
      "@": src,
    },
    dedupe: ["react", "react-dom", "three"],
  },
  server: { port: 5183, proxy: { "/api": "http://127.0.0.1:8080" } },
  preview: { port: 4183 },
});
