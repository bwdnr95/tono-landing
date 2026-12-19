import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const host = 'https://www.tono-operation.com'
const pages = [
  '/',
  '/service',
  '/portfolio',
  '/contact',
  '/service/management',
  '/service/reservation',
  '/service/software',
  '/service/rebranding',
  '/portfolio/jeju-house',
  '/about',
]
const htmlPath = (p) => join(p.slice(1), 'index.html')
const read = (f, dir = 'dist') => readFileSync(join(dir, f), 'utf8')
const sitemap = read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
assert.deepEqual(urls.sort(), pages.map((x) => host + x).sort())
const robots = read('robots.txt')
assert(
  robots.includes('Sitemap: ' + host + '/sitemap.xml') &&
    /Allow: \//.test(robots) &&
    !/Disallow:\s*\//.test(robots),
)
for (const asset of [
  'favicon.ico',
  'tono-favicon.png',
  'google33d6145e00c3d0f7.html',
  'naver88f7983608770bb8f2aa7bc5525b7d7c.html',
])
  assert(existsSync(join('dist', asset)), asset)
assert(!existsSync('dist/review.html'))
const data = new Map(pages.map((p) => [p, read(htmlPath(p))]))
const titles = new Set(),
  descriptions = new Set()
let count = 0
for (const [p, html] of data) {
  const test = (value, label) => assert(value, p + ' ' + label)
  const url = host + p
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]
  test(footer?.includes('대표자 : 문병욱') && footer.includes('625-49-00981'), 'business details')
  test(footer?.includes('© 2027 TÓNO OPERATION. All rights reserved.'), 'copyright')
  test(footer?.includes('https://www.instagram.com/tono_operation/'), 'Instagram link')
  test(
    html.includes('data-preview="false"') &&
      html.includes('content="index,follow,max-image-preview:large"') &&
      !html.includes('noindex'),
    'robots',
  )
  test(!/<!--SITE_|;base64,|TONO-.*?-93\.html/.test(html), 'draft residue')
  test((html.match(/<h1[ >]/g) || []).length === 1, 'h1 count')
  const title = html.match(/<title>(.*?)<\/title>/)?.[1],
    desc = html.match(/<meta name="description" content="(.+?)"/)?.[1]
  test(title && desc, 'title/description')
  titles.add(title)
  descriptions.add(desc)
  test(
    (html.match(/rel="canonical"/g) || []).length === 1 &&
      html.includes('rel="canonical" href="' + url + '"'),
    'canonical',
  )
  test(html.includes('property="og:url" content="' + url + '"'), 'og url')
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  test(og?.startsWith(host + '/media/') && existsSync(join('dist', new URL(og).pathname)), 'og image')
  const json = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]
  test(json, 'JSON-LD')
  const graph = JSON.parse(json)['@graph']
  test(
    graph.some((x) => x['@type'] === 'Organization' && x.name === '토노오퍼레이션') &&
      graph.some((x) => x['@id'] === url + '#page' && x.url === url),
    'graph',
  )
  if (p !== '/')
    test(
      graph.some((x) => x['@type'] === 'BreadcrumbList' && x.itemListElement.at(-1).item === url),
      'breadcrumbs',
    )
  for (const a of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
    const target = new URL(a[1].replaceAll('&amp;', '&'), url)
    if (target.origin !== host) continue
    const path = decodeURI(target.pathname)
    if (!data.has(path)) test(existsSync(join('dist', path)), 'missing ' + path)
    else if (target.hash)
      test(
        data.get(path).includes('id="' + decodeURIComponent(target.hash.slice(1)) + '"'),
        'missing anchor ' + target.href,
      )
    count++
  }
}
function checkScale(path, html) {
  const sections = html.match(/<section id="scale"[^>]*>[\s\S]*?<\/section>/g) || []
  assert.equal(sections.length, path === '/' ? 1 : 0, path + ' shows contract results only on home')
  if (path !== '/') return
  const [scale] = sections
  assert(!scale.includes('data-nosnippet'))
  const rooms = [...scale.matchAll(/<strong>(\d+)<\/strong>실/g)].map((m) => Number(m[1]))
  assert(scale.includes('<h2 id="scale-title">현재 운영 객실</h2>'))
  assert.deepEqual(rooms, [512, 192, 158, 162])
  assert.equal(rooms[0], rooms.slice(1).reduce((sum, n) => sum + n, 0))
  assert.deepEqual([...scale.matchAll(/숙소 (\d+)곳/g)].map((m) => Number(m[1])), [37, 20])
  assert(!scale.includes('scale-basis') && !scale.includes('내부 검토용 수치'))
  for (const slug of ['management', 'reservation', 'software'])
    assert(scale.includes('href="/service/' + slug + '"'))
}
for (const [path, html] of data) checkScale(path, html)
for (const anchor of ['pain', 'solution', 'service', 'about', 'contact']) {
  assert.equal(data.get('/').split(' id="' + anchor + '"').length, 2, 'legacy home link #' + anchor)
}
for (const path of ['/', '/about']) {
  const body = data.get(path).split('<main>')[1].split('</main>')[0]
  assert.match(
    body,
    /토노를 세우기 전, 창업 멤버들은 제주 호텔에서 7년간 함께 일하며 1,000객실 이상/,
    path + ' must attribute the experience to the founders before they started TONO',
  )
  assert(!body.includes('토노오퍼레이션은 7년간'))
  if (path === '/') assert(!body.match(/<section id="scale"[^>]*>[\s\S]*?<\/section>/)?.[0].includes('1,000객실'))
  assert(body.includes('작은 숙소에도') || body.includes('작은 숙소에서도'))
  assert(!body.includes('169객실') && !body.includes('80.7%'))
}
assert(data.get('/about').includes('왜 중·소규모 숙소에는 없는가?'))
assert.equal(titles.size, pages.length)
assert.equal(descriptions.size, pages.length)
if (existsSync('dist-review')) {
  assert(
    read('robots.txt', 'dist-review').includes('Disallow: /') && !existsSync('dist-review/sitemap.xml'),
  )
  assert(existsSync('dist-review/review.html'))
  for (const p of pages) {
    const preview = read(htmlPath(p), 'dist-review')
    checkScale(p, preview)
    assert(
      preview.includes('content="noindex,nofollow"') && preview.includes('data-preview="true"'),
      p + ' review flags',
    )
  }
}
console.log(
  pages.length +
    ' canonical pages, sitemap, metadata, structured data, ' +
    count +
    ' local links and assets OK',
)
