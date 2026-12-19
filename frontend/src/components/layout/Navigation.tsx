import { pages, paths, type Page } from '../../site'

export const businesses = ['manage', 'tech', 'book', 'renew'] as const
const links = [...businesses, 'portfolio', 'about'] as const

function enquiry(page: Page) {
  if (page === 'contact') return paths.service
  const field = page === 'jeju' ? 'renew' : businesses.find((key) => key === page)
  return paths.contact + (field ? '?service=' + field : '')
}

export default function Navigation({ page }: { page: Page }) {
  return (
    <header id="top">
      <div className="bar in">
        <a className="brand" href={paths.home} aria-label="토노오퍼레이션 홈">
          <img alt="토노오퍼레이션" width="1542" height="487" src="/media/tono-logo.png" />
        </a>
        <nav aria-label="주 메뉴">
          {links.map((key) => (
            <a key={key} href={paths[key]} aria-current={key === page ? 'page' : undefined}>
              {pages[key].nav}
            </a>
          ))}
        </nav>
        <div className="end">
          <a className={page === 'contact' ? 'talk compare92' : 'talk'} href={enquiry(page)}>
            {pages[page].talk}
          </a>
          <button className="menu" data-pop="menu" aria-label="메뉴 열기" aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 8h20M2 16h20" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
