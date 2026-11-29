import { defineConfig } from 'vite';

// Library build: src/index.ts -> dist/index.js (ES module).
// Type declarations are emitted separately by tsc (tsconfig.build.json).
export default defineConfig({
  build: {
    lib: {
      // Two entries: the code (index) and the package stylesheet (style). Keeping the
      // stylesheet out of src/index.ts stops a CSS import leaking into the published
      // type declarations. Output: dist/index.js and dist/style.css.
      entry: {
        index: 'src/index.ts',
        style: 'src/styles/index.css',
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    // Required for a CSS file to be a build entry in library mode.
    cssCodeSplit: true,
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
