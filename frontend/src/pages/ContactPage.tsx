import { paths } from '../site'
export default function ContactPage() {
  return (
    <>
      <main>
        <section className="inquiry89" id="consultation">
          <div className="story89">
            <button id="toggle89" type="button" aria-controls="pick89" aria-expanded="false">
              <span id="for80">상담 문의</span>
              <span id="current89" />
              <b>변경</b>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div id="pick89" hidden>
              <label htmlFor="field80">상담 분야</label>
              <select id="field80">
                <option value="unknown">아직 정하지 못했어요</option>
                <option value="manage">위탁운영</option>
                <option value="tech">운영 프로그램</option>
                <option value="book">예약대행</option>
                <option value="renew">숙소 리브랜딩</option>
              </select>
              <div id="topics89">
                <label htmlFor="topic80">관심 업무</label>
                <select id="topic80" />
              </div>
              <button type="button" id="picked89">
                선택 완료
              </button>
            </div>
            <div id="intro89" aria-live="polite">
              <h1 id="question80">지금 가장 고민되는 일이 무엇인가요?</h1>
              <p id="what80">
                토노오퍼레이션은 위탁운영, 운영 프로그램, 예약대행과 숙소 리브랜딩을 상담합니다. 준비 중인
                숙소도 괜찮습니다.
              </p>
              <a href="tel:0647639500" id="ownerCall89" hidden>
                24시간 전화 상담 <span>064-763-9500</span>
              </a>
            </div>
          </div>
          <div className="write89">
            <form id="ask80" method="post" autoComplete="off" noValidate>
              <label htmlFor="memo80">
                <span id="prompt80">궁금한 내용</span> <small>선택</small>
              </label>
              <p id="hint89">손님 정보나 비밀번호, 상세 주소는 적지 마세요.</p>
              <textarea id="memo80" rows={3} maxLength={500} aria-describedby="hint89" />
              <label htmlFor="reply80">
                답변받을 연락처 <small>필수</small>
              </label>
              <input
                id="reply80"
                required
                placeholder="휴대폰 번호 또는 이메일"
                maxLength={100}
                aria-describedby="error80"
                autoCapitalize="off"
                spellCheck="false"
              />
              <p role="alert" id="error80" />
              <button type="submit" className="next89">
                상담 내용 확인하기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </button>
              <div className="sample89">
                <p id="contactHint">온라인 문의는 남겨주신 전화번호나 이메일로 답변드립니다.</p>
              </div>
            </form>
            <noscript>전화 064-763-9500 또는 contact@tono-operation.com으로 문의해 주세요.</noscript>
            <div hidden id="preview80" tabIndex={-1}>
              <dl id="out80" />
              <div className="follow89">
                <h2>상담에서 함께 확인할 내용</h2>
                <p id="expect89" />
              </div>
              <p role="alert" id="sendError" />
              <div className="pair89">
                <button id="edit80" type="button">
                  수정하기
                </button>
                <button id="finish80" className="next89" type="button">
                  상담 신청하기
                </button>
              </div>
              <p className="fine89">답변을 위해 남겨주신 연락처로 토노오퍼레이션이 연락드립니다.</p>
            </div>
            <div id="complete80" hidden tabIndex={-1}>
              <h2>상담 신청을 받았습니다.</h2>
              <p>남겨주신 연락처로 답변드리겠습니다.</p>
              <a href={paths.home}>홈으로 돌아가기</a>
              <a href={paths.contact}>다른 상담 살펴보기</a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
