import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Built files go to ../dashboard, which the governance server already serves at /gov/.
export default defineConfig({
  plugins: [react()],
  base: "/gov/",
  build: { outDir: "../dashboard", emptyOutDir: true, assetsDir: "assets" },
  server: { port: 5173, proxy: { "/gov/api": "http://127.0.0.1:8000", "/api": "http://127.0.0.1:8000" } },
});
