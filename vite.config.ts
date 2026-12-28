import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

const root = new URL('./public/assets/collection/', import.meta.url)
const files = Object.fromEntries(readdirSync(root).map(name => {
  const data = readFileSync(new URL(name, root))
  return [name, { bytes: data.byteLength, revision: createHash('sha256').update(data).digest('hex').slice(0, 12) }]
}))

export default defineConfig({
  define: { __COLLECTION_FILES__: JSON.stringify(files) },
  base: './',
  plugins: [
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      injectRegister: false,
      injectManifest: { globPatterns: ['**/*.{html,js,css,woff2,webmanifest}', 'icons/hermitage-*.png'] },
      manifest: {
        id: './',
        start_url: './',
        scope: './',
        name: 'Эрмитаж — Китайская коллекция',
        short_name: 'Эрмитаж · Китай',
        description: 'Каталог и аудиогид по залу 351а',
        lang: 'ru',
        display: 'standalone',
        theme_color: '#f6f1e8',
        background_color: '#f6f1e8',
        icons: [
          { src: 'icons/hermitage-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/hermitage-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/hermitage-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
