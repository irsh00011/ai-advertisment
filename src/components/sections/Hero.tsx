'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = canvas.width = window.innerWidth
    let h = canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; r: number; o: number }[] = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        o: Math.random() * 0.15 + 0.05,
      })
    }

    let animId: number
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(10,10,10,${p.o})`
        ctx.fill()
      })
      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#ffffff',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Thin horizontal lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(0,0,0,0.03) 80px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          padding: '0 1.5rem',
          maxWidth: '1000px',
        }}
      >
        {/* Tag */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: '1px solid #0a0a0a',
            padding: '0.35rem 1rem',
            marginBottom: '2.5rem',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            fontWeight: '600',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              background: '#0a0a0a',
              borderRadius: '50%',
              display: 'inline-block',
            }}
          />
          AI-POWERED ADVERTISING
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 'clamp(4rem, 12vw, 10rem)',
            lineHeight: 0.9,
            letterSpacing: '0.02em',
            color: '#0a0a0a',
            marginBottom: '1.5rem',
          }}
        >
          MAKE YOUR<br />
          BRAND<br />
          <span
            style={{
              WebkitTextStroke: '2px #0a0a0a',
              color: 'transparent',
            }}
          >
            IMPOSSIBLE
          </span>
          <br />
          TO IGNORE
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: '#555550',
            maxWidth: '480px',
            margin: '0 auto 3rem',
            lineHeight: 1.7,
            fontWeight: '300',
          }}
        >
          We craft AI-powered video ads, reels, and campaigns that stop the scroll and drive real results.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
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
              transition: 'transform 0.2s, background 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            START A PROJECT
          </a>
          <a
            href="#portfolio"
            style={{
              border: '1px solid #0a0a0a',
              color: '#0a0a0a',
              padding: '1rem 2.5rem',
              fontSize: '0.85rem',
              fontWeight: '700',
              letterSpacing: '0.1em',
              textDecoration: 'none',
              transition: 'transform 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            VIEW WORK
          </a>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: '3rem',
            justifyContent: 'center',
            marginTop: '5rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            { num: '50+', label: 'Brands Served' },
            { num: '200+', label: 'Ads Created' },
            { num: '10M+', label: 'Views Generated' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  fontSize: '2.5rem',
                  letterSpacing: '0.04em',
                  color: '#0a0a0a',
                }}
              >
                {s.num}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#888882', letterSpacing: '0.1em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: 0.4,
        }}
      >
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em' }}>SCROLL</div>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: '#0a0a0a',
            animation: 'pulse 2s ease-in-out infinite',
          }}
        />
      </div>
    </section>
  )
}
