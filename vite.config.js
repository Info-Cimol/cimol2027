import { defineConfig } from 'vite';

export default defineConfig({
  // The CodeIgniter public directory contains the application entrypoint and uploads.
  // It must not be copied into the Vite output directory, which is nested under public.
  publicDir: false,
  build: {
    outDir: 'public/assets/build',
    emptyOutDir: true,
    rollupOptions: {
      input: 'resources/js/app.js',
      output: { entryFileNames: 'app.js', assetFileNames: '[name][extname]' },
    },
  },
});
