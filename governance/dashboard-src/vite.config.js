import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Default build writes to ../dashboard (served by governance/run_governed.py at /gov/).
// Static GitHub Pages builds override VITE_BASE=/BugBusters/, VITE_OUT_DIR, and VITE_STATIC_MODE=1.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || "/gov/",
  build: {
    outDir: process.env.VITE_OUT_DIR || "../dashboard",
    emptyOutDir: true,
    assetsDir: "assets",
  },
  server: { port: 5173, proxy: { "/gov/api": "http://127.0.0.1:8000", "/api": "http://127.0.0.1:8000" } },
});
