// Background: gradient base + single 600px radial glow top-right (8% opacity)
// + 4% SVG arcs + 1% noise. Nothing dominant.
const BackgroundGlow = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none noise" aria-hidden="true">

    {/* Gradient base */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, #FCFBFF 0%, #FAF7FF 60%, #FFFFFF 100%)',
    }} />

    {/* Top-right radial glow — 600px, 8% */}
    <div style={{
      position: 'absolute',
      top: '-120px', right: '-120px',
      width: '600px', height: '600px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(143,59,184,0.08) 0%, transparent 70%)',
      filter: 'blur(40px)',
    }} />

    {/* SVG arcs — 4% opacity */}
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path d="M -80 500 C 220 160 660 500 1000 240 S 1360 -30 1620 180"
        fill="none" stroke="rgba(143,59,184,0.04)" strokeWidth="1.2" />
      <path d="M -60 820 C 250 560 700 740 1040 480 S 1390 160 1660 400"
        fill="none" stroke="rgba(197,110,255,0.035)" strokeWidth="1" />
      <path d="M 300 0 C 440 300 210 560 490 830"
        fill="none" stroke="rgba(143,59,184,0.03)" strokeWidth="0.8" />
      <path d="M 1120 0 C 1020 240 1200 510 1020 800"
        fill="none" stroke="rgba(197,110,255,0.03)" strokeWidth="0.8" />
    </svg>

  </div>
)

export default BackgroundGlow
