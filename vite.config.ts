import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: true,
    port: 5173,
    hmr: {
      overlay: true,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: mode === "development",
    minify: "esbuild",
    target: "esnext",
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["framer-motion", "sonner"],
        },
      },
    },
  },
  define: {
    "process.env": {},
    "process.env.NODE_ENV": JSON.stringify(mode),
    "process.env.VITE_API_URL": JSON.stringify(process.env.VITE_API_URL || "http://localhost:5000/api"),
    "process.env.VITE_APP_ENV": JSON.stringify(process.env.VITE_APP_ENV || mode),
  },
}));
