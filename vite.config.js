import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the build work on any host:
// GitHub Pages (/portfolio/), Cloudflare Pages (/), or opening dist locally.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
