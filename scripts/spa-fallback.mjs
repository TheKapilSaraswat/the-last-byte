import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { resolveSiteUrl } from './site-url.mjs'

const dist = resolve(process.cwd(), 'dist')
const indexPath = resolve(dist, 'index.html')
const html = readFileSync(indexPath, 'utf8')
const siteUrl = resolveSiteUrl(process.env)

copyFileSync(indexPath, resolve(dist, '404.html'))

writeFileSync(
  resolve(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  'utf8',
)

writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <lastmod>2026-12-12</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>${siteUrl}/privacy</loc>\n    <lastmod>2026-12-12</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.3</priority>\n  </url>\n</urlset>\n`,
  'utf8',
)

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function setTitle(source, title) {
  return source.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
}

function setMeta(source, attribute, name, value) {
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attribute}="${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*\\scontent=")[^"]*(")`,
    'i',
  )
  if (pattern.test(source)) {
    return source.replace(pattern, (_, prefix, suffix) => `${prefix}${escapeHtml(value)}${suffix}`)
  }
  return source.replace('</head>', `    <meta ${attribute}="${name}" content="${escapeHtml(value)}" />\n  </head>`)
}

function setCanonical(source, url) {
  const pattern = /(<link\s+rel="canonical"\s+href=")[^"]*(")/i
  if (pattern.test(source)) {
    return source.replace(pattern, (_, prefix, suffix) => `${prefix}${escapeHtml(url)}${suffix}`)
  }
  return source.replace('</head>', `    <link rel="canonical" href="${escapeHtml(url)}" />\n  </head>`)
}

function removeStructuredData(source) {
  return source.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
}

function prepareRouteHtml(source) {
  const withoutRedirect = source.replace(
    /<script>\s*\(function \(\) \{[\s\S]*?\}\)\(\);\s*<\/script>/i,
    '',
  )
  // Inject the root base URL immediately after <head> so every relative URL
  // (favicon, apple-touch-icon, bundled JS/CSS) resolves against the site root
  // rather than the current route directory. GitHub Pages serves routes like
  // /privacy/ with a trailing slash, so asset tags placed before <base> would
  // otherwise 404 at /privacy/assets/… .
  return withoutRedirect.replace(/<head([^>]*)>/i, `<head$1>\n    <base href="/" />`)
}

function writeRoute(route, transform) {
  const routeDir = resolve(dist, route)
  mkdirSync(routeDir, { recursive: true })
  writeFileSync(resolve(routeDir, 'index.html'), transform(prepareRouteHtml(html)), 'utf8')
}

const privacyDescription =
  'How The Last Byte collects, uses and retains information, including first-party analytics, and how to opt out or request deletion.'
const privacySocialDescription =
  'Our privacy practices for enquiry data and first-party analytics, with choices to opt out or request deletion.'

writeRoute('privacy', (source) => {
  let output = removeStructuredData(source)
  output = setTitle(output, 'Privacy policy — The Last Byte')
  output = setMeta(output, 'name', 'description', privacyDescription)
  output = setMeta(output, 'property', 'og:title', 'Privacy policy — The Last Byte')
  output = setMeta(output, 'property', 'og:description', privacySocialDescription)
  output = setMeta(output, 'property', 'og:url', `${siteUrl}/privacy`)
  output = setMeta(output, 'name', 'twitter:title', 'Privacy policy — The Last Byte')
  output = setMeta(output, 'name', 'twitter:description', privacySocialDescription)
  return setCanonical(output, `${siteUrl}/privacy`)
})

writeRoute('admin', (source) => {
  let output = removeStructuredData(source)
  output = setTitle(output, 'Admin — The Last Byte')
  output = setMeta(output, 'name', 'robots', 'noindex, nofollow')
  output = setMeta(output, 'name', 'description', 'Private admin dashboard for The Last Byte.')
  output = setMeta(output, 'property', 'og:title', 'Admin — The Last Byte')
  output = setMeta(output, 'property', 'og:description', 'Private admin dashboard.')
  output = setMeta(output, 'property', 'og:url', `${siteUrl}/admin`)
  output = setMeta(output, 'name', 'twitter:title', 'Admin — The Last Byte')
  output = setMeta(output, 'name', 'twitter:description', 'Private admin dashboard.')
  return setCanonical(output, `${siteUrl}/admin`)
})

console.log('Created dist/404.html, dist/privacy/index.html, dist/admin/index.html, robots.txt and sitemap.xml.')
