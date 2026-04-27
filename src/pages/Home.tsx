import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    if (heroRef.current) heroRef.current.style.backgroundImage = `url('${business.heroImage}')`
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1'
          ;(e.target as HTMLElement).style.transform = 'translateY(0)'
        }
      }), { threshold: 0.1 }
    )
    cardsRef.current.forEach(el => {
      if (el) { el.style.opacity = '0'; el.style.transform = 'translateY(28px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; observer.observe(el) }
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />

      <div className="hero" ref={heroRef} style={{ '--primary': '#1e3a2f', '--accent': '#c49a1a' } as React.CSSProperties}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(135deg, rgba(30,58,47,0.90) 0%, rgba(30,58,47,0.55) 100%)' }} />
        <div className="hero-content">
          <div className="hero-badge" style={{ background: '#c49a1a' }}>Sarnia's 5-Star Handyman</div>
          <h1>Your Sarnia <span style={{ color: '#c49a1a' }}>Handyman</span> — Fast, Fair & Reliable</h1>
          <p>From small repairs to full room installs — Eagle Handyman shows up, gets it done, and charges a fair price.</p>
          <div className="hero-buttons">
            <a href={`tel:${business.phone}`} className="btn-primary" style={{ background: '#c49a1a' }}>{business.phoneDisplay} — Free Estimate</a>
            <a href="#services" className="btn-outline">See Our Services</a>
          </div>
        </div>
      </div>

      <div className="stats-bar" style={{ background: '#c49a1a' }}>
        <div className="stat-item"><div className="stat-number">{business.rating}★</div><div className="stat-label">Google Rating</div></div>
        <div className="stat-item"><div className="stat-number">{business.reviewCount}</div><div className="stat-label">5-Star Reviews</div></div>
        <div className="stat-item"><div className="stat-number">Free</div><div className="stat-label">Estimates</div></div>
        <div className="stat-item"><div className="stat-number">Local</div><div className="stat-label">Sarnia Based</div></div>
      </div>

      <section id="services" className="section">
        <div className="container">
          <div className="section-header">
            <h2 style={{ color: '#1e3a2f' }}>Services We Offer</h2>
            <p>Big or small, Eagle Handyman handles it with the same care and professionalism every time.</p>
          </div>
          <div className="services-grid">
            {business.services.map((s, i) => (
              <Link key={s.id} to={`/service/${s.id}`} className="service-card" ref={el => { cardsRef.current[i] = el }}>
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="service-card-body">
                  <h3 style={{ color: '#1e3a2f' }}>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="service-card-arrow" style={{ color: '#c49a1a' }}>See Details →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="review-section" style={{ background: '#1e3a2f' }}>
        <div className="review-stars">★★★★★</div>
        <div className="review-text">"{business.recentReview}"</div>
        <div className="review-author">— {business.reviewerName}</div>
        <div className="review-rating" style={{ color: '#c49a1a' }}>{business.rating} Stars · {business.reviewCount} Google Reviews</div>
      </div>

      <section className="section section-alt" style={{ background: '#f4f1e8' }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" alt="Eagle Handyman" />
            </div>
            <div className="about-content">
              <h2 style={{ color: '#1e3a2f' }}>Sarnia's Go-To Handyman</h2>
              <p>Eagle Handyman has earned 5 stars across every single review — because they show up, communicate clearly, and do the job right without cutting corners.</p>
              <p>Whether it's a weekend repair or a multi-day project, you get the same honest service every time.</p>
              <ul className="trust-list">
                <li>Punctual and reliable</li>
                <li>Fair, transparent pricing</li>
                <li>No job too small</li>
                <li>Fully insured, Sarnia-based</li>
                <li>Free estimates — no pressure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-section" style={{ background: '#1e3a2f' }}>
        <div className="container">
          <h2>Book Your Free Estimate</h2>
          <p>Call today and get a straight answer from a local handyman who actually picks up.</p>
          <a href={`tel:${business.phone}`} className="contact-phone" style={{ background: '#c49a1a' }}>{business.phoneDisplay}</a>
          <div className="contact-sub">Sarnia & surrounding area · Fast response</div>
        </div>
      </div>

      <footer style={{ background: '#111', color: '#aaa', padding: '32px 20px', textAlign: 'center', fontSize: '0.85rem' }}>
        <p>{business.name} · {business.city} · <a href={`tel:${business.phone}`} style={{ color: '#c49a1a' }}>{business.phoneDisplay}</a></p>
        <p style={{ marginTop: 8 }}>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </footer>

      <TapToCall />
    </>
  )
}
