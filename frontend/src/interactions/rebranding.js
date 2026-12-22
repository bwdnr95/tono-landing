;(() => {
  const scope = document.querySelector('.re91'),
    photos = Array.from(scope.querySelectorAll('[data-photo]')),
    box = document.getElementById('enlarge91'),
    img = new Image(),
    nav = box.querySelectorAll('button')
  let ix = 0,
    lastFocus
  function showPic(step) {
    ix = (step + photos.length) % photos.length
    const at = photos[ix],
      pic = at.querySelector('img')
    img.alt = pic.alt
    img.src = pic.src
    if (!img.isConnected) box.querySelector('.zoombar91').before(img)
    box.querySelector('#label91').textContent = at.dataset.photo
    box.querySelector('[aria-live]').textContent = ix + 1 + ' / ' + photos.length
  }
  photos.forEach((button, index) =>
    button.addEventListener('click', () => {
      lastFocus = button
      showPic(index)
      box.showModal()
      document.documentElement.style.overflow = 'hidden'
    }),
  )
  nav[0].onclick = () => box.close()
  nav[1].onclick = () => showPic(ix - 1)
  nav[2].onclick = () => showPic(ix + 1)
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') showPic(ix + 1)
    if (e.key === 'ArrowLeft') showPic(ix - 1)
  })
  box.addEventListener('click', (e) => {
    if (e.target === box) box.close()
  })
  box.addEventListener('close', () => {
    document.documentElement.style.overflow = ''
    lastFocus?.focus({ preventScroll: true })
  })
  const tabs = Array.from(document.querySelectorAll('.switch91 button'))
  tabs.forEach((t, j) =>
    t.addEventListener('click', () => {
      tabs.forEach((v, k) => {
        v.setAttribute('aria-pressed', String(k === j))
        document.getElementById(v.getAttribute('aria-controls')).hidden = j !== k
      })
      document.getElementById('caption91').textContent = j
        ? '옛 상가 주방　·　완공 전 렌더링'
        : '제주 구옥 주방　·　시공 전 설계 치수 (mm)'
    }),
  )
  const fields = ['invest', 'lost', 'months'].map((id) => document.getElementById(id)),
    out = document.getElementById('answer')
  function calc() {
    const [a, b, n] = fields.map((x) => x.valueAsNumber)
    if (fields.some((i) => !i.validity.valid) || a < 0 || b < 0 || n <= 0) {
      out.textContent = '금액과 개월 수를 확인해 주세요'
      return
    }
    if (fields.some((i) => i.value === '')) {
      out.textContent = '입력 전'
      return
    }
    const amount = Math.ceil(((a + b) * 10000) / n)
    out.textContent = Number.isSafeInteger(amount)
      ? amount.toLocaleString('ko-KR') + '원'
      : '금액을 확인해 주세요'
  }
  fields.forEach((i) => i.addEventListener('input', calc))
  document.getElementById('clear91').onclick = () => {
    fields.forEach((i) => (i.value = ''))
    calc()
    fields[0].focus()
  }
})()
