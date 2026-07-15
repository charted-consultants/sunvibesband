import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  server: {
    open: true,
    port: 3002
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        gioiThieu: resolve(__dirname, 'gioi-thieu.html'),
        dichVu: resolve(__dirname, 'dich-vu.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        repertoire: resolve(__dirname, 'repertoire.html'),
        musicClasses: resolve(__dirname, 'music-classes.html'),
        lienHe: resolve(__dirname, 'lien-he.html')
      }
    }
  }
})
