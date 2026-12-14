import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './Nav.css'

const LINKS = [
  { id: 'about', label: 'About', no: '01' },
  { id: 'work', label: 'Work', no: '02' },
  { id: 'skills', label: 'Toolkit', no: '03' },
  { id: 'record', label: 'Record', no: '04' },
  { id: 'collaborate', label: 'Contact', no: '05' },
]

export function Nav() {
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null)
    }
    window.addEventListener('scroll', top, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', top)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="nav" data-open={open}>
        <a className="nav-mark" href="#top" aria-label="Ayush Hirpara — back to top">
          <span className="nav-mark-ah">AH</span>
          <span className="caption nav-mark-sub">Portfolio · Vol. 01</span>
        </a>

        <nav aria-label="Primary" className="nav-links">
          <ul>
            {LINKS.map((l) => (
              <li key={l.id}>
                <motion.a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'location' : undefined}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                >
                  <span className="nav-no">{l.no}</span>
                  {l.label}
                  {active === l.id && (
                    <motion.span
                      className="nav-indicator"
                      layoutId="nav-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>

        <motion.button
          ref={toggleRef}
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          whileTap={{ scale: 0.92 }}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <motion.span className="nav-toggle-bar" animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
          <motion.span className="nav-toggle-bar" animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
        </motion.button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="nav-sheet"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile">
              <ul>
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={`#${l.id}`} onClick={() => setOpen(false)}>
                      <span className="caption">{l.no}</span>
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="caption nav-sheet-foot">Rajkot, Gujarat — Android &amp; Flutter</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
