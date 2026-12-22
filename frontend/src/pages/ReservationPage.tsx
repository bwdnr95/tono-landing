import { paths } from '../site'
function Introduction() {
  return (
    <section className="hero90 bound">
      <div className="open90">
        <p className="k90">숙소 예약대행</p>
        <h1>
          현장팀은 그대로,
          <br />
          판매는 토노 예약실에.
        </h1>
        <p className="body90">
          토노오퍼레이션은 예약 속도와 주변 숙소의 판매가를 비교해 채널별 요금을 조정합니다. 첫 문의부터
          예약 확정까지 토노 예약실이 맡습니다.
        </p>
        <div className="actions90">
          <a className="black80" href={paths.contact + '?service=book'}>
            예약대행 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
          <a className="more80 down90" href="#reservation">
            판매 전략 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
      <figure>
        <img
          src="/media/book-60b11110.jpeg"
          alt="창 너머로 마당이 보이는 햇살 가득한 침실"
          fetchPriority="high"
          width="1600"
          height="1066"
          decoding="async"
        />
        <figcaption>
          <a href="#reservation">
            일찍 마감된 날, 제값을 받았을까요?{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </figcaption>
      </figure>
    </section>
  )
}

function Pricing() {
  return (
    <section id="reservation" className="mist sale90">
      <div className="bound price93">
        <div>
          <p className="k90">날짜별 판매 전략</p>
          <h2>
            할인할 날보다, <br />
            할인하지 않을 날을
            <br />
            먼저 정합니다.
          </h2>
          <p className="body90">
            자체 프로그램 TONO에서 새 예약과 취소를 함께 봅니다. 요일과 입실까지 남은 일수를 맞춰 예약
            속도를 비교합니다.
          </p>
        </div>
        <div>
          <dl className="read90">
            <div>
              <dt>예상보다 일찍 마감된 날</dt>
              <dd>
                언제부터 예약이 몰렸는지, 그때 어떤 할인이 적용됐는지 봅니다. 비슷한 수요가 예상되는 다음
                날짜에는 할인을 늦추거나 일찍 끝냅니다.
              </dd>
            </div>
            <div>
              <dt>평소보다 예약이 더딘 날</dt>
              <dd>
                인원과 취소 조건을 맞춰 손님이 결제할 총액을 비교합니다. 가격 차이가 작다면 객실의 장점과
                포함 혜택이 예약 화면에서 제대로 보이는지 살핍니다.
              </dd>
            </div>
          </dl>
          <a className="more80" href={paths.contact + '?service=book&topic=공실과 요금 전략'}>
            공실과 요금 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function Conversion() {
  return (
    <section id="conversion74" className="convert90 bound">
      <figure>
        <img
          src="/media/home-e059463a.jpeg"
          alt="야외 수영장과 마당에 조명이 켜진 독채 숙소"
          loading="lazy"
          width="1600"
          height="1066"
          decoding="async"
        />
      </figure>
      <div>
        <p className="k90">문의에서 예약까지</p>
        <h2>
          가격을 낮추기 전에
          <br />
          비교 기준을 바꿉니다.
        </h2>
        <p className="body90">
          두 사람 기준으로는 비싸 보이던 숙소도, 가족 네 명이 묵을 때는 더 좋은 선택일 수 있습니다.
        </p>
        <p className="body90">
          토노 예약실은 손님의 인원에 맞춰 추가 요금과 포함 혜택을 한 번에 비교할 수 있게 안내하고 예약
          링크를 보냅니다. 자주 묻는 조건은 객실 소개에 미리 반영합니다.
        </p>
        <a className="more80" href={paths.contact + '?service=book&topic=예약 전환과 판매 조건'}>
          문의 후 예약 전환 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}

function SalesCosts() {
  return (
    <section id="measure90" className="measure90 mist">
      <div className="bound">
        <div>
          <p className="k90">숙소 소유주의 판단 기준</p>
          <h2>
            대행료를 내고도
            <br />
            맡길 만할까요?
          </h2>
          <p className="body90">
            대행료를 충당하려면 한 달에 얼마를 더 팔아야 할지, 직접 챙기던 일은 얼마나 줄어들지 함께
            따져봅니다.
          </p>
          <a className="more80" href={paths.contact + '?service=book&topic=대행 비용과 업무 범위'}>
            맡길 업무와 비용 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div>
          <dl className="read90">
            <div>
              <dt>직접 판매할 때</dt>
              <dd>
                플랫폼 쿠폰과 숙소가 부담한 할인을 구분합니다. 채널 수수료를 확인하고, 요금 조정과 예약
                상담에 쓰는 시간도 따져봅니다.
              </dd>
            </div>
            <div>
              <dt>토노 예약실에 맡길 때</dt>
              <dd>
                대행료를 포함한 월 판매 비용을 비교합니다. 매일 예약실이 조정할 요금 범위와 소유주의 승인이
                필요한 예외를 정합니다.
              </dd>
            </div>
            <div>
              <dt>판매 전략을 점검할 때</dt>
              <dd>
                예약 문의가 얼마나 확정으로 이어졌는지, 실제 객단가와 점유율이 어떻게 달라졌는지 봅니다.
                취소와 환불을 반영해 총 객실 매출을 비교합니다.
              </dd>
            </div>
          </dl>
          <a className="more80 facts93" href="#measures90">
            예약 전환율과 매출 집계 기준{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function DirectBooking() {
  return (
    <section id="marketing" className="reach90 bound">
      <div>
        <p className="k90">직접 예약과 인플루언서 마케팅</p>
        <h2>
          영상에서 본 그 공간을
          <br />
          바로 예약할 수 있게.
        </h2>
        <p className="body90">
          인플루언서와 함께 숙소를 소개하고, 콘텐츠에서 토노의 직판 채널 <b>TONO STAY</b>로 연결합니다.
          손님은 영상에 나온 객실의 날짜별 요금을 확인하고 바로 예약할 수 있습니다.
        </p>
        <a className="more80" href={paths.contact + '?service=book&topic=직판과 인플루언서 마케팅'}>
          직판과 인플루언서 협업 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
        <p className="fine90">직판 등록과 협업 범위, 비용은 숙소별로 협의합니다.</p>
      </div>
      <figure>
        <a href="https://stay.tono-operation.com/" target="_blank" rel="noopener noreferrer">
          <img
            src="/media/book-2a2562ee.jpeg"
            alt="토노 직판 채널 TONO STAY에서 지역과 날짜, 인원을 선택하는 화면"
            loading="lazy"
            width="1380"
            height="920"
            decoding="async"
          />
          <span>
            TONO STAY <b>직접 예약 사이트 보기 ↗</b>
          </span>
        </a>
      </figure>
    </section>
  )
}

function Responsibilities() {
  return (
    <section id="roles" className="work90 mist">
      <div className="bound">
        <div>
          <p className="k90">예약대행 업무 범위</p>
          <h2>
            현장팀과 토노 예약실은
            <br />
            어떻게 나눠 일하나요?
          </h2>
          <a className="more80" href={paths.manage}>
            현장까지 맡기려면 위탁운영 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <dl className="read90">
          <div>
            <dt>토노 예약실</dt>
            <dd>
              합의한 채널에서 객실을 판매하고 요금을 조정합니다. 예약 문의에 답하고, 확정된 요청 사항을
              현장에 전달합니다.
            </dd>
          </div>
          <div>
            <dt>숙소 현장팀</dt>
            <dd>
              청소와 시설 관리를 맡습니다. 이른 입실처럼 현장 확인이 필요한 요청은 가능 여부를 예약실에 알려
              줍니다.
            </dd>
          </div>
          <div>
            <dt>시작하기 전에 함께 정할 일</dt>
            <dd>판매 채널과 요금 조정 범위, 응대 시간, 취소와 환불의 예외 기준을 정합니다.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="decision80 bound questions80" id="faq90">
      <div>
        <p className="k90">숙소 예약대행</p>
        <h2>상담 전 자주 묻는 질문</h2>
      </div>
      <div className="guide80">
        <details>
          <summary>이미 예약 사이트를 쓰는데 왜 예약대행이 필요한가요?</summary>
          <p>
            여러 예약 사이트에 객실을 올려도 날짜별로 어떤 요금을 받을지, 어느 채널에서 할인을 끝낼지,
            문의한 손님에게 무엇을 제안할지는 숙소가 정해야 합니다. 이 일을 전담할 사람이 필요할 때 토노
            예약실에 맡길 수 있습니다.
          </p>
          <a href="#reservation" className="read">
            날짜별 판매 전략 보기
          </a>
        </details>
        <details>
          <summary>숙소 예약대행과 위탁운영은 어떻게 다른가요?</summary>
          <p>
            예약대행은 토노오퍼레이션이 객실 판매와 예약 업무를 맡고 기존 현장팀이 청소와 시설을 관리합니다.
            전체 위탁운영은 토노가 청소와 시설 관리, 365일 24시간 현장 대응과 소유주 정산까지 맡습니다.
          </p>
          <a href="#roles" className="read">
            업무 분담 보기
          </a>
        </details>
        <details>
          <summary>요금은 누가 정하나요?</summary>
          <p>
            숙소와 합의한 범위 안에서 토노 예약실이 요금을 조정합니다. 예약이 들어오는 속도와 취소, 남은
            객실을 살피고, 판매 채널에 바뀐 조건이 제대로 표시되는지 확인합니다.
          </p>
        </details>
        <details>
          <summary>주변 숙소의 요금과 점유율은 어떻게 비교하나요?</summary>
          <p>
            같은 날짜와 인원, 취소 조건을 기준으로 비슷한 숙소의 결제 총액을 비교합니다. 유사 숙소의
            점유율과 실제 객단가는 판매 채널에서 제공하는 범위에서만 참고합니다.
          </p>
        </details>
        <details id="measures90">
          <summary>예약 전환율과 매출은 어떻게 집계하나요?</summary>
          <p>
            문의 후 예약 전환율은 추적 가능한 신규 문의 팀 중 예약을 확정한 팀의 비율입니다. 같은 일행이
            같은 일정으로 여러 번 문의하면 한 번만 세고 기존 예약 변경은 제외합니다. 채널의 조회 후 예약
            전환율은 별도로 봅니다.
          </p>
          <p>
            숙박일을 기준으로 취소와 환불을 반영한 객실 매출을 비교합니다. 부가 서비스 매출은 따로 보고,
            판매 가능 객실 수와 요일, 지역 행사 등 수요 조건이 비슷한 기간을 고릅니다.
          </p>
        </details>
        <details>
          <summary>예약대행 비용은 어떻게 정하나요?</summary>
          <p>
            숙소 유형과 객실 수, 판매 채널과 응대 범위를 확인해 견적을 안내합니다. 추가 매출을 따질 때는
            채널 수수료와 청소·세탁 등 예약이 늘면서 드는 비용도 고려합니다. 직판 등록과 인플루언서 협업
            조건은 별도로 협의합니다.
          </p>
        </details>
      </div>
    </section>
  )
}

function Enquiry() {
  return (
    <section className="endcap80 bound" id="next90">
      <h2>
        오늘 밤 빈 객실은
        <br />
        내일 팔 수 없으니까요.
      </h2>
      <div>
        <p>
          숙소 링크나 고민되는 날짜를 알려주세요. 요금과 판매 조건 중 무엇부터 살펴볼지 함께 짚어보겠습니다.
        </p>
        <a className="black80" href={paths.contact + '?service=book&topic=공실과 요금 전략'}>
          우리 숙소 판매 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
        <a className="more80" href={paths.tech}>
          판매는 직접 하고 프로그램만 필요하다면{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
export default function ReservationPage() {
  return (
    <>
      <main className="sales90">
        <Introduction />
        <Pricing />
        <Conversion />
        <SalesCosts />
        <DirectBooking />
        <Responsibilities />
        <Questions />
        <Enquiry />
      </main>
    </>
  )
}
