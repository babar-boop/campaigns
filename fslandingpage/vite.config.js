import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        thankyou: 'thank-you/index.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/api/crm': {
        target: 'https://crm.coreunitysolutions.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/crm/, '/api/webhooks/leads')
      }
    }
  }
});
