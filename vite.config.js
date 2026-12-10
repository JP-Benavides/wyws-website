import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        drowsyDriving: resolve(root, 'drowsy-driving.html'),
        substances: resolve(root, 'substances.html'),
      },
    },
  },
});
