import type { ComponentType } from 'react'
import { type Page } from './site'
import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import ManagementPage from './pages/ManagementPage'
import SoftwarePage from './pages/SoftwarePage'
import ReservationPage from './pages/ReservationPage'
import RebrandingPage from './pages/RebrandingPage'
import ServicePage from './pages/ServicePage'
import PortfolioPage from './pages/PortfolioPage'
import JejuPage from './pages/JejuPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'

const screens: Record<Page, ComponentType<{ showScale: boolean }>> = {
  home: HomePage,
  manage: ManagementPage,
  tech: SoftwarePage,
  book: ReservationPage,
  renew: RebrandingPage,
  service: ServicePage,
  portfolio: PortfolioPage,
  jeju: JejuPage,
  about: AboutPage,
  contact: ContactPage,
}

export default function App({ page, showScale }: { page: Page; showScale: boolean }) {
  const Screen = screens[page]
  return (
    <>
      <a href="#content" className="skip">
        본문 바로가기
      </a>
      <Navigation page={page} />
      <div id="content" tabIndex={-1} />
      <Screen showScale={showScale} />
      <Footer page={page} />
      <dialog className="pop" aria-labelledby="title53">
        <div className="dhead">
          <b id="title53" />
          <button aria-label="닫기" className="dclose">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M5 19 19 5" />
            </svg>
          </button>
        </div>
        <div id="popcontent" />
      </dialog>
    </>
  )
}
