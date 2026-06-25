import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { heroData } from '../../data/hero'

const CTAButtons = () => (
  <motion.div
    style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}
    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.34 }}
  >
    {/* Primary */}
    <motion.a
      href="#discovery"
      className="group"
      style={{
        position: 'relative', overflow: 'hidden',
        display: 'inline-flex', alignItems: 'center', gap: '12px',
        height: '60px', padding: '0 32px', borderRadius: '18px',
        background: 'linear-gradient(135deg, #8F3BB8 0%, #A855F7 100%)',
        color: '#fff', fontSize: '15px', fontWeight: 600,
        letterSpacing: '-0.01em', textDecoration: 'none',
        boxShadow: '0 20px 45px rgba(143,59,184,0.18), 0 2px 8px rgba(143,59,184,0.12)',
        userSelect: 'none', whiteSpace: 'nowrap',
      }}
      whileHover={{ scale: 1.03, boxShadow: '0 24px 52px rgba(143,59,184,0.26), 0 4px 12px rgba(143,59,184,0.14)' }}
      whileTap={{ scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 340, damping: 24 }}
    >
      {/* Shimmer */}
      <span style={{
        position: 'absolute', inset: 0, opacity: 0,
        background: 'linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)',
        transition: 'opacity 600ms',
      }}
        className="group-hover:!opacity-100"
        aria-hidden="true"
      />
      <span style={{ position: 'relative', zIndex: 1 }}>{heroData.primaryCTA}</span>
      <motion.span
        style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center' }}
        initial={{ x: 0 }}
        whileHover={{ x: 6 }}
        transition={{ type: 'spring', stiffness: 340, damping: 24 }}
      >
        <ArrowRight size={17} strokeWidth={2.5} />
      </motion.span>
    </motion.a>

    {/* Secondary */}
    <motion.a
      href="#how-it-works"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '10px',
        height: '60px', padding: '0 24px', borderRadius: '18px',
        background: '#FFFFFF', border: '1px solid #ECE7F7',
        color: '#374151', fontSize: '14px', fontWeight: 500,
        letterSpacing: '-0.008em', textDecoration: 'none',
        userSelect: 'none', whiteSpace: 'nowrap',
        transition: 'all 300ms ease',
      }}
      whileHover={{ background: '#FAF7FF', borderColor: '#C56EFF', color: '#8F3BB8' }}
      whileTap={{ scale: 0.975 }}
      transition={{ duration: 0.2 }}
    >
      <span style={{
        width: '28px', height: '28px', borderRadius: '8px',
        background: '#F5EEFF', border: '1px solid #ECE7F7',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Play size={11} fill="#8F3BB8" strokeWidth={0} style={{ marginLeft: '1px' }} />
      </span>
      {heroData.secondaryCTA}
    </motion.a>
  </motion.div>
)

export default CTAButtons
