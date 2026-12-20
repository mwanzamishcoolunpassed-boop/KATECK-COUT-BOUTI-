import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative asset paths also work when hosted from a GitHub Pages subfolder.
export default defineConfig({ base: './', plugins: [react()] })
