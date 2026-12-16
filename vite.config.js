import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// الـ base هو المسار اللي الموقع هيتحط عليه.
// محليًا بيبقى "/" — وعلى GitHub Pages بيتحدد من اسم الريبو وقت الـ deploy
// (شوف ملف .github/workflows/deploy.yml).
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
