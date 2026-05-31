'use client'
import { useEffect, useRef, useState } from 'react'

// ─────────────────────────────────────────────
// ADD YOUR PORTFOLIO VIDEOS HERE
// For Google Drive: paste the share link — it will be auto-converted
// For Instagram Reels: paste the reel link
// For YouTube: paste the video link
// ─────────────────────────────────────────────
const projects = [
  {
    id: 1,
    title: 'Sample Ad — Fashion Brand',
    category: 'Video Ad',
    // Replace with your Google Drive share link, e.g.:
    // videoUrl: 'https://drive.google.com/file/d/YOUR_FILE_ID/view',
    videoUrl: '',
    thumbnail: '',
    description: 'High-converting fashion ad for Instagram & YouTube',
  },
  {
    id: 2,
    title: 'Product Launch Reel',
    category: 'Reels',
    videoUrl: '',
    thumbnail: '',
    description: 'Viral product launch reel — 500k+ views',
  },
  {
    id: 3,
    title: 'Restaurant Campaign',
    category: 'Brand Campaign',
    videoUrl: '',
    thumbnail: '',
    description: 'Full-funnel campaign for a restaurant chain',
  },
  {
    id: 4,
    title: 'E-commerce Product Video',
    category: 'Product Showcase',
    videoUrl: '',
    thumbnail: '',
    description: 'Cinematic product video driving 3x ROAS',
  },
  {
    id: 5,
    title: 'Coaching Brand Film',
    category: 'Brand Film',
    videoUrl: '',
    thumbnail: '',
    description: 'Brand story film for a coaching institute',
  },
  {
    id: 6,
    title: 'Social Media Package',
    category: 'Social Content',
    videoUrl: '',
    thumbnail: '',
    description: '30-day social media content package',
  },
]

function getDriveEmbedUrl(url: string): string {
  // Convert Google Drive share link to embed link
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/)
  if (match) {
    return `https://drive.google.com/file/d/${match[1]}/preview`
  }
  return url
}

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeVideo, setActiveVideo] = useState<string | null>(null)
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Video Ad', 'Reels', 'Brand Campaign', 'Product Showcase', 'Brand Film', 'Social Content']
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter)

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
      id="portfolio"
      ref={sectionRef}
      style={{ background: '#ffffff', padding: '7rem 2rem' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: '3rem' }}>
          <div
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              fontWeight: '600',
              marginBottom: '1rem',
              opacity: 0.5,
            }}
          >
            OUR WORK
          </div>
          <h2
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              lineHeight: 0.9,
              color: '#0a0a0a',
            }}
          >
            PORTFOLIO
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          className="reveal"
          style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '3rem',
          }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.4rem 1rem',
                fontSize: '0.75rem',
                fontWeight: '600',
                letterSpacing: '0.05em',
                border: '1px solid',
                borderColor: filter === cat ? '#0a0a0a' : '#e0dedd',
                background: filter === cat ? '#0a0a0a' : 'transparent',
                color: filter === cat ? '#ffffff' : '#888882',
                cursor: 'none',
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className="reveal"
              style={{
                background: '#f5f5f3',
                border: '1px solid #e0dedd',
                overflow: 'hidden',
                transitionDelay: `${i * 0.05}s`,
              }}
            >
              {/* Video area */}
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16/9',
                  background: '#0a0a0a',
                  cursor: project.videoUrl ? 'none' : 'default',
                  overflow: 'hidden',
                }}
                onClick={() => project.videoUrl && setActiveVideo(getDriveEmbedUrl(project.videoUrl))}
              >
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                      gap: '0.5rem',
                    }}
                  >
                    {project.videoUrl ? (
                      <>
                        <div
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            border: '2px solid rgba(255,255,255,0.6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                            <polygon points="5,3 19,12 5,21" />
                          </svg>
                        </div>
                        <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                          PLAY
                        </span>
                      </>
                    ) : (
                      <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                        VIDEO COMING SOON
                      </span>
                    )}
                  </div>
                )}

                {/* Category badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: '0.75rem',
                    left: '0.75rem',
                    background: 'rgba(255,255,255,0.95)',
                    padding: '0.2rem 0.6rem',
                    fontSize: '0.65rem',
                    fontWeight: '700',
                    letterSpacing: '0.08em',
                    color: '#0a0a0a',
                  }}
                >
                  {project.category}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '1.25rem' }}>
                <h3
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: '700',
                    marginBottom: '0.4rem',
                    color: '#0a0a0a',
                  }}
                >
                  {project.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#888882', lineHeight: 1.5 }}>
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal" style={{ textAlign: 'center', marginTop: '4rem' }}>
          <a
            href="https://wa.me/917418189588"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#0a0a0a',
              color: '#ffffff',
              padding: '1rem 2.5rem',
              fontSize: '0.85rem',
              fontWeight: '700',
              letterSpacing: '0.1em',
              textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            START YOUR PROJECT
          </a>
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
          onClick={() => setActiveVideo(null)}
        >
          <div
            style={{ width: '100%', maxWidth: '900px', position: 'relative' }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveVideo(null)}
              style={{
                position: 'absolute',
                top: '-2.5rem',
                right: '0',
                background: 'none',
                border: 'none',
                color: '#ffffff',
                fontSize: '1.5rem',
                cursor: 'none',
                letterSpacing: '0.1em',
                fontFamily: 'Bebas Neue, sans-serif',
              }}
            >
              CLOSE ✕
            </button>
            <div style={{ aspectRatio: '16/9', background: '#000' }}>
              <iframe
                src={activeVideo}
                style={{ width: '100%', height: '100%', border: 'none' }}
                allow="autoplay"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
