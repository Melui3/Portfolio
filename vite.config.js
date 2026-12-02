import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import maximumAttack from './scripts/maximum-attack-vite.mjs'

export default defineConfig({
  plugins: [maximumAttack(), react()],
  base: '/',
})
