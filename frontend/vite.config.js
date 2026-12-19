import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const stub = (name) => fileURLToPath(new URL(`./scripts/ssr-stubs/${name}`, import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  // Só no build que gera o HTML das páginas (ver scripts/prerender.mjs).
  ...(isSsrBuild && {
    ssr: { noExternal: true },
    resolve: {
      alias: {
        "react-lazy-load-image-component/src": "react-lazy-load-image-component/src",
        "react-lazy-load-image-component": stub("lazy-image.js"),
        "react-slick": stub("slider.js"),
      },
    },
  }),
  server: {
    port: 3000,
  },
  build: {
    outDir: isSsrBuild ? ".ssr" : "build",
    copyPublicDir: !isSsrBuild,
    ...(isSsrBuild && { rollupOptions: { output: { entryFileNames: "[name].mjs" } } }),
  },
  // O projeto usa JSX em arquivos .js (padrão do CRA); o esbuild do Vite só
  // habilita JSX em .jsx/.tsx por padrão, então precisamos declarar explicitamente.
  esbuild: {
    loader: "jsx",
    include: /(src|ssr-stubs)\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
}));
