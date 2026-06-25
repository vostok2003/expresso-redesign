import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../utils/animations'
import { trustBadges } from '../../data/trust'

const TrustSection = () => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap items-center gap-3 pt-2"
    >
      {trustBadges.map((badge) => (
        <motion.div
          key={badge.id}
          variants={staggerItem}
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-purple-100/70 shadow-[0_2px_12px_rgba(122,40,255,0.07)] hover:shadow-[0_4px_20px_rgba(122,40,255,0.12)] transition-all duration-300 hover:-translate-y-0.5 group cursor-default"
        >
          {badge.stars ? (
            // Trustpilot badge
            <>
              <div className="flex gap-0.5">
                {Array.from({ length: badge.stars }).map((_, i) => (
                  <svg key={i} className="w-3 h-3 text-emerald-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs font-bold text-gray-800">{badge.rating}</span>
              <span className="text-xs text-gray-500 font-medium">{badge.label}</span>
            </>
          ) : (
            // Stats badge
            <>
              <span className="text-sm leading-none" role="img" aria-hidden="true">
                {badge.icon}
              </span>
              <span className="text-xs font-bold text-violet-700">{badge.value}</span>
              <span className="text-xs text-gray-500 font-medium">{badge.label}</span>
            </>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}

export default TrustSection
