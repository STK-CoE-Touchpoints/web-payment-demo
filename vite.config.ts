import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@shared-payment-platform/payment-sdk': path.resolve(
        __dirname,
        './external/shared-payment-platform/libs/payment-sdk/src/index.ts'
      ),
      '@shared-payment-platform/payment-ui-web': path.resolve(
        __dirname,
        './external/shared-payment-platform/libs/payment-ui-web/src/index.ts'
      ),
    },
  },
  server: {
    fs: {
      // Permite que Vite lea archivos TypeScript del submodule fuera de src
      allow: [
        path.resolve(__dirname, '.'),
        path.resolve(__dirname, './external/shared-payment-platform'),
      ],
    },
  },
});
