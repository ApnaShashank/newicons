import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  build: {
    // Target modern browsers for smaller bundles
    target: 'es2020',
    // Inline small assets (< 4kb) as base64
    assetsInlineLimit: 4096,
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Source maps only in development
    sourcemap: false,
    // Minify with esbuild (fastest)
    minify: 'esbuild',
    rollupOptions: {
      output: {
        // Split vendor code into separate chunks for better caching
        manualChunks: {
          // React core stays separate
          'react-vendor': ['react', 'react-dom'],
          // Framer Motion is large — its own chunk
          'framer-motion': ['framer-motion'],
        },
        // Clean asset filenames with content hash for cache busting
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    // Warn when individual chunks exceed 500kb
    chunkSizeWarningLimit: 500,
  },

  // Optimize dependencies pre-bundling
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion'],
  },
})
