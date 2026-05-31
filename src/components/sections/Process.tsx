'use client'
import { useEffect, useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Discovery Call',
    desc: 'We understand your brand, goals, target audience, and competition in a focused 30-minute call.',
  },
  {
    num: '02',
    title: 'Strategy & Script',
    desc: 'Our AI tools generate multiple script concepts and campaign strategies. You pick the direction.',
  },
  {
    num: '03',
    title: 'Production',
    desc: 'We produce your video with AI-powered editing, motion graphics, voiceovers, and music.',
  },
  {
    num: '04',
    title: 'Review & Revise',
    desc: 'You review the first draft. We refine until it\'s perfect — up to 3 revision rounds included.',
  },
  {
    num: '05',
    title: 'Launch & Track',
    desc: 'We deliver your final files and optionally set up your campaign with tracking and analytics.',
  },
]

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{ background: '#f5f5f3', padding: '7rem 2rem' }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div className="reveal" style={{ marginBottom: '5rem' }}>
          <div
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              fontWeight: '600',
              marginBottom: '1rem',
              opacity: 0.5,
            }}
          >
            HOW WE WORK
          </div>
          <h2
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              lineHeight: 0.9,
              color: '#0a0a0a',
            }}
          >
            THE<br />PROCESS
          </h2>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: '2rem',
              top: 0,
              bottom: 0,
              width: '1px',
              background: '#e0dedd',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="reveal"
                style={{
                  display: 'flex',
                  gap: '3rem',
                  paddingBottom: '3.5rem',
                  transitionDelay: `${i * 0.1}s`,
                }}
              >
                {/* Number */}
                <div
                  style={{
                    flexShrink: 0,
                    width: '4rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      background: '#0a0a0a',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      letterSpacing: '0.05em',
                      flexShrink: 0,
                    }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Content */}
                <div style={{ paddingTop: '0.5rem' }}>
                  <h3
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      marginBottom: '0.6rem',
                      color: '#0a0a0a',
                    }}
                  >
                    {step.title}
                  </h3>
                  <p style={{ color: '#555550', lineHeight: 1.7, fontSize: '0.9rem', maxWidth: '480px' }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
