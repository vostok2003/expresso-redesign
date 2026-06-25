import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'
import { Target, CalendarCheck, Repeat2, TrendingUp, Zap } from 'lucide-react'

// The five milestones along the journey path
const MILESTONES = [
  { id: 0, icon: Target,       label: 'Better Focus',        sub: 'Clarity on demand'     },
  { id: 1, icon: CalendarCheck,label: 'Daily Accountability', sub: 'Stay on track'         },
  { id: 2, icon: Repeat2,      label: 'Build Routine',        sub: 'Habit by habit'        },
  { id: 3, icon: TrendingUp,   label: 'Consistency',          sub: 'Progress compounds'    },
  { id: 4, icon: Zap,          label: 'Productivity',         sub: 'Flow state daily'      },
]

// SVG viewport
const W = 480
const H = 560

// The curved spine path — one elegant S-curve from top to bottom
// Nodes are placed AT these (cx, cy) points
const NODES = [
  { cx: 240, cy:  64 },  // 0 — top centre
  { cx: 340, cy: 168 },  // 1 — right
  { cx: 160, cy: 280 },  // 2 — left
  { cx: 340, cy: 392 },  // 3 — right
  { cx: 240, cy: 500 },  // 4 — bottom centre
]

// Smooth cubic bezier through all five points (simplified)
const PATH_D = `
  M ${NODES[0].cx} ${NODES[0].cy}
  C ${NODES[0].cx + 80} ${NODES[0].cy + 40},
    ${NODES[1].cx - 20} ${NODES[1].cy - 40},
    ${NODES[1].cx} ${NODES[1].cy}
  C ${NODES[1].cx + 20} ${NODES[1].cy + 40},
    ${NODES[2].cx + 100} ${NODES[2].cy - 60},
    ${NODES[2].cx} ${NODES[2].cy}
  C ${NODES[2].cx - 80} ${NODES[2].cy + 50},
    ${NODES[3].cx - 100} ${NODES[3].cy - 50},
    ${NODES[3].cx} ${NODES[3].cy}
  C ${NODES[3].cx + 20} ${NODES[3].cy + 40},
    ${NODES[4].cx + 60} ${NODES[4].cy - 60},
    ${NODES[4].cx} ${NODES[4].cy}
`

// Label position: left or right of node
const LABEL_SIDE = ['right', 'right', 'left', 'right', 'left']

export default function FocusJourney() {
  const pathCtrl = useAnimation()

  useEffect(() => {
    pathCtrl.start({
      pathLength: 1, opacity: 1,
      transition: { pathLength: { duration: 2.2, ease: 'easeInOut', delay: 0.5 }, opacity: { duration: 0.01 } },
    })
  }, [pathCtrl])

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
      aria-label="ADHD coaching journey: from distraction to productivity"
      role="img"
    >
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible', maxWidth: '100%' }}
      >
        <defs>
          {/* Glow filter for nodes */}
          <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Soft drop shadow for labels */}
          <filter id="label-shadow" x="-10%" y="-30%" width="120%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.06)" />
          </filter>
        </defs>

        {/* ── The path — drawn on mount ── */}
        <motion.path
          d={PATH_D}
          stroke="url(#pathGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 10"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={pathCtrl}
        />

        {/* Path gradient def */}
        <defs>
          <linearGradient id="pathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#8F3BB8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C56EFF" stopOpacity="0.20" />
          </linearGradient>
        </defs>

        {/* ── Nodes + labels ── */}
        {NODES.map((n, i) => {
          const M = MILESTONES[i]
          const Icon = M.icon
          const side = LABEL_SIDE[i]
          const labelX = side === 'right' ? n.cx + 34 : n.cx - 34
          const labelAnchor = side === 'right' ? 'start' : 'end'
          const nodeDelay = 0.6 + i * 0.22

          return (
            <g key={M.id}>
              {/* Outer glow ring — pulses every 3s */}
              <motion.circle
                cx={n.cx} cy={n.cy} r={22}
                fill="rgba(143,59,184,0.06)"
                stroke="rgba(143,59,184,0.12)"
                strokeWidth="1"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 240, damping: 18, delay: nodeDelay + 0.15 }}
              />
              {/* Pulse ring */}
              <motion.circle
                cx={n.cx} cy={n.cy} r={22}
                fill="none"
                stroke="rgba(143,59,184,0.18)"
                strokeWidth="1.5"
                animate={{ scale: [1, 1.55, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
              />

              {/* Node circle */}
              <motion.circle
                cx={n.cx} cy={n.cy} r={18}
                fill="#FFFFFF"
                stroke="#8F3BB8"
                strokeWidth="1.5"
                filter="url(#node-glow)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: nodeDelay }}
              />

              {/* Icon inside node — via foreignObject */}
              <motion.foreignObject
                x={n.cx - 10} y={n.cy - 10} width={20} height={20}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: nodeDelay + 0.2 }}
              >
                <div
                  style={{
                    width: '20px', height: '20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#8F3BB8',
                  }}
                >
                  <Icon size={12} strokeWidth={2} />
                </div>
              </motion.foreignObject>

              {/* Label pill */}
              <motion.foreignObject
                x={side === 'right' ? n.cx + 30 : n.cx - 180}
                y={n.cy - 26}
                width={150}
                height={52}
                initial={{ opacity: 0, x: side === 'right' ? -8 : 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: nodeDelay + 0.3 }}
              >
                <div
                  style={{
                    padding: '8px 14px',
                    background: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid #ECE7F7',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.05)',
                    display: 'inline-flex',
                    flexDirection: 'column',
                    gap: '2px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#111827', lineHeight: 1.2 }}>
                    {M.label}
                  </span>
                  <span style={{ fontSize: '10.5px', fontWeight: 400, color: '#9CA3AF', lineHeight: 1.2 }}>
                    {M.sub}
                  </span>
                </div>
              </motion.foreignObject>
            </g>
          )
        })}

        {/* ── Start label — "Where you are" ── */}
        <motion.text
          x={NODES[0].cx}
          y={NODES[0].cy - 36}
          textAnchor="middle"
          fill="#9CA3AF"
          fontSize="11"
          fontWeight="500"
          letterSpacing="0.06em"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          WHERE YOU ARE
        </motion.text>

        {/* ── End label — "Where you're going" ── */}
        <motion.text
          x={NODES[4].cx}
          y={NODES[4].cy + 28}
          textAnchor="middle"
          fill="#8F3BB8"
          fontSize="11"
          fontWeight="600"
          letterSpacing="0.06em"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          YOUR SUPERPOWER
        </motion.text>
      </svg>
    </div>
  )
}
