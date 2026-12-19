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
