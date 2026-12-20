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
  test(!/현장\s*관리/.test(html), 'use 위탁운영 for the service and describe on-site tasks explicitly')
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
  if (p === '/service/management') {
    const service = graph.find((x) => x['@id'] === url + '#page').mainEntity
    const body = html.split('<main>')[1].split('</main>')[0]
    const heading = body.match(/<h1[^>]*>(.*?)<[/]h1>/)?.[1]
    test(heading?.includes('숙소 위탁운영'), 'management heading')
    test(title.includes('위탁운영') && title.includes('호텔') && title.includes('펜션'), 'owner searches')
    for (const source of ['/', '/service']) {
      const main = data.get(source).match(/<main[^>]*>(.*?)<[/]main>/s)?.[1]
      test(main?.includes('href="/service/management"'), 'inbound link from ' + source)
    }
    test(service['@type'] === 'Service' && service['@id'] === url + '#subject', 'service identity')
    test(service.provider['@id'] === host + '/#organization', 'service provider')
    test(
      service.description === desc && html.includes('property="og:description" content="' + desc + '"'),
      'shared summary',
    )
    test(service.availableChannel.serviceUrl === host + '/contact?service=manage', 'consultation URL')
    for (const type of ['호텔', '리조트', '생활숙박시설', '펜션', '독채', '풀빌라']) {
      test(body.includes(type) && service.audience.audienceType.includes(type), type)
    }
    test(body.includes('제주·부산') && body.includes('전국 어디서든 상담'), 'regional scope')
    test(body.includes('토노를 세우기 전, 창업 멤버들은 제주 호텔에서'), 'founders before company')
    test(body.includes('긴급 현장 대응과 정산'), 'on-site service included in full management')
    const hotel = body.split('id="hotel-operations"')[1]?.split('</section>')[0]
    const pension = body.split('id="pension-operations"')[1]?.split('</section>')[0]
    for (const [section, subject, terms] of [
      [hotel, '호텔·리조트 위탁운영', ['채널별', '프런트', '손익', '계약 양도·양수', '판매·정산 권한', '자체 개발한', 'TONO', '자동화', '인건비', '영업이익']],
      [pension, '독채·펜션 위탁운영', ['총액', '객실별', '입실 전', '시설 관리', 'TONO']],
    ]) {
      test(section?.includes('href="/contact?service=manage&amp;topic=' + subject + '"'), subject)
      for (const term of terms) test(section.includes(term), subject + ' ' + term)
    }
    for (const id of ['hotel-operations', 'pension-operations', 'handover'])
      test(body.includes('href="#' + id + '"'), 'shortcut to ' + id)
    const hotelLead = hotel.split('class="operationsLead">')[1]?.split('</p>')[0]
    for (const term of ['TONO', '자동화', '인건비', '영업이익'])
      test(hotelLead?.includes(term) && desc.includes(term), 'hotel summary ' + term)
    for (const word of ['월간 경영보고서', '시연용 수치', '평균 객실 단가', '영업이익률', 'RevPAR', '인건비율', 'data-nosnippet'])
      test(hotel.includes(word), 'monthly report ' + word)
    for (const word of ['일상으로 돌아가실 수 있도록', '현장 매뉴얼', 'TONO 객실 점검표', '/media/tech-d004026c.jpeg'])
      test(pension.includes(word), 'field manual ' + word)
    test((pension.match(/<figure id="manual-/g) || []).length === 4, 'four rooms')
    test(body.includes('선수금') && body.includes('미수금'), 'existing reservation settlement')
    const topics = JSON.parse(read('src/interactions/topics.json', '.')).manage
    for (const [query, topic] of [
      ['제주 호텔 위탁운영', '호텔·리조트 위탁운영'],
      ['제주 펜션 위탁운영', '독채·펜션 위탁운영'],
    ]) {
      const answer = body.split('<details>').map((part) => part.split('</details>')[0])
        .find((part) => part.includes('<summary>' + query))
      test(
        answer?.includes('<p>') && answer.includes('href="/contact?service=manage&amp;topic=' + topic + '"'),
        query,
      )
      test(topics.some(([name]) => name === topic), 'registered topic ' + topic)
    }
    test(body.includes('href="/contact?service=manage&amp;topic=위탁운영 가능 지역과 범위"'), 'handover enquiry')
  }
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
