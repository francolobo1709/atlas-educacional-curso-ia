import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    port: 5173,
    strictPort: false
  },
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "react-vendor";
          }
          if (id.includes("src/app/assets.js") || id.includes("src/app/buildClass.js")) {
            return "app-core";
          }
          const classMatch = id.match(/src\/classes\/(clase-\d+-[^/]+)\//);
          if (classMatch) {
            return classMatch[1];
          }
        }
      }
    }
  }
});
