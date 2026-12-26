import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        'projects/index.html',
        'experience/index.html',
        'skills/index.html',
      ],
    },
  },
})
