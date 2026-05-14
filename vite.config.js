import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev-server proxy so the frontend can call the Flask backend without CORS issues.
// Frontend: http://127.0.0.1:5173
// Backend:  http://127.0.0.1:5000
//
// With this proxy:
// - Frontend code calls `/api/...`
// - Vite forwards it to the Flask server
// - The browser sees "same origin" requests during development
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true,
      },
    },
  },
});
