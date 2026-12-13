import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

declare const process: { env: Record<string, string | undefined> }

function normalizeSiteUrl(raw: string | undefined): string {
  const value = String(raw ?? '').trim().replace(/\/+$/, '')
  if (!value) return ''
  try {
    const url = new URL(value)
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      value.includes('?') ||
      value.includes('#')
    ) {
      return ''
    }
    return value
  } catch {
    return ''
  }
}

process.env.VITE_SITE_URL =
  normalizeSiteUrl(process.env.VITE_SITE_URL || process.env.CF_PAGES_URL) ||
  'https://thelastbyte.in'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
  },
})
