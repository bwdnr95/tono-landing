import { $, $$, group } from './site'
import { showEvidence } from './evidence'
function report58(k) {
  group('report', k)
  for (const id of ['comparison', 'share', 'transfer']) $('#' + id).hidden = id !== k
}
document.addEventListener('click', (e) => {
  let n = e.target.closest('button')
  if (!n) return
  const d = n.dataset
  if (d.report || d.switch) {
    report58(d.report || d.switch)
    if (d.switch || n.hidden || n.closest('[hidden]'))
      $('#settlement [aria-pressed=true]').focus({ preventScroll: true })
  }
  if (d.evidence) showEvidence(d.evidence)
})
document.querySelectorAll('.card83').forEach((card) => {
  const buttons = [...card.querySelectorAll('[data-mode83]')]
  for (const button of buttons)
    button.addEventListener('click', () => {
      for (const b of buttons) {
        b.setAttribute('aria-pressed', String(b === button))
        document.getElementById(b.getAttribute('aria-controls')).hidden = b !== button
      }
    })
})

const guide = document.querySelector('.fieldGuide')
if (guide) {
  const photos = guide.querySelector('.fieldPhotos')
  const options = [...guide.querySelectorAll('.fieldSelect button')]
  let index = 0
  function displayRoom(next) {
    index = (next + options.length) % options.length
    options.forEach((button, i) => {
      const active = index === i
      button.setAttribute('aria-pressed', String(active))
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active
    })
  }
  options.forEach((button, i) => button.addEventListener('click', () => displayRoom(i)))
  for (const arrow of guide.querySelectorAll('[data-step-room]')) {
    arrow.addEventListener('click', () => displayRoom(index + Number(arrow.dataset.stepRoom)))
  }
  let start
  photos.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null
  }, { passive: true })
  photos.addEventListener('touchend', (event) => {
    if (!start) return
    const end = event.changedTouches[0]
    const distance = end.clientX - start.clientX
    if (Math.abs(distance) > 40 && Math.abs(distance) > Math.abs(end.clientY - start.clientY) * 1.5)
      displayRoom(index + (distance < 0 ? 1 : -1))
    start = null
  })
}
