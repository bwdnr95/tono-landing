import { pages, paths, type Page } from '../../site'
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
          <span>토노오퍼레이션 · 제주특별자치도 서귀포시 동홍북로 27-11 3층</span>
          <a href="tel:0647639500">064-763-9500</a>
          <a href="mailto:contact@tono-operation.com">contact@tono-operation.com</a>
          <a href="https://pf.kakao.com/_XWJxkn/chat" target="_blank" rel="noopener noreferrer">
            카카오톡 상담 ↗
          </a>
        </address>
        <div className="baseline">
          <span>© TONO OPERATION</span>
          <a href="https://stay.tono-operation.com/" target="_blank" rel="noopener noreferrer">
            여행자를 위한 숙소 예약　TONO STAY ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
