import { defineConfig } from 'vite';

// Library build: src/index.ts -> dist/index.js (ES module).
// Type declarations are emitted separately by tsc (tsconfig.build.json).
export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'style',
    },
    rolldownOptions: {
      // Never bundled into the library output:
      // - React (peer dependency, provided by the application)
      // - OpenLayers (dependency, resolved and tree-shaken by the application's bundler)
      external: [/^react(-dom)?(\/.*)?$/, /^ol(\/.*)?$/],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
