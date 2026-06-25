// Shared Framer Motion variants

export const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: d },
  }),
}

export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: (d = 0) => ({
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut', delay: d },
  }),
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

export const staggerItem = {
  hidden:  { opacity: 0, y: 14 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

// Path draw-on
export const drawPath = {
  hidden:  { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1, opacity: 1,
    transition: { pathLength: { duration: 2, ease: 'easeInOut', delay: 0.4 }, opacity: { duration: 0.3 } },
  },
}

// Node pop-in (used sequentially)
export const nodePop = (d = 0) => ({
  initial:    { scale: 0, opacity: 0 },
  animate:    { scale: 1, opacity: 1 },
  transition: { type: 'spring', stiffness: 260, damping: 20, delay: d },
})

// Label slide-in
export const labelSlide = (d = 0) => ({
  initial:    { opacity: 0, x: -10 },
  animate:    { opacity: 1, x: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: d },
})
