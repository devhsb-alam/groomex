import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { allPaths } from './src/data/paths.js'

export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    script: 'async',
    dirStyle: 'nested',
    formatting: 'minify',
    includedRoutes: () => [...allPaths(), '/404/']
  }
})
