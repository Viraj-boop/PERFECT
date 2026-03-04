import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      host: "0.0.0.0", // More universal than "::" for local dev
      port: 8080,
      strictPort: true, // Prevents Vite from trying the next available port
      hmr: {
        overlay: true, // Re-enabled: helps catch errors during dev
      },
    },
    plugins: [
      react(),
    ],
    resolve: {
      alias: {
        // Standard path aliasing
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
      sourcemap: mode === "development",
      minify: "esbuild",
      rollupOptions: {
        output: {
          // Improves caching by splitting heavy dependencies
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },
    },
  };
});