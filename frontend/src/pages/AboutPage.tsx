import { paths } from '../site'
function Company() {
  return (
    <section className="about" id="about">
      <div className="quotehero">
        <img
          loading="lazy"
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
      <div className="bound pad abouttext">
        <h2>
          그 하루를
          <br />
          준비한 사람은요?
        </h2>
        <div>
          <p>
            손님은 같은 부탁을 되풀이할 필요가 없고, 그 부탁을 받은 동료는 쉬는 날 마음 놓고 쉴 수 있어야
            합니다.
          </p>
          <p>현장에서 찾은 좋은 방법을 더 많은 팀이 쓸 수 있도록, 필요한 기술도 직접 만듭니다.</p>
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
        <p>숙소를 맡기는 방법부터 직접 운영하는 팀이 쓰는 도구까지, 필요한 일을 함께 찾아봅니다.</p>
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
