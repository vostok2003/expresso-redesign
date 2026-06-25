import { motion } from 'framer-motion'
import founderImg from '../../assets/images/founder/image.png'

const Star = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 1.2l1.75 3.55 3.92.57-2.84 2.77.67 3.9L8 10.1l-3.5 1.84.67-3.9L2.33 5.32l3.92-.57z" fill="#F59E0B" />
  </svg>
)

const cardStyle = {
  width: '100%',
  maxWidth: '400px',
  background: '#ffffff',
  borderRadius: '24px',
  border: '1px solid #F0EBF8',
  boxShadow: '0 2px 4px rgba(15,23,42,0.04), 0 12px 40px rgba(15,23,42,0.07)',
  overflow: 'hidden',
}

const imageWrapStyle = {
  width: '100%',
  aspectRatio: '4 / 5',
  overflow: 'hidden',
  background: '#F8F5FF',
  position: 'relative',
}

const imgStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'top center',
  display: 'block',
}

const fadeStyle = {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '18%',
  background: 'linear-gradient(to top, rgba(255,255,255,0.65) 0%, transparent 100%)',
  pointerEvents: 'none',
}

const footerStyle = {
  padding: '24px 28px 26px',
  borderTop: '1px solid #F4F0FB',
  background: '#ffffff',
}

const nameStyle = {
  fontSize: '17px',
  fontWeight: 700,
  color: '#111827',
  letterSpacing: '-0.015em',
  lineHeight: 1.25,
  margin: 0,
}

const credRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginTop: '6px',
  flexWrap: 'wrap',
}

const dotStyle = {
  width: '3px',
  height: '3px',
  borderRadius: '50%',
  background: '#D1D5DB',
  flexShrink: 0,
}

const ruleStyle = {
  height: '1px',
  background: '#F4F0FB',
  marginBottom: '16px',
}

const trustRowStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: '18px',
}

const ctaStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '46px',
  borderRadius: '12px',
  background: 'linear-gradient(135deg, #7C3AED 0%, #9333EA 100%)',
  color: '#ffffff',
  fontSize: '14px',
  fontWeight: 600,
  letterSpacing: '-0.005em',
  textDecoration: 'none',
  boxShadow: '0 4px 18px rgba(124,58,237,0.18)',
  gap: '8px',
  cursor: 'pointer',
}

const FounderCard = () => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.80, ease: [0.22, 1, 0.36, 1], delay: 0.20 }}
    style={cardStyle}
    role="figure"
    aria-label="Expresso Coaching founder profile"
  >
    <div style={imageWrapStyle}>
      <img
        src={founderImg}
        alt="Expresso Coaching founder, ADHD specialist"
        style={imgStyle}
        loading="eager"
        decoding="async"
      />
      <div aria-hidden="true" style={fadeStyle} />
    </div>

    <div style={footerStyle}>
      <div style={{ marginBottom: '16px' }}>
        <p style={nameStyle}>Head Coach, Expresso</p>
        <div style={credRowStyle}>
          <span style={{ fontSize: '13px', fontWeight: 500, color: '#7C3AED' }}>ADHD Specialist</span>
          <span aria-hidden="true" style={dotStyle} />
          <span style={{ fontSize: '13px', fontWeight: 400, color: '#6B7280' }}>14+ Years Experience</span>
        </div>
      </div>

      <div aria-hidden="true" style={ruleStyle} />

      <div style={trustRowStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} aria-label="5 out of 5 stars">
            <Star /><Star /><Star /><Star /><Star />
          </div>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#111827', letterSpacing: '-0.01em' }}>4.9</span>
          <span style={{ fontSize: '12px', color: '#9CA3AF', fontWeight: 400 }}>/5</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="3" fill="#00B67A" />
            <path d="M12 17.27l-4.18 2.73 1.07-4.72L5 12.14l4.86-.42L12 7.2l2.14 4.52 4.86.42-3.89 3.14 1.07 4.72z" fill="#fff" />
          </svg>
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#6B7280', letterSpacing: '0.04em' }}>Trustpilot</span>
        </div>
      </div>

      <motion.a
        href="#discovery"
        style={ctaStyle}
        whileHover={{ scale: 1.025, boxShadow: '0 6px 24px rgba(124,58,237,0.28)' }}
        whileTap={{ scale: 0.975 }}
        transition={{ type: 'spring', stiffness: 340, damping: 24 }}
      >
        Book Free Discovery Call
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 7h10M7.5 2.5L12 7l-4.5 4.5" />
        </svg>
      </motion.a>
    </div>
  </motion.div>
)

export default FounderCard
