import { motion } from 'framer-motion'

const ScrollIndicator = () => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    transition={{ delay: 2.2, duration: 1.0 }}
    aria-hidden="true"
    style={{
      position: 'absolute', bottom: '32px',
      left: '50%', transform: 'translateX(-50%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: '8px', userSelect: 'none', zIndex: 20,
    }}
  >
    <span style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#D1D5DB' }}>
      Scroll
    </span>
    <div style={{
      width: '20px', height: '32px', borderRadius: '10px',
      border: '1.5px solid #ECE7F7',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      padding: '4px',
    }}>
      <motion.div
        style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#C56EFF' }}
        animate={{ y: [0, 11, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  </motion.div>
)

export default ScrollIndicator
