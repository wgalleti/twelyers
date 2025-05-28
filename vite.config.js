import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  base: '/twelyers/',
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          // Vue core
          'vue-vendor': ['vue', 'vue-router'],
          
          // State management
          'pinia-vendor': ['pinia', 'pinia-plugin-persistedstate'],
          
          // UI components and icons
          'ui-vendor': ['lucide-vue-next', 'radix-vue'],
          
          // PDF generation
          'pdf-vendor': ['jspdf', 'html2canvas'],
          
          // Utility libraries
          'utils-vendor': [
            'class-variance-authority',
            'clsx',
            'tailwind-merge'
          ]
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]'
      }
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  optimizeDeps: {
    include: [
      'vue',
      'vue-router',
      'pinia',
      'pinia-plugin-persistedstate',
      'lucide-vue-next',
      'class-variance-authority',
      'clsx',
      'tailwind-merge'
    ],
    exclude: ['jspdf', 'html2canvas']
  }
}) 