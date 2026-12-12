import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Built to dist/, framed by shot.html for the portfolio case study.
export default defineConfig({
  plugins: [react()],
  base: "/landstarone/dist/",
});
