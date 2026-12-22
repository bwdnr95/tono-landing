import { foundingStory, paths } from '../site'
function Introduction() {
  return (
    <section id="intro">
      <div className="hero">
        <p className="staytech" lang="en">
          STAYTECH
        </p>
        <h1>
          <span>좋은 환대를</span> <span>우연에 맡기지 않습니다.</span>
        </h1>
        <p className="promise80">
          <span>토노오퍼레이션은 데이터에 기반해 숙박 자산을 운영하고,</span>{' '}
          <span>
            현장의 경험과 노하우를 담아{' '}
            <span>숙소 운영 프로그램 ‘TONO’를 직접 개발합니다.</span>
          </span>
        </p>
        <div className="direct80" aria-label="사업별 상세">
          <a href={paths.manage}>
            <b>
              전체 위탁운영
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m7 3 7 7-7 7" />
              </svg>
            </b>
            <span>365일 24시간 현장 대응</span>
          </a>
          <a href={paths.tech}>
            <b>
              운영 프로그램
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m7 3 7 7-7 7" />
              </svg>
            </b>
            <span>위탁 없이 단독 도입</span>
          </a>
          <a href={paths.book}>
            <b>
              예약대행
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m7 3 7 7-7 7" />
              </svg>
            </b>
            <span>요금 전략과 예약 응대</span>
          </a>
          <a href={paths.renew}>
            <b>
              숙소 리브랜딩
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m7 3 7 7-7 7" />
              </svg>
            </b>
            <span>공간 기획부터 재개장까지</span>
          </a>
        </div>
      </div>
      <div className="art">
        <a
          className="place"
          href={paths.manage + '#settlement'}
          aria-label="위탁운영 소유주 정산 예시 보기"
        >
          <img
            src="/media/home-39a465db.jpeg"
            alt="가운과 거울에 비친 침실"
            fetchPriority="high"
            width="1536"
            height="1024"
            decoding="async"
          />
          <span className="caption">
            소유주 정산 예시
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 17 17 3M4 3h13v13" />
            </svg>
          </span>
        </a>
        <a
          className="product"
          href={paths.tech + '#day67'}
          aria-label="당일 예약부터 체크인까지 실제 업무 화면 보기"
        >
          <span className="duet">
            <span className="laptop">
              <span className="lcd">
                <img
                  src="/media/home-38a10d0a.jpeg"
                  alt="객실별 예약 일정이 나란히 표시된 토노의 예약 타임라인 예시"
                  width="1640"
                  height="1002"
                  decoding="async"
                />
              </span>
              <span className="foot" />
            </span>
            <span className="phone">
              <span className="case">
                <span className="glass">
                  <span aria-hidden="true" className="status">
                    1:30{' '}
                    <svg viewBox="0 0 48 12">
                      <path d="M0 11V8h3v3zm4 0V6h3v5zm4 0V4h3v7zm4 0V1h3v10zm5-7q6-6 13 0l-2 2q-4-4-9 0zm3 3q4-4 7 0l-1.8 1.8q-1.5-1.5-3.5 0zm2.5 2.6q1.5-1.4 3 0l-1.5 1.7zM34 3H45V9H34Z" />
                      <rect x="32" y="1.5" width="15" height="9" rx="2" fill="none" stroke="currentColor" />
                    </svg>
                  </span>
                  <img
                    src="/media/home-b762b739.jpeg"
                    alt="오늘 도착하는 객실의 청소와 출입 준비 상태 예시"
                    width="780"
                    height="1484"
                    decoding="async"
                    loading="lazy"
                  />
                </span>
              </span>
            </span>
          </span>
          <span className="caption">
            <span className="desktop-title">TONO 업무 화면</span>
            <span className="mobile-title">TONO 업무 화면</span>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 17 17 3M4 3h13v13" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  )
}

// Current service mix supplied by TONO, separate from cumulative team experience.
const management = { properties: 37, rooms: 192 }
const reservationRooms = 158
const software = { properties: 20, rooms: 162 }
const totalRooms = management.rooms + reservationRooms + software.rooms

const services = [
  {
    label: '위탁운영',
    href: paths.manage,
    ...management,
    description: '객실 판매부터 청소, 24시간 현장 대응과 정산까지',
  },
  {
    label: '예약대행',
    href: paths.book,
    rooms: reservationRooms,
    description: '요금 조정부터 예약 확정과 고객 응대까지',
  },
  {
    label: '프로그램 이용',
    href: paths.tech,
    ...software,
    description: '직접 운영하며 TONO로 예약과 정산 관리',
  },
]

function OperatingScale() {
  return (
    <section id="scale" className="scale bound" aria-labelledby="scale-title">
      <div className="scale-grid">
        <div className="scale-total">
          <h2 id="scale-title">현재 운영 객실</h2>
          <p className="scale-count">
            <strong>{totalRooms}</strong>실
          </p>
          <p className="scale-work">위탁운영·예약대행·프로그램 이용 합계</p>
        </div>
        {services.map((service) => (
          <a key={service.href} href={service.href}>
            <h3>
              {service.label}
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                <path d="m7 3 7 7-7 7" stroke="currentColor" strokeWidth="1.7" fill="none" />
              </svg>
            </h3>
            <p className="scale-count">
              <strong>{service.rooms}</strong>실
              {'properties' in service && <span>숙소 {service.properties}곳</span>}
            </p>
            <p className="scale-work">{service.description}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="service" className="decision80 bound">
      <div id="pain">
        <p className="eyebrow80">서비스 비교</p>
        <h2>
          어디까지 맡길지
          <br />
          고민되시나요?
        </h2>
        <a className="more80" href={paths.service}>
          네 가지 서비스 비교하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
      <div className="guide80">
        <details id="about-tono">
          <summary>토노오퍼레이션과 TONO는 어떻게 다른가요?</summary>
          <p>
            토노오퍼레이션은 숙박 자산의 사업성 분석부터 공간 기획, 리브랜딩, 판매 전략, 위탁운영까지 아우르는{' '}
            <strong>숙박 자산 운영 전문기업</strong>입니다.
          </p>
          <p>
            TONO는 토노오퍼레이션이 실제 운영 현장에서 축적한 데이터와 노하우를 바탕으로 직접 개발한{' '}
            <span>숙소 운영 프로그램</span>입니다. 위탁운영 없이 프로그램만 독립적으로 도입할 수 있습니다.
          </p>
          <a className="more80" href={paths.tech}>
            운영 프로그램 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details id="owner-visit" open>
          <summary>제주 펜션 위탁운영을 맡기면 새벽에도 제가 가야 하나요?</summary>
          <p>
            아니요. 전체 위탁운영을 맡기시면 토노오퍼레이션이 365일 24시간 손님 응대와 현장 대응을 책임집니다.
            현장 조치가 필요하면 새벽에도 토노가 직접 방문합니다.
          </p>
          <p>
            일상적인 수선은 미리 정한 범위에서 처리합니다. 큰 수리나 설비 교체는 토노가 직접 비교견적을 받아
            소유주께 보고드리고, 승인 후 진행합니다. 매출과 지출, 지급예정액은 TONO에서 확인하실 수 있습니다.
          </p>
          <a className="more80" href={paths.manage}>위탁운영 범위와 정산 보기</a>
        </details>
        <details>
          <summary>숙소 위탁운영과 예약대행, TONO 이용은 어떻게 다른가요?</summary>
          <p>
            전체 위탁운영은 토노가 객실 판매와 예약, 손님 응대, 청소와 시설 관리, 24시간 현장 대응과 정산까지 맡습니다.
            예약대행은 토노가 판매와 예약을 맡고 숙소의 기존 팀이 청소와 현장 대응을 담당합니다.
            프로그램 TONO만 도입하면 예약과 현장 업무 모두 숙소에서 직접 운영합니다.
          </p>
          <a className="more80" href={paths.service}>
            업무 범위와 견적 기준 비교하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
      </div>
    </section>
  )
}

function FieldNotes() {
  return (
    <section id="solution" className="field80 mist">
      <div className="bound">
        <p className="eyebrow80">토노가 일하는 방식</p>
        <h2>공간을 바꿀 때도, 예약을 받을 때도.</h2>
        <div className="pair80">
          <a href={paths.jeju}>
            <img
              src="/media/home-c6bab7b2.jpeg"
              alt="옛 상가에 계획한 거실과 식탁"
              loading="lazy"
              width="1440"
              height="810"
              decoding="async"
            />
            <small>제주 구옥　 /　공사 중 · 완공 전 렌더링</small>
            <h3>
              옛 상가에 주방을 둔 이유{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </h3>
            <p>
              두 가족이 식사는 함께하고 잠은 따로 잘 수 있도록 안채와 별채, 옛 상가의 쓰임을 다시
              정했습니다.
            </p>
          </a>
          <a href={paths.book + '#reservation'}>
            <img
              src="/media/home-e059463a.jpeg"
              alt="밤에 불을 밝힌 야외 수영장"
              loading="lazy"
              width="1600"
              height="1066"
              decoding="async"
            />
            <small>예약대행　·　날짜별 판매 전략</small>
            <h3>
              일찍 마감된 날, 제값을 받았을까요?{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </h3>
            <p>
              예약 속도와 남은 객실, 주변 숙소에서 손님이 낼 총액을 살펴 할인과 요금을 조정할 시점을
              정합니다.
            </p>
          </a>
        </div>
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section id="about" className="brand80">
      <div className="bound">
        <p className="eyebrow80">TÓNO OPERATION</p>
        <h2>
          대형 호텔의 전문 운영 체계를
          <br />
          작은 숙소에도.
        </h2>
        <p>
          {foundingStory}
        </p>
        <p>
          예약할 때 손님께 드린 약속을 입실 날 다른 동료가 지킬 수 있도록, 현장의 경험을
          숙소 운영 프로그램 TONO에 담았습니다.
        </p>
        <a className="more80" href={paths.about}>
          토노의 시작과 환대의 기준{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}

function Enquiry() {
  return (
    <section id="contact" className="endcap80 bound">
      <h2>
        지금 가장 고민되는
        <br /> 일이 무엇인가요?
      </h2>
      <div>
        <p>
          숙소를 준비하는 중이거나 맡길 범위를 정하지 못하셨어도 괜찮습니다. 지금 하고 계신 일부터
          듣겠습니다.
        </p>
        <a className="black80" href={paths.contact + '?service=unknown'}>
          상담 문의{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
export default function HomePage() {
  return (
    <>
      <main>
        <Introduction />
        <OperatingScale />
        <Services />
        <FieldNotes />
        <Manifesto />
        <Enquiry />
      </main>
    </>
  )
}
