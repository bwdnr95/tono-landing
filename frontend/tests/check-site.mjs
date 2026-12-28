import assert from 'node:assert/strict'
import './check-channel.mjs'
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
const { redirects } = JSON.parse(read('vercel.json', '..'))
for (const { source, destination } of redirects.filter(({ source }) => source.startsWith('/media/'))) {
  assert(source !== destination && existsSync(join('dist', destination)), 'media redirect ' + source)
}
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
  // Search Advisor counts inline SVG titles in addition to the page title.
  test((html.match(/<title\b/gi) || []).length === 1, 'only one title in the entire document')
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    test(/\bsrc="[^"]+"/.test(img), 'render images only when a source is available')
    test(/\balt="[^"]+"/.test(img) || /\balt=""[^>]*aria-hidden="true"/.test(img), 'image alt: ' + img)
  }
  if (p === '/service/rebranding')
    test(/<svg\b[^>]*aria-label="옛 상가 주방의 설계안[^"]*"/.test(html), 'accessible kitchen plan')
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
  const company = graph.find((x) => x['@id'] === host + '/#organization')
  test(footer?.includes('href="tel:0647639500">위탁운영 전화 상담 064-763-9500 · 24시간'), 'visible consultation hours')
  const support = company.contactPoint
  test(support.telephone === company.telephone && support.contactType === '숙소 위탁운영 상담', 'owner telephone')
  test(support.areaServed?.name === '대한민국', 'nationwide consultation')
  const hours = support.hoursAvailable
  test(new Set(hours.dayOfWeek).size === 7 && hours.opens === '00:00' && hours.closes === '23:59', 'consultation hours')
  const blog = 'https://blog.naver.com/tono-operation'
  const daangn = 'https://www.daangn.com/kr/local-profile/%ED%86%A0%EB%85%B8-%EC%98%A4%ED%8D%BC%EB%A0%88%EC%9D%B4%EC%85%98-tono-operation-zrt6dmhfse5x/'
  test(footer?.includes('href="' + daangn + '"'), 'official Daangn link')
  test(footer?.includes('href="' + blog + '"'), 'official blog link')
  for (const profile of [blog, daangn, 'https://www.instagram.com/tono_operation/', 'https://map.naver.com/p/entry/place/2040180120']) {
    test(company?.sameAs?.includes(profile), 'organization profile ' + profile)
  }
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
  test(company.sameAs.some((s) => s.startsWith('https://www.google.com/maps/place/') && s.endsWith('0x20cfaa37abdf3b38')), 'Google Maps profile')
  if (p === '/contact') {
    test(html.includes('id="ownerCall89"') && html.includes('24시간 전화 상담'), 'management phone consultation')
    test(html.includes('온라인 문의는 남겨주신 전화번호나 이메일로 답변드립니다.'), 'web reply expectations')
  }
  if (p === '/about') {
    test(html.includes('href="/service/management#pension-operations"'), 'promise to field record')
    test(html.includes('좋은 환대를 우연에 맡기지 않습니다.'), 'hospitality commitment')
  }
  if (p === '/service/software') {
    for (const amount of ['27만 원', '640만 원'])
      test([...html.matchAll(/<span data-nosnippet[^>]*>([^<]*)<[/]span>/g)].some(([, text]) =>
        text.includes('예시') && text.includes(amount)), 'label and isolate demo amounts ' + amount)
    test(html.includes('배분 전 금액') && html.includes('실제 지급액'), 'distinguish payouts from demo profit')
  }
  const subject = graph.find((x) => x['@id'] === url + '#page').mainEntity
  if (p === '/' || p === '/service/management') {
    const main = html.split('<main>')[1].split('</main>')[0]
    const intro = main.split('</section>')[0]
    const id = p === '/' ? 'owner-visit' : 'onsite-response'
    const answer = main.split('id="' + id + '"')[1]?.split('</details>')[0]
    for (const phrase of ['전체 위탁운영', '365일 24시간', '현장 대응']) {
      test(intro.includes(phrase) && desc.includes(phrase), 'on-site promise in first screen and description: ' + phrase)
      test(answer?.includes(phrase), 'on-site FAQ: ' + phrase)
    }
    test(answer.includes('새벽') && answer.includes('직접 방문'), 'overnight attendance, not just telephone coverage')
    test(!/현장 출동.{0,50}따라 달라집니다|현장 응대를 어떻게 나눠/.test(main), 'consistent on-site responsibility')
  }
  if (subject?.['@type'] === 'Service' && p !== '/service/management')
    test(!subject.hoursAvailable, 'full management hours must not carry over to other services')
  if (p === '/service/management') {
    const owner = html.split('<template id="owner85">')[1]?.split('</template>')[0]
    const summary = owner?.match(/<img [^>]*data-key="summary"[^>]*>/)?.[0]
    test(summary?.includes('정산 대상 기간') && summary.includes('정산 예시') && !summary.includes('점유율'),
      'owner settlement preview describes a period, not occupancy')
    test(html.includes('class="sheet-scene" data-nosnippet'), 'isolate settlement examples from snippets')
    test(html.includes('월간 경영보고서 예시'), 'identify the sample hotel report in the title')
    test(html.includes('https://blog.naver.com/tono-operation/224525871722'), 'field guide case study')
    test(!html.includes('사장님'), 'owner terminology')
    const service = subject
    test(service.serviceType.includes('전체 위탁운영'), 'on-site hours apply only to full management')
    assert.deepEqual(service.hoursAvailable, hours, 'full management has its own round-the-clock service hours')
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
    test(service.areaServed.includes('제주·부산') && service.areaServed.includes('현장 여건') && body.includes('현장 여건'), 'onsite scope differs from consultation')
    test(body.includes('토노를 세우기 전, 창업 멤버들은 제주 호텔에서'), 'founders before company')
    test(body.includes('긴급 현장 대응과 정산'), 'on-site service included in full management')
    const hotel = body.split('id="hotel-operations"')[1]?.split('</section>')[0]
    const pension = body.split('id="pension-operations"')[1]?.split('</section>')[0]
    for (const [section, subject, terms] of [
      [hotel, '호텔·리조트 위탁운영', ['채널별', '프런트', '손익', '계약 양도·양수', '판매·정산 권한', '자체 개발한', 'TONO', '자동화', '인건비', '영업이익']],
      [pension, '독채·펜션 위탁운영', ['총액', '객실별', '입실 전', '시설 관리', 'TONO', '청소팀', '기존 계약과 근무 일정']],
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
    const scope = body.split('id="scope81"')[1]?.split('</section>')[0]
    const repair = scope?.match(/<details open[^>]*>([\s\S]*?)<[/]details>/)?.[1]
    const estimateIntro = scope?.split('<img')[0]
    for (const term of ['토노오퍼레이션이 여러 업체에서 직접 비교견적을 받아 소유주께 보고', '비용과 일정', '추천안', '진행 여부를 결정'])
      test(estimateIntro?.includes(term), 'repair decision before the photo ' + term)
    test(repair?.includes('소유주께 먼저 승인을 받습니다'), 'approval beyond agreed repairs')
    test(repair.includes('새벽에도 토노가 직접 방문'), 'attendance separate from spending authority')
    const staff = body.split('id="cleaning-team"')[1]?.split('</details>')[0]
    test(staff?.includes('토노가 대체 인력을 배치'), 'operator takes responsibility for staffing')
    test(topics.find(([name]) => name === '위탁운영 가능 지역과 범위')?.[2].includes('계약 전'), 'assess coverage before contracting')
    const repairTopic = '현장 대응과 수선비 승인'
    test(repair.includes('href="/contact?service=manage&amp;topic=' + repairTopic + '"'), 'repair contact')
    test(topics.find(([name]) => name === repairTopic)?.[2].includes('직접 비교견적'), 'repair consultation copy')
    for (const [query, topic] of [
      ['제주 호텔 위탁운영', '호텔·리조트 위탁운영'],
      ['제주 펜션 위탁운영', '독채·펜션 위탁운영'],
      ['펜션 위탁운영을 맡겨도 지금 청소팀', '기존 청소팀과 위탁운영'],
    ]) {
      const answer = body.split(/<details\b[^>]*>/).map((part) => part.split('</details>')[0])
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
  assert.equal(scale.split('위탁운영·예약대행·프로그램 이용 합계').length, 2)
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
