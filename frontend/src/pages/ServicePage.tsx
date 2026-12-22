import { paths } from '../site'
export default function ServicePage() {
  return (
    <>
      <main>
        <section className="lead80 bound">
          <div>
            <p className="eyebrow80">서비스 비교</p>
            <h1>
              우리 팀에 남길 일과
              <br />
              토노에 맡길 일.
            </h1>
          </div>
          <div>
            <p>
              청소와 시설 관리, 판매와 손님 응대 중 어디까지 직접 하실지 생각해 보세요. 새로 열거나 다시
              준비하는 숙소라면 사업성부터 함께 살펴봅니다.
            </p>
            <div className="buttons80">
              <a className="more80" href={paths.contact + '?service=unknown'}>
                정하지 않고 상담하기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section className="compare80 bound">
          <article>
            <div>
              <p>예약부터 현장까지 맡기고 싶어요.</p>
              <h2>
                <a href={paths.manage}>
                  위탁운영{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h17M13 5l7 7-7 7" />
                  </svg>
                </a>
              </h2>
            </div>
            <dl>
              <div>
                <dt>토노가 하는 일</dt>
                <dd>객실 판매, 예약·손님 응대, 청소·시설 관리, 365일 24시간 현장 대응과 정산</dd>
              </div>
              <div>
                <dt>숙소에서 할 일</dt>
                <dd>운영 기준 협의와 큰 수리·투자 결정</dd>
              </div>
              <div>
                <dt>견적 기준</dt>
                <dd>지역, 객실 구성과 위탁운영 범위</dd>
              </div>
            </dl>
            <a className="more80" href={paths.contact + '?service=manage'}>
              위탁운영 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
          <article>
            <div>
              <p>우리 팀이 직접 운영해요.</p>
              <h2>
                <a href={paths.tech}>
                  운영 프로그램{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h17M13 5l7 7-7 7" />
                  </svg>
                </a>
              </h2>
            </div>
            <dl>
              <div>
                <dt>토노가 하는 일</dt>
                <dd>프로그램과 초기 설정 지원, 맞춤 연동 검토</dd>
              </div>
              <div>
                <dt>숙소에서 할 일</dt>
                <dd>가격과 예약 관리, 손님 응대와 현장 업무</dd>
              </div>
              <div>
                <dt>견적 기준</dt>
                <dd>사용 범위, 기기와 기존 시스템 연결</dd>
              </div>
            </dl>
            <a className="more80" href={paths.contact + '?service=tech'}>
              프로그램 시연 요청하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
          <article>
            <div>
              <p>현장팀은 그대로 두고 싶어요.</p>
              <h2>
                <a href={paths.book}>
                  예약대행{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h17M13 5l7 7-7 7" />
                  </svg>
                </a>
              </h2>
            </div>
            <dl>
              <div>
                <dt>토노가 하는 일</dt>
                <dd>합의한 채널의 요금 조정과 예약 상담</dd>
              </div>
              <div>
                <dt>숙소에서 할 일</dt>
                <dd>청소와 시설 관리, 현장 확인과 인수인계</dd>
              </div>
              <div>
                <dt>견적 기준</dt>
                <dd>객실 수, 판매 채널, 응대 시간</dd>
              </div>
            </dl>
            <a className="more80" href={paths.contact + '?service=book'}>
              예약대행 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
          <article>
            <div>
              <p>지금 고쳐야 할지 고민이에요.</p>
              <h2>
                <a href={paths.renew}>
                  숙소 리브랜딩{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h17M13 5l7 7-7 7" />
                  </svg>
                </a>
              </h2>
            </div>
            <dl>
              <div>
                <dt>토노가 하는 일</dt>
                <dd>사업성 검토와 공간 기획, 협의한 시공과 판매·운영</dd>
              </div>
              <div>
                <dt>숙소에서 할 일</dt>
                <dd>예산과 공사 범위, 변경·재개장 승인</dd>
              </div>
              <div>
                <dt>견적 기준</dt>
                <dd>기획 범위, 공사 내역, 집기와 개장 준비</dd>
              </div>
            </dl>
            <a className="more80" href={paths.contact + '?service=renew'}>
              리브랜딩 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </article>
        </section>
        <section className="decision80 bound">
          <div>
            <p className="eyebrow80">서비스 비교</p>
            <h2>
              어디까지 맡길지
              <br />
              고민되시나요?
            </h2>
            <a className="more80" href={paths.contact + '?service=unknown'}>
              정하지 않고 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="guide80">
            <details>
              <summary>현장팀이 있어요. 예약만 맡길 수도 있나요?</summary>
              <p>
                네. 토노 예약실이 판매와 문의를 맡고 기존 팀이 청소와 시설 관리를 이어갑니다. 예약까지 직접
                관리하고 싶다면 프로그램만 쓰실 수도 있어요.
              </p>
              <a className="more80" href={paths.book}>
                예약실과 현장팀의 역할 보기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
              <a className="more80" href={paths.tech}>
                프로그램 단독 도입 보기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
            </details>
            <details>
              <summary>오래된 숙소예요. 공사부터 해야 할까요?</summary>
              <p>
                지금 공간에서 운영만 맡길 수 있습니다. 공사에 돈을 쓸지 먼저 정하고 싶다면, 영업을 이어가는
                안과 일부만 고치는 안도 함께 비교합니다.
              </p>
              <a className="more80" href={paths.manage}>
                위탁운영 범위 보기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
              <a className="more80" href={paths.renew + '#choice'}>
                리뉴얼 투자 비교하기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
            </details>
          </div>
        </section>
        <section className="history-note bound">
          <h2>TONIFY를 찾고 계신가요?</h2>
          <p>
            토노오퍼레이션이 직접 개발한 숙소 운영 프로그램의 새 이름은 TONO입니다. 기존 TONIFY
            Lite·Pro·Enterprise를 사용 중이라면 계약하신 업무 범위를 기준으로 안내해 드립니다.
          </p>
          <a className="more80" href={paths.tech}>
            숙소 운영 프로그램 TONO 보기 →
          </a>
        </section>
      </main>
    </>
  )
}
