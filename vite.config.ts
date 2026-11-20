import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks(id) {
              if (!id.includes("node_modules")) return undefined;
              if (
                id.includes("react-dom") ||
                id.includes("/react/") ||
                id.includes("wouter")
              )
                return "react-vendor";
              if (
                id.includes("@trpc") ||
                id.includes("@tanstack/react-query") ||
                id.includes("superjson")
              )
                return "trpc-vendor";
              if (
                id.includes("@radix-ui") ||
                id.includes("cmdk") ||
                id.includes("lucide-react")
              )
                return "ui-vendor";
              return undefined;
            },
          },
        },
  },
  server: {
    host: true,
  },
}));
