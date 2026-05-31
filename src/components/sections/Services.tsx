'use client'
import { useEffect, useRef } from 'react'

const services = [
  {
    number: '01',
    title: 'AI Video Ads',
    desc: 'High-converting video advertisements crafted with AI — from concept to final cut in record time.',
    tags: ['YouTube', 'Instagram', 'Facebook'],
  },
  {
    number: '02',
    title: 'Reels & Shorts',
    desc: 'Thumb-stopping short-form content designed to go viral and grow your brand organically.',
    tags: ['Instagram Reels', 'YouTube Shorts', 'TikTok'],
  },
  {
    number: '03',
    title: 'Brand Campaigns',
    desc: 'End-to-end digital campaigns with AI-powered targeting, creatives, and performance analytics.',
    tags: ['Strategy', 'Creatives', 'Analytics'],
  },
  {
    number: '04',
    title: 'Social Content',
    desc: 'Consistent, on-brand social media content that builds community and drives engagement every day.',
    tags: ['Posts', 'Stories', 'Carousels'],
  },
  {
    number: '05',
    title: 'Product Showcases',
    desc: 'Cinematic product videos that highlight features, build desire, and convert browsers into buyers.',
    tags: ['E-commerce', 'D2C', 'Launch'],
  },
  {
    number: '06',
    title: 'AI Voiceovers',
    desc: 'Professional AI-generated voiceovers in multiple languages, matched perfectly to your brand tone.',
    tags: ['Tamil', 'Hindi', 'English'],
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    const els = sectionRef.current?.querySelectorAll('.reveal')
    els?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        background: '#f5f5f3',
        padding: '7rem 2rem',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '5rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                fontWeight: '600',
                marginBottom: '1rem',
                opacity: 0.5,
              }}
            >
              WHAT WE DO
            </div>
            <h2
              style={{
                fontFamily: 'Bebas Neue, sans-serif',
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                lineHeight: 0.9,
                color: '#0a0a0a',
              }}
            >
              OUR<br />SERVICES
            </h2>
          </div>
          <p
            style={{
              maxWidth: '300px',
              color: '#555550',
              lineHeight: 1.7,
              fontSize: '0.95rem',
            }}
          >
            Everything your brand needs to dominate the digital space — all under one roof.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1px',
            background: '#e0dedd',
            border: '1px solid #e0dedd',
          }}
        >
          {services.map((s, i) => (
            <div
              key={s.number}
              className="reveal"
              style={{
                background: '#f5f5f3',
                padding: '2.5rem',
                transition: 'background 0.3s',
                transitionDelay: `${i * 0.05}s`,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#ffffff')}
              onMouseLeave={e => (e.currentTarget.style.background = '#f5f5f3')}
            >
              <div
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: '3.5rem',
                  color: '#0a0a0a',
                  opacity: 0.08,
                  lineHeight: 1,
                  marginBottom: '1rem',
                }}
              >
                {s.number}
              </div>
              <h3
                style={{
                  fontSize: '1.15rem',
                  fontWeight: '700',
                  marginBottom: '0.75rem',
                  color: '#0a0a0a',
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  color: '#555550',
                  lineHeight: 1.7,
                  fontSize: '0.9rem',
                  marginBottom: '1.5rem',
                }}
              >
                {s.desc}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {s.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      border: '1px solid #e0dedd',
                      padding: '0.2rem 0.7rem',
                      fontSize: '0.7rem',
                      letterSpacing: '0.05em',
                      color: '#888882',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
