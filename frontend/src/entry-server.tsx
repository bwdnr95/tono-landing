import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import { findPage, keys, officialProfiles, origin, pages, paths, type Page } from './site'

const allDay = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  opens: '00:00',
  closes: '23:59',
}
const organisation = {
  '@id': origin + '/#organization',
  '@type': 'Organization',
  name: '토노오퍼레이션',
  alternateName: ['TONO OPERATION', 'TÓNO OPERATION'],
  slogan: '좋은 환대를 우연에 맡기지 않습니다.',
  url: origin + '/',
  logo: origin + '/media/tono-logo.png',
  sameAs: Object.values(officialProfiles),
  telephone: '+82-64-763-9500',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: '숙소 위탁운영 상담',
    areaServed: { '@type': 'Country', name: '대한민국' },
    telephone: '+82-64-763-9500',
    hoursAvailable: allDay,
  },
  email: 'contact@tono-operation.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '동홍북로 27-11 3층',
    addressLocality: '서귀포시',
    addressRegion: '제주특별자치도',
    addressCountry: 'KR',
  },
  description: '제주 호텔 현장에서 출발한 토노오퍼레이션은 제주·부산을 중심으로 숙소 위탁운영을 맡고, 중소 숙소에도 전문 운영 체계를 제공하기 위해 숙소 운영 프로그램 TONO를 직접 개발합니다.',
}
const website = {
  '@type': 'WebSite',
  '@id': origin + '/#website',
  name: '토노오퍼레이션',
  alternateName: 'TONO OPERATION',
  url: origin + '/',
  inLanguage: 'ko-KR',
  publisher: { '@id': organisation['@id'] },
}
const services = ['manage', 'tech', 'book', 'renew'] as const
const serviceNames = {
  manage: '숙소 위탁운영',
  book: '숙소 예약대행과 객실 판매',
  renew: '숙소 리브랜딩 및 리모델링',
}
const previewImages: Partial<Record<Page, string>> = {
  home: 'home-39a465db.jpeg',
  manage: 'manage-18e71313.jpeg',
  tech: 'manage-3ec6759f.jpeg',
  book: 'book-60b11110.jpeg',
  renew: 'renew-4a871678.jpeg',
  jeju: 'renew-4a871678.jpeg',
  about: 'home-1b8033e9.jpeg',
}
const address = (key: Page) => origin + paths[key]
function schema(key: Page) {
  const page = pages[key],
    url = address(key)
  const owner = { '@id': organisation['@id'] }
  const hierarchy: Page[] = ['home']
  if (services.some((k) => k === key)) hierarchy.push('service')
  if (key === 'jeju') hierarchy.push('portfolio')
  if (key !== 'home') hierarchy.push(key)
  const crumbs = {
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: hierarchy.map((step, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: pages[step].nav,
      item: address(step),
    })),
  }
  const subject = { '@id': url + '#subject', url, description: page.description }
  function mainEntity() {
    if (key === 'tech')
      return {
        ...subject,
        '@type': 'SoftwareApplication',
        name: 'TONO',
        alternateName: 'TONIFY',
        applicationCategory: 'BusinessApplication',
        publisher: owner,
      }
    if (key === 'book' || key === 'manage' || key === 'renew') {
      return {
        ...subject,
        '@type': 'Service',
        name: serviceNames[key],
        serviceType: key === 'manage' ? '숙소 전체 위탁운영' : serviceNames[key],
        provider: owner,
        ...(key === 'manage' && {
          areaServed: '제주·부산 중심, 그 외 지역은 계약 전 현장 여건을 검토해 전체 위탁운영 가능 여부 확인',
          hoursAvailable: allDay,
          audience: {
            '@type': 'BusinessAudience',
            audienceType: '호텔·리조트, 생활숙박시설, 펜션·독채·풀빌라 소유주',
          },
          availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: address('contact') + '?service=manage',
            availableLanguage: 'ko',
          },
        }),
      }
    }
    if (key === 'service')
      return {
        ...subject,
        '@type': 'ItemList',
        name: '토노오퍼레이션의 서비스',
        itemListElement: services.map((k, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: pages[k].nav,
          url: address(k),
        })),
      }
    if (key === 'about' || key === 'home') return owner
    return undefined
  }
  const subtype: Partial<Record<Page, string>> = {
    about: 'AboutPage',
    contact: 'ContactPage',
    portfolio: 'CollectionPage',
    service: 'CollectionPage',
  }
  const document = {
    '@type': subtype[key] || 'WebPage',
    '@id': url + '#page',
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'ko-KR',
    isPartOf: { '@id': website['@id'] },
    publisher: owner,
    breadcrumb: key !== 'home' ? { '@id': crumbs['@id'] } : undefined,
    mainEntity: mainEntity(),
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [organisation, website, document, ...(key === 'home' ? [] : [crumbs])],
  }
}
function Head({ page, preview }: { page: Page; preview: boolean }) {
  const { title, description } = pages[page],
    url = address(page)
  const image = origin + '/media/' + (previewImages[page] || previewImages.home)
  const graph = JSON.stringify(schema(page)).replace(/</g, '\\u003c')
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={preview ? 'noindex,nofollow' : 'index,follow,max-image-preview:large'} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content="토노오퍼레이션" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="ko_KR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph }} />
    </>
  )
}
export const names = keys.map((key) => pages[key].nav)
export const urls = keys.map((key) => paths[key])
export const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...keys.map((key) => '  <url><loc>' + address(key) + '</loc></url>'),
  '</urlset>',
  '',
].join('\n')
export function render(template: string, path: string, preview: boolean) {
  const page = findPage(path)
  if (!page) throw new Error('Unknown page ' + path)
  if (!template.includes('<!--SITE_HEAD-->') || !template.includes('<!--SITE_CONTENT-->'))
    throw new Error('Missing static template markers')
  const markup = renderToStaticMarkup(<App page={page} />)
  return template
    .replace('<!--SITE_HEAD-->', () => renderToStaticMarkup(<Head page={page} preview={preview} />))
    .replace(
      '<body id="home">',
      '<body id="home" class="v80 page-' +
        page +
        '" data-page="' +
        page +
        '" data-preview="' +
        preview +
        '">',
    )
    .replace('<!--SITE_CONTENT-->', () => markup)
}
