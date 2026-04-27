import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = business.services.find(s => s.id === id)
  if (!service) return <><Navbar /><div style={{ padding: '80px 20px', textAlign: 'center' }}><h2>Service not found</h2><Link to="/" style={{ color: '#c49a1a' }}>← Back</Link></div></>
  return (
    <>
      <Navbar />
      <div className="detail-hero" style={{ background: '#1e3a2f' }}>
        <h1>{service.title}</h1>
        <p>{service.description}</p>
      </div>
      <div className="detail-content">
        <Link to="/" className="back-btn" style={{ color: '#c49a1a' }}>← Back to All Services</Link>
        <img src={service.image} alt={service.title} />
        <h2 style={{ color: '#1e3a2f' }}>What's Included</h2>
        <ul>{service.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
        <div className="cta-block" style={{ background: '#f4f1e8' }}>
          <h3 style={{ color: '#1e3a2f' }}>Get a Free Estimate</h3>
          <p>Call Eagle Handyman today — fast response, fair price.</p>
          <a href={`tel:${business.phone}`} className="btn-primary" style={{ background: '#c49a1a' }}>{business.phoneDisplay}</a>
        </div>
      </div>
      <TapToCall />
    </>
  )
}
