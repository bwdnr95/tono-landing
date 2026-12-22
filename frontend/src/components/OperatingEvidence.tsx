const departments = [
  { name: '객실', revenue: 25200, cost: 16800 },
  { name: '식음', revenue: 3600, cost: 3900 },
  { name: '부대시설', revenue: 1200, cost: 900 },
  { name: '공통 운영비', revenue: 0, cost: 3600 },
]
const revenue = departments.reduce((sum, row) => sum + row.revenue, 0)
const cost = departments.reduce((sum, row) => sum + row.cost, 0)
const profit = revenue - cost
const available = 80 * 30
const sold = 1800
const payroll = 9000
const number = (value: number) => Math.round(value).toLocaleString('ko-KR')

export function HotelStatement() {
  const roomSales = departments[0].revenue * 10000
  return (
    <article className="monthlySheet" aria-labelledby="hotel-report">
      <div className="reportHeading">
        <div>
          <h3 id="hotel-report">월간 경영보고서</h3>
          <p>6월 · 호텔 80실 · 시연용 수치</p>
        </div>
        <img src="/media/tono-logo.png" width="1542" height="487" alt="토노오퍼레이션" loading="lazy" />
      </div>
      <div data-nosnippet="">
        <div className="resultLine">
          <div>
            <span>영업이익</span>
            <strong>{number(profit)}<small>만 원</small></strong>
          </div>
          <dl>
            <div><dt>총매출</dt><dd>{number(revenue / 10000)}억 원</dd></div>
            <div><dt>영업이익률</dt><dd>{number(profit / revenue * 100)}%</dd></div>
          </dl>
        </div>
        <dl className="roomFigures">
          <div><dt>객실 점유율</dt><dd>{number(sold / available * 100)}%</dd></div>
          <div><dt>평균 객실 단가</dt><dd>{number(roomSales / sold)}원</dd></div>
          <div><dt>RevPAR</dt><dd>{number(roomSales / available)}원</dd></div>
        </dl>
        <details className="profitDetail">
          <summary>부문별 손익과 인건비율 보기</summary>
          <table>
            <caption>단위 만 원</caption>
            <thead><tr><th scope="col">구분</th><th scope="col">매출</th><th scope="col">비용</th><th scope="col">손익</th></tr></thead>
            <tbody>
              {departments.map(({ name, revenue, cost }) => (
                <tr key={name}>
                  <th scope="row">{name}</th><td>{number(revenue)}</td><td>{number(cost)}</td>
                  <td>{number(revenue - cost)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr><th scope="row">합계</th><td>{number(revenue)}</td><td>{number(cost)}</td><td>{number(profit)}</td></tr>
            </tfoot>
          </table>
          <p>총비용에 포함된 인건비는 {number(payroll)}만 원으로, 매출의 {number(payroll / revenue * 100)}%입니다.</p>
          <p>판매 가능한 {number(available)}객실박 중 {number(sold)}객실박을 판매했습니다. RevPAR는 객실 매출을 전체 판매 가능 객실박으로 나눈 금액입니다.</p>
        </details>
        <div className="reportNote">
          <h4>다음 달 운영 계획</h4>
          <p>식음 부문에서 300만 원의 손실이 났습니다. 조식 이용 인원과 식재료 폐기량을 요일별로 대조해 다음 달 발주량을 조정합니다.</p>
        </div>
      </div>
    </article>
  )
}

const rooms = [
  {
    name: '거실',
    file: 'living',
    width: 1550,
    height: 1162,
    alt: '소파 옆 스탠드를 켜 둔 제주 독채 거실',
    instruction: '천장등은 끄고 소파 옆 스탠드를 켭니다.',
  },
  {
    name: '큰방',
    file: 'bedroom',
    width: 1240,
    height: 1550,
    alt: '흰 베개 앞에 체크무늬 쿠션을 놓은 큰방 침대',
    instruction: '뒤쪽 베개를 세우고 체크무늬 쿠션을 맨 앞에 가로로 놓습니다.',
  },
  {
    name: '작은방',
    file: 'window',
    width: 1277,
    height: 1550,
    alt: '커튼을 창틀까지 걷고 협탁 조명을 켜 둔 작은방',
    instruction: '커튼은 창틀까지 걷고 블라인드는 살만 엽니다. 협탁 옆 조명을 켭니다.',
  },
  {
    name: '테라스',
    file: 'terrace',
    width: 1086,
    height: 1448,
    alt: '해가 진 뒤 조명이 켜진 제주 독채 테라스와 수영장',
    instruction: '거실 커튼 뒤 스위치 두 개를 켜고 테라스 조명을 확인합니다.',
  },
]

export function FieldGuide() {
  return (
    <article className="fieldGuide" aria-labelledby="field-title">
      <div className="fieldHeading">
        <div>
          <h3 id="field-title">입실 전 마지막 10분</h3>
          <p>제주 독채 · 실제 현장 매뉴얼에서</p>
        </div>
        <div className="fieldArrows">
          <button type="button" data-step-room="-1" aria-label="이전 공간">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" data-step-room="1" aria-label="다음 공간">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <div className="fieldPhotos" aria-live="polite" aria-atomic="true">
        {rooms.map(({ name, file, width, height, alt, instruction }, index) => (
          <figure key={file} id={'manual-' + file} hidden={index !== 0}>
            <img src={'/media/field-' + file + '.webp'} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            <figcaption><strong>{name}</strong>{instruction}</figcaption>
          </figure>
        ))}
      </div>
      <div className="fieldSelect" role="group" aria-label="현장 매뉴얼 공간 선택">
        {rooms.map(({ name, file }, index) => (
          <button key={file} type="button" aria-controls={'manual-' + file} aria-pressed={index === 0}>{name}</button>
        ))}
      </div>
      <details className="inspection">
        <summary>TONO 객실 점검표 보기</summary>
        <p>현장팀은 객실별로 점검 결과를 남깁니다. 보완이 필요한 부분은 사유를 적어 다음 근무자에게 전달합니다.</p>
        <a className="read" href="https://blog.naver.com/tono-operation/224525871722" target="_blank" rel="noopener noreferrer">
          제주 독채의 입실 준비 인계 사례 읽기 ↗
        </a>
        <figure>
          <img src="/media/tech-d004026c.jpeg" alt="TONO 점검표에서 침구 정돈, 욕실 청소, 수건과 비품 보충, 냉난방을 확인한 화면" width="934" height="660" loading="lazy" />
          <figcaption>TONO 실제 화면에 시연용 데이터를 넣었습니다.</figcaption>
        </figure>
      </details>
    </article>
  )
}
