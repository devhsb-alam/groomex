import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  plugins: [vue()],
  build: { outDir: 'dist-preview', assetsInlineLimit: 100000000, emptyOutDir: true, cssCodeSplit: false,
    lib: { entry: 'src/preview.js', formats: ['iife'], name: 'GroomexPreview', fileName: () => 'preview.js' },
    rollupOptions: { output: { inlineDynamicImports: true, assetFileNames: 'preview.[ext]' } } },
  define: { 'process.env.NODE_ENV': '"production"' }
})
