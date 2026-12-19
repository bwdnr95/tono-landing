import { paths } from '../site'
function Introduction() {
  return (
    <section className="bound intro91" id="intro">
      <div className="lead91">
        <div>
          <p className="key91">숙소 리브랜딩</p>
          <h1>
            어떤 손님이 왜 이 숙소를
            <br />
            고를지부터 살핍니다.
          </h1>
        </div>
        <div>
          <p className="body91">
            토노오퍼레이션은 숙소의 사업성을 검토하고 공간을 기획합니다. 현장에 따라 공사 전체를 계약해
            시공을 책임지고, 숙소 영업을 재개하면 예약 관리와 위탁운영을 맡습니다.
          </p>
          <div className="act91">
            <a className="black80" href={paths.contact + '?service=renew'}>
              리브랜딩 상담하기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
            <a className="more80 down91" href="#choice">
              투자 범위 보기{' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <a className="scene91" href="#design" aria-label="제주 구옥 프로젝트 철거 전부터 설계안까지 보기">
        <img
          src="/media/renew-4a871678.jpeg"
          alt="옛 상가 식탁에서 안채와 마당을 바라보는 제주 구옥 설계 렌더링"
          fetchPriority="high"
          width="1440"
          height="810"
          decoding="async"
        />
        <div>
          <span>
            <b>제주 구옥 프로젝트</b>
            <small>설비 공사 중　·　완공 전 렌더링</small>
          </span>
          <i>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </i>
        </div>
      </a>
    </section>
  )
}

function Design() {
  return (
    <section id="design" className="bound space91">
      <div className="duo91">
        <div>
          <p className="key91">제주 구옥 프로젝트</p>
          <h2>
            두 가족이 함께 묵는 집.
            <br />
            주방을 옛 상가로 옮깁니다.
          </h2>
        </div>
        <div>
          <p className="body91">
            한 가족이 먼저 잠들어도 늦게 도착한 일행은 편하게 저녁을 차릴 수 있도록, 안채와 별채에 침실을
            나누고 옛 상가에 주방과 거실을 계획했습니다.
          </p>
          <p className="sub91">
            토노가 직접 임차한 이 집은 세 동의 쓰임을 새로 정하기 위해 실내를 전부 걷어냈습니다. 지금은 설비
            공사를 진행하고 있습니다.
          </p>
        </div>
      </div>
      <div className="trip91">
        <figure>
          <button
            className="photo91"
            type="button"
            data-photo="옛 상가 · 철거 전 현장 사진"
            aria-label="옛 상가 철거 전 현장 사진 크게 보기"
          >
            <img
              src="/media/renew-3e1eea04.jpeg"
              alt="철거 전 옛 상가에 남아 있던 카운터와 나무 천장"
              width="1440"
              height="1080"
              decoding="async"
              loading="lazy"
            />
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
          <figcaption>
            <span>철거 전 현장 사진</span>
            <h3>마당 건너편의 옛 상가</h3>
            <p>
              예전에는 안채에 주방과 식탁이 있었습니다. 다 같이 모일 곳으로 마당 건너편 상가를 택했습니다.
            </p>
          </figcaption>
        </figure>
        <figure>
          <button
            className="photo91 plan91"
            type="button"
            data-photo="옛 상가 · 설계 평면도"
            aria-label="주방과 린넨실을 표시한 옛 상가 평면도 크게 보기"
          >
            <span>
              <img
                src="/media/renew-28ac72f7.png"
                alt="옛 상가 설계 평면도. 위쪽은 왼편에 주방, 오른편에 창고 겸 린넨실이 있고 아래쪽은 식탁과 거실입니다."
                width="1420"
                height="1445"
                decoding="async"
                loading="lazy"
              />
              <b>주방</b>
              <b>린넨실</b>
            </span>
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
          <figcaption>
            <span>설계 평면도</span>
            <h3>주방 옆에 둔 린넨실</h3>
            <p>안채와 별채의 침구를 한곳에서 준비할 수 있게 주방 옆에 창고 겸 린넨실을 계획했습니다.</p>
          </figcaption>
        </figure>
        <figure>
          <button
            className="photo91"
            type="button"
            data-photo="옛 상가의 주방과 거실 · 완공 전 렌더링"
            aria-label="주방에서 본 거실과 식탁 설계안 크게 보기"
          >
            <img
              src="/media/home-c6bab7b2.jpeg"
              alt="주방에서 식탁과 소파, 마당이 한눈에 보이는 옛 상가의 새 설계안"
              width="1440"
              height="810"
              decoding="async"
              loading="lazy"
            />
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
          <figcaption>
            <span>완공 전 렌더링</span>
            <h3>한 팀이 함께 쓰는 공간</h3>
            <p>
              요리하는 사람도 식탁이나 소파에 앉은 일행과 이야기를 이어갈 수 있도록 거실을 향해 주방을
              배치했습니다.
            </p>
          </figcaption>
        </figure>
      </div>
      <a className="more80 story91" href={paths.jeju}>
        제주 구옥 프로젝트 전체 이야기{' '}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h17M13 5l7 7-7 7" />
        </svg>
      </a>
    </section>
  )
}

function Investment() {
  return (
    <section id="choice" className="soft91">
      <div className="bound space91">
        <div className="duo91">
          <div>
            <p className="key91">사업성과 투자 범위</p>
            <h2>
              우리 숙소도
              <br />
              전부 뜯어야 할까요?
            </h2>
          </div>
          <div>
            <p className="body91">
              전면 철거는 제주 구옥에서 내린 결정입니다. 소유주와 함께 지금도 손님이 좋아하는 부분을 먼저
              고르고, 어디까지 고칠지 정합니다.
            </p>
          </div>
        </div>
        <div className="options91">
          <article>
            <h3>지금 공간을 살릴 때</h3>
            <p>손님이 후기에 남긴 장점이 첫 사진과 객실 소개에 드러나도록 촬영과 판매 구성을 바꿉니다.</p>
          </article>
          <article>
            <h3>일부만 손볼 때</h3>
            <p>창가 자리와 조명처럼 일부만 바꿀 때는 영업을 이어갈 수 있는 공정부터 나눕니다.</p>
          </article>
          <article>
            <h3>쓰임부터 바꿀 때</h3>
            <p>침실과 공용 공간을 다시 배치할 때는 설비 이전 비용과 휴업 기간까지 비교합니다.</p>
          </article>
        </div>
        <div className="sum91">
          <div>
            <h3>공사비를 회수하려면 매달 얼마가 더 남아야 할까요?</h3>
            <p>
              추가 투자비에 휴업 중 놓칠 영업이익을 더합니다. 재개장 뒤에는 비수기와 늘어날 관리비까지
              감안해 목표 기간 안에 회수할 수 있을지 봅니다.
            </p>
          </div>
          <a className="black80" href={paths.contact + '?service=renew&topic=리뉴얼과 투자 우선순위'}>
            공사 범위와 비용 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <details id="calc91">
          <summary>내 비용으로 회수 기준 계산하기</summary>
          <div className="fields91">
            <label>
              추가 투자비{' '}
              <span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  id="invest"
                  placeholder="금액"
                  aria-label="추가 투자비 만 원"
                />
                만 원
              </span>
            </label>
            <label>
              휴업 중 놓칠 영업이익{' '}
              <span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  id="lost"
                  placeholder="금액"
                  aria-label="휴업 중 놓칠 영업이익 만 원"
                />
                만 원
              </span>
            </label>
            <label>
              재개장 후 회수 목표{' '}
              <span>
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  step="1"
                  id="months"
                  placeholder="기간"
                  aria-label="재개장 후 회수 목표 개월"
                />
                개월
              </span>
            </label>
          </div>
          <div className="result91">
            <span>기존 운영 대비 필요한 월 추가 영업이익</span>
            <output id="answer" htmlFor="invest lost months" aria-live="polite">
              입력 전
            </output>
            <button type="button" id="clear91">
              초기화
            </button>
          </div>
          <p>
            두 금액의 합을 회수 개월 수로 나눈 목표액입니다. 토노의 수익 예측과는 다릅니다. 입력한 값은
            저장하거나 상담에 전달하지 않습니다.
          </p>
        </details>
      </div>
    </section>
  )
}

function Building() {
  return (
    <section id="build" className="bound space91 duo91">
      <figure className="detail91">
        <div role="group" className="switch91" aria-label="제주 구옥 주방 자료">
          <button type="button" aria-pressed="true" aria-controls="cad91">
            주방 상세 도면
          </button>
          <button type="button" aria-pressed="false" aria-controls="angle91">
            완공 전 렌더링
          </button>
        </div>
        <div id="cad91">
          <svg className="cad91" viewBox="1040 -285 3580 4370" aria-labelledby="cadLabel91" role="img">
            <title id="cadLabel91">
              옛 상가 주방의 설계안. 왼쪽 통로 900밀리미터, 오른쪽 아일랜드 가로 1,650밀리미터. 실제 시공 전
              설계 치수입니다.
            </title>
            <defs>
              <clipPath id="crop91">
                <rect x="1080" y="-200" width="3440" height="3420" />
              </clipPath>
            </defs>
            <g clipPath="url(#crop91)">
              <image
                x="-1400"
                y="-400"
                width="9060"
                height="9220"
                href="/media/renew-28ac72f7.png"
                preserveAspectRatio="none"
              />
            </g>
            <rect x="1550" y="2176.35" width="900" height="900" fill="#cfb59d" opacity=".29" />
            <rect x="2450" y="2176.35" width="1650" height="900" fill="#865944" opacity=".1" />
            <g stroke="#805340" strokeWidth="10" fill="none">
              <path d="M1550 3110V3550M2450 3110V3550M4100 3110V3550M1480 3430H4170" />
              <path d="M1495 3490l110 -120M2395 3490l110 -120M4045 3490l110 -120" strokeWidth="18" />
            </g>
            <g
              fontFamily="P, sans-serif"
              textAnchor="middle"
              stroke="none"
              fill="#79513e"
              fontWeight="615"
              fontSize="154"
            >
              <text x="2000" y="2708">
                통로
              </text>
              <text x="3275" y="2708">
                아일랜드
              </text>
              <text x="2000" y="3820" fontSize="192">
                900
              </text>
              <text x="3275" y="3820" fontSize="192">
                1,650
              </text>
            </g>
          </svg>
        </div>
        <div id="angle91" hidden>
          <button
            type="button"
            className="photo91"
            data-photo="옛 상가 주방 · 완공 전 렌더링"
            aria-label="주방 설계안 크게 보기"
          >
            <img
              loading="lazy"
              src="/media/renew-4544f60a.jpeg"
              alt="냉장고와 조리대, 주방 수납장을 배치한 옛 상가 주방 설계안"
              width="1440"
              height="810"
              decoding="async"
            />
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
        </div>
        <figcaption id="caption91" aria-live="polite">
          제주 구옥 주방　·　시공 전 설계 치수 (mm)
        </figcaption>
      </figure>
      <div>
        <p className="key91">설비와 시공</p>
        <h2>
          도면 속 900mm를
          <br />
          현장에서 다시 봅니다.
        </h2>
        <p className="body91">
          제주 구옥 주방의 아일랜드 옆 통로는 설계상 900mm입니다. 마감 두께와 설비 위치에 따라 실제 폭이
          달라질 수 있어 가구 발주 전에 통로와 문이 열릴 공간을 다시 잽니다. 제작 후 변경으로 늘어나는
          비용과 개장 지연을 줄이기 위해서입니다.
        </p>
        <div className="rule91">
          <h3>공사 전체를 토노에 맡기실 수 있습니다.</h3>
          <p>
            공사 전체를 계약한 현장은 토노가 시공을 책임집니다. 추가 공사의 이유와 비용, 일정 변화를
            소유주에게 어떻게 알리고 승인받을지, 하자에 누가 대응할지 계약 전에 정합니다.
          </p>
        </div>
        <a href={paths.contact + '?service=renew&topic=리뉴얼과 투자 우선순위'} className="more80">
          시공 범위 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}

function Styling() {
  return (
    <section id="objects" className="bound space91">
      <div className="duo91">
        <div>
          <p className="key91">가구와 집기, 스타일링</p>
          <h2>
            같은 마당을 바라보는
            <br />세 가지 자리.
          </h2>
        </div>
        <p className="body91">
          안채에서는 혼자 창가에 기대고, 별채에서는 둘이 차를 마시고, 저녁에는 모두 식탁에 모입니다. 나무의
          색과 질감은 이어가되 각 자리에서 보내는 시간에 맞춰 가구와 빛을 고릅니다.
        </p>
      </div>
      <div className="trip91">
        <figure>
          <button
            className="photo91"
            type="button"
            data-photo="안채 창가 · 완공 전 렌더링"
            aria-label="안채 창가 크게 보기"
          >
            <img
              loading="lazy"
              src="/media/renew-bf94076c.jpeg"
              alt="마당이 보이는 안채의 낮은 창가 자리"
              width="1440"
              height="810"
              decoding="async"
            />
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
          <figcaption>
            <h3>안채의 창가</h3>
            <p>앉았을 때 마당이 얼마나 보이는지, 밤에 불을 켜면 밖에서 침실이 얼마나 보일지 살핍니다.</p>
          </figcaption>
        </figure>
        <figure>
          <button
            className="photo91"
            type="button"
            data-photo="별채 다실 · 완공 전 렌더링"
            aria-label="별채 다실 크게 보기"
          >
            <img
              loading="lazy"
              src="/media/renew-37e718b7.jpeg"
              alt="낮은 탁자와 다기 선반을 배치한 별채 다실"
              width="1440"
              height="810"
              decoding="async"
            />
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
          <figcaption>
            <h3>별채의 다실</h3>
            <p>낮은 탁자에 앉은 사람의 눈높이에 맞춰 조명을 두고, 다기를 꺼내고 씻어 둘 자리를 정합니다.</p>
          </figcaption>
        </figure>
        <figure>
          <button
            className="photo91"
            type="button"
            data-photo="옛 상가 식탁 · 완공 전 렌더링"
            aria-label="옛 상가 식탁 크게 보기"
          >
            <img
              loading="lazy"
              src="/media/renew-c14f8068.jpeg"
              alt="나무 식탁에서 소파와 거실로 이어지는 설계 렌더링"
              width="1440"
              height="810"
              decoding="async"
            />
            <i>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M12 4v16" />
              </svg>
            </i>
          </button>
          <figcaption>
            <h3>옛 상가의 식탁</h3>
            <p>
              의자를 뒤로 빼도 사람이 지날 수 있는지 봅니다. 매일 쓰는 그릇은 깨졌을 때 한 점씩 다시 살 수
              있는 제품을 고릅니다.
            </p>
          </figcaption>
        </figure>
      </div>
      <p className="note91">제주 구옥 프로젝트　·　세 장 모두 완공 전 렌더링</p>
    </section>
  )
}

function Channels() {
  return (
    <section id="channels" className="soft91">
      <div className="bound space91 duo91">
        <div>
          <p className="key91">재개장과 판매 전략</p>
          <h2>
            세 동을 한 팀이 쓰는 집.
            <br />
            예약 화면에선 어떻게 보일까요?
          </h2>
          <p className="body91">
            제주 구옥은 한 팀이 함께 머무는 독채로 기획했습니다. 어느 건물을 단독으로 쓰는지, 침실은 어떻게
            나뉘는지, 일행이 한자리에 모일 수 있는지 사진과 객실 설명에 담을 계획입니다.
          </p>
          <p className="sub91">
            재개장 전에는 숙소별로 객실 구성과 요금, 판매 채널을 정합니다. 토노 직판 채널 TONO STAY 입점과
            인플루언서 협업은 별도로 협의합니다.
          </p>
          <a className="more80" href={paths.contact + '?service=book&topic=직판과 인플루언서 마케팅'}>
            직판과 인플루언서 협업 상담하기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <figure className="stand91">
          <a href="https://stay.tono-operation.com/stays/panpo/" target="_blank" rel="noopener noreferrer">
            <picture>
              <source media="(max-width:760px)" srcSet="/media/renew-a849e05f.jpeg" />
              <img
                loading="lazy"
                src="/media/renew-307363e5.jpeg"
                alt="판포2060풀빌라 A동과 B동을 함께 쓰는 상품의 TONO STAY 예약 페이지"
                width="1376"
                height="927"
                decoding="async"
              />
            </picture>
            <span>다른 숙소의 직판 사례　·　판포2060풀빌라 ↗</span>
          </a>
          <p>TONO STAY에서 두 동을 한 번에 예약하는 상품입니다. 제주 구옥은 아직 공사 중입니다.</p>
        </figure>
      </div>
    </section>
  )
}

function Operations() {
  return (
    <section className="bound space91 duo91" id="terms">
      <div>
        <p className="key91">재개장 후 위탁운영</p>
        <h2>
          고친 뒤에 얼마가 남는지,
          <br />
          운영하며 확인합니다.
        </h2>
        <a href={paths.contact + '?service=renew&topic=리브랜딩과 위탁운영'} className="black80">
          리브랜딩과 위탁운영 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
      <div className="scope91">
        <article>
          <h3>소유주와 정할 기준</h3>
          <p>
            객실 요금을 조정할 범위와 수선비 지출 전에 승인이 필요한 경우를 정합니다. 기존 현장팀이 있다면
            역할도 나눕니다.
          </p>
        </article>
        <article>
          <h3>예약부터 정산까지</h3>
          <p>
            토노가 판매 채널과 예약, 손님 응대, 청소와 시설 관리를 맡습니다. 소유주는 토노오퍼레이션이
            개발한 TONO에서 월말 전에도 매출과 지출, 지급예정액을 확인할 수 있습니다.
          </p>
          <a className="more80" href={paths.manage + '#settlement'}>
            소유주 정산서 예시 보기{' '}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </a>
        </article>
        <article>
          <h3>투자 전과 비교할 지표</h3>
          <p>
            비슷한 계절의 점유율과 실제 객단가, 객실 매출을 비교합니다. 청소비와 소모품비, 수선비 등
            운영비를 반영해 영업이익이 얼마나 달라졌는지 봅니다.
          </p>
        </article>
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="decision80 bound questions80" id="faq91">
      <div>
        <p className="key91">숙소 리브랜딩과 리모델링</p>
        <h2>상담 전 자주 묻는 질문</h2>
      </div>
      <div className="guide80">
        <details>
          <summary>오래된 숙소도 영업을 계속하며 바꿀 수 있나요?</summary>
          <p>
            토노오퍼레이션은 공사 없이 바꿀 수 있는 사진과 판매 구성부터 살핍니다. 일부 객실만 고칠 수
            있는지는 현장 동선과 소음, 손님 안전을 확인한 뒤 협의합니다.
          </p>
        </details>
        <details>
          <summary>숙소 리브랜딩 비용은 어떻게 정하나요?</summary>
          <p>
            설비와 마감 상태, 바꿀 공간의 범위, 가구와 집기, 공사 기간을 확인한 뒤 견적을 정합니다. 투자
            판단에는 영업을 쉬는 동안 놓칠 이익도 포함합니다.
          </p>
          <a className="read" href="#choice">
            투자 범위 살펴보기
          </a>
        </details>
        <details>
          <summary>인테리어와 시공도 토노가 직접 맡나요?</summary>
          <p>
            현장에 따라 토노오퍼레이션이 공사 전체를 계약하고 시공까지 책임질 수 있습니다. 설계와 공사 범위,
            비용과 일정, 하자 대응 주체를 먼저 합의합니다.
          </p>
        </details>
        <details>
          <summary>공사 후 예약 관리와 위탁운영까지 맡길 수 있나요?</summary>
          <p>
            네. 토노가 재개장에 맞춰 객실 사진과 요금, 판매 채널을 준비하고 위탁 범위에 따라 예약 관리,
            청소, 시설 관리, 소유주 정산까지 맡습니다.
          </p>
          <a className="read" href="#terms">
            재개장 후 운영 보기
          </a>
        </details>
      </div>
    </section>
  )
}

function Enquiry() {
  return (
    <section id="end91" className="endcap80 bound">
      <h2>
        지금 숙소에서
        <br />
        무엇을 바꾸고 싶으세요?
      </h2>
      <div>
        <p>
          숙소가 있는 지역과 가장 마음에 걸리는 공간 한 곳을 알려주세요. 어디를 남기고 어디부터 손볼지, 다시
          문을 연 뒤 어떤 일을 맡길지 함께 살펴보겠습니다.
        </p>
        <a className="black80" href={paths.contact + '?service=renew'}>
          내 숙소 리브랜딩 상담하기{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
        <a className="more80" href={paths.manage}>
          현 상태로 위탁운영부터 맡기려면{' '}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  )
}
export default function RebrandingPage() {
  return (
    <>
      <main className="re91">
        <Introduction />
        <Design />
        <Investment />
        <Building />
        <Styling />
        <Channels />
        <Operations />
        <Questions />
        <Enquiry />
      </main>
      <dialog id="enlarge91" aria-labelledby="label91">
        <div className="zoomhead91">
          <p id="label91" />
          <button type="button" aria-label="닫기">
            <svg viewBox="0 0 24 24">
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        <img alt="" />
        <div className="zoombar91">
          <button type="button" aria-label="이전 자료">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </button>
          <span aria-live="polite" />
          <button type="button" aria-label="다음 자료">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  )
}
