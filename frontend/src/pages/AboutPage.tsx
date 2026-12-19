import { paths } from '../site'
function Company() {
  return (
    <section className="about" id="about">
      <div className="quotehero">
        <img
          fetchPriority="high"
          src="/media/home-1b8033e9.jpeg"
          alt="커튼 너머의 빛과 고요한 실내"
          width="968"
          height="507"
          decoding="async"
        />
        <div className="bound">
          <p>토노오퍼레이션의 약속</p>
          <h1>
            누군가는 오늘을 오래 기다렸고,
            <br />
            누군가는 오늘을 준비했습니다.
          </h1>
        </div>
      </div>
      <div className="bound pad abouttext origin-story">
        <div>
          <span className="origin-label">TÓNO OPERATION</span>
          <h2>제주 호텔 현장에서 시작했습니다.</h2>
        </div>
        <div>
          <p>
            토노오퍼레이션은 7년간 제주에서 1,000객실 이상의 운영을 직접 설계하고 실행한 팀입니다.
            객실 운영과 레버뉴 매니지먼트부터 호텔 브랜드를 만들고 다시 다듬는 일까지 맡아왔습니다.
          </p>
          <p>
            예약할 때 여분의 이불을 부탁한 손님이 입실하는 날, 전화를 받은 직원은 쉬는 날일 수 있습니다.
            그 직원이 쉬는 날에도 이불은 방에 준비돼 있어야 합니다.
          </p>
          <p>
            일손이 부족하거나 담당자가 바뀔 때마다 손님을 맞는 기준이 흔들리는 현장을 보며,
            우리는 한 가지 질문을 품었습니다.
          </p>
          <blockquote>“대형 호텔에서는 당연한 전문 운영 체계가, 왜 중·소규모 숙소에는 없는가?”</blockquote>
          <p>
            현장에서 쌓은 데이터와 노하우를 바탕으로 숙소 운영 프로그램 TONO를 직접 만들었습니다.
            예약을 받은 동료가 요청을 남기면, 객실을 준비하는 동료는 입실 전에 이불을 놓고 완료 표시를 합니다.
            다음 근무자도 무엇이 준비됐는지 바로 알 수 있습니다.
          </p>
          <p>
            어떤 날에 얼마를 받을지는 예약과 취소 추이, 주변 숙소의 요금을 함께 보고 판단합니다.
            현장에서 더 나은 방법을 찾으면 프로그램을 고치고, 다시 현장에서 써 봅니다.
          </p>
        </div>
      </div>
      <div className="bound pad abouttext origin-promise">
        <h2>좋은 환대를 우연에 맡기지 않습니다.</h2>
        <div>
          <p>
            대형 호텔의 전문 운영 체계를 숙소마다 알맞게 설계해, 작은 숙소에서도 누가 근무하든
            손님이 한결같이 좋은 환대를 받도록 하는 것이 토노의 사명입니다.
          </p>
          <p>
            모처럼 일상을 떠난 손님은 같은 부탁을 되풀이할 필요가 없고,
            그 부탁을 받은 동료는 쉬는 날 마음 놓고 쉴 수 있어야 합니다.
          </p>
          <button className="read" data-pop="manifesto">
            브랜드 선언문 읽기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 19 19 5M6 5h13v13" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

function Enquiry() {
  return (
    <section className="endcap80 bound">
      <h2>
        함께 운영할 숙소가
        <br />
        있으신가요?
      </h2>
      <div>
        <p>
          제주와 부산을 중심으로 숙소 <a href={paths.manage}>위탁운영</a>을 맡습니다.
          직접 운영하는 팀은 전국 어디서든 <a href={paths.tech}>운영 프로그램 TONO</a>를 이용할 수 있습니다.
        </p>
        <a className="black80" href={paths.contact + '?service=unknown'}>
          상담 문의{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
        <a className="more80" href={paths.portfolio}>
          운영 사례 살펴보기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
export default function AboutPage() {
  return (
    <>
      <main>
        <Company />
        <Enquiry />
      </main>
    </>
  )
}
