import { paths } from '../site'
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  m = matchMedia('(max-width:740px)')
const doc = document.documentElement,
  dialog = $('dialog.pop'),
  inside = $('#popcontent'),
  label = $('#title53')
const adapt = () => {
  doc.dataset.v = m.matches ? 'B' : 'A'
}
m.addEventListener('change', adapt)
adapt()
addEventListener('scroll', () => $('#top').classList.toggle('scrolled', scrollY > 16), { passive: true })
const group = (id, k) =>
  $$('[data-' + id + ']').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[id] === k)))
const mod = (kind, title, content) => {
  dialog.dataset.kind = kind
  label.textContent = title
  inside.innerHTML = content
  if (!dialog.open) {
    dialog.showModal()
    doc.style.overflow = 'hidden'
  }
  dialog.scrollTop = 0
  $('.dclose').focus({ preventScroll: true })
}
const item = (t, d) => '<div class="listitem"><b>' + t + '</b><p>' + d + '</p></div>'
const moreLinks =
  '<a href="#contact" data-ask="manage" data-topic="위탁운영 가능 지역과 범위" class="ink">내 숙소 위탁운영 상담 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg></a>'
function popup(id) {
  if (id === 'menu')
    mod(
      'menu',
      '메뉴',
      [
        ...document.querySelectorAll('#top nav a'),
        document.body.dataset.page === 'contact'
          ? null
          : document.querySelector('footer a[href="/service"]'),
        document.querySelector('#top .talk'),
      ]
        .filter(Boolean)
        .map(
          (a) =>
            '<a class="menuitem" href="' +
            a.getAttribute('href') +
            '">' +
            a.textContent +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a>',
        )
        .join(''),
    )
  if (id === 'manifesto')
    mod(
      'manifesto',
      '토노오퍼레이션의 선언문',
      '<p class="quote">누군가는 오늘을 오래 기다렸고,<br>누군가는 오늘을 준비했습니다.</p><p>처음 가는 곳에서 ‘아, 나를 기다리고 있었구나’ 싶은 순간이 있습니다. 며칠 전 무심코 건넨 말을 오늘 처음 만난 사람이 기억해 줄 때입니다.</p><p>먼저 다가가 반길 때와 조용히 자리를 내어 드릴 때를 헤아리는 데 우리는 시간을 쓰겠습니다.</p><p>우리 중 한 사람이 드린 약속은 토노의 약속입니다.</p><p>손님은 같은 부탁을 되풀이할 필요가 없고, 그 부탁을 받은 동료는 쉬는 날 마음 놓고 쉴 수 있어야 합니다.</p><p>현장에서 찾은 좋은 방법을 더 많은 팀이 쓸 수 있도록, 필요한 기술도 직접 만듭니다.</p><p>토노는 호스피탈리티의 기준을 새로 세우겠습니다.</p><p>손님이 어떤 하루를 보냈는지 묻는 자리에서,<br>우리는 한 가지를 더 묻습니다.</p><p class="quote">“그 하루를 준비한 사람은요?”</p><p>오늘을 준비한 사람에게도<br>오래 기다려 온 하루가 있으니까요.</p><details><summary>토노가 함께 일하는 방식</summary><p>손님을 세심하게 맞이할 수 있도록 동료의 시간과 판단을 먼저 존중합니다. 맡은 일에 충분한 보상과 성장 기회가 따르고, 직접 사업을 시작할 때도 서로 힘이 되는 팀을 지향합니다.</p></details>',
    )
  if (id === 'scope')
    mod(
      'scope',
      '위탁운영',
      '<h3>숙소에서 일어나는 일과<br>소유주가 결정할 일</h3>' +
        item(
          '판매와 예약',
          '판매 채널과 요금을 관리하고, 예약 변경과 손님의 문의에 응대합니다. 요금 변경 권한과 운영 기준은 미리 정합니다.',
        ) +
        item(
          '현장과 시설',
          '전체 위탁운영은 토노가 청소와 입실 준비, 시설 점검과 365일 24시간 현장 대응을 맡습니다. 현장 조치가 필요하면 새벽에도 직접 방문합니다.',
        ) +
        item(
          '정산과 자산 관리',
          '매월 매출과 공제 내역을 정리해 보고드립니다. 큰 수리나 설비 교체는 토노가 비교견적을 받아 보고드리고 소유주 승인 후 진행합니다. 비용과 배분 방식은 계약별로 다릅니다.',
        ) +
        moreLinks,
    )
  if (id === 'cases')
    mod(
      'cases',
      '숙소 유형별 운영 예시',
      '<h3>어떤 일을 먼저 살펴볼까요?</h3><p>유형별 상담 예시입니다. 앞의 사진과 개별 계약을 연결한 내용은 아닙니다.</p>' +
        item(
          '제주 독채 · 타지에 사는 소유주',
          '전체 위탁운영에서는 토노가 입실 전 청소와 비품을 확인합니다. 현장 조치가 필요하면 새벽에도 직접 방문하고, 큰 수리는 비교견적을 받아 소유주께 보고드립니다.',
        ) +
        item(
          '제주 풀빌라 · 한 팀이 두 동을 쓸 때',
          '수영장 관리 비용과 소모품을 구분하고, 두 동을 한꺼번에 예약한 매출이 정산서에 한 번만 집계되는지 확인합니다.',
        ) +
        item(
          '부산 소형 호텔 · 객실이 여러 개인 경우',
          '당일 퇴실과 입실이 겹치는 방을 먼저 확인합니다. 매월 채널별 예약과 조정 내역이 소유주 보고에 어떻게 반영되는지 짚습니다.',
        ) +
        moreLinks,
    )
}
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close()
  }
})
dialog.addEventListener('close', () => {
  doc.style.overflow = ''
})
$('.dclose').onclick = () => dialog.close()
document.addEventListener('click', (e) => {
  const el = e.target.closest('a,button')
  if (!el) return
  const d = el.dataset
  if (el.hash === '#contact' && d.ask) {
    e.preventDefault()
    const t = d.ask === 'custom' ? 'tech' : d.ask
    location.href =
      paths.contact + '?service=' + t + (d.topic ? '&topic=' + encodeURIComponent(d.topic) : '')
    return
  }
  if (el.tagName === 'A' && dialog.open) dialog.close()
  if (d.pop) popup(d.pop)
})
export { $, $$, m, dialog, inside, group, mod }
