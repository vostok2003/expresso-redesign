import { motion } from 'framer-motion'
import HeroContent from './HeroContent'
import HeroVisual from './HeroVisual'
import ScrollIndicator from './ScrollIndicator'
import BackgroundGlow from '../../assets/gradients/BackgroundGlow'

const Hero = () => (
  <section
    id="hero"
    style={{ position: 'relative', overflow: 'hidden', background: '#FCFBFF' }}
    aria-label="Hero"
  >
    <BackgroundGlow />

    {/* Breathing glow behind right column */}
    <motion.div
      aria-hidden="true"
      style={{
        position: 'absolute', top: '-5%', right: '-8%',
        width: '52%', height: '75%', pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 60% 30%, rgba(143,59,184,0.07) 0%, transparent 65%)',
        filter: 'blur(80px)',
      }}
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    />

    <div style={{ position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1380px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 72px)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '48fr 52fr',
          gap: '80px',
          alignItems: 'center',
          minHeight: 'calc(100vh - 120px)',
          paddingTop: 'clamp(80px, 10vh, 120px)',
          paddingBottom: '80px',
        }}
          className="hero-grid"
        >
          <HeroContent />
          <HeroVisual />
        </div>
      </div>
    </div>

    <ScrollIndicator />
  </section>
)

export default Hero
