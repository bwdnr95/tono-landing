import { paths } from '../site'
function Introduction() {
  return (
    <section className="lead80 bound">
      <div>
        <p className="eyebrow80">토노의 현장</p>
        <h1>
          운영 중인 공간과
          <br />
          준비 중인 집.
        </h1>
      </div>
      <div>
        <p>제주·부산에서 손님을 맞는 숙소와 토노가 직접 임차해 공사 중인 제주 구옥을 소개합니다.</p>
        <div className="buttons80">
          <a className="more80" href="#portfolio">
            운영 공간 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
          <a className="more80" href={paths.portfolio + '#renewal'}>
            제주 구옥 설계 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

function Properties() {
  return (
    <section id="portfolio" className="pad">
      <div className="bound">
        <div className="spacehead">
          <div>
            <p className="label">제주·부산 운영 공간</p>
            <h2>공간마다 다른 환대의 방식.</h2>
          </div>
          <div className="slidebuttons">
            <span id="counter" aria-live="polite">
              01　/　06
            </span>
            <button className="circle" data-step="-1" aria-label="앞 공간">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12H4m7 7-7-7 7-7" />
              </svg>
            </button>
            <button className="circle" data-step="1" aria-label="다음 공간">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="gallery" aria-label="운영 공간 사진" aria-roledescription="캐러셀">
          <div className="track">
            <button data-frame="0" aria-label="빛이 드는 노천탕 확대">
              <img
                loading="lazy"
                src="/media/manage-3ec6759f.jpeg"
                alt="유리 지붕 아래 목조 노천탕"
                width="1536"
                height="1024"
                decoding="async"
              />
            </button>
            <button data-frame="1" aria-label="햇살이 스미는 침실 확대">
              <img
                loading="lazy"
                src="/media/book-60b11110.jpeg"
                alt="아침 햇살이 비치는 침실과 마당"
                width="1600"
                height="1066"
                decoding="async"
              />
            </button>
            <button data-frame="2" aria-label="함께 요리하는 저녁 확대">
              <img
                loading="lazy"
                src="/media/portfolio-1bd7b56d.jpeg"
                alt="나무 서까래와 창 아래의 부엌"
                width="1536"
                height="1024"
                decoding="async"
              />
            </button>
            <button data-frame="3" aria-label="불이 켜진 수영장 확대">
              <img
                loading="lazy"
                src="/media/home-e059463a.jpeg"
                alt="해가 진 야외 수영장과 정원 조명"
                width="1600"
                height="1066"
                decoding="async"
              />
            </button>
            <button data-frame="4" aria-label="도시를 바라보는 객실 확대">
              <img
                loading="lazy"
                src="/media/portfolio-f21e5cfa.jpeg"
                alt="도시를 내려다보는 침대와 창"
                width="1600"
                height="1064"
                decoding="async"
              />
            </button>
            <button data-frame="5" aria-label="햇살이 머무는 거실 확대">
              <img
                loading="lazy"
                src="/media/portfolio-374022b2.jpeg"
                alt="햇빛이 들어오는 식탁과 거실"
                width="1600"
                height="1066"
                decoding="async"
              />
            </button>
          </div>
        </div>
        <div className="placebase">
          <div>
            <h3 id="spacename">빛이 드는 노천탕</h3>
            <p className="copy" id="spacetext">
              온수와 배수 상태, 손이 닿는 곳에 놓인 수건까지. 입실 전에 확인할 일은 공간마다 다릅니다.
            </p>
          </div>
          <div className="spot58">
            <button className="read" data-pop="cases">
              숙소 유형별 운영 예시{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </button>
            <a
              className="read"
              href={paths.contact + '?service=manage&topic=위탁운영 가능 지역과 범위'}
              data-ask="manage"
              data-topic="위탁운영 가능 지역과 범위"
            >
              내 숙소 위탁운영 상담{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Renovation() {
  return (
    <section id="renewal" className="pad renewal76 mist" aria-labelledby="projectTitle">
      <div className="bound">
        <div className="front76">
          <div>
            <p className="label">
              제주 구옥 리브랜딩 <span>공사 중</span>
            </p>
            <h2 id="projectTitle">
              옛 상가를 거실로,
              <br />세 공간을 한 팀의 숙소로.
            </h2>
          </div>
          <p className="copy">
            토노가 직접 임차한 제주 구옥입니다. 함께 저녁을 먹고 각자 편히 쉴 수 있도록 안채와 별채에는
            침실을, 옛 상가에는 주방과 거실을 계획했습니다.
          </p>
        </div>
        <div className="work76">
          <div className="area76" role="group" aria-label="제주 구옥 공간 선택">
            <button type="button" aria-pressed="true" data-room76="0" aria-controls="room76-0">
              옛 상가
            </button>
            <button type="button" aria-pressed="false" data-room76="1" aria-controls="room76-1">
              안채
            </button>
            <button type="button" aria-pressed="false" data-room76="2" aria-controls="room76-2">
              별채
            </button>
          </div>
          <article id="room76-0" className="room76">
            <div className="visual76">
              <figure className="feature76">
                <img
                  data-render76="0"
                  src="/media/renew-4a871678.jpeg"
                  alt="제주 구옥 옛 상가 설계 렌더링 · 마당을 바라보는 6인 식탁"
                  loading="lazy"
                  width="1440"
                  height="810"
                  decoding="async"
                />
                <img
                  data-render76="1"
                  src="/media/home-c6bab7b2.jpeg"
                  alt="제주 구옥 옛 상가 설계 렌더링 · 주방에서 바라본 식탁과 거실"
                  loading="lazy"
                  hidden
                  width="1440"
                  height="810"
                  decoding="async"
                />
                <img
                  data-render76="2"
                  src="/media/portfolio-0bbf5ba4.jpeg"
                  alt="제주 구옥 옛 상가 설계 렌더링 · 목조 지붕 아래의 공용 거실"
                  loading="lazy"
                  hidden
                  width="1440"
                  height="810"
                  decoding="async"
                />
              </figure>
              <div className="frame76">
                <span className="stamp76">완공 전 렌더링</span>
                <div className="arrows76">
                  <button data-flip76="-1" aria-label="옛 상가 이전 렌더링">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <span aria-live="polite">1 / 3</span>
                  <button data-flip76="1" aria-label="옛 상가 다음 렌더링">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="about76">
              <h3>한 팀이 함께 쓰는 거실</h3>
              <p>
                저녁 준비부터 식사와 설거지까지 한곳에서. 주방 옆에는 안채와 별채의 침구를 준비할 린넨실을
                뒀습니다.
              </p>
              <button className="plan76" data-enlarge76="0" aria-label="옛 상가 평면도 크게 보기">
                <img
                  loading="lazy"
                  src="/media/renew-28ac72f7.png"
                  alt="토노 제주 구옥 옛 상가 공간 구성도"
                  width="1420"
                  height="1445"
                  decoding="async"
                />
                <span>
                  옛 상가 평면도{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </span>
              </button>
            </div>
          </article>
          <article id="room76-1" className="room76" hidden>
            <div className="visual76">
              <figure className="feature76">
                <img
                  data-render76="0"
                  src="/media/portfolio-839a7e35.jpeg"
                  alt="제주 구옥 안채 설계 렌더링 · 녹색 타일과 창이 있는 자쿠지"
                  loading="lazy"
                  width="1440"
                  height="810"
                  decoding="async"
                />
                <img
                  data-render76="1"
                  src="/media/portfolio-3adb9e7b.jpeg"
                  alt="제주 구옥 안채 설계 렌더링 · 서까래가 드러나는 안채 침실"
                  loading="lazy"
                  hidden
                  width="1440"
                  height="810"
                  decoding="async"
                />
                <img
                  data-render76="2"
                  src="/media/renew-bf94076c.jpeg"
                  alt="제주 구옥 안채 설계 렌더링 · 마당을 바라보는 침실 창가 좌석"
                  loading="lazy"
                  hidden
                  width="1440"
                  height="810"
                  decoding="async"
                />
              </figure>
              <div className="frame76">
                <span className="stamp76">완공 전 렌더링</span>
                <div className="arrows76">
                  <button data-flip76="-1" aria-label="안채 이전 렌더링">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <span aria-live="polite">1 / 3</span>
                  <button data-flip76="1" aria-label="안채 다음 렌더링">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="about76">
              <h3>창가에서 쉬는 안채</h3>
              <p>
                마당을 바라보는 창가에 낮은 자리를 계획했습니다. 일행이 자쿠지에 드나들 때 침실 안이 얼마나
                보이는지도 살핍니다.
              </p>
              <button className="plan76" data-enlarge76="1" aria-label="안채 평면도 크게 보기">
                <img
                  loading="lazy"
                  src="/media/portfolio-82e42069.png"
                  alt="토노 제주 구옥 안채 공간 구성도"
                  width="1600"
                  height="848"
                  decoding="async"
                />
                <span>
                  안채 평면도{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </span>
              </button>
            </div>
          </article>
          <article id="room76-2" className="room76" hidden>
            <div className="visual76">
              <figure className="feature76">
                <img
                  data-render76="0"
                  src="/media/renew-37e718b7.jpeg"
                  alt="제주 구옥 별채 설계 렌더링 · 차 선반과 낮은 테이블이 있는 다도실"
                  loading="lazy"
                  width="1440"
                  height="810"
                  decoding="async"
                />
                <img
                  data-render76="1"
                  src="/media/portfolio-c9327edd.jpeg"
                  alt="제주 구옥 별채 설계 렌더링 · 별채 침실과 창"
                  loading="lazy"
                  hidden
                  width="1440"
                  height="810"
                  decoding="async"
                />
                <img
                  data-render76="2"
                  src="/media/portfolio-ec2ce2b1.jpeg"
                  alt="제주 구옥 별채 설계 렌더링 · 차와 음료를 준비하는 공간"
                  loading="lazy"
                  hidden
                  width="1440"
                  height="810"
                  decoding="async"
                />
              </figure>
              <div className="frame76">
                <span className="stamp76">완공 전 렌더링</span>
                <div className="arrows76">
                  <button data-flip76="-1" aria-label="별채 이전 렌더링">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <span aria-live="polite">1 / 3</span>
                  <button data-flip76="1" aria-label="별채 다음 렌더링">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="about76">
              <h3>다실과 침실이 있는 별채</h3>
              <p>
                아침에 차를 마시는 사람과 조금 더 자고 싶은 사람을 위해 다실과 침실을 나눴습니다. 빛과
                소리가 닿는 범위도 확인할 계획입니다.
              </p>
              <button className="plan76" data-enlarge76="2" aria-label="별채 평면도 크게 보기">
                <img
                  loading="lazy"
                  src="/media/portfolio-d8ce6531.png"
                  alt="토노 제주 구옥 별채 공간 구성도"
                  width="1060"
                  height="1500"
                  decoding="async"
                />
                <span>
                  별채 평면도{' '}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </span>
              </button>
            </div>
          </article>
        </div>
        <div className="invest76">
          <div>
            <p className="label">노후 숙소 리브랜딩</p>
            <h3>숙소를 고친 팀이 운영까지 맡습니다.</h3>
            <p className="rebrand77">
              토노는 사업성과 공간을 검토해 소유주와 공사 범위를 정합니다. 현장에 따라 공사 전체를 계약해
              시공을 책임지고, 가구와 소품 선정부터 재개장 후 판매와 운영까지 맡습니다.
            </p>
            <div className="paths79">
              <a className="read offer79" href={paths.renew}>
                숙소 리브랜딩 과정 보기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
              <a className="read story77" href={paths.jeju}>
                제주 구옥 이야기{' '}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <div className="terms76" id="decision76">
              <h4>공사 전에 따져볼 세 가지</h4>
              <ul>
                <li>공사비와 영업을 쉬는 동안 놓칠 영업이익</li>
                <li>운영비를 빼고 매달 더 남는 금액</li>
                <li>예약이 적은 달까지 감안해 운영 기간 안에 투자비를 회수할 수 있는지</li>
              </ul>
            </div>
            <a
              className="ink main78"
              data-ask="manage"
              data-topic="리브랜딩과 위탁운영"
              href={paths.contact + '?service=renew&topic=리브랜딩과 위탁운영'}
            >
              리브랜딩·위탁운영 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              className="light78"
              data-ask="manage"
              data-topic="리뉴얼과 투자 우선순위"
              href={paths.contact + '?service=renew&topic=리뉴얼과 투자 우선순위'}
            >
              공사 범위와 비용부터 묻기 <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
export default function PortfolioPage() {
  return (
    <>
      <main>
        <Introduction />
        <Properties />
        <Renovation />
      </main>
    </>
  )
}
