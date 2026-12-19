import { paths } from '../site'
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
          <div className="label">숙소 위탁운영</div>
          <h1 id="ownerHeading">
            숙소의 수익과
            <br className="hand" /> 자산가치를
            <br className="desk" /> 함께
            <br className="hand" /> 관리합니다.
          </h1>
          <p>
            객실 판매와 손님 응대, 청소와 시설 관리부터
            <br className="desk" /> 매월 정산까지 토노오퍼레이션이 맡습니다.
            <span className="where92">제주·부산 외 지역도 현장 여건에 따라 검토합니다.</span>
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
      <section id="operation" className="ownerBody" aria-labelledby="opHeading">
        <div className="opInner">
          <div className="detailPic">
            <img
              data-key="12"
              src="/media/manage-1c871630.jpeg"
              alt="나무 마감과 창밖 풍경이 이어지는 침실"
              width="1024"
              height="1024"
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
                <dt>현장 관리</dt>
                <dd>
                  체크인 안내와 현장 응대, 객실 청소와 침구 관리, 집기 점검과 비품 보충, 시설 정비까지 맡습니다.
                </dd>
              </div>
              <div>
                <dt>시설 투자</dt>
                <dd>집기 교체부터 공간 리뉴얼까지, 비용과 휴업 기간을 따져 필요한 작업을 제안합니다.</dd>
              </div>
            </dl>
            <p className="region">일상적인 수선은 미리 정한 기준에 따라 처리하고, 큰 공사와 투자는 소유주와 상의합니다.</p>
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
              객실 매출에서 무엇을 뺐는지, 대신 낸 수리비는 어떻게 돌려받는지 가상 예시에서 항목별로 확인할
              수 있습니다.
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
            <div className="sheet-scene">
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
                    청소 한 번에 4만 원씩 열 번입니다. 토노에서 항목별로 어떤 비용을 반영했는지 확인하세요.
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
              제주·부산 운영 경험을 바탕으로 전국에서 상담합니다. 현장 관리 범위는 숙소별로 협의합니다.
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
            토노가 처리할 일과 소유주가 먼저 결정할 일을 나눕니다. 현장 출동과 수선 범위는 숙소 위치와
            계약에 따라 달라집니다.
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
            운영 공간 둘러보기 →
          </a>
        </div>
        <div className="guide80">
          <details open>
            <summary>시설에 문제가 생기면 누가 결정하나요?</summary>
            <p>
              가령 노천탕을 쓸 수 없다면, 먼저 영향받는 예약과 손님에게 안내할 내용을 확인합니다. 현장에서
              처리할 수 있는 금액과 소유주 승인이 필요한 수선, 다시 판매하기 전에 점검할 사람을 미리
              정합니다.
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
              이미 받은 예약과 입금 상태, 손님에게 약속한 옵션, 판매 채널 관리 권한을 확인합니다. 어느
              날짜부터 누가 변경과 환불에 응대할지도 함께 정합니다. 예약 이전 가능 여부는 채널에 따라
              다릅니다.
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
    <section className="decision80 bound questions80">
      <div>
        <p className="eyebrow80">위탁운영</p>
        <h2>상담 전 자주 묻는 질문</h2>
      </div>
      <div className="guide80">
        <details>
          <summary>위탁운영을 맡기면 매출과 지출은 언제 확인할 수 있나요?</summary>
          <p>
            조회 권한이 있는 소유주는 토노에서 이번 달 정산에 반영된 수입과 항목별 공제, 지급예정액을 수시로
            확인할 수 있습니다. 당월 정산은 하루 여러 차례 갱신되며 확정 전 금액은 달라질 수 있습니다.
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
          <summary>숙소 위탁운영이 직접 운영보다 수익성이 좋을까요?</summary>
          <p>
            숙소마다 다릅니다. 같은 기간에 판매할 수 있는 객실 수와 예약 상황을 맞춰 보고 채널 수수료,
            청소·세탁비, 수선비와 위탁 비용까지 반영해 소유주에게 남는 금액을 비교합니다. 직접 하던 일과
            위탁 후에도 남는 일도 구분합니다.
          </p>
          <a className="read" href="#service">
            판매 방식별 비교{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>위탁운영 중 수리비는 누가 승인하고 부담하나요?</summary>
          <p>
            소유주와 토노가 수선 범위와 사전 승인 기준, 긴급 상황의 대응 방법을 미리 정합니다. 수리비 부담
            주체와 먼저 낸 비용의 처리 방법은 계약에 따릅니다. 공제할 지출과 소유주에게 돌려드릴 금액은
            구분합니다.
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
            전국 어디서든 상담하실 수 있습니다. 숙소 위치와 객실 수, 현재 현장 관리 인력을 알려주세요.
            예약과 손님 응대, 청소, 시설 점검 중 토노가 맡을 수 있는 일을 함께 검토합니다.
          </p>
          <a
            className="read"
            href={paths.contact + '?service=manage&topic=현장 관리와 위탁 범위'}
            data-ask="manage"
            data-topic="현장 관리와 위탁 범위"
          >
            내 숙소 위탁 범위 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>객실은 어떻게 판매하나요?</summary>
          <p>
            예약 플랫폼별 판매 조건과 날짜별 요금을 관리합니다. 토노의 직판 채널 입점과 인플루언서 협업은
            숙소에 맞춰 협의합니다.
            <a className="more80" href={paths.book + '#marketing'}>
              판매 전략 보기{' '}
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
          지역과 객실 구성, 직접 하고 계신 업무를 알려주시면 위탁할 범위와 비용, 월 정산 기준을 함께
          살펴봅니다.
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
            <div className="viewfield">
              <img alt="" id="bigshot" />
            </div>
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
            소유주 계정으로 담당 숙소의 매출, 항목별 공제와 지급예정액을 직접 확인합니다. 당월 금액은 정산
            마감 전까지 달라질 수 있습니다.
          </p>
          <div className="ownerImages">
            <button data-zoom85="summary" data-title="소유주 정산 요약" aria-label="정산 요약 크게 보기">
              <img
                data-key="summary"
                alt="총수입과 평균 점유율, 총 공제, 지급예정액을 보여주는 소유주 화면"
                src="/media/manage-0cdd8096.png"
                width="764"
                height="460"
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
          <small>프로그램 시연 데이터입니다. 지급예정액은 가렸습니다.</small>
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
