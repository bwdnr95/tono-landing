import { officialProfiles, pages, paths, type Page } from '../../site'
import { businesses } from './Navigation'

const links = [...businesses, 'service', 'portfolio', 'about', 'contact'] as const
export default function Footer({ page }: { page: Page }) {
  const field = page === 'jeju' ? 'renew' : businesses.find((key) => key === page)
  return (
    <footer className="mist end80">
      <div className="bound">
        <div className="bottom">
          <a href={paths.home}>
            <img
              src="/media/tono-logo.png"
              width="1542"
              height="487"
              alt="토노오퍼레이션 홈으로"
              loading="lazy"
            />
          </a>
          <div>
            {links.map((key) => (
              <a key={key} href={paths[key] + (field && key === 'contact' ? '?service=' + field : '')}>
                {key === 'contact' && field ? pages[page].talk : pages[key].nav}
              </a>
            ))}
          </div>
          <a className="circle" href="#home" aria-label="상단으로">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21V3m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
        <address className="business-info">
          <div>
            <div className="business-row">
              <strong>토노오퍼레이션</strong>
              <span>대표자 : 문병욱</span>
              <span>사업자등록번호 625-49-00981</span>
            </div>
            <div>제주특별자치도 서귀포시 동홍북로 27-11, 3층</div>
          </div>
          <div>
            <div className="business-row">
              <a href="tel:0647639500">위탁운영 전화 상담 064-763-9500 · 24시간</a>
              <a href="mailto:contact@tono-operation.com">contact@tono-operation.com</a>
            </div>
            <div className="business-row channels">
              <a href="https://pf.kakao.com/_XWJxkn/chat" target="_blank" rel="noopener noreferrer">
                카카오톡 상담 ↗
              </a>
              <a href={officialProfiles.blog} target="_blank" rel="noopener noreferrer">
                네이버 블로그 ↗
              </a>
              <a href={officialProfiles.instagram} target="_blank" rel="noopener noreferrer">
                인스타그램 ↗
              </a>
              <a href={officialProfiles.daangn} target="_blank" rel="noopener noreferrer">
                당근 ↗
              </a>
            </div>
          </div>
        </address>
        <div className="baseline">
          <span>© 2027 TÓNO OPERATION. All rights reserved.</span>
          <a href="https://stay.tono-operation.com/" target="_blank" rel="noopener noreferrer">
            여행자를 위한 숙소 예약　TONO STAY ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
