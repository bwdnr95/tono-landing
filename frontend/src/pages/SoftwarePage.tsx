import { paths } from '../site'
function SoftwareIntro() {
  return (
    <div className="first87">
      <section className="techHero" aria-labelledby="productHeading">
        <div className="productCopy">
          <h1 id="productHeading">숙소 운영 프로그램 토노</h1>
          <p>
            토노오퍼레이션이 현장 경험을 담아 직접 개발한 TONO입니다.
            <br className="desk" /> 전국 어디서나 위탁 없이 예약부터 정산까지 관리하세요.
            <span className="pms92">
              기존 예약 시스템을 유지할 경우 연동 가능한 업무를 먼저 검토합니다.
            </span>
          </p>
          <div className="actions">
            <a className="pill dark" href={paths.contact + '?service=tech'}>
              시연 요청하기
            </a>
            <button className="pill outline" data-dialog="integration">
              기존 시스템 연동 검토
            </button>
          </div>
        </div>
        <div className="timelineFrame">
          <img
            className="scenery"
            src="/media/manage-3ec6759f.jpeg"
            alt="햇빛이 들어오는 숙소의 나무 천창"
            fetchPriority="high"
            width="1536"
            height="1024"
            decoding="async"
          />
          <button
            className="calendar"
            data-zoom85="time"
            data-title="객실별 예약 타임라인"
            aria-label="예약 타임라인 크게 보기"
          >
            <span className="appTitle">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 3v4m10-4v4" />
              </svg>{' '}
              예약 타임라인 <span className="demo">시연 데이터</span>
              <span className="expand">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6" />
                </svg>
              </span>
            </span>
            <picture>
              <source media="(max-width:740px)" srcSet="/media/tech-0a1c755d.jpeg" />
              <img
                data-key="time"
                src="/media/home-38a10d0a.jpeg"
                alt="토노 프로그램에서 객실과 날짜별로 예약 기간을 확인하는 타임라인"
                width="1640"
                height="1002"
                decoding="async"
              />
            </picture>
          </button>
        </div>
      </section>
      <section className="productBody" id="entry" aria-labelledby="entryHeading">
        <div className="techInner">
          <div className="featureIntro">
            <div className="label">체크인 자동화</div>
            <h2 id="entryHeading">
              입실 안내부터
              <br />
              도어락 설정까지.
            </h2>
          </div>
          <div className="features" role="group" aria-label="확인할 입실 기능">
            <button aria-pressed="false" data-feature="msg" aria-controls="showcase">
              <span>체크인 안내문</span>{' '}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>{' '}
              <small>예약별로 정해 둔 시각에 안내문을 자동 발송하고 전송 결과를 확인합니다.</small>
            </button>
            <button aria-pressed="true" data-feature="lock" aria-controls="showcase">
              <span>도어락 비밀번호</span>{' '}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>{' '}
              <small>
                숙박 일정에 맞춰 비밀번호를 설정하고 도어락 등록 결과와 사용 가능 시간을 확인합니다.
              </small>
            </button>
            <button aria-pressed="false" data-feature="kiosk" aria-controls="showcase">
              <span>셀프 체크인 키오스크</span>{' '}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>{' '}
              <small>
                손님이 키오스크에서 이름으로 예약을 찾고 객실과 일정을 확인해 직접 체크인합니다.
              </small>
            </button>
          </div>
          <div className="showcase" id="showcase" aria-live="polite">
            <div className="proof" data-image="lock">
              <img
                data-key="2-2"
                src="/media/home-1b8033e9.jpeg"
                className="doorBg"
                alt=""
                width="968"
                height="507"
                decoding="async"
              />
              <button
                className="productCut"
                data-zoom85="lock"
                data-title="도어락 비밀번호 등록과 사용 가능 시간"
                aria-label="도어락 등록 결과 전체 화면 확대"
              >
                <img
                  data-key="lock"
                  src="/media/tech-fe9cc104.jpeg"
                  alt="도어락에 등록한 비밀번호의 사용 가능 시간과 동기화 결과"
                  width="1160"
                  height="962"
                  decoding="async"
                  loading="lazy"
                />
              </button>
            </div>
            <div className="proof" data-image="msg" hidden>
              <button data-zoom85="auto" data-title="체크인 안내문 자동 발송 설정">
                <img
                  data-key="auto"
                  src="/media/tech-1cb1602a.jpeg"
                  alt="체크인 당일 자동 발송 시각 설정"
                  width="1520"
                  height="640"
                  decoding="async"
                  loading="lazy"
                />
              </button>
              <button data-zoom85="sent" data-title="체크인 안내 발송 이력">
                <img
                  data-key="sent"
                  src="/media/tech-e75566c2.jpeg"
                  alt="체크인 안내문 발송 완료 내역"
                  width="1112"
                  height="182"
                  decoding="async"
                  loading="lazy"
                />
              </button>
            </div>
            <div className="proof" data-image="kiosk" hidden>
              <button data-zoom85="kiosk" data-title="키오스크 예약 조회">
                <img
                  data-key="kiosk"
                  src="/media/tech-aff1d61c.jpeg"
                  alt="예약자 이름으로 예약을 찾는 키오스크"
                  width="1080"
                  height="1920"
                  decoding="async"
                  loading="lazy"
                />
              </button>
              <button data-zoom85="verify" data-title="키오스크 예약 확인">
                <img
                  data-key="verify"
                  src="/media/tech-c2180e58.jpeg"
                  alt="키오스크에서 예약 내역 확인"
                  width="1080"
                  height="1920"
                  decoding="async"
                  loading="lazy"
                />
              </button>
            </div>
            <div className="caption">
              <span>실제 토노 화면 · 시연 데이터</span>
              <button
                className="magnify"
                data-zoom85="lock"
                data-title="도어락 비밀번호 등록과 사용 가능 시간"
                aria-label="현재 프로그램 화면 확대"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="conditions">
            <p>프로그램만 도입하는 경우, 도어락과 키오스크의 연동 및 설치는 각각 협의합니다.</p>
            <a
              className="linebtn"
              id="chooseDemo"
              data-topic="도어락 비밀번호 설정"
              href={paths.contact + '?service=tech&topic=도어락 비밀번호 설정'}
            >
              도어락 설정 시연 요청하기{' '}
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
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function DailyWorkflow() {
  return (
    <section id="software" className="pad" aria-labelledby="todaytitle">
      <div className="bound">
        <div className="tag80">
          <h2 id="todaytitle">예약 한 건으로 보는 하루</h2>
          <p>실제 토노 화면 · 가상 예약</p>
        </div>
        <div className="story67" id="day67">
          <img
            hidden
            data-proof="next67"
            src="/media/tech-1cf1e678.png"
            alt="다음 날 청소 일정"
            width="1000"
            height="312"
            decoding="async"
            loading="lazy"
          />
          <img
            hidden
            data-proof="sent67"
            src="/media/tech-e75566c2.jpeg"
            alt="체크인 안내 발송 이력"
            width="1112"
            height="182"
            decoding="async"
            loading="lazy"
          />
          <img
            hidden
            data-proof="time67"
            src="/media/tech-63779553.jpeg"
            alt="당일 예약 접수"
            width="1488"
            height="414"
            decoding="async"
            loading="lazy"
          />
          <div className="choice67" role="group" aria-label="예약 한 건의 도입 전후 비교">
            <button data-day="0" aria-pressed="true" aria-controls="scene0">
              <small>9시–11시</small>
              <b>예약과 청소</b>
            </button>
            <button data-day="1" aria-pressed="false" aria-controls="scene1">
              <small>14시 30분</small>
              <b>교대와 인계</b>
            </button>
            <button data-day="2" aria-pressed="false" aria-controls="scene2">
              <small>15시</small>
              <b>체크인 안내</b>
            </button>
            <button data-day="3" aria-pressed="false" aria-controls="scene3">
              <small>다음 날</small>
              <b>퇴실과 정산</b>
            </button>
          </div>
          <article className="scene67" id="scene0" aria-labelledby="caption0">
            <div className="narr67">
              <h3 id="caption0">
                같은 날 퇴실해도
                <br />
                청소 순서는 달라집니다.
              </h3>
              <p>
                오전 9시, 바다채에 당일 예약이 들어옵니다. 11시에 두 집이 비고, 오후 3시에 바다채에만 새
                손님이 옵니다.
              </p>
            </div>
            <div className="compare67">
              <div>
                <b>도입 전</b>
                <p>당일 예약이 들어올 때마다 청소표를 고치고 지점마다 전화를 돌리시나요?</p>
              </div>
              <div>
                <b>토노에서</b>
                <p>
                  예약에 객실을 배정하면 청소팀이 퇴실과 당일 입실 시각을 같이 봅니다. 바다채부터 준비하기로
                  정합니다.
                </p>
              </div>
            </div>
            <div className="proof67">
              <div className="capture67">
                <button data-evidence="clean" aria-label="청소 일정 전체 화면 보기">
                  <span className="zoomrow67">
                    <img
                      loading="lazy"
                      alt="바다채, 11시 퇴실 후 당일 15시 입실"
                      data-proof="clean"
                      src="/media/tech-c82b6e92.png"
                      width="1000"
                      height="722"
                      decoding="async"
                    />
                  </span>
                  <span className="zoomrow67">
                    <img
                      loading="lazy"
                      alt="숲채, 11시 퇴실 후 당일 입실 없음"
                      src="/media/tech-c82b6e92.png"
                      width="1000"
                      height="722"
                      decoding="async"
                    />
                  </span>
                  <span>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="7" />
                      <path d="m15 15 6 6M6 10h8M10 6v8" />
                    </svg>
                  </span>
                </button>
              </div>
              <div className="proofbase">
                <span>청소 일정 중 입실 시각</span>
                <button className="read" data-evidence="time67">
                  오전 9시 예약 달력{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="scenebase67">
              <span>가상 예약 · 실제 토노 화면</span>
              <button className="read" data-nextday="1">
                교대와 인계{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </article>
          <article className="scene67" id="scene1" aria-labelledby="caption1" hidden>
            <div className="narr67">
              <h3 id="caption1">
                근무자가 바뀌어도,
                <br />
                손님은 한 번만 부탁하도록.
              </h3>
              <p>
                예약실은 아기 의자 요청과 저녁 바비큐 예약을 받았습니다. 현장팀이 준비하고 저녁 근무자가
                이어받습니다.
              </p>
            </div>
            <div className="compare67">
              <div>
                <b>도입 전</b>
                <p>저녁 근무자가 대화방을 거슬러 올라가거나 퇴근한 동료에게 다시 묻나요?</p>
              </div>
              <div>
                <b>토노에서</b>
                <p>
                  예약에 적힌 요청과 유료 옵션을 함께 봅니다. 현장팀이 남긴 메모로 의자를 놓은 위치와 저녁
                  6시 예약을 확인합니다.
                </p>
              </div>
            </div>
            <div className="proof67">
              <div className="capture67">
                <button data-evidence="ready" aria-label="바다채 준비 완료 메모 확대">
                  <img
                    loading="lazy"
                    alt="바다채 준비 완료 메모"
                    data-proof="ready"
                    src="/media/tech-fe0f3d0f.png"
                    width="1000"
                    height="778"
                    decoding="async"
                  />
                  <span>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="7" />
                      <path d="m15 15 6 6M6 10h8M10 6v8" />
                    </svg>
                  </span>
                </button>
              </div>
              <div className="proofbase">
                <span>바다채 준비 완료 메모</span>
              </div>
            </div>
            <div className="scenebase67">
              <span>가상 예약 · 실제 토노 화면</span>
              <button className="read" data-nextday="2">
                체크인 안내{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </article>
          <article className="scene67" id="scene2" aria-labelledby="caption2" hidden>
            <div className="narr67">
              <h3 id="caption2">
                안내는 발송됐습니다.
                <br />
                도어락은 준비됐을까요?
              </h3>
              <p>손님이 도착하기 전, 안내 발송 결과와 도어락 등록 결과를 따로 확인합니다.</p>
            </div>
            <div className="compare67">
              <div>
                <b>도입 전</b>
                <p>예약자에게 일일이 안내를 보내고 도어락 앱을 열어 번호를 다시 등록하시나요?</p>
              </div>
              <div>
                <b>토노에서</b>
                <p>
                  숙소별로 안내문 발송을 예약합니다. 연동한 도어락은 비밀번호 등록 결과와 사용 가능 시간을
                  보고, 실패한 건을 담당자가 챙깁니다.
                </p>
              </div>
            </div>
            <div className="proof67">
              <div className="capture67">
                <button data-evidence="door67" aria-label="도어락 등록 결과 확대">
                  <img
                    loading="lazy"
                    alt="도어락 등록 결과"
                    data-proof="door67"
                    src="/media/tech-fe9cc104.jpeg"
                    width="1160"
                    height="962"
                    decoding="async"
                  />
                  <span>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="7" />
                      <path d="m15 15 6 6M6 10h8M10 6v8" />
                    </svg>
                  </span>
                </button>
              </div>
              <div className="proofbase">
                <span>도어락 등록 결과</span>
                <button className="read" data-evidence="sent67">
                  안내 발송 이력{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="scenebase67">
              <span>장비 연동과 설치는 각각 협의합니다.</span>
              <button className="read" data-nextday="3">
                퇴실과 정산{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </article>
          <article className="scene67" id="scene3" aria-labelledby="caption3" hidden>
            <div className="narr67">
              <h3 id="caption3">
                예약 한 줄에서
                <br />
                추가 매출까지 확인합니다.
              </h3>
              <p>
                다음 날 오전 11시, 손님이 퇴실합니다. 월 정산 때는 전날 저녁에 이용한 바비큐가 숙박비와 함께
                잡혔는지 살펴봅니다.
              </p>
            </div>
            <div className="compare67">
              <div>
                <b>도입 전</b>
                <p>유료 옵션이 빠지지 않았는지, 예약 장부와 대화방을 대조해 정산표를 채우시나요?</p>
              </div>
              <div>
                <b>토노에서</b>
                <p>
                  예약에 등록한 객실 요금 24만 원과 바비큐 3만 원을 합쳐 27만 원입니다. 정산 내역에서 총액과
                  그 안에 포함된 부대서비스 금액을 같이 봅니다.
                </p>
              </div>
            </div>
            <div className="proof67">
              <div className="capture67">
                <button data-evidence="detail67" aria-label="12월 정산 내역의 한 줄 확대">
                  <img
                    loading="lazy"
                    alt="12월 정산 내역의 한 줄"
                    data-proof="detail67"
                    src="/media/tech-62407af1.png"
                    width="1156"
                    height="202"
                    decoding="async"
                  />
                  <span>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                      <circle cx="10" cy="10" r="7" />
                      <path d="m15 15 6 6M6 10h8M10 6v8" />
                    </svg>
                  </span>
                </button>
              </div>
              <div className="proofbase">
                <span>12월 정산 내역의 한 줄</span>
                <button className="read" data-evidence="next67">
                  다음 날 청소 일정{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="scenebase67">
              <span>가상 예약 · 실제 토노 화면</span>
              <button type="button" className="read" data-nextday="0">
                처음부터 보기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </article>
        </div>
        <div className="trial67">
          <div>
            <h3>지점을 늘리기 전에 세 건만 비교해 보세요.</h3>
            <p>
              당일 예약, 교대 후 처리한 요청, 유료 옵션이 붙은 예약. 지금 쓰는 방식과 토노에서 각각 몇 번
              다시 입력하고 연락해야 하는지 비교해 보세요.
            </p>
            <a href="#custom" className="read">
              기존 시스템을 유지하고 싶다면{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <a
            data-ask="tech"
            data-topic="예약 세 건으로 비교 시연"
            href={paths.contact + '?service=tech&topic=예약 세 건으로 비교 시연'}
            className="ink"
          >
            가상 예약 세 건으로 시연 요청하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function Integration() {
  return (
    <section className="integrate81" id="custom">
      <div className="bound">
        <p className="eyebrow80">자체 예약 시스템(PMS)을 쓰는 운영사라면</p>
        <div className="head81">
          <h2>
            지금 쓰는 시스템은 어디까지
            <br />
            그대로 둘 수 있을까요?
          </h2>
          <p>
            지금 쓰는 프로그램을 유지하면서 연결하고 싶은 업무를 골라 보세요. 기존 설정으로 가능한 일과
            연동이나 개발이 필요한 일을 나눠 봅니다.
          </p>
        </div>
        <div className="tabs81" role="group" aria-label="함께 검토할 업무">
          <button type="button" data-branch="0" aria-pressed="true" aria-controls="job81-0">
            입실 안내와 도어락
          </button>
          <button type="button" data-branch="1" aria-pressed="false" aria-controls="job81-1">
            청소와 교대
          </button>
          <button type="button" data-branch="2" aria-pressed="false" aria-controls="job81-2">
            소유주별 정산
          </button>
        </div>
        <article className="duo81 job81" id="job81-0">
          <div>
            <h3>안내를 보낸 뒤, 객실 문은 열 준비가 됐을까요?</h3>
            <p>
              예약과 매출은 기존 시스템에서 관리하고, 지점마다 다른 입실 안내와 도어락 설정만 연결하려는
              경우입니다.
            </p>
            <div className="tools81">
              <button className="more80" data-viewer="msg">
                안내 발송 이력 ↗
              </button>
              <button className="more80" data-viewer="synced">
                등록과 사용 시간 ↗
              </button>
              <button className="more80" data-viewer="failed">
                등록 실패 예시 ↗
              </button>
            </div>
            <small>
              토노 실제 화면에 가상 데이터를 넣은 시연입니다.
              <br />
              외부 시스템과의 연결은 도입 전에 확인합니다.
            </small>
          </div>
          <div className="right81">
            <div className="caseRow">
              <b>토노에서 확인하는 일</b>
              <p>
                안내 발송 결과와 연동 도어락의 비밀번호 등록 결과, 사용 가능 시간을 각각 봅니다. 발송
                완료만으로 손님이 읽었거나 문을 열었다고 판단하지 않습니다.
              </p>
            </div>
            <div className="caseRow">
              <b>두 팀이 함께 확인할 일</b>
              <p>
                예약 변경과 취소를 전달받을 방법, 객실과 장비의 연결 기준, 실패했을 때 현장에서 확인할
                담당자를 정합니다.
              </p>
            </div>
            <div className="caseRow">
              <b>연결을 미루는 편이 나을 때</b>
              <p>장비 호환이나 취소 전달을 확인할 수 없다면 자동 발송부터 켜지 않습니다.</p>
            </div>
            <a
              className="black80"
              href={paths.contact + '?service=tech&topic=기존 시스템과 입실 안내·도어락'}
            >
              입실 안내·도어락 연동 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </article>
        <article className="duo81 job81" id="job81-1" hidden>
          <div>
            <h3>교대할 때, 손님에게 한 약속도 넘어갈까요?</h3>
            <p>예약은 본사에서 받고, 청소와 객실 준비는 각 지점에서 맡는 경우입니다.</p>
            <div className="tools81">
              <button className="more80" data-viewer="prep">
                예약 준비 메모 ↗
              </button>
              <button className="more80" data-viewer="inspect">
                객실 점검표 ↗
              </button>
            </div>
            <small>
              토노 실제 화면에 가상 데이터를 넣은 시연입니다.
              <br />
              외부 시스템과의 연결은 도입 전에 확인합니다.
            </small>
          </div>
          <div className="right81">
            <div className="caseRow">
              <b>토노에서 확인하는 일</b>
              <p>
                객실별 당일 입실 여부와 준비 메모, 완료 표시를 확인합니다. 근무자가 바뀌어도 같은 예약에서
                일을 이어갈 수 있습니다.
              </p>
            </div>
            <div className="caseRow">
              <b>두 팀이 함께 확인할 일</b>
              <p>
                예약의 어느 항목을 지점에 전달할지, 변경된 요청과 준비 완료 기록을 누가 수정할지 확인합니다.
              </p>
            </div>
            <div className="caseRow">
              <b>연결을 미루는 편이 나을 때</b>
              <p>
                준비 메모가 양쪽에서 다르게 바뀌는데 어느 쪽을 따를지 정해지지 않았다면 자동 반영을
                미룹니다.
              </p>
            </div>
            <a className="black80" href={paths.contact + '?service=tech&topic=기존 시스템과 청소·인수인계'}>
              청소·인수인계 연동 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </article>
        <article className="duo81 job81" id="job81-2" hidden>
          <div>
            <h3>지점마다 정산 기준이 다르면 어떻게 할까요?</h3>
            <p>매출과 결제 기록은 본사에 남기고 소유주별 공제와 환급 내역을 나눠 보고 싶은 경우입니다.</p>
            <div className="tools81">
              <button className="more80" data-viewer="sales">
                매출과 취소 ↗
              </button>
              <button className="more80" data-viewer="money">
                월 정산 내역 ↗
              </button>
            </div>
            <small>
              토노 실제 화면에 가상 데이터를 넣은 시연입니다.
              <br />
              외부 시스템과의 연결은 도입 전에 확인합니다.
            </small>
          </div>
          <div className="right81">
            <div className="caseRow">
              <b>토노에서 확인하는 일</b>
              <p>
                숙박 매출과 공제·조정 내역을 나누어 확인합니다. 실제 배분 방식과 소유주별 보고서 양식은
                계약에 맞춰 검토합니다.
              </p>
            </div>
            <div className="caseRow">
              <b>두 팀이 함께 확인할 일</b>
              <p>
                취소와 부분 환불, 월을 넘긴 예약의 기준일을 맞춥니다. 두 시스템의 마감 자료가 달라질 때
                확인할 담당자를 정합니다.
              </p>
            </div>
            <div className="caseRow">
              <b>연결을 미루는 편이 나을 때</b>
              <p>
                기존 매출과 대조할 방법이 없거나 꼭 필요한 배분 규칙을 재현할 수 없다면 기존 정산을
                유지합니다.
              </p>
            </div>
            <a className="black80" href={paths.contact + '?service=tech&topic=기존 시스템과 소유주별 정산'}>
              소유주별 정산 연동 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </article>
        <details className="fine81 rule81">
          <summary>예약 날짜가 서로 다르면 덮어쓰나요?</summary>
          <p>
            토노의 한 예약 연동 방식에서는 기존 예약과 입퇴실 날짜가 다르면 자동으로 덮어쓰지 않고 처리를
            보류합니다. 같은 규칙을 적용할 수 있는지는 시스템별로 확인합니다. 예약 변경의 기준이 되는
            시스템과 사람이 직접 확인할 항목을 먼저 정합니다.
          </p>
        </details>
        <p className="limits81">
          프로그램만 도입하는 경우 장비 연동과 설치는 각각 협의합니다. 추가 개발이 필요할 때는 작업 범위와
          비용, 유지보수 담당을 함께 정합니다.
        </p>
      </div>
    </section>
  )
}

function FeatureGuide() {
  return (
    <section id="features" className="pad mist" aria-labelledby="program60">
      <div className="bound">
        <div className="head60">
          <div>
            <p className="label">숙소 운영 프로그램 토노</p>
            <h2 id="program60">어떤 일부터 바꿔 볼까요?</h2>
          </div>
          <div>
            <p className="copy">
              예약 관리부터 소유주별 정산까지, 궁금한 업무를 고르면 실제 프로그램 화면과 도입 조건을 볼 수
              있습니다.
            </p>
            <a className="read ai73" href="#item-draft">
              우리 팀의 말투를 배운 AI 초안 보기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 9l7 7 7-7" />
              </svg>
            </a>
          </div>
        </div>
        <div className="stack60">
          <h3 className="cat60">예약 관리</h3>
          <button
            type="button"
            className="row60"
            data-unit="time"
            aria-expanded="true"
            aria-controls="pane-time"
            id="item-time"
          >
            <b>예약·객실 배정</b>
            <span>빈방과 미배정 예약 찾기</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-time" aria-labelledby="item-time">
            <div className="paneltext">
              <p className="eyeline60">예약·객실 배정</p>
              <h4>어느 방에 배정할 수 있나요?</h4>
              <p className="ex60">
                예약 달력에서 객실이 비는 날짜를 찾고, 아직 방이 정해지지 않은 예약을 배정합니다. 여러
                객실을 쓰는 단체 예약은 한데 묶어 관리합니다.
              </p>
            </div>
            <div className="snap60">
              <button type="button" data-viewer="time" aria-label="예약 일정 크게 보기" className="big60">
                <img
                  src="/media/home-38a10d0a.jpeg"
                  alt="토노 예약 일정 화면 예시"
                  loading="lazy"
                  width="1640"
                  height="1002"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="time">
                예약 일정 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="rack">
                객실 현황 <span aria-hidden="true">↗</span>
              </button>
            </div>

            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=예약 일정과 객실 배정'}
              data-ask="tech"
              data-topic="예약 일정과 객실 배정"
            >
              예약과 객실 배정 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>

          <button
            type="button"
            className="row60"
            data-unit="rates"
            aria-expanded="false"
            aria-controls="pane-rates"
            id="item-rates"
          >
            <b>채널 요금·재고</b>
            <span>날짜별 요금 변경과 판매 마감</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-rates" aria-labelledby="item-rates" hidden>
            <div className="paneltext">
              <p className="eyeline60">채널 요금·재고</p>
              <h4>토요일만 판매를 닫을 수 있나요?</h4>
              <p className="ex60">
                객실 유형별로 남은 방을 확인한 뒤 날짜를 골라 요금을 변경하거나 판매를 열고 닫습니다. 변경한
                내용이 판매 채널에 반영됐는지도 확인합니다.
              </p>
            </div>
            <div className="snap60">
              <button
                type="button"
                data-viewer="rates"
                aria-label="채널 요금표 크게 보기"
                className="big60"
              >
                <img
                  src="/media/tech-7b558872.jpeg"
                  alt="토노 채널 요금표 화면 예시"
                  loading="lazy"
                  width="1398"
                  height="544"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="rates">
                채널 요금표 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">연동 가능한 채널과 변경할 수 있는 항목은 도입 전에 확인합니다.</p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=채널별 요금과 판매 관리'}
              data-ask="tech"
              data-topic="채널별 요금과 판매 관리"
            >
              요금과 판매 관리 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>

          <button
            type="button"
            className="row60"
            data-unit="draft"
            aria-expanded="false"
            aria-controls="pane-draft"
            id="item-draft"
          >
            <b>고객 문의·AI 초안</b>
            <span>숙소 정보와 말투를 반영한 초안</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-draft" aria-labelledby="item-draft" hidden>
            <div className="paneltext">
              <p className="eyeline60">고객 문의·AI 초안</p>
              <h4>
                답변이 쌓일수록,
                <br />
                우리 팀의 말투로.
              </h4>
              <p className="ex60">
                토노는 호스트가 고쳐 보낸 답변에서 우리 팀이 자주 쓰는 인사말과 표현을 배웁니다. 숙소별로
                등록한 정보에 실제 응대에서 확인한 안내 사항을 더해 다음 초안을 씁니다.
              </p>
            </div>
            <div className="case73">
              <h5>“입실 전에 짐부터 맡길 수 있나요?”</h5>
              <p>
                <b>기본 초안</b>“입실 전 짐 보관이 가능합니다.”
              </p>
              <div className="tone73">
                <b>호스트가 자주 쓰는 표현</b>
                <p>“안녕하세요.”　“맡기실 수 있어요.”</p>
                <b>이 숙소에서 확인한 안내</b>
                <p>짐은 오후 1시부터 프런트에서 보관하고, 객실은 오후 3시부터 이용합니다.</p>
              </div>
              <small>답변이 쌓인 뒤의 초안 · 가상 예시</small>
            </div>
            <div className="snap60">
              <button
                type="button"
                data-viewer="draft"
                aria-label="AI 답변 초안 크게 보기"
                className="big60"
              >
                <img
                  src="/media/tech-44b4ae8e.jpeg"
                  alt="토노 AI 답변 초안 화면 예시"
                  loading="lazy"
                  width="1128"
                  height="398"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="draft">
                AI 답변 초안 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">
              <strong>담당자가 초안을 확인한 뒤 보냅니다.</strong> 맞춤 초안에는 학습 설정과 충분한 답변
              이력이 필요합니다. 발송 방법은 채널마다 다릅니다.
            </p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=고객 문의와 AI 답변 초안'}
              data-ask="tech"
              data-topic="고객 문의와 AI 답변 초안"
            >
              가상 문의로 AI 초안 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
          <h3 className="cat60">현장 운영</h3>
          <button
            type="button"
            className="row60"
            data-unit="inspect"
            aria-expanded="false"
            aria-controls="pane-inspect"
            id="item-inspect"
          >
            <b>청소·객실 점검</b>
            <span>담당자 배정과 객실별 검수</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-inspect" aria-labelledby="item-inspect" hidden>
            <div className="paneltext">
              <p className="eyeline60">청소·객실 점검</p>
              <h4>청소가 끝난 방, 바로 안내해도 될까요?</h4>
              <p className="ex60">
                퇴실 일정에 맞춰 청소 담당자를 배정하고 객실별 점검표로 준비 상태를 확인합니다. 점검에서
                빠진 부분은 사유를 기록해 다음 근무자에게 남깁니다.
              </p>
            </div>
            <div className="snap60">
              <button type="button" data-viewer="inspect" aria-label="점검표 크게 보기" className="big60">
                <img
                  src="/media/tech-d004026c.jpeg"
                  alt="토노 점검표 화면 예시"
                  loading="lazy"
                  width="934"
                  height="660"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="inspect">
                점검표 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="prep">
                준비 메모 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="rack">
                객실 현황 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">담당자 배정과 검수는 직원별 사용 권한에 따라 달라집니다.</p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=청소 배정과 객실 점검'}
              data-ask="tech"
              data-topic="청소 배정과 객실 점검"
            >
              청소와 점검 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>

          <button
            type="button"
            className="row60"
            data-unit="auto"
            aria-expanded="false"
            aria-controls="pane-auto"
            id="item-auto"
          >
            <b>체크인 안내</b>
            <span>예약별 자동 발송과 이력 확인</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-auto" aria-labelledby="item-auto" hidden>
            <div className="paneltext">
              <p className="eyeline60">체크인 안내</p>
              <h4>입실 전날, 안내를 다시 쓰지 않도록.</h4>
              <p className="ex60">
                숙소마다 안내문과 발송 시각을 정합니다. 발송 대기 중인 예약과 발송 이력을 확인하고, 실패한
                건은 따로 살펴볼 수 있습니다.
              </p>
            </div>
            <div className="snap60">
              <button type="button" data-viewer="auto" aria-label="발송 설정 크게 보기" className="big60">
                <img
                  src="/media/tech-1cb1602a.jpeg"
                  alt="토노 발송 설정 화면 예시"
                  loading="lazy"
                  width="1520"
                  height="640"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="auto">
                발송 설정 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="msg">
                발송 이력 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="guest">
                숙소 안내 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">
              사용할 발송 수단과 설정을 먼저 확인합니다. 발송 완료는 손님의 열람 여부와 다릅니다.
            </p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=체크인 안내문 자동 발송'}
              data-ask="tech"
              data-topic="체크인 안내문 자동 발송"
            >
              자동 발송 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>

          <button
            type="button"
            className="row60"
            data-unit="synced"
            aria-expanded="false"
            aria-controls="pane-synced"
            id="item-synced"
          >
            <b>도어락·키오스크</b>
            <span>비밀번호 설정과 셀프 체크인</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-synced" aria-labelledby="item-synced" hidden>
            <div className="paneltext">
              <p className="eyeline60">도어락·키오스크</p>
              <h4>안내를 받지 못한 손님이 도착했어요.</h4>
              <p className="ex60">
                키오스크에서 이름이나 예약번호로 예약을 찾습니다. 연동된 도어락은 숙박 일정에 맞춰
                비밀번호를 설정하고, 등록 결과와 사용 가능 시간을 따로 확인합니다.
              </p>
            </div>
            <div className="snap60">
              <button type="button" data-viewer="synced" aria-label="도어락 크게 보기" className="big60">
                <img
                  src="/media/tech-21cd8d4a.jpeg"
                  alt="토노 도어락 화면 예시"
                  loading="lazy"
                  width="1160"
                  height="962"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="synced">
                도어락 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="failed">
                등록 실패 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="kiosk">
                키오스크 <span aria-hidden="true">↗</span>
              </button>
              <button data-viewer="find">
                예약 조회 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">프로그램만 도입할 때 도어락과 키오스크의 연동·설치는 각각 협의합니다.</p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=도어락 연동과 키오스크'}
              data-ask="tech"
              data-topic="도어락 연동과 키오스크"
            >
              출입과 셀프 체크인 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
          <h3 className="cat60">매출과 정산</h3>
          <button
            type="button"
            className="row60"
            data-unit="sales"
            aria-expanded="false"
            aria-controls="pane-sales"
            id="item-sales"
          >
            <b>매출 분석</b>
            <span>예약 매출과 취소 금액 비교</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-sales" aria-labelledby="item-sales" hidden>
            <div className="paneltext">
              <p className="eyeline60">매출 분석</p>
              <h4>이번 주 예약 중 취소된 금액은요?</h4>
              <p className="ex60">
                예약을 받은 날과 입실할 날을 구분해 조회합니다. 예시에서는 예약 640만 원 중 40만 원이 취소돼
                600만 원이 남았습니다. 판매한 숙박일 수와 1박 평균 판매가도 비교합니다.
              </p>
            </div>
            <div className="snap60">
              <button type="button" data-viewer="sales" aria-label="매출 분석 크게 보기" className="big60">
                <img
                  src="/media/tech-75d54292.jpeg"
                  alt="토노 매출 분석 화면 예시"
                  loading="lazy"
                  width="1648"
                  height="770"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="sales">
                매출 분석 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">
              취소를 뺀 예약 금액입니다. 비용을 공제한 이익이나 소유주 입금액과는 다릅니다.
            </p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=매출 분석과 취소 현황'}
              data-ask="tech"
              data-topic="매출 분석과 취소 현황"
            >
              매출 분석 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>

          <button
            type="button"
            className="row60"
            data-unit="money"
            aria-expanded="false"
            aria-controls="pane-money"
            id="item-money"
          >
            <b>소유주별 정산</b>
            <span>공제·조정 내역과 월 보고서</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
          <article className="panel60" id="pane-money" aria-labelledby="item-money" hidden>
            <div className="paneltext">
              <p className="eyeline60">소유주별 정산</p>
              <h4>이번 달 소유주 몫을 어떻게 설명할까요?</h4>
              <p className="ex60">
                숙박 매출에서 뺀 비용과 별도로 조정한 금액을 항목별로 확인합니다. 소유주별 정산 내역을
                검토하고 월 정산 보고서를 PDF로 내려받습니다.
              </p>
            </div>
            <div className="snap60">
              <button type="button" data-viewer="money" aria-label="정산 내역 크게 보기" className="big60">
                <img
                  src="/media/tech-36400176.jpeg"
                  alt="토노 정산 내역 화면 예시"
                  loading="lazy"
                  width="932"
                  height="618"
                  decoding="async"
                />
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 12h12M12 6v12" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="under60">
              <button data-viewer="money">
                정산 내역 <span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="cond60">
              배분 기준과 정산서 양식은 숙소별로 검토합니다. 별도 개발이 필요한 경우 범위를 협의합니다.
            </p>
            <a
              className="read itemask"
              href={paths.contact + '?service=tech&topic=소유주별 정산'}
              data-ask="tech"
              data-topic="소유주별 정산"
            >
              소유주 정산 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
        </div>
        <div className="after60">
          <div>
            <a
              className="ink openDemo"
              data-ask="tech"
              data-topic="프로그램 단독 도입"
              href={paths.contact + '?service=tech&topic=프로그램 단독 도입'}
            >
              프로그램 도입 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
            <a className="read" href="#custom">
              자체 프로그램이 있다면{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <p>
            가상 데이터로 구성한 토노 화면입니다.
            <br className="pc" /> 채널·장비 연동과 설치는 개별 협의합니다.
          </p>
        </div>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="decision80 bound questions80">
      <div>
        <p className="eyebrow80">운영 프로그램</p>
        <h2>상담 전 자주 묻는 질문</h2>
      </div>
      <div className="guide80">
        <details>
          <summary>숙소가 한 곳이어도 프로그램만 쓸 수 있나요?</summary>
          <p>
            네. 전국에서 위탁 없이 사용할 수 있습니다. 예약·객실 배정, 숙소 정보와 호스트의 말투를 반영한 AI
            답변 초안, 입실 안내, 매출 분석과 정산을 관리합니다. 사용 중인 판매 채널과 장비의 연동 여부는
            별도로 확인합니다.
          </p>
          <a
            className="read"
            href={paths.contact + '?service=tech&topic=프로그램 단독 도입'}
            data-ask="tech"
            data-topic="프로그램 단독 도입"
          >
            단독 도입 상담{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>이미 쓰는 예약 프로그램을 유지할 수 있나요?</summary>
          <p>
            네. 기존 시스템을 유지하면서 일부 업무에 토노를 쓸 수 있는지 검토합니다. 예약 변경과 취소를
            어떻게 전달할지, 연결 권한이 있는지 확인한 뒤 설정과 별도 개발 범위를 정합니다.
          </p>
          <a className="read" href="#custom">
            기존 시스템 검토하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>프로그램에 도어락과 키오스크 설치도 포함되나요?</summary>
          <p>
            프로그램만 이용할 때는 장비 연동과 설치를 각각 협의합니다. 기존 도어락의 기종과 현장 상황을
            확인한 뒤 설치와 지원 범위를 안내합니다.
          </p>
          <a
            className="read"
            href={paths.contact + '?service=tech&topic=체크인 안내 및 장비 연동'}
            data-ask="tech"
            data-topic="체크인 안내 및 장비 연동"
          >
            장비 상담{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </details>
        <details>
          <summary>AI 답변 초안은 우리 숙소의 정보와 말투를 어떻게 배우나요?</summary>
          <p>
            토노는 등록된 숙소 정보를 바탕으로 초안을 씁니다. 호스트가 고쳐 보낸 답변이 쌓일수록 운영팀이
            자주 쓰는 인사말과 문장 길이, 말끝을 학습합니다. 실제 답변에서 확인한 상시 안내 사항은 숙소별로
            반영합니다. 한 손님에게만 허용한 예외는 상시 안내와 구분합니다. 학습 기능의 적용 여부는 설정과
            답변 이력에 따라 달라집니다. 담당자가 발송 전에 초안을 확인하고 고칠 수 있습니다.
          </p>
          <a className="read" href="#item-draft">
            짐 보관 문의로 살펴보기
          </a>
        </details>
        <details>
          <summary>쓰고 있는 판매 채널을 전부 연결할 수 있나요?</summary>
          <p>
            채널별로 가능한 업무가 다릅니다. 예약 수신, 변경·취소, 요금과 판매 가능 객실 반영을 나눠
            확인합니다. 도입 전에 사용하는 채널을 알려주세요.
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
        어떤 업무부터
        <br />
        보여 드릴까요?
      </h2>
      <div>
        <p>
          직접 처리하는 업무나 지금 쓰는 시스템을 알려주세요. 기존 기능으로 되는 일과 별도 검토가 필요한
          일을 구분해 시연합니다.
        </p>
        <a className="black80" href={paths.contact + '?service=tech'}>
          프로그램 시연 요청하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
        <a className="more80" href={paths.book}>
          판매를 맡길 예약실이 필요하다면{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
export default function SoftwarePage() {
  return (
    <>
      <main>
        <SoftwareIntro />
        <DailyWorkflow />
        <Integration />
        <FeatureGuide />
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
        <template id="integration">
          <h2 id="dt">기존 시스템을 쓰고 계신가요?</h2>
          <p>
            본사에서 관리하는 예약은 그대로 두고 싶은지, 지점에서 어떤 일을 다시 처리하는지부터 확인합니다.
          </p>
          <ul className="info">
            <li>
              <b>현재 업무</b>예약을 바꾸거나 취소하는 시스템과 담당자를 확인합니다.
            </li>
            <li>
              <b>연결할 업무</b>입실 안내와 도어락 설정, 객실 정비, 소유주 정산 중 필요한 업무를 고릅니다.
            </li>
            <li>
              <b>맞춤 개발</b>기본 기능으로 가능한 일과 연동·개발이 필요한 일을 나눠 검토합니다. 장비와
              데이터 접근 권한에 따라 범위가 달라집니다.
            </li>
          </ul>
          <a
            className="pill dark"
            data-topic="기존 시스템 연동과 맞춤 개발"
            href={paths.contact + '?service=tech&topic=기존 시스템 연동과 맞춤 개발'}
          >
            연동·맞춤 개발 상담
          </a>
          <a className="extra87" href="#custom">
            업무별 연동 범위 보기 →
          </a>
        </template>
      </div>
    </>
  )
}
