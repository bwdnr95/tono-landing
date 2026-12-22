import { foundingStory, paths } from '../site'
import { FieldGuide, HotelStatement } from '../components/OperatingEvidence'

function ManagementIntro() {
  return (
    <div className="first87">
      <section className="ownerHero" aria-labelledby="ownerHeading">
        <img
          className="heroPhoto"
          alt="나무 천장 아래 거실과 마당이 이어진 토노오퍼레이션 포트폴리오 공간"
          src="/media/manage-18e71313.jpeg"
          fetchPriority="high"
          width="1600"
          height="1066"
          decoding="async"
        />
        <div className="shade" />
        <div className="ownerCopy">
          <h1 id="ownerHeading">
            <span className="label">숙소 위탁운영</span>{' '}
            숙소의 수익과
            <br className="hand" /> 자산가치를
            <br className="desk" /> 함께
            <br className="hand" /> 관리합니다.
          </h1>
          <p>
            전체 위탁운영을 맡기시면 토노가
            <br />365일 24시간 현장 대응을 직접 책임집니다.
            <span className="where92">
              호텔·리조트, 생활숙박시설, 펜션·독채
              <br />제주·부산 중심 운영 · 전국 상담
            </span>
          </p>
          <div className="actions">
            <a className="pill light" href={paths.contact + '?service=manage'}>
              위탁운영 상담하기
            </a>
            <button className="bare" data-dialog="owner85">
              정산 방식 보기{' '}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5v14" />
              </svg>
            </button>
          </div>
        </div>
        <a className="down" href="#operation" aria-label="위탁운영 범위 보기">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v17M4 12l8 8 8-8" />
          </svg>
        </a>
      </section>
      <div className="operationsJumps bound" role="navigation" aria-label="숙소 유형별 위탁운영">
        <a href="#hotel-operations">호텔·리조트 <span>경영보고서</span></a>
        <a href="#pension-operations">독채·펜션 <span>현장 매뉴얼</span></a>
        <a href="#handover">생활숙박시설 <span>호실별 정산</span></a>
      </div>
      <section id="operation" className="ownerBody" aria-labelledby="opHeading">
        <div className="opInner">
          <div className="detailPic">
            <img
              src="/media/portfolio-f21e5cfa.jpeg"
              alt="도시가 내려다보이는 통창과 정돈된 객실"
              width="1600"
              height="1064"
              decoding="async"
              loading="lazy"
            />
          </div>
          <div className="ownerHead">
            <div className="label">위탁운영 범위</div>
            <h2 id="opHeading">
              운영은 토노가 맡고,
              <br />
              투자는 함께 결정합니다.
            </h2>
          </div>
          <div className="ownerRows">
            <dl>
              <div>
                <dt>판매 전략</dt>
                <dd>
                  예약과 취소 추이, 주변 숙소의 요금, 판매 수수료와 운영비를 살펴 날짜별 판매가를 정합니다.
                </dd>
              </div>
              <div>
                <dt>마케팅과 예약</dt>
                <dd>
                  예약 플랫폼의 사진과 판매 조건을 정비하고 문의부터 예약 확정까지 맡습니다.
                  숙소에 맞춰 직판 채널 TONO STAY와 인플루언서 협업도 활용합니다.
                </dd>
              </div>
              <div>
                <dt>객실과 시설 관리</dt>
                <dd>
                  입퇴실 일정에 맞춰 토노가 인력을 배치합니다. 객실 청소와 침구 관리, 집기 점검과 비품 보충, 시설 정비까지 맡습니다.
                </dd>
              </div>
              <div>
                <dt>24시간 현장 대응</dt>
                <dd>
                  손님이 불편을 겪으면 토노가 직접 응대합니다. 현장 조치가 필요하면 새벽에도 숙소로 찾아가고,
                  전문 수리가 필요하면 업체 섭외부터 수리 후 작동 확인까지 맡습니다.
                </dd>
              </div>
              <div>
                <dt>시설 투자</dt>
                <dd>집기 교체부터 공간 리뉴얼까지, 비용과 휴업 기간을 따져 필요한 작업을 제안합니다.</dd>
              </div>
            </dl>
            <p className="region">
              일상적인 수선은 미리 정한 범위에서 처리합니다. 큰 수리나 설비 교체는 토노가 직접 비교견적을 받아 소유주께 보고드립니다.
            </p>
            <button className="linebtn" data-dialog="owner85">
              소유주 정산 화면 보기{' '}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

const propertyTypes = [
  {
    id: 'hotel-operations',
    title: '호텔·리조트 위탁운영',
    label: '수익 관리와 현장 운영',
    lead: '토노오퍼레이션은 자체 개발한 숙소 운영 프로그램 TONO로 반복 업무를 자동화합니다. 불필요한 인건비를 최소화하고 호텔과 리조트의 영업이익을 높이는 데 집중합니다.',
    pricing: '체크인 안내문은 예약별로 자동 발송합니다. 입실이 몰리는 시간대에 맞춰 프런트 인력을 배치하고, 당일 정비할 객실 수에 따라 청소팀의 근무 일정을 조정합니다.',
    operations: '시장 수요와 채널별 수수료를 반영해 객실 요금과 판매 물량을 조정합니다. 매달 부문별 손익을 분석해 다음 달 판매 전략과 인력 운영 계획을 제안합니다.',
    note: '운영사 교체 시에는 예약 플랫폼의 판매·정산 권한 변경과 협력사 계약 양도·양수까지 조율합니다.',
    Evidence: HotelStatement,
  },
  {
    id: 'pension-operations',
    title: '독채·펜션 위탁운영',
    label: '독채 한 채부터 다객실 펜션까지',
    lead: '소유주께서 마음 놓고 일상으로 돌아가실 수 있도록, 예약부터 손님 응대, 객실 청소와 시설 관리까지 토노가 책임집니다.',
    pricing: '숙소의 매력이 예약으로 이어지도록 채널별 사진과 소개를 다듬습니다. 독채와 풀빌라는 인원별 결제 총액을 주변 숙소와 비교하고, 펜션은 객실별 예약 속도에 따라 요금을 조정합니다.',
    operations: '소유주께서 꼭 챙겨 오신 일은 방마다 사진과 함께 기록합니다. 지금 청소팀과 계속 일하고 싶으시면 기존 계약과 근무 일정을 함께 살핍니다. 결원이 생기면 토노가 대체 인력을 배치합니다.',
    note: '예약실이 손님과 약속한 내용은 자체 프로그램 TONO에 남깁니다. 현장팀은 입실 전에 준비 상태를 확인하고, 마무리가 필요한 일은 다음 근무자에게 전달합니다.',
    Evidence: FieldGuide,
  },
]

function PropertyOperations() {
  return propertyTypes.map(({ id, label, title, lead, pricing, operations, note, Evidence }) => (
    <section key={id} className="decision80 bound propertyOps" id={id} aria-labelledby={id + '-heading'}>
      <div className="operationsCopy">
        <p className="eyebrow80">{label}</p>
        <h2 id={id + '-heading'}>{title}</h2>
        <p className="operationsLead">{lead}</p>
        <p>{pricing}</p>
        <p>{operations}</p>
        <p>{note}</p>
      </div>
      <Evidence />
      <a className="black80" href={paths.contact + '?service=manage&topic=' + title}>
        {title} 상담하기{' '}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17M13 5l7 7-7 7" />
        </svg>
      </a>
    </section>
  ))
}

function OperatingHandover() {
  return (
    <section className="decision80 bound handover" id="handover" aria-labelledby="handoverHeading">
      <div>
        <p className="eyebrow80">숙소 유형별 위탁운영</p>
        <h2 id="handoverHeading">
          제주 호텔에서 시작한
          <br />
          토노의 운영 방식
        </h2>
        <p className="handoverOrigin">{foundingStory}</p>
        <a className="more80" href={paths.about}>
          토노오퍼레이션 소개{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
      <div>
        <div className="handoverRow">
          <h3>생활숙박시설 위탁운영</h3>
          <p>
            여러 소유주가 맡긴 객실을 통합 판매하고 프런트와 객실 정비를 함께 운영합니다.
            매출과 개별 수선비는 호실별로 집계하고, 공동 운영비는 약정한 기준에 따라 나눠 정산합니다.
          </p>
        </div>
        <a className="more80" href={paths.contact + '?service=manage&topic=위탁운영 가능 지역과 범위'}>
          생활숙박시설 위탁운영 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}

function OwnerStatement() {
  return (
    <section id="service" className="pad s75 service76" aria-labelledby="ownerheader">
      <div className="bound">
        <div className="split ledger-wrap">
          <div className="story">
            <h2 id="ownerheader">
              소유주가 직접 보는
              <br />
              이번 달 정산.
            </h2>
            <p className="copy">
              소유주는 TONO에서 정산 대상 기간별로 총수입과 공제 내역, 지급예정액을 확인할 수 있습니다.
              바다채의 12월 정산 예시로 수리비 환급까지 살펴보세요.
            </p>

            <div className="ownerline">
              <h3>배분 기준액과 입금액은 다릅니다.</h3>
              <p>
                배분 기준액에서 계약에 따라 소유주 몫을 정하고, 환급 등 조정 내역을 반영합니다. 지급예정액은
                소유주의 개인 순이익과도 다릅니다.
              </p>
              <button className="read" data-pop="scope">
                위탁 범위와 비용 승인 기준{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <div className="summary76" id="settlement" aria-label="소유주 정산 예시">
            <div className="sheet-scene" data-nosnippet="">
              <div className="sheet">
                <div className="sheethead">
                  <img
                    src="/media/tono-logo.png"
                    alt="토노오퍼레이션"
                    width="1542"
                    height="487"
                    decoding="async"
                    loading="lazy"
                  />
                  <span>바다채　12월 정산 · 가상 예시</span>
                </div>
                <div className="seg" role="group" aria-label="바다채 12월 정산 항목">
                  <button data-report="comparison" aria-pressed="true">
                    수입과 지출
                  </button>
                  <button data-report="share" aria-pressed="false">
                    공제 내역
                  </button>
                  <button data-report="transfer" aria-pressed="false">
                    지급예정액
                  </button>
                </div>
                <div id="comparison">
                  <div className="cash67">
                    <span>배분 기준액</span>
                    <strong>
                      4,000,000<small>원</small>
                    </strong>
                  </div>
                  <div className="r67">
                    <span>12월 총수입</span>
                    <b>4,700,000원</b>
                  </div>
                  <button
                    className="r67 hit67"
                    data-switch="share"
                    aria-label="총 공제 70만 원의 항목 열기"
                  >
                    <span>
                      총 공제{' '}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 12h17M13 5l7 7-7 7" />
                      </svg>
                    </span>
                    <b>− 700,000원</b>
                  </button>
                  <p className="fee67">
                    공제 후 400만 원에서 계약에 따라 소유주 몫을 정합니다. 이 예시에서 소유주가 대신 낸
                    수리비는 따로 돌려드립니다.
                  </p>
                  <button className="read" data-switch="transfer">
                    수리비 13만 원은 어디에 반영됐나요?{' '}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 12h17M13 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <div id="share" hidden>
                  <div className="cash67">
                    <span>총 공제</span>
                    <strong>
                      700,000<small>원</small>
                    </strong>
                  </div>
                  <div className="r67">
                    <span>
                      청소비 <small>10회</small>
                    </span>
                    <b>400,000원</b>
                  </div>
                  <div className="r67">
                    <span>침구 세탁비</span>
                    <b>180,000원</b>
                  </div>
                  <div className="r67">
                    <span>
                      공과금 <small>전기·수도</small>
                    </span>
                    <b>120,000원</b>
                  </div>
                  <p className="fee67">
                    이 예시에서는 청소비와 세탁비, 공과금을 공제했습니다. 실제 공제 항목과 금액은 계약에 따라 달라집니다.
                  </p>
                  <div className="reportlinks">
                    <button className="read" data-switch="comparison">
                      정산 요약으로
                    </button>
                    <button className="read" data-evidence="deduct">
                      토노 공제 상세 화면{' '}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 12h17M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div id="transfer" hidden>
                  <div className="cash67">
                    <span>수리비 환급</span>
                    <strong>
                      ＋130,000<small>원</small>
                    </strong>
                  </div>
                  <div className="r67">
                    <span>소유주 몫</span>
                    <b>계약에 따라 배분</b>
                  </div>
                  <div className="r67">
                    <span>지급예정액</span>
                    <b>소유주 몫 ＋ 13만 원</b>
                  </div>
                  <p className="fee67">
                    토노가 부담할 수리비를 소유주가 먼저 냈습니다. 영수증을 확인해 소유주 몫에 13만 원을
                    더해 드리는 예시입니다.
                  </p>
                  <p className="fee67">
                    토노에 로그인하면 권한이 있는 숙소의 지급예정액을 숫자로 확인할 수 있습니다. 비용 부담과
                    환급은 계약마다 다릅니다.
                  </p>
                  <button className="read" data-switch="comparison">
                    12월 수입과 지출 보기{' '}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 12h17M13 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <p className="note76">
              조회 권한이 있는 숙소의 당월 정산은 하루 여러 차례 갱신됩니다. 마감 전 금액은 바뀔 수
              있습니다.
            </p>
            <a
              className="read"
              data-ask="manage"
              data-topic="월 정산과 시설 관리"
              href={paths.contact + '?service=manage&topic=월 정산과 시설 관리'}
            >
              내 숙소 정산 방식 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="svc-action">
            <a
              className="ink"
              href={paths.contact + '?service=manage&topic=직접 운영과 위탁 수익 비교'}
              data-ask="manage"
              data-topic="직접 운영과 위탁 수익 비교"
            >
              위탁 전후 비용 비교 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
            <p className="mutenote">
              제주·부산 운영 경험을 바탕으로 전국에서 상담합니다. 위탁운영 범위는 숙소별로 협의합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function MonthlyResults() {
  return (
    <section id="record81" className="case81">
      <div className="bound duo81">
        <div>
          <p className="eyebrow80">토노 월간 정산 보고서에서</p>
          <h2>
            매출이 달라졌을 때,
            <br />
            요금부터 바꿔야 할까요?
          </h2>
          <p className="note81">
            한 숙소의 실제 보고서 요약
            <br />
            2026년 10월과 11월 비교 · 숙소명과 금액 비공개
          </p>
        </div>
        <div className="right81">
          <div className="caseRow">
            <b>매출을 볼 때</b>
            <p>
              10월에 있던 큰 단체 예약이 11월에는 없었습니다. 팔린 객실박과 1박 평균 판매가도 줄었습니다.
            </p>
          </div>
          <div className="caseRow">
            <b>지출을 볼 때</b>
            <p>
              두 달의 공과금 반영 방식이 달랐습니다. 정산서에 적힌 지출 차이를 곧바로 운영비가 늘거나 줄어든
              것으로 보기는 어렵습니다.
            </p>
          </div>
          <div className="next81">
            <b>다음에 확인할 일</b>
            <p>
              일반 예약도 같은 요일에 줄었는지, 두 달에 같은 항목의 비용이 들어갔는지 살펴봅니다. 그래야
              요금과 비용 중 무엇을 먼저 손볼지 판단할 수 있습니다.
            </p>
          </div>
          <details className="fine81">
            <summary>비교 기준과 자료 범위</summary>
            <p>
              객실박은 객실 한 실을 하룻밤 판매하면 1박으로 셉니다. 보고서의 평균에는 판매 금액이 0원으로
              등록된 숙박도 포함됩니다. 다음 확인 항목은 자료를 바탕으로 제안한 판단 순서입니다. 요금
              변경이나 수익 개선 결과를 뜻하지 않습니다.
            </p>
          </details>
          <a className="more80" href={paths.contact + '?service=manage&topic=월별 수익과 비용 비교'}>
            우리 숙소의 비용 비교 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function Responsibilities() {
  return (
    <section className="bound run81" id="scope81">
      <p className="eyebrow80">위탁 전 확인할 일</p>
      <h2>
        내가 현장에 없을 때,
        <br />
        어디까지 맡길 수 있을까요?
      </h2>
      <div className="duo81">
        <div>
          <p className="copy81">
            큰 수리나 설비 교체가 필요하면 토노오퍼레이션이 여러 업체에서 직접 비교견적을 받아 소유주께 보고드립니다.
            소유주께서는 업체별 비용과 일정, 토노의 추천안을 보시고 진행 여부를 결정하시면 됩니다.
          </p>
          <img
            className="picture81"
            src="/media/manage-3ec6759f.jpeg"
            alt="채광창 아래 마련된 숙소의 노천탕"
            loading="lazy"
            width="1536"
            height="1024"
            decoding="async"
          />
          <small>운영 공간 사진 · 시설 대응은 상담 예시입니다.</small>
          <a className="more80 port87" href={paths.portfolio + '#portfolio'}>
            제주·부산 운영 숙소 둘러보기 →
          </a>
        </div>
        <div className="guide80">
          <details open>
            <summary>밤에 온수가 끊기면 누가 숙소로 가나요?</summary>
            <p>
              전체 위탁운영을 맡기시면 새벽에도 토노가 직접 방문합니다. 소유주께서 대신 가실 필요가 없습니다.
            </p>
            <p>
              토노가 온수 설비를 점검하고 손님께 조치 방법을 안내합니다. 전문 수리가 필요하면 업체를 섭외하고
              수리가 끝난 뒤 온수가 정상적으로 나오는지 직접 확인합니다.
            </p>
            <p>
              일상적인 수선은 미리 합의한 범위에서 처리합니다. 그 범위를 넘는 지출은 소유주께 먼저 승인을 받습니다.
            </p>
            <a className="more80" href={paths.contact + '?service=manage&topic=현장 대응과 수선비 승인'}>
              우리 숙소의 수선 기준 정하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </details>
          <details>
            <summary>기존 예약을 그대로 넘길 수 있나요?</summary>
            <p>
              예약 이전 가능 여부는 플랫폼마다 다릅니다. 인수일을 기준으로 선수금과 미수금을 대조하고,
              이전이 제한된 예약은 기존 계약자와 변경·환불 절차를 정합니다. 전체 위탁운영이 시작되면 기존 예약 손님의 현장 응대도 토노가 맡습니다.
            </p>
            <a className="more80" href={paths.contact + '?service=manage&topic=기존 예약 인계와 위탁 견적'}>
              인계와 견적 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </details>
          <details>
            <summary>위탁 비용까지 빼면 얼마나 남을까요?</summary>
            <p>
              현재 내는 비용 중 위탁 후 줄어드는 항목, 계속 부담하는 항목, 새로 생기는 운영 비용을
              구분합니다. 같은 기간과 객실 수를 놓고 비교해야 맡겼을 때 필요한 매출을 판단할 수 있습니다.
            </p>
            <a className="more80" href={paths.contact + '?service=manage&topic=직접 운영과 위탁 수익 비교'}>
              직접 운영과 위탁 비교하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </details>
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="decision80 bound questions80" id="management-faq">
      <div>
        <p className="eyebrow80">위탁운영</p>
        <h2>상담 전 자주 묻는 질문</h2>
      </div>
      <div className="guide80">
        <details id="onsite-response" open>
          <summary>숙소 위탁운영을 맡기면 새벽에도 현장에 오시나요?</summary>
          <p>
            네. 전체 위탁운영을 맡기시면 토노오퍼레이션이 365일 24시간 손님 응대와 현장 대응을 책임집니다.
            현장 조치가 필요한 경우 주말이나 공휴일, 새벽에도 토노가 직접 방문합니다.
          </p>
          <a className="read" href="#scope81">현장 조치와 수리비 승인 기준 보기 →</a>
        </details>
        <details>
          <summary>제주 호텔 위탁운영을 검토 중인데, 기존 직원과 계속 일할 수 있나요?</summary>
          <p>
            기존 팀과 함께 운영하는 방안을 협의할 수 있습니다. 직원별 근무 조건과 담당 업무를 검토해
            기존 조직과 토노가 맡을 역할을 정합니다.
          </p>
          <a className="read" href={paths.contact + '?service=manage&topic=호텔·리조트 위탁운영'}>
            호텔·리조트 위탁운영 상담하기 →
          </a>
        </details>
        <details>
          <summary>제주 펜션 위탁운영을 맡기면 제가 매번 내려가야 하나요?</summary>
          <p>
            아니요. 전체 위탁운영을 맡기시면 토노오퍼레이션이 예약과 손님 응대부터 퇴실 청소와 세탁,
            비품 보충, 시설 점검까지 맡습니다. 투숙 중 현장 조치가 필요한 경우에도 토노가 직접 방문합니다.
          </p>
          <a className="read" href="#pension-operations">제주 독채의 입실 전 점검 과정 보기 →</a>
          <a className="read" href={paths.contact + '?service=manage&topic=독채·펜션 위탁운영'}>
            독채·펜션 위탁운영 상담하기 →
          </a>
        </details>
        <details id="cleaning-team">
          <summary>펜션 위탁운영을 맡겨도 지금 청소팀과 계속 일할 수 있나요?</summary>
          <p>
            기존 계약과 청소팀의 근무 일정을 확인한 뒤 함께 일할 수 있는지 협의합니다.
            전체 위탁운영에서는 예약 변경에 따른 일정 조율과 입실 전 점검을 토노가 맡습니다.
            결원이 생기면 토노가 대체 인력을 배치합니다. 소유주께서 직접 인력을 구하실 필요가 없습니다.
          </p>
          <a className="read" href={paths.contact + '?service=manage&topic=기존 청소팀과 위탁운영'}>
            기존 청소팀과 함께하는 위탁운영 상담하기 →
          </a>
        </details>
        <details>
          <summary>호텔 위탁운영을 맡기면 인건비와 영업이익을 어떻게 확인하나요?</summary>
          <p>
            월간 경영보고서에서 인건비 총액과 매출에서 차지하는 비율, 영업이익을 확인하실 수 있습니다. 객실 점유율과 평균 객실 단가를 함께 보면서 매출과 비용이 손익에 미친 영향을 짚어 드립니다.
            식음·부대시설 등 보고 대상은 실제 위탁 범위에 맞춰 정합니다.
          </p>
          <a className="read" href="#hotel-operations">호텔 월간 경영보고서 예시 보기 →</a>
        </details>
        <details>
          <summary>위탁운영을 맡기면 매출과 지출은 언제 확인할 수 있나요?</summary>
          <p>
            토노오퍼레이션에 위탁한 숙소의 소유주는 조회 권한을 받으면 월말 전에도 TONO에서 매출과 지출을 확인할 수 있습니다.
            당월 수입과 공제 내역은 하루 여러 차례 갱신되며, 지급예정액은 월 마감 전까지 달라질 수 있습니다.
            정산서 PDF는 계정 권한에 따라 제공됩니다.
          </p>
          <a className="read" href="#settlement">
            정산 예시 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>숙소 위탁운영 수수료는 어떻게 정하나요?</summary>
          <p>
            숙소의 위치와 객실 수, 기존 인력과 토노가 맡을 업무에 따라 개별 견적을 드립니다.
            위탁 비용에 포함되는 업무와 청소·세탁비, 수선비 중 별도 정산할 항목을 구분해
            직접 운영할 때와 비교할 수 있도록 안내합니다.
          </p>
          <a className="read" href={paths.contact + '?service=manage&topic=비용과 정산 기준'}>
            위탁 비용과 정산 기준 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>위탁운영 중 수리비는 누가 승인하고 부담하나요?</summary>
          <p>
            일상 수선은 합의한 범위에서 토노가 처리합니다. 큰 수리나 설비 교체는 토노가 직접 비교견적을 받아
            소유주께 보고드리고, 승인 후 진행합니다. 수리비 부담과 선지출 비용의 정산 기준은 계약 전에 정합니다.
          </p>
          <a
            className="read"
            href={paths.contact + '?service=manage&topic=현장 대응과 수선비 승인'}
            data-ask="manage"
            data-topic="현장 대응과 수선비 승인"
          >
            수선비 승인 기준 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>제주·부산 외 지역도 위탁운영을 맡길 수 있나요?</summary>
          <p>
            전국 어디서든 상담하실 수 있습니다. 제주·부산을 중심으로 운영하며, 계약 전에 숙소 위치와 객실 수,
            현장 여건을 살펴 전체 위탁운영이 가능한지 안내합니다. 전체 위탁운영을 맡은 숙소는 지역에 관계없이
            토노가 365일 24시간 현장 대응을 책임집니다.
          </p>
          <a
            className="read"
            href={paths.contact + '?service=manage&topic=위탁운영 가능 지역과 범위'}
            data-ask="manage"
            data-topic="위탁운영 가능 지역과 범위"
          >
            내 숙소 위탁운영 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>생활형숙박시설 위탁운영 상담에는 어떤 정보가 필요한가요?</summary>
          <p>
            건물 위치와 전체 객실 수, 위탁을 검토하는 호실 수를 알려주세요. 현재 예약을 받는 방식과
            관리사무소가 맡고 있는 업무를 함께 확인하면 운영 범위와 정산 기준을 구체적으로 정할 수 있습니다.
          </p>
        </details>
        <details>
          <summary>숙소 위탁운영과 예약대행은 어떻게 다른가요?</summary>
          <p>
            전체 위탁운영은 토노가 객실 판매, 예약과 손님 응대, 청소와 시설 관리, 24시간 긴급 현장 대응과 정산까지 맡습니다.
            현장팀이 입실 준비와 시설 관리를 계속 맡고 요금 관리와 예약 업무만 맡기고 싶다면
            예약대행을 선택하실 수 있습니다.
            <a className="more80" href={paths.book}>
              예약대행 범위 보기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </p>
        </details>
      </div>
    </section>
  )
}

function Enquiry() {
  return (
    <section className="endcap80 bound">
      <h2>
        내 숙소를 맡기면
        <br />
        무엇이 남을까요?
      </h2>
      <div>
        <p>
          전국 어디서든 숙소가 있는 지역과 숙소 유형, 객실 수를 알려주세요. 현재 운영 방식에 맞춰
          위탁 범위와 비용, 월 정산 기준을 함께 살펴봅니다.
        </p>
        <a className="black80" href={paths.contact + '?service=manage'}>
          내 숙소 위탁 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
        <a className="more80" href={paths.renew + '#choice'}>
          공사비와 투자 검토가 먼저라면{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
export default function ManagementPage() {
  return (
    <>
      <main>
        <ManagementIntro />
        <PropertyOperations />
        <OperatingHandover />
        <OwnerStatement />
        <MonthlyResults />
        <Responsibilities />
        <Questions />
        <Enquiry />
      </main>
      <div className="first87">
        <dialog id="panel" aria-labelledby="dt">
          <div className="sheet">
            <div className="dr">
              <span>토노오퍼레이션</span>
              <button aria-label="닫기" className="exit" data-close="">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 5l14 14M5 19 19 5" />
                </svg>
              </button>
            </div>
            <div id="inside" />
          </div>
        </dialog>
        <dialog id="reader" aria-labelledby="viewtitle">
          <div className="stage">
            <div className="dr">
              <span id="viewtitle" />
              <button className="exit" data-close="" aria-label="확대 화면 닫기">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 5l14 14M5 19 19 5" />
                </svg>
              </button>
            </div>
            <div className="viewfield" />
            <div className="zoomfoot">
              <span>토노 프로그램 · 시연 데이터</span>
              <button type="button" id="zoom">
                크게 보기
              </button>
            </div>
          </div>
        </dialog>
        <template id="owner85">
          <h2 id="dt">
            월말 전에도 내 숙소의
            <br />
            정산 내역을 확인하세요.
          </h2>
          <p>
            TONO에 소유주 계정으로 로그인하면 정산 대상 기간과 총수입, 공제 내역을 확인할 수 있습니다.
            지급예정액은 월 마감 전까지 달라질 수 있습니다.
          </p>
          <div className="ownerImages">
            <button data-zoom85="summary" data-title="소유주 정산 예시" aria-label="12월 정산 예시 크게 보기">
              <img
                data-key="summary"
                alt="바다채 정산 예시. 정산 대상 기간은 2026년 12월 1일부터 31일까지입니다. 총수입 470만 원, 총 공제 70만 원이며 지급예정액은 가렸습니다."
                src="/media/manage-0cdd8096.png?v=2"
                width="1146"
                height="690"
                decoding="async"
                loading="lazy"
              />
            </button>
            <button data-zoom85="cost" data-title="항목별 공제 내역">
              항목별 공제 내역 보기{' '}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5v14" />
              </svg>
            </button>
          </div>
          <small>바다채의 12월 정산 예시입니다. 지급예정액은 가렸습니다.</small>
          <h3>월간 정산 보고서</h3>
          <p>
            마감 후에는 판매한 숙박일 수와 평균 판매가, 비용이 지난달과 어떻게 달라졌는지 보고서로
            살펴봅니다.
          </p>
          <a
            className="pill dark"
            data-topic="비용과 정산 기준"
            href={paths.contact + '?service=manage&topic=비용과 정산 기준'}
          >
            정산 기준 상담하기
          </a>
          <a className="extra87" href="#settlement">
            수입과 공제 항목 살펴보기 →
          </a>
        </template>
        <div hidden>
          <img
            data-key="cost"
            src="/media/manage-af4bc256.png"
            alt="공제 항목과 정산 내역"
            width="684"
            height="1444"
            decoding="async"
            loading="lazy"
          />
        </div>
      </div>
    </>
  )
}
