import { resolve } from 'path';
import { defineConfig } from 'vite';

const CLEAN_PAGES = [
  '/the-grounds-by-aldar',
  '/thank-you',
  '/privacy-policy',
  '/terms-conditions',
];

function cleanUrlPlugin() {
  return {
    name: 'clean-url-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url.startsWith('/questionnaire') || req.url.startsWith('/questionaire')) {
          res.writeHead(301, { Location: '/' });
          res.end();
          return;
        }
        // Redirect old /quiz slug to /assessment
        if (req.url === '/quiz' || req.url === '/quiz/' || req.url.startsWith('/quiz?') || req.url.startsWith('/quiz/')) {
          const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
          res.writeHead(301, { Location: '/assessment' + query });
          res.end();
          return;
        }
        // Redirect old /oasis slug to /the-oasis-emaar
        if (req.url === '/oasis' || req.url === '/oasis/' || req.url.startsWith('/oasis?') || req.url.startsWith('/oasis/')) {
          const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
          res.writeHead(301, { Location: '/the-oasis-emaar' + query });
          res.end();
          return;
        }
        if (req.url === '/dubai-hills' || req.url === '/dubai-hills/' || req.url.startsWith('/dubai-hills?') || req.url.startsWith('/dubai-hills/')) {
          const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
          res.writeHead(301, { Location: '/dubai-hills-estate' + query });
          res.end();
          return;
        }
        // Serve clean URLs (.html) for all campaign pages
        for (const page of CLEAN_PAGES) {
          if (req.url === page || req.url.startsWith(page + '?')) {
            const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
            req.url = page + '.html' + query;
            next();
            return;
          }
          if (req.url === page + '/' || req.url.startsWith(page + '/?')) {
            const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
            req.url = page + '.html' + query;
            next();
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [cleanUrlPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        theGroundsByAldar: resolve(__dirname, 'the-grounds-by-aldar/index.html'),
        theGroundsByAldarRoot: resolve(__dirname, 'the-grounds-by-aldar.html'),
        thankYou: resolve(__dirname, 'thank-you/index.html'),
        thankYouRoot: resolve(__dirname, 'thank-you.html'),
        privacyPolicy: resolve(__dirname, 'privacy-policy/index.html'),
        privacyPolicyRoot: resolve(__dirname, 'privacy-policy.html'),
        termsConditions: resolve(__dirname, 'terms-conditions/index.html'),
        termsConditionsRoot: resolve(__dirname, 'terms-conditions.html'),
      },
    },
  },
  server: {
    host: true,
    port: 5175,
    open: false,
    proxy: {
      '/geo': {
        target: 'https://ipwho.is',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/geo/, '/')
      },
      '/api/crm': {
        target: 'https://crm.coreunitysolutions.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api\/crm/, '/api/webhooks/leads')
      },
      '/api': {
        target: 'https://crm.coreunitysolutions.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
  preview: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://crm.coreunitysolutions.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
