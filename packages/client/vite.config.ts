import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
   plugins: [react(), tailwindcss()],
   resolve: {
      alias: {
         '@': path.resolve(__dirname, './src'),
      },
   },
   server: {
      proxy: {
         '/api': 'http://localhost:3000',
         // Proxy API requests to the backend server
         // This assumes your backend server is running on http://localhost:3000
         // Adjust the target URL
         //  as needed
      },
   },
});
