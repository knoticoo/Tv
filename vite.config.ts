import react from "@vitejs/plugin-react";
import NpmImport from "less-plugin-npm-import";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  // Relative base is friendlier for webOS packaging / local serving.
  base: "./",
  resolve: {
    // `ilib`'s `index.js` contains conditional requires for platform loaders including a
    // (currently unpublished) `ilib-qt.js`. Aliasing avoids Rollup trying to resolve it.
    alias: [
      {
        find: /^ilib$/,
        replacement: path.resolve(__dirname, "node_modules/ilib/lib/ilib.js")
      }
    ]
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        // Enact Sandstone Less files use webpack-style "~" imports.
        plugins: [new (NpmImport as unknown as { new (opts: unknown): unknown })({ prefix: "~" })]
      }
    }
  },
  server: {
    port: 5173,
    strictPort: true
  },
  build: {
    outDir: "dist"
  }
});

