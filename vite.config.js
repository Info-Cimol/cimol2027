import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'public/assets/build',
    emptyOutDir: true,
    rollupOptions: {
      input: 'resources/js/app.js',
      output: { entryFileNames: 'app.js', assetFileNames: '[name][extname]' },
    },
  },
});
