import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0' // 允许外部访问，对真机调试很重要
  }
})

