// vite.config.js
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

export default defineConfig({
  server:{

  },
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions : {
        enabled : false
      },
      manifest: {
        name: 'My App',
        short_name: 'My App',
        description: 'My awesome app',
        theme_color: '#ffffff',
        icons: [
          {
            src: '/icons/Group131.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/Group131-2.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"), // @을 src로 설정
    },
  },
});
