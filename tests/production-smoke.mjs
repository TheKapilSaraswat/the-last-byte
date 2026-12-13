import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { resolveSiteUrl } from '../scripts/site-url.mjs'

const dist = path.join(process.cwd(), 'dist')
const read = (file) => fs.readFileSync(path.join(dist, file), 'utf8')
const exists = (file) => fs.existsSync(path.join(dist, file))
const siteUrl = resolveSiteUrl(process.env)

assert.ok(exists('index.html'), 'dist/index.html is missing')
assert.ok(exists('404.html'), 'dist/404.html is missing')
assert.equal(read('404.html'), read('index.html'), 'SPA fallback does not match index.html')

const redirects = read('_redirects')
for (const rule of [
  '/admin /admin/index.html 200',
  '/admin/ /admin/index.html 200',
  '/privacy /privacy/index.html 200',
  '/privacy/ /privacy/index.html 200',
  '/* /index.html 200',
]) {
  assert.ok(redirects.includes(rule), `_redirects is missing: ${rule}`)
}

const html = read('index.html')
for (const marker of [
  '<title>The Last Byte',
  'name="description"',
  `rel="canonical" href="${siteUrl}/"`,
  `property="og:image" content="${siteUrl}/og-image.png"`,
  'application/ld+json',
  'src="./assets/',
]) {
  assert.ok(html.includes(marker), `index.html is missing: ${marker}`)
}
assert.ok(!html.includes('/src/main.tsx'), 'index.html still references unbundled source')

const privacyHtml = read('privacy/index.html')
const adminHtml = read('admin/index.html')
for (const marker of [
  '<title>Privacy policy — The Last Byte</title>',
  `rel="canonical" href="${siteUrl}/privacy"`,
  'name="description"',
]) {
  assert.ok(privacyHtml.includes(marker), `privacy/index.html is missing: ${marker}`)
}
assert.ok(!privacyHtml.includes('application/ld+json'), 'privacy page still has home structured data')
assert.ok(privacyHtml.includes('<base href="/" />'), 'privacy page has no absolute asset base')
assert.ok(!privacyHtml.includes("path.replace(/\\/+$/, '')"), 'privacy page still redirects trailing slash')
for (const marker of [
  '<title>Admin — The Last Byte</title>',
  'name="robots"',
  'content="noindex, nofollow"',
  `rel="canonical" href="${siteUrl}/admin"`,
]) {
  assert.ok(adminHtml.includes(marker), `admin/index.html is missing: ${marker}`)
}
assert.ok(!adminHtml.includes('application/ld+json'), 'admin page still has home structured data')
assert.ok(adminHtml.includes('<base href="/" />'), 'admin page has no absolute asset base')
assert.ok(!adminHtml.includes("path.replace(/\\/+$/, '')"), 'admin page still redirects trailing slash')

// Route pages are served from GitHub Pages as /privacy/ and /admin/ (trailing
// slash). Their relative asset URLs must therefore resolve against the site
// root, which requires <base href="/"> to appear BEFORE the first asset tag.
// Otherwise /privacy/assets/… and /admin/assets/… 404 and the SPA never mounts.
function assertRootBaseBeforeAssets(source, route, label) {
  const baseMatch = source.match(/<base\s+href="([^"]*)"\s*\/?>/i)
  assert.ok(baseMatch, `${label}: missing <base> tag`)
  assert.equal(baseMatch[1], '/', `${label}: <base> href should be "/"`)

  const firstAsset = source.match(/(?:src|href)="([^"]*assets\/[^"]+)"/i)
  assert.ok(firstAsset, `${label}: no bundled asset reference found`)

  const baseIndex = source.indexOf(baseMatch[0])
  const assetIndex = source.indexOf(firstAsset[1])
  assert.ok(
    baseIndex !== -1 && assetIndex !== -1,
    `${label}: could not locate <base> and asset offsets`,
  )
  assert.ok(
    baseIndex < assetIndex,
    `${label}: <base> must appear before the first asset reference (base@${baseIndex}, asset@${assetIndex})`,
  )

  // Resolve the first asset the way a browser would with the route served at a
  // trailing slash, using the page's <base> element.
  const documentUrl = `${siteUrl}/${route}/`
  const baseUrl = new URL(baseMatch[1], documentUrl)
  const resolved = new URL(firstAsset[1], baseUrl).href
  const expected = `${siteUrl}/${firstAsset[1].replace(/^\.\//, '')}`
  assert.equal(
    resolved,
    expected,
    `${label}: asset should resolve from the site root (got ${resolved}, expected ${expected})`,
  )
  assert.ok(
    !resolved.includes(`/${route}/assets/`),
    `${label}: asset resolves under /${route}/ and would 404 on GitHub Pages: ${resolved}`,
  )
}

assertRootBaseBeforeAssets(privacyHtml, 'privacy', 'privacy/index.html')
assertRootBaseBeforeAssets(adminHtml, 'admin', 'admin/index.html')

if (siteUrl !== 'https://thelastbyte.in') {
  for (const file of [
    'index.html',
    '404.html',
    'privacy/index.html',
    'admin/index.html',
    'robots.txt',
    'sitemap.xml',
  ]) {
    assert.ok(
      !read(file).includes('https://thelastbyte.in/'),
      `${file} still contains production URLs in a staging build`,
    )
  }
}

const assets = fs.readdirSync(path.join(dist, 'assets'))
assert.ok(assets.some((file) => file.endsWith('.js')), 'no JavaScript bundle found')
assert.ok(assets.some((file) => file.endsWith('.css')), 'no CSS bundle found')

for (const file of [
  'favicon.svg',
  'apple-touch-icon.png',
  'og-image.png',
  'robots.txt',
  'sitemap.xml',
]) {
  assert.ok(exists(file), `${file} was not copied into dist`)
}

console.log('Production build smoke test passed.')
