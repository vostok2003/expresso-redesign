import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home',         href: '#'             },
  { label: 'How It Works', href: '#how-it-works'  },
  { label: 'Our Story',    href: '#our-story'    },
  { label: 'Results',      href: '#results'      },
  { label: 'FAQs',         href: '#faqs'         },
]

// Centered underline-grow-from-center hover
const NavLink = ({ label, href }) => (
  <a
    href={href}
    className="relative group flex flex-col items-center"
    style={{ textDecoration: 'none' }}
  >
    <span
      style={{
        fontSize: '14px',
        fontWeight: 500,
        color: '#6B7280',
        letterSpacing: '-0.01em',
        transition: 'color 300ms ease, transform 300ms ease',
        display: 'inline-block',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = '#8F3BB8'
        e.currentTarget.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = '#6B7280'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {label}
    </span>
    {/* Underline grows from center */}
    <span
      style={{
        position: 'absolute',
        bottom: '-3px',
        left: '50%',
        transform: 'translateX(-50%)',
        height: '1.5px',
        width: '0%',
        background: '#8F3BB8',
        borderRadius: '2px',
        transition: 'width 300ms ease',
      }}
      className="group-hover:!w-full"
    />
  </a>
)

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 navbar-outer"
      style={{ paddingTop: '20px', paddingLeft: 'clamp(16px, 5vw, 72px)', paddingRight: 'clamp(16px, 5vw, 72px)' }}
    >
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: '1380px',
          margin: '0 auto',
          height: '76px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          borderRadius: '20px',
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(143,59,184,0.06)',
          boxShadow: '0 10px 40px rgba(15,23,42,0.05)',
        }}
      >
        {/* Logo */}
        <a
          href="#"
          aria-label="Expresso Coaching"
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
        >
          <div style={{
            width: '34px', height: '34px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #8F3BB8 0%, #C56EFF 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(143,59,184,0.22)',
          }}>
            <span style={{ color: '#fff', fontWeight: 800, fontSize: '14px', letterSpacing: '-0.04em' }}>E</span>
          </div>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#111827', letterSpacing: '-0.022em' }}>
            Expresso<span style={{ color: '#8F3BB8' }}>.</span>
          </span>
        </a>

        {/* Centered nav links */}
        <nav className="hidden lg:flex items-center" style={{ gap: '36px' }} aria-label="Main navigation">
          {NAV_LINKS.map((l) => <NavLink key={l.label} {...l} />)}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex">
          <motion.a
            href="#discovery"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              height: '42px', padding: '0 20px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #8F3BB8 0%, #A855F7 100%)',
              color: '#fff', fontSize: '13.5px', fontWeight: 600,
              letterSpacing: '-0.01em', textDecoration: 'none',
              boxShadow: '0 4px 18px rgba(143,59,184,0.20)',
            }}
            whileHover={{ scale: 1.03, boxShadow: '0 6px 24px rgba(143,59,184,0.30)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 24 }}
          >
            Book Free Discovery Call
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1.5 6h9M6 1.5L10.5 6 6 10.5" />
            </svg>
          </motion.a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', padding: '4px' }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{
              maxWidth: '1380px', margin: '8px auto 0',
              borderRadius: '16px', overflow: 'hidden',
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(20px)',
              border: '1px solid #ECE7F7',
              boxShadow: '0 8px 32px rgba(15,23,42,0.08)',
            }}
          >
            <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={l.href}
                  style={{ padding: '10px 12px', borderRadius: '10px', fontSize: '14px', fontWeight: 500, color: '#374151', textDecoration: 'none', transition: 'background 200ms' }}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a href="#discovery"
                style={{ marginTop: '8px', textAlign: 'center', padding: '13px', borderRadius: '12px', background: 'linear-gradient(135deg, #8F3BB8 0%, #A855F7 100%)', color: '#fff', fontSize: '14px', fontWeight: 600, textDecoration: 'none', boxShadow: '0 4px 16px rgba(143,59,184,0.20)' }}
                onClick={() => setOpen(false)}
              >
                Book Free Discovery Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Navbar
