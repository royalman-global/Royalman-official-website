import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // bundled into the page-writing step, so Node can import it
  ssr: { noExternal: ['react-helmet-async'] },
  plugins: [
    react(),
  ],
  preview: {
    allowedHosts: ['rdc.royalmancloud.com'],
  },
});
