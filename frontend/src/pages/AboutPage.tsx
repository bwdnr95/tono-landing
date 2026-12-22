import { foundingStory, paths } from '../site'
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
      <div className="bound pad abouttext origin-story" id="origin">
        <div>
          <span className="origin-label">TÓNO OPERATION</span>
          <h2>제주 호텔에서 함께 일했습니다.</h2>
        </div>
        <div>
          <p>
            {foundingStory}{' '}
            객실 운영과 레버뉴 매니지먼트부터 호텔 브랜드를 만들고 다시 다듬는 일까지 맡아왔습니다.
          </p>
          <p>
            독채 한 채를 운영하다 보면 예약을 받고, 방을 준비하고, 늦은 밤 손님의 전화까지 혼자 받는 날이 있습니다.
            작은 숙소일수록 그 일을 함께 맡을 팀이 필요하다고 생각했습니다.
          </p>
          <blockquote>“대형 호텔에서는 당연한 전문 운영 체계가, 왜 중·소규모 숙소에는 없는가?”</blockquote>
          <p>
            작은 숙소에서도 손님과 한 약속을 팀 전체가 지킬 수 있도록, 제주 호텔에서 배운 운영 방식을 다듬었습니다.
            현장에서 쌓은 경험과 노하우를 담아 숙소 운영 프로그램 TONO도 직접 만들었습니다.
          </p>
          <p>
            예약 전화를 받은 동료가 쉬는 날에도, 손님이 부탁하신 여분의 이불은 방에 있어야 합니다.
            예약실이 TONO에 요청을 남기면 객실을 준비하는 동료가 이불을 놓고 완료 표시를 합니다.
            손님은 같은 부탁을 두 번 하지 않아도 되고, 쉬는 동료에게 확인 전화를 걸 일도 없습니다.
          </p>
          <p>
            저희도 모든 손님을 만족시켜 드리지는 못했습니다. 놓친 일이 생기면 손님의 불편부터 해결하고,
            어디에서 일이 어긋났는지 함께 돌아봅니다. 현장에서 더 나은 방법을 찾으면 TONO에 반영하고 다시 써 봅니다.
          </p>
        </div>
      </div>
      <div className="bound pad abouttext origin-promise" id="promise">
        <h2>좋은 환대를 우연에 맡기지 않습니다.</h2>
        <div>
          <p>
            모처럼 시간을 내어 떠난 여행입니다. 숙소의 규모와 가격에 따라 손님을 맞는 방식은 달라도,
            그 시간을 온전히 누리실 수 있도록 미리 살피는 마음은 같아야 합니다.
          </p>
          <p>
            소유주께서 마음 놓고 일상으로 돌아가신 뒤에도 손님이 좋아했던 그 숙소만의 환대는 이어져야 합니다.
            손님이 다시 찾고, 소유주가 오래 운영할 수 있는 숙소를 만들고 싶습니다.
          </p>
          <p>
            토노는 그렇게 대한민국에서 숙박업을 가장 잘하는 회사가 되겠습니다.
          </p>
          <p>
            <a className="more80" href={paths.manage + '#pension-operations'}>
              제주 독채에서 이 기준을 지키는 방법 →
            </a>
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
