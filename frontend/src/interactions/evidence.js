import { $, mod } from './site'
const evidence67 = {
  deduct: [
    '12월 공제 상세',
    '열 번의 청소비와 침구 세탁비, 공과금을 더해 총 70만 원입니다.',
    '월 정산과 시설 관리',
  ],
  time67: [
    '당일 예약 접수',
    '12월 19일 아침에 생긴 바다채의 새 예약입니다. 판매 채널별 예약 수신 범위는 도입 전에 확인합니다.',
    '예약 일정과 객실 배정',
  ],
  clean: [
    '청소 일정',
    '오후 3시에 입실하는 바다채와 다음 손님이 없는 숲채를 비교해 보세요.',
    '청소 배정과 객실 점검',
  ],
  ready: [
    '교대와 인계',
    '예약실에서 입력한 요청과 옵션 아래에 현장팀이 직접 적은 준비 메모가 보입니다.',
    '입실 준비와 현장 인계',
  ],
  door67: [
    '도어락 등록 결과',
    '비밀번호가 등록돼도 정해 둔 입실 시간 전에는 사용할 수 없습니다. 장비 연동과 설치는 별도 협의합니다.',
    '도어락 연동과 키오스크',
  ],
  sent67: [
    '체크인 안내 발송 이력',
    '발송 결과와 손님의 열람 여부는 구분합니다. 실패한 건은 담당자가 확인합니다.',
    '체크인 안내 자동 발송',
  ],
  next67: [
    '다음 날 청소 일정',
    '다음 날 바다채는 오전 11시 퇴실, 당일 입실 없음으로 표시됩니다.',
    '청소 배정과 객실 점검',
  ],
  detail67: [
    '12월 예약별 정산 내역',
    '객실분 24만 원과 유료 옵션 3만 원을 더한 총액이 27만 원입니다. 부대서비스 금액은 이미 포함돼 있습니다.',
    '소유주별 정산',
  ],
}
function showEvidence(k) {
  const [name, note, topic] = evidence67[k],
    owner = k === 'deduct'
  const src = owner
    ? '/media/manage-af4bc256.png'
    : document.querySelector('img[data-proof="' + k + '"]').src
  mod(
    'evidence',
    name,
    '<div class="evidence67"><img class="proofimage" src="' +
      src +
      '" alt="' +
      name +
      '"><small>토노 프로그램 화면 · 가상 데이터</small><p>' +
      note +
      '</p><a class="read" href="#contact" data-ask="' +
      (owner ? 'manage' : 'tech') +
      '" data-topic="' +
      topic +
      '">' +
      (owner ? '위탁운영과 정산 상담하기' : '이 업무로 시연 요청하기') +
      ' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg></a></div>',
  )
}
export { showEvidence }
