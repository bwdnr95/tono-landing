// Pages arrive as complete HTML. Only interactive controls need client code.
import './index.css'
import './interactions/site.js'
import './interactions/motion'
import './interactions/channel'

const page = document.body.dataset.page
if (page === 'tech' || page === 'manage') void import('./interactions/preview.js')
switch (page) {
  case 'portfolio':
    void import('./interactions/portfolio.js')
    break
  case 'tech':
    void import('./interactions/software.js')
    break
  case 'manage':
    void import('./interactions/management.js')
    break
  case 'renew':
    void import('./interactions/rebranding.js')
    break
  case 'book':
    void import('./interactions/reservation.js')
    break
  case 'contact':
    void import('./interactions/contact')
    break
}
