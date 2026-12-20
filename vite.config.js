import { defineConfig } from "vite";

// Relative paths work on GitHub Pages, a custom domain and locally.
export default defineConfig({ base: "./", server: { host: true } });
