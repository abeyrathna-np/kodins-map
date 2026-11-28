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
    sourcemap: true,
    emptyOutDir: true,
  },
});
