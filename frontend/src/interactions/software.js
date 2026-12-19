import { $, $$, m, dialog, group, mod } from './site'
import { showEvidence } from './evidence'
const shots = {
  time: ['예약 일정', '객실별 예약 기간을 날짜 순으로 확인합니다.', '/media/home-38a10d0a.jpeg'],
  rack: [
    '객실 현황',
    '오늘의 도착과 퇴실, 청소 대기와 완료를 객실별로 확인합니다.',
    '/media/tech-f7952898.jpeg',
  ],
  rates: [
    '채널 요금표',
    '기간을 골라 요금을 바꾸고 날짜별로 판매를 열거나 닫습니다. 연동 채널과 반영 범위는 사전에 확인합니다.',
    '/media/tech-7b558872.jpeg',
  ],
  draft: [
    'AI 답변 초안',
    '호스트가 자주 쓰는 표현과 이 숙소에서 확인한 짐 보관 시간·장소를 반영한 가상 예시입니다. 담당자가 내용을 검토하고 수정한 뒤 보냅니다.',
    '/media/tech-44b4ae8e.jpeg',
  ],
  inspect: [
    '점검표',
    '청소가 끝난 객실에서 항목별 점검 결과와 합격 여부를 확인합니다.',
    '/media/tech-d004026c.jpeg',
  ],
  prep: ['입실 준비', '준비 메모와 완료 여부를 예약별로 확인합니다.', '.scene67 [data-proof=ready]'],
  auto: ['자동 안내', '안내문을 보낼 시점과 시각을 설정합니다.', '/media/tech-1cb1602a.jpeg'],
  msg: [
    '발송 이력',
    '발송 완료는 전송 결과를 뜻하며 손님이 문자를 읽었는지는 별도입니다.',
    '/media/tech-602278b7.jpeg',
  ],
  guest: [
    '숙소 안내',
    '손님은 휴대폰에서 입실 시각, 주차와 이용 방법을 찾을 수 있습니다.',
    '/media/tech-cede1606.jpeg',
  ],
  synced: [
    '도어락',
    '비밀번호 등록 결과와 사용 가능 시간, 실제 출입 여부를 구분합니다.',
    '/media/tech-47554e3d.jpeg',
  ],
  failed: [
    '등록 실패',
    '도어락에 비밀번호가 등록되지 않았을 수 있습니다. 재등록하거나 현장에서 확인합니다.',
    '/media/tech-57c24e2a.jpeg',
  ],
  kiosk: ['키오스크', '키오스크에서 이용할 언어를 고르고 입실을 시작합니다.', '/media/tech-70e0668e.jpeg'],
  find: ['예약 찾기', '이름 또는 예약 번호로 예약 내역을 찾는 단계입니다.', '/media/tech-aff1d61c.jpeg'],
  sales: [
    '매출 분석',
    '접수한 예약 금액과 취소, 취소를 뺀 예약 금액을 비교합니다. ADR은 객실의 1박 평균 판매가입니다.',
    '/media/tech-75d54292.jpeg',
  ],
  money: [
    '정산',
    '숙박 매출과 조정 내역, 비용을 반영해 배분 전 금액을 확인합니다.',
    '/media/tech-36400176.jpeg',
  ],
}
let currentShot = 'time'
const imagePath = (v) => (v.startsWith('.') ? $(v).src : v)
function renderShot(k) {
  currentShot = k
  const [t, description, key] = shots[k]
  const src =
    m.matches && k === 'time'
      ? '/media/tech-0a1c755d.jpeg'
      : m.matches && k === 'rack'
        ? '/media/home-b762b739.jpeg'
        : imagePath(key)
  const pic = $('#shot')
  pic.alt = t + ' 예시'
  pic.src = src
  $('#shotnote').textContent =
    description +
    ' ' +
    (['kiosk', 'guest', 'find'].includes(k)
      ? '체험용 화면입니다.'
      : '실제 프로그램에 가상 정보를 넣은 화면입니다.')
  group('shot', k)
  const ask = $('#shotask')
  const hw = ['synced', 'failed', 'kiosk', 'find'].includes(k)
  ask.dataset.topic = {
    time: '예약 일정과 객실 배정',
    rack: '청소 배정과 객실 점검',
    rates: '채널별 요금과 판매 관리',
    draft: '고객 문의와 AI 답변 초안',
    inspect: '청소 배정과 객실 점검',
    prep: '청소 배정과 객실 점검',
    auto: '체크인 안내문 자동 발송',
    msg: '체크인 안내문 자동 발송',
    guest: '체크인 안내문 자동 발송',
    synced: '도어락 비밀번호 설정',
    failed: '도어락 비밀번호 설정',
    kiosk: '키오스크 셀프 체크인',
    find: '키오스크 셀프 체크인',
    sales: '매출 분석과 취소 현황',
    money: '소유주별 정산',
  }[k]
  $('#condition').hidden = !hw
}
function viewer(k) {
  mod(
    'viewer',
    '토노 숙소 운영 프로그램',
    '<div class="shotbar" role="group" aria-label="프로그램 화면 고르기">' +
      Object.entries(shots)
        .map(([id, [t]]) => '<button data-shot="' + id + '">' + t + '</button>')
        .join('') +
      '</div><div class="previewimg"><img id="shot" alt=""></div><p aria-live="polite" class="shotnote" id="shotnote"></p><p class="shotnote" id="condition">프로그램 단독 이용 시 도어락과 키오스크의 연동·설치는 각각 협의합니다.</p><a id="shotask" class="read" href="#contact" data-ask="tech">프로그램 시연 요청하기 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg></a>',
  )
  renderShot(k)
}
m.addEventListener('change', () => {
  if (dialog.open && dialog.dataset.kind === 'viewer') renderShot(currentShot)
})
document.addEventListener('click', (e) => {
  const el = e.target.closest('a,button')
  if (!el) return
  const d = el.dataset
  if (d.shot) renderShot(d.shot)
  if (d.viewer) viewer(el.classList.contains("product") && m.matches ? "rack" : d.viewer)
})
function select60(k, move = false) {
  const active = $('#item-' + k)
  const close = m.matches && move && active?.getAttribute('aria-expanded') === 'true'
  for (let x of $$('.row60')) {
    const on = !close && x === active
    x.setAttribute('aria-expanded', String(on))
    $('#' + x.getAttribute('aria-controls')).hidden = !on
  }
  if (move && active) {
    if (m.matches) {
      active.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else if (
      active.getBoundingClientRect().top < 80 ||
      (!close && $('#pane-' + k).getBoundingClientRect().top < 55)
    )
      $('.stack60').scrollIntoView({ block: 'start' })
  }
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-unit]')
  if (btn) select60(btn.dataset.unit, true)
})
m.addEventListener('change', () => {
  if (!m.matches && !$('.row60[aria-expanded=true]')) select60('time')
})
select60(m.matches ? null : 'time')
function showDraft73() {
  select60('draft')
  const n = m.matches ? $('#item-draft') : $('.stack60')
  n.scrollIntoView({ block: 'start' })
  $('#item-draft').focus({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href="#item-draft"]')) {
    e.preventDefault()
    if (location.hash !== '#item-draft') history.pushState(null, '', '#item-draft')
    showDraft73()
  }
})
addEventListener('hashchange', () => {
  if (location.hash === '#item-draft') showDraft73()
})
if (location.hash === '#item-draft') document.fonts.ready.then(() => requestAnimationFrame(showDraft73))
function selectDay(k, move = false) {
  group('day', String(k))
  $$('.scene67').forEach((x) => (x.hidden = x.id !== 'scene' + k))
  if (move) {
    const btn = $('[data-day="' + k + '"]')
    btn.focus({ preventScroll: true })
    if (m.matches || $('#day67').getBoundingClientRect().top < 0)
      $('#day67').scrollIntoView({ block: 'start' })
  }
}
document.addEventListener('click', (e) => {
  let n = e.target.closest('button')
  if (!n) return
  const d = n.dataset
  if (d.day || d.nextday) selectDay(d.day || d.nextday, !!d.nextday)
  if (d.evidence) showEvidence(d.evidence)
})

function revealArrival() {
  if (location.hash === '#scene2') {
    selectDay(2)
    $('#day67').scrollIntoView({ block: 'start' })
  }
}
if (document.readyState === 'complete') revealArrival()
else addEventListener('load', revealArrival, {once:true})
addEventListener('hashchange', revealArrival)
document.querySelectorAll('[data-branch]').forEach((btn) =>
  btn.addEventListener('click', () => {
    for (const a of document.querySelectorAll('[data-branch]')) {
      const active = btn === a
      a.setAttribute('aria-pressed', String(active))
      document.getElementById(a.getAttribute('aria-controls')).hidden = !active
    }
  }),
)
if (location.hash === '#custom')
  document.fonts.ready.then(() => document.getElementById('custom').scrollIntoView({ block: 'start' }))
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
