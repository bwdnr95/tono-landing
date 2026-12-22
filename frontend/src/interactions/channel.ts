// Keep only a channel name for this tab. No referrer URL or campaign text is stored.
const hosts: Record<string, string[]> = {
  google: ['google.com', 'google.co.kr'],
  bing: ['bing.com'],
  // Match product domains before the general Naver referrer.
  naver_blog: ['blog.naver.com'],
  naver_place: ['place.naver.com', 'map.naver.com'],
  naver: ['naver.com', 'naver.me'],
  kakao: ['pf.kakao.com'],
  chatgpt: ['chatgpt.com', 'chat.openai.com'],
  instagram: ['instagram.com'],
  daangn: ['daangn.com', 'daangn.kr'],
}
const key = 'tono:channel'

function getChannel() {
  const source = new URLSearchParams(location.search).get('utm_source')?.trim().toLowerCase()
  const referrer = document.referrer ? new URL(document.referrer) : null
  for (const [channel, domains] of Object.entries(hosts)) {
    if (source === channel || domains.includes(source || '')) return channel
  }
  if (referrer && referrer.origin !== location.origin) {
    const host = referrer.hostname
    return Object.keys(hosts).find((channel) =>
      hosts[channel].some((name) => host === name || host.endsWith('.' + name)),
    ) || 'other'
  }
  const active = sessionStorage.getItem(key)
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  if (active && (referrer || navigation?.type === 'reload' || navigation?.type === 'back_forward')) {
    return Object.hasOwn(hosts, active) || active === 'other' ? active : 'unknown'
  }
  return 'unknown'
}

function entryChannel() {
  if (document.body.dataset.preview === 'true') return 'unknown'
  try {
    const channel = getChannel()
    sessionStorage.setItem(key, channel)
    return channel
  } catch {
    // Private browsing may disallow session storage. Consultations must still work.
    return 'unknown'
  }
}

export const contactChannel = entryChannel()
