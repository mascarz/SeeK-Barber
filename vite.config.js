import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg', 'icon-192x192.png', 'icon-512x512.png'],
            manifest: {
                name: 'SeeK Barber',
                short_name: 'SeeK Barber',
                description: 'Sistema de agendamento para barbearia',
                start_url: '/',
                display: 'standalone',
                background_color: '#0A0A0A',
                theme_color: '#FF6B00',
                orientation: 'portrait',
                icons: [
                    {
                        src: '/icon-192x192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: '/icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg}']
            }
        })
    ],
    base: '/',
});
