import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
// Project convention: component files use the .js extension, so both the
// React plugin and esbuild are told to treat .js files as JSX.
export default defineConfig({
  plugins: [
    react({ include: /\.[jt]sx?$/ }),
    tailwindcss(),
  ],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
})
