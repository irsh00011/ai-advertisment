export default function Marquee() {
  const items = [
    'VIDEO ADS', '✦', 'REELS', '✦', 'AI CONTENT', '✦',
    'BRAND FILMS', '✦', 'SOCIAL MEDIA', '✦', 'DIGITAL CAMPAIGNS', '✦',
    'VIDEO ADS', '✦', 'REELS', '✦', 'AI CONTENT', '✦',
    'BRAND FILMS', '✦', 'SOCIAL MEDIA', '✦', 'DIGITAL CAMPAIGNS', '✦',
  ]

  return (
    <div
      style={{
        background: '#0a0a0a',
        padding: '1rem 0',
        overflow: 'hidden',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div
        style={{
          display: 'flex',
          animation: 'marquee 25s linear infinite',
          whiteSpace: 'nowrap',
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'Bebas Neue, sans-serif',
              fontSize: '1.1rem',
              color: '#ffffff',
              letterSpacing: '0.15em',
              marginRight: '2rem',
              opacity: item === '✦' ? 0.4 : 1,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
