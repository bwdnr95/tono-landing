import { $, $$, dialog, inside, mod } from './site'
const gallery = [
  [
    '13',
    '빛이 드는 노천탕',
    '온수와 배수 상태, 손이 닿는 곳에 놓인 수건까지. 입실 전에 확인할 일은 공간마다 다릅니다.',
    '유리 지붕 아래 목조 노천탕',
  ],
  [
    '11',
    '햇살이 스미는 침실',
    '아침 햇빛이 깊이 드는 방이라면 블라인드가 끝까지 잘 내려가는지 살핍니다.',
    '아침 햇살이 비치는 침실과 마당',
  ],
  [
    '15',
    '함께 요리하는 저녁',
    '조리 도구를 정돈하고, 지난 손님이 쓰고 간 주방의 환기와 청소를 확인합니다.',
    '나무 서까래와 창 아래의 부엌',
  ],
  [
    '9',
    '불이 켜진 수영장',
    '해가 진 뒤에도 수영장으로 가는 길이 잘 보이는지, 이용 시간이 분명하게 안내됐는지 살핍니다.',
    '해가 진 야외 수영장과 정원 조명',
  ],
  [
    '20',
    '도시를 바라보는 객실',
    '여러 객실이 같은 날 바뀌는 숙소에서는 객실별 퇴실과 청소, 입실 준비를 나누어 확인합니다.',
    '도시를 내려다보는 침대와 창',
  ],
  [
    '25',
    '햇살이 머무는 거실',
    '함께 쓰는 공간은 손님이 처음 문을 열었을 때부터 편히 쓸 수 있도록 필요한 물건의 위치를 점검합니다.',
    '햇빛이 들어오는 식탁과 거실',
  ],
]
let index = 0
const count = (j) => String(j + 1).padStart(2, '0') + '　/　0' + gallery.length
function shift(j) {
  index = (j + gallery.length) % gallery.length
  const track = $('.track'),
    els = $$('[data-frame]').sort((a, b) => +a.dataset.frame - +b.dataset.frame)
  track.append(...els.slice(index), ...els.slice(0, index))
  $('#counter').textContent = count(index)
  $('#spacename').textContent = gallery[index][1]
  $('#spacetext').textContent = gallery[index][2]
  if (dialog.open && dialog.dataset.kind === 'gallery') {
    $('#piece').src = els[index].firstElementChild.src
    $('#piece').alt = gallery[index][3]
    $('#picindex').textContent = count(index)
    $('#pictured').textContent = gallery[index][1]
  }
}
function photo(j) {
  mod(
    'gallery',
    '운영 공간',
    '<img id="piece" alt=""><div class="gallerycontrols"><b id="pictured"></b><div class="slidebuttons"><span id="picindex"></span><button aria-label="이전 사진" data-step="-1" class="circle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4m7 7-7-7 7-7"/></svg></button><button aria-label="다음 사진" data-step="1" class="circle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg></button></div></div>',
  )
  shift(j)
}
let touch,
  swiped = 0
for (const e of [$('.gallery'), inside]) {
  e.addEventListener(
    'touchstart',
    (v) => {
      touch = v.touches.length === 1 ? [v.touches[0].clientX, v.touches[0].clientY] : null
    },
    { passive: true },
  )
  e.addEventListener(
    'touchend',
    (v) => {
      if (!touch || (e === inside && dialog.dataset.kind !== 'gallery')) return
      const dx = v.changedTouches[0].clientX - touch[0],
        dy = v.changedTouches[0].clientY - touch[1]
      touch = null
      if (Math.abs(dx) > 48 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
        swiped = performance.now()
        shift(index + (dx < 0 ? 1 : -1))
      }
    },
    { passive: true },
  )
}
dialog.addEventListener('keydown', (e) => {
  if (dialog.dataset.kind === 'gallery' && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    shift(index + (e.key === 'ArrowLeft' ? -1 : 1))
  }
})
function room76(idx) {
  const n = Number(idx)
  document.querySelectorAll('.room76').forEach((el, i) => (el.hidden = n !== i))
  document
    .querySelectorAll('[data-room76]')
    .forEach((el, i) => el.setAttribute('aria-pressed', String(n === i)))
}
function frame76(el, delta) {
  const imgs = Array.from(el.querySelectorAll('img[data-render76]')),
    n = (imgs.findIndex((i) => !i.hidden) + delta + imgs.length) % imgs.length
  imgs.forEach((x, i) => (x.hidden = n !== i))
  el.querySelector('.arrows76 span').textContent = n + 1 + ' / ' + imgs.length
}
function openPlan76(k) {
  const img = document.getElementById('room76-' + k).querySelector('.plan76 img')
  mod(
    'floor76',
    ['옛 상가', '안채', '별채'][Number(k)] + ' 평면도',
    '<div class="planboard76"><img src="' +
      img.src +
      '" alt="' +
      img.alt +
      '"><p>' +
      [
        '공용 주방과 6인 식탁, 거실, 창고 겸 린넨실',
        '침실과 창가 자리, 드레스룸, 자쿠지',
        '다도실, 침실과 욕실',
      ][Number(k)] +
      '<br><small>공사 중인 계획을 간략히 옮긴 도면입니다.</small></p></div>',
  )
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('a,button')
  if (!el) return
  const d = el.dataset
  if (d.step) shift(index + Number(d.step))
  if (d.frame !== undefined && (!swiped || performance.now() - swiped > 400)) photo(+d.frame)

  if (d.room76 !== undefined) room76(d.room76)
  if (d.flip76) frame76(el.closest('.room76'), Number(d.flip76))
  if (d.enlarge76 !== undefined) openPlan76(d.enlarge76)
})
