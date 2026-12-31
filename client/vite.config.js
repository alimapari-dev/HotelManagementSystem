import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ["@react-three/drei", "@react-three/fiber", "three"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("pdfjs-dist")) return "pdf-vendor";
          if (id.includes("konva") || id.includes("react-konva")) return "konva-vendor";
          if (id.includes("@react-three") || id.includes("\\three\\") || id.includes("/three/")) {
            return "three-vendor";
          }
          if (id.includes("react-dom") || id.includes("react-router") || id.includes("\\react\\") || id.includes("/react/")) {
            return "react-vendor";
          }
        },
      },
    },
  },
  server: { port: 3000, strictPort: true },
});
