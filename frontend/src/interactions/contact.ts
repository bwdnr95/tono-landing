import topics from './topics.json'
import { contactChannel } from './channel'
import { pages, paths } from '../site'

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const fields = {
  manage: pages.manage.nav,
  tech: pages.tech.nav,
  book: pages.book.nav,
  renew: pages.renew.nav,
  unknown: '분야 미정',
}
type Field = keyof typeof fields
const field = byId<HTMLSelectElement>('field80'),
  topic = byId<HTMLSelectElement>('topic80')
const memo = byId<HTMLTextAreaElement>('memo80'),
  reply = byId<HTMLInputElement>('reply80')
const form = byId<HTMLFormElement>('ask80'),
  review = byId('preview80')
const toggle = byId('toggle89'),
  pick = byId('pick89'),
  question = byId('question80'),
  description = byId('what80')
const finish = byId<HTMLButtonElement>('finish80'),
  edit = byId<HTMLButtonElement>('edit80')
const demo = document.body.dataset.preview === 'true'
const other = '다른 내용이에요'
const params = new URLSearchParams(location.search)
const selected = () => field.value as Field
function openPick(show: boolean) {
  pick.hidden = !show
  toggle.setAttribute('aria-expanded', String(show))
  toggle.querySelector('b')!.textContent = show ? '접기' : '변경'
}
function update() {
  const key = selected(),
    list = topics[key]
  const [, title, help, prompt, example] = list.find((item) => item[0] === topic.value) || list[0]
  const custom = topic.value === other
  byId('for80').textContent = fields[key]
  byId('current89').textContent = key === 'unknown' ? '상담 문의' : topic.value
  byId('topics89').hidden = key === 'unknown'
  byId('ownerCall89').hidden = key !== 'manage'
  question.textContent = custom ? '어떤 이야기를 나눠볼까요?' : title
  description.textContent = custom ? fields[key] + '에 관해 궁금한 점을 남겨주세요.' : help
  byId('prompt80').textContent = custom ? '궁금한 점' : prompt
  memo.placeholder = custom ? '예) 아직 계획 중인데 무엇부터 준비하면 좋을까요?' : '예) ' + example
}
function choose(key: string, subject: string | null = null) {
  field.value = Object.hasOwn(topics, key) ? key : 'unknown'
  const opts = topics[selected()].map(([text]) => new Option(text, text))
  if (selected() !== 'unknown') opts.push(new Option(other, other))
  topic.replaceChildren(...opts)
  if (subject && opts.some((opt) => opt.value === subject)) topic.value = subject
  update()
}
const requestedTopic = params.get('topic')
// Keep links shared before the regional consultation was renamed.
choose(params.get('service') || 'unknown', requestedTopic === '현장 관리와 위탁 범위' ? '위탁운영 가능 지역과 범위' : requestedTopic)
openPick(selected() === 'unknown')
toggle.onclick = () => openPick(pick.hidden)
byId('picked89').onclick = () => {
  openPick(false)
  toggle.focus({ preventScroll: true })
}
field.onchange = () => choose(field.value)
topic.onchange = update
reply.oninput = () => {
  byId('error80').textContent = ''
  reply.removeAttribute('aria-invalid')
}
if (demo) {
  byId('contactHint').textContent = '검토용 화면입니다. 실제 연락처를 입력하지 마세요.'
  finish.textContent = '미리보기 마치기'
  review.querySelector('.fine89')!.textContent = '미리보기에서는 상담을 전송하거나 저장하지 않습니다.'
  const sample = document.createElement('button')
  sample.type = 'button'
  sample.id = 'sample80'
  sample.textContent = '예시로 채우기'
  sample.onclick = () => {
    reply.value = 'tono@example.com'
    reply.dispatchEvent(new Event('input'))
    if (!memo.value.trim()) memo.value = memo.placeholder.slice(3)
  }
  byId('contactHint').after(sample)
}
function bring() {
  byId('consultation').scrollIntoView({ block: 'start' })
}
function changeStep(showReview: boolean) {
  form.hidden = toggle.hidden = showReview
  review.hidden = !showReview
  openPick(false)
  byId('sendError').textContent = ''
  if (showReview) {
    byId('expect89').textContent = description.textContent
    description.textContent = ''
    question.textContent = '연락처와 내용을 확인해 주세요.'
    review.focus({ preventScroll: true })
  } else {
    update()
    toggle.focus({ preventScroll: true })
  }
  bring()
}
let pending: Record<string, string> | undefined
edit.onclick = () => {
  pending = undefined
  changeStep(false)
}
form.onsubmit = (e) => {
  e.preventDefault()
  const input = reply.value.trim(),
    phone = input.replace(/[\s-]/g, '')
  const isPhone = /^01[016789]\d{7,8}$/.test(phone)
  if (!isPhone && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(input)) {
    byId('error80').textContent = '휴대폰 번호 또는 이메일을 확인해 주세요.'
    reply.setAttribute('aria-invalid', 'true')
    reply.focus()
    return
  }
  const service = fields[selected()],
    subject = selected() === 'unknown' || topic.value === other ? '' : topic.value
  const notes = memo.value.trim()
  pending = {
    phone: isPhone ? phone : '',
    email: isPhone ? '' : input,
    service: [service, subject].filter(Boolean).join(' · '),
    message: notes,
  }
  const out = byId('out80')
  out.replaceChildren()
  for (const [label, value] of [
    ['연락처', input],
    ['상담 분야', service],
    ['관심 업무', subject],
    ['남기신 내용', notes],
  ]) {
    if (!value) continue
    const row = document.createElement('div'),
      dt = document.createElement('dt'),
      dd = document.createElement('dd')
    dt.textContent = label
    dd.textContent = value
    row.append(dt, dd)
    out.append(row)
  }
  changeStep(true)
}
finish.onclick = async () => {
  if (!pending || finish.disabled) return
  finish.disabled = edit.disabled = true
  byId('sendError').textContent = ''
  try {
    if (!demo) {
      finish.textContent = '신청 중…'
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Tono-Source': contactChannel },
        body: JSON.stringify(pending),
        signal: AbortSignal.timeout(25000),
      })
      if (!res.ok || !(await res.json()).success) throw Error('Delivery not confirmed')
    }
    pending = undefined
    memo.value = reply.value = ''
    byId('out80').replaceChildren()
    byId('expect89').textContent = ''
    review.hidden = true
    const done = byId('complete80')
    done.hidden = false
    if (demo) {
      done.querySelector('h2')!.textContent = '미리보기를 마쳤습니다.'
      done.querySelector('p')!.textContent = '입력한 내용은 전송하지 않고 지웠습니다.'
    }
    question.textContent = '다른 분야도 궁금하신가요?'
    description.textContent = '어디까지 맡길지 고민된다면 네 가지 서비스를 비교해 보세요.'
    const link = document.createElement('a')
    link.href = paths.service
    link.textContent = '서비스 비교하기 →'
    byId('intro89').append(link)
    done.focus({ preventScroll: true })
    bring()
  } catch {
    byId('sendError').textContent =
      '접수를 확인하지 못했습니다. 잠시 후 다시 시도하거나 064-763-9500으로 문의해 주세요.'
  } finally {
    finish.disabled = edit.disabled = false
    finish.textContent = demo ? '미리보기 마치기' : '상담 신청하기'
  }
}
