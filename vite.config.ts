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
      // Peer dependencies are provided by the consuming application, never bundled.
      // Matches react, react-dom and subpaths such as react/jsx-runtime and react-dom/client.
      external: [/^react(-dom)?(\/.*)?$/],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
});
