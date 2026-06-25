import { motion } from 'framer-motion'

const positionClasses = {
  'top-left':     'top-[6%]  left-[-8%]',
  'top-right':    'top-[8%]  right-[-6%]',
  'bottom-left':  'bottom-[12%] left-[-10%]',
  'bottom-right': 'bottom-[8%]  right-[-8%]',
}

const FloatingCard = ({ icon, label, color, border, delay = 0, position }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.6 + delay }}
      className={`absolute z-20 ${positionClasses[position]}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3.5 + delay * 0.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay * 0.3,
        }}
        className={`
          flex items-center gap-2.5 px-4 py-3
          rounded-2xl backdrop-blur-xl
          bg-gradient-to-br ${color}
          border ${border}
          shadow-[0_8px_32px_rgba(0,0,0,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
          bg-white/75
          min-w-[152px]
        `}
        style={{
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <span className="text-lg leading-none" role="img" aria-hidden="true">
          {icon}
        </span>
        <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">
          {label}
        </span>
        {/* Check mark */}
        <span className="ml-auto">
          <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l3.5 3.5L13 5" />
          </svg>
        </span>
      </motion.div>
    </motion.div>
  )
}

export default FloatingCard
