import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/api": { //path prefix that the proxy will intercept
        target: "http://localhost:4000", //backend server where requests are sent
        changeOrigin: true, // changes the origin of the request to match target server
      },
    },
  },
});

