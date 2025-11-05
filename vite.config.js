import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['hotel48.png', 'hotel96.png', 'hotel192.png'],
      manifest: {
        name: 'hotelbook',
        short_name: 'hotelbook',
        description: 'Hotel booking application',
        theme_color: '#1976d2',
        icons: [
          {
            src: '/hotel48.png',
            sizes: '48x48',
            type: 'image/png'
          },
          {
            src: '/hotel96.png',
            sizes: '96x96',
            type: 'image/png'
          },
          {
            src: '/hotel192.png',
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
