'use client'
import { useEffect, useRef, useState } from 'react'

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = () => {
    const { name, phone, message } = form
    const text = `Hi AI Ads! 👋%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AMessage: ${encodeURIComponent(message)}`
    window.open(`https://wa.me/917418189588?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const inputStyle = {
    width: '100%',
    padding: '1rem',
    background: '#ffffff',
    border: '1px solid #e0dedd',
    fontSize: '0.9rem',
    color: '#0a0a0a',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'DM Sans, sans-serif',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ background: '#0a0a0a', padding: '7rem 2rem' }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left */}
          <div className="reveal">
            <div
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'rgba(255,255,255,0.4)',
              }}
            >
              LET'S WORK TOGETHER
            </div>
            <h2
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                lineHeight: 0.9,
                color: '#ffffff',
                marginBottom: '2rem',
              }}
            >
              START<br />YOUR<br />PROJECT
            </h2>
            <p
              style={{
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.7,
                marginBottom: '3rem',
                fontSize: '0.95rem',
              }}
            >
              Ready to make your brand impossible to ignore? Let's talk about your goals and build something remarkable together.
            </p>

            {/* Contact info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <a
                href="https://wa.me/917418189588"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#ffffff',
                  textDecoration: 'none',
                  opacity: 0.7,
                  transition: 'opacity 0.2s',
                  fontSize: '0.9rem',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}
              >
                <span style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em', fontSize: '0.8rem', opacity: 0.4 }}>WHATSAPP</span>
                +91 74181 89588
              </a>
              <a
                href="mailto:mohairshu0000@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#ffffff',
                  textDecoration: 'none',
                  opacity: 0.7,
                  transition: 'opacity 0.2s',
                  fontSize: '0.9rem',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}
              >
                <span style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em', fontSize: '0.8rem', opacity: 0.4 }}>EMAIL</span>
                mohairshu0000@gmail.com
              </a>
              <a
                href="https://www.instagram.com/ai_____ads"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#ffffff',
                  textDecoration: 'none',
                  opacity: 0.7,
                  transition: 'opacity 0.2s',
                  fontSize: '0.9rem',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}
              >
                <span style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '0.1em', fontSize: '0.8rem', opacity: 0.4 }}>INSTAGRAM</span>
                @ai_____ads
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              style={inputStyle}
              placeholder="Your Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              onFocus={e => (e.target.style.borderColor = '#ffffff')}
              onBlur={e => (e.target.style.borderColor = '#e0dedd')}
            />
            <input
              style={inputStyle}
              placeholder="Phone / WhatsApp"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              onFocus={e => (e.target.style.borderColor = '#ffffff')}
              onBlur={e => (e.target.style.borderColor = '#e0dedd')}
            />
            <input
              style={inputStyle}
              placeholder="Email (optional)"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              onFocus={e => (e.target.style.borderColor = '#ffffff')}
              onBlur={e => (e.target.style.borderColor = '#e0dedd')}
            />
            <textarea
              style={{ ...inputStyle, minHeight: '140px', resize: 'vertical' }}
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              onFocus={e => (e.target.style.borderColor = '#ffffff')}
              onBlur={e => (e.target.style.borderColor = '#e0dedd')}
            />
            <button
              onClick={handleSubmit}
              style={{
                background: '#ffffff',
                color: '#0a0a0a',
                padding: '1rem',
                fontSize: '0.85rem',
                fontWeight: '700',
                letterSpacing: '0.1em',
                border: 'none',
                cursor: 'none',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#f5f5f3')}
              onMouseLeave={e => (e.currentTarget.style.background = '#ffffff')}
            >
              {sent ? '✓ OPENING WHATSAPP...' : 'SEND MESSAGE VIA WHATSAPP →'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  )
}
