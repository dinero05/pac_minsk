import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// The built site (folder "site") must also open as a plain static page:
// via VS Code Live Server ("Open with Live Server") or by double-clicking
// site/index.html (file://). Browsers block type="module" scripts on file://,
// so the bundle is built as one classic script and loaded with "defer".
function classicScript(): Plugin {
  return {
    name: "classic-script",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler: (html) =>
        html
          .replace(/<script type="module" crossorigin/g, "<script defer")
          .replace(/<link rel="stylesheet" crossorigin/g, "<link rel=\"stylesheet\"")
          .replace(/\s*<!-- static-open:start -->[\s\S]*?<!-- static-open:end -->/, ""),
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), classicScript()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  build: {
    outDir: "site",
    emptyOutDir: true,
    modulePreload: false,
    rollupOptions: { output: { format: "iife", inlineDynamicImports: true } },
  },
});