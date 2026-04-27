import { business } from '../data/BusinessData'

export default function Navbar() {
  return (
    <nav>
      <a href="/eagle-handyman-react/" className="nav-logo">
        Eagle <span>Handyman</span>
      </a>
      <a href={`tel:${business.phone}`} className="nav-cta">{business.phoneDisplay}</a>
    </nav>
  )
}
