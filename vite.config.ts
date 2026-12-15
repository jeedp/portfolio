import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

// GitHub Pages serves this repo at /portfolio/. Vercel (and most other hosts) serve it at /.
const base = process.env.VERCEL ? '/' : process.env.BASE_PATH ?? '/portfolio/'

// A fingerprint of the résumé PDF, added to its links (resume.pdf?v=...), so browsers fetch the new file
// as soon as it changes instead of showing a cached copy.
const resumeVersion = createHash('sha256').update(readFileSync('public/resume.pdf')).digest('hex').slice(0, 8)

export default defineConfig({
  base,
  define: { __RESUME_VERSION__: JSON.stringify(resumeVersion) },
  plugins: [react(), tailwindcss()],
})
