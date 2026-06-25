import { motion } from 'framer-motion'
import { heroData } from '../../data/hero'
import CTAButtons from './CTAButtons'
import TrustBadges from './TrustBadges'

// Gradient accent — ADHD · Superpower · 4 Mins only
const A = ({ children }) => (
  <span style={{
    background: 'linear-gradient(135deg, #8F3BB8 0%, #C56EFF 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  }}>
    {children}
  </span>
)

const HeroContent = () => {
  const h = heroData.heading
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', paddingRight: '8px' }}>

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      >
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 16px', borderRadius: '9999px',
          background: '#F5EEFF', border: '1px solid #ECE7F7',
          fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em',
          textTransform: 'uppercase', color: '#8F3BB8', userSelect: 'none',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#8F3BB8', opacity: 0.8 }} />
          {heroData.badge}
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
        style={{
          fontSize: 'clamp(44px, 4.8vw, 72px)',
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: '-0.025em',
          color: '#111827',
          margin: 0,
        }}
      >
        <span style={{ display: 'block' }}>
          {h.line1}<A>{h.accent1}</A>{h.line1end}
        </span>
        <span style={{ display: 'block', marginTop: '0.04em' }}>{h.line2}</span>
        <span style={{ display: 'block', marginTop: '0.04em' }}><A>{h.accent2}</A></span>
        <span style={{ display: 'block', marginTop: '0.04em' }}>
          {h.line3}<A>{h.accent3}</A>{h.line3end}
        </span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
        style={{
          fontSize: '20px', lineHeight: 1.9,
          color: '#6B7280', fontWeight: 400,
          maxWidth: '580px', margin: 0,
        }}
      >
        {heroData.subheading}
      </motion.p>

      {/* CTAs */}
      <CTAButtons />

      {/* Hairline */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.58 }}
        style={{
          height: '1px', width: '40px',
          background: 'linear-gradient(90deg, #ECE7F7 0%, transparent 100%)',
          transformOrigin: 'left',
        }}
        aria-hidden="true"
      />

      {/* Trust */}
      <TrustBadges />
    </div>
  )
}

export default HeroContent
