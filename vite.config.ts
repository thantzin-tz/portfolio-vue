import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite';

// Match the Vercel rewrite for trailing slashes in local development and preview.
function productsRoute(server: ViteDevServer | PreviewServer) {
  server.middlewares.use((req, _res, next) => {
    req.url = req.url?.replace(/^\/products\/(?=\?|$)/, '/products.html');
    next();
  });
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [
      vue(),
      tailwindcss(),
      { name: 'products-route', configureServer: productsRoute, configurePreviewServer: productsRoute },
    ],
    build: {
      rollupOptions: {
        input: ['index.html', 'privacy.html', 'products.html'],
      },
    },
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
