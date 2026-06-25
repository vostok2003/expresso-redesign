import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../utils/animations'
import { trustStats } from '../../data/trust'

const Stars = ({ count }) => (
  <span style={{ display: 'inline-flex', gap: '2px' }} aria-label={`${count} stars`}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 1.2l1.75 3.55 3.92.57-2.84 2.77.67 3.9L8 10.1l-3.5 1.84.67-3.9L2.33 5.32l3.92-.57z" fill="#F59E0B" />
      </svg>
    ))}
  </span>
)

const TrustBadges = () => (
  <motion.div
    variants={staggerContainer} initial="hidden" animate="visible"
    style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
    role="list" aria-label="Trust indicators"
  >
    {trustStats.map((s) => (
      <motion.div
        key={s.id} variants={staggerItem} role="listitem"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '7px',
          padding: '7px 14px', borderRadius: '9999px',
          background: '#FFFFFF', border: '1px solid #ECE7F7',
          boxShadow: '0 1px 6px rgba(15,23,42,0.04)',
          cursor: 'default', userSelect: 'none',
          transition: 'transform 200ms ease',
        }}
        whileHover={{ y: -1 }}
      >
        {s.type === 'trustpilot' ? (
          <>
            <Stars count={s.stars} />
            <span style={{ width: '1px', height: '11px', background: '#ECE7F7', flexShrink: 0 }} aria-hidden="true" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#111827' }}>{s.rating}</span>
            <span style={{ fontSize: '11px', fontWeight: 400, color: '#6B7280' }}>{s.label}</span>
          </>
        ) : (
          <>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#8F3BB8', letterSpacing: '-0.01em' }}>{s.value}</span>
            <span style={{ fontSize: '11px', fontWeight: 400, color: '#6B7280' }}>{s.label}</span>
          </>
        )}
      </motion.div>
    ))}
  </motion.div>
)

export default TrustBadges
