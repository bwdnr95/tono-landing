import { paths } from '../site'
;(() => {
  const q = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s))
  const panel = q('#panel'),
    inside = q('#inside'),
    viewer = q('#reader')
  const setHeight = () => document.body.style.setProperty('--header87', q('#top').offsetHeight + 'px')
  setHeight()
  new ResizeObserver(setHeight).observe(q('#top'))
  function show(name) {
    inside.replaceChildren(q('#' + name).content.cloneNode(true))
    if (!panel.open) panel.showModal()
    panel.scrollTop = 0
    panel.querySelector('[data-close]').focus({ preventScroll: true })
  }
  for (const d of [viewer, panel]) {
    d.addEventListener('click', (e) => {
      if (e.target === d || e.target.closest('[data-close],a[href]')) d.close()
    })
    d.addEventListener('close', () => {
      if (d === panel) inside.replaceChildren()
      else field.replaceChildren()
    })
  }
  const zoom = q('#zoom'),
    field = q('.viewfield')
  function changeZoom(yes) {
    field.classList.toggle('large', yes)
    zoom.textContent = yes ? '전체 보기' : '크게 보기'
    field.scrollTop = 0
    field.scrollLeft = 0
  }
  zoom.onclick = () => changeZoom(!field.classList.contains('large'))
  function full(k, t) {
    const source = q('img[data-key="' + k + '"]')
    const image = new Image()
    image.alt = source.alt || t
    image.src = source.src
    field.replaceChildren(image)
    q('#viewtitle').textContent = t
    changeZoom(false)
    viewer.showModal()
  }
  document.addEventListener('click', (e) => {
    let el = e.target.closest('.first87 button,.first87 a')
    if (!el) return
    const { dialog, zoom85, title, feature } = el.dataset
    if (dialog) show(dialog)
    if (zoom85) full(zoom85, title)
    if (feature) {
      const label = {
        msg: '체크인 안내문 자동 발송',
        lock: '도어락 비밀번호 설정',
        kiosk: '키오스크 셀프 체크인',
      }
      all('.first87 [data-feature]').forEach((b) => b.setAttribute('aria-pressed', String(el === b)))
      all('.first87 [data-image]').forEach((n) => (n.hidden = feature !== n.dataset.image))
      let large = q('.first87 .proof:not([hidden]) button')
      q('.first87 .magnify').dataset.zoom85 = large.dataset.zoom85
      q('.first87 .magnify').dataset.title = large.dataset.title
      const ask = q('#chooseDemo')
      ask.firstChild.nodeValue =
        { kiosk: '키오스크', msg: '안내문 발송', lock: '도어락 설정' }[feature] + ' 시연 요청하기 '
      ask.dataset.topic = label[feature]
      ask.href = paths.contact + '?service=tech&topic=' + encodeURIComponent(label[feature])
    }
  })
})()
