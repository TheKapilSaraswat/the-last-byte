const DEFAULT_SITE_URL = 'https://thelastbyte.in'

export function normalizeSiteUrl(raw) {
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

export function resolveSiteUrl(env = process.env) {
  return (
    normalizeSiteUrl(env.VITE_SITE_URL) ||
    normalizeSiteUrl(env.CF_PAGES_URL) ||
    DEFAULT_SITE_URL
  )
}
