import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served by GitHub Pages at /data-science-portfolio/
export default defineConfig({ base: '/data-science-portfolio/', plugins: [react()] })
