// Keep server-rendered content visible until it actually enters the viewport.
// No waiting class, scroll handler or replay when the reader scrolls back up.
const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

if (!preference.matches && 'IntersectionObserver' in window) {
  const frames = [
    '.pair80 > a > img',
    '.ownerBody .detailPic',
    '.convert90 figure',
    '#design .trip91 .photo91',
    '#local80 :is(.kitchen, .before, .objects) figure > img',
    '.renewal76 .feature76',
  ].join(',')
  const copy = '.field80 h2, .brand80 .bound, .endcap80 h2, .decision80 h2, .featureIntro h2'
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (preference.matches || target.matches(':focus-within') || target.closest(':target')) continue
        target.setAttribute('data-enter', target.matches(frames) ? 'frame' : 'copy')
        const finish = (event: Event) => {
          if (event.target !== target) return
          target.removeAttribute('data-enter')
          target.removeEventListener('animationend', finish)
          target.removeEventListener('animationcancel', finish)
        }
        target.addEventListener('animationend', finish)
        target.addEventListener('animationcancel', finish)
      }
    },
    { rootMargin: '0px 0px -5% 0px' },
  )

  for (const item of document.querySelectorAll(frames + ',' + copy)) observer.observe(item)
  preference.addEventListener('change', () => observer.disconnect(), { once: true })
}
