'use client'
import { useEffect, useState } from 'react'

export default function Loader() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 400)
          return 100
        }
        return p + 2
      })
    }, 20)
    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <div
      className="loader"
      style={{
        transition: 'opacity 0.4s ease',
        opacity: progress >= 100 ? 0 : 1,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {/* Logo text */}
        <div
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: '4rem',
            color: '#ffffff',
            letterSpacing: '0.1em',
            marginBottom: '2rem',
          }}
        >
          AI ADS
        </div>
        {/* Progress bar */}
        <div
          style={{
            width: '200px',
            height: '1px',
            background: 'rgba(255,255,255,0.2)',
            margin: '0 auto',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              background: '#ffffff',
              width: `${progress}%`,
              transition: 'width 0.05s linear',
            }}
          />
        </div>
        <div
          style={{
            color: 'rgba(255,255,255,0.4)',
            fontSize: '0.75rem',
            marginTop: '1rem',
            fontFamily: 'DM Sans, sans-serif',
            letterSpacing: '0.2em',
          }}
        >
          {progress}%
        </div>
      </div>
    </div>
  )
}
