import { useEffect, useRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import { contact } from '../data/profile'

type Props = { onClose: () => void }

const LINKS = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { label: 'LinkedIn', value: contact.linkedinLabel, href: contact.linkedin, external: true },
  { label: 'GitHub', value: contact.githubLabel, href: contact.github, external: true },
]

const EASE_OUT = [0.22, 1, 0.36, 1] as const

const fade: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.28 + i * 0.06, duration: 0.5, ease: EASE_OUT } }),
  exit: { opacity: 0, transition: { duration: 0.15 } },
}

export function ContactOverlay({ onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      // Keep focus inside the dialog.
      const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  const projectHref = `mailto:${contact.email}?subject=${encodeURIComponent(contact.projectSubject)}`

  return (
    <div className="contact-layer">
      <motion.div
        className="contact-backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        layoutId="collab-surface"
        className="contact-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        style={{ borderRadius: 28 }}
        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
      >
        <motion.button
          ref={closeRef}
          className="contact-close"
          onClick={onClose}
          variants={fade}
          custom={0}
          initial="hidden"
          animate="show"
          exit="exit"
          whileHover={{ rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <span className="sr-only">Close contact details</span>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </motion.button>

        <motion.p className="caption contact-kicker" variants={fade} custom={0} initial="hidden" animate="show" exit="exit">
          Open to Android development internships &amp; collaborations
        </motion.p>
        <motion.h2 id="contact-title" className="contact-title" variants={fade} custom={1} initial="hidden" animate="show" exit="exit">
          Let’s <em className="serif">collaborate.</em>
        </motion.h2>

        <ul className="contact-links">
          {LINKS.map((l, i) => (
            <motion.li key={l.label} variants={fade} custom={i + 2} initial="hidden" animate="show" exit="exit">
              <motion.a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="caption">{l.label}</span>
                <span className="contact-value">{l.value}</span>
                <span className="contact-arrow" aria-hidden="true">
                  ↗
                </span>
              </motion.a>
            </motion.li>
          ))}
        </ul>

        <motion.div variants={fade} custom={5} initial="hidden" animate="show" exit="exit">
          <motion.a
            className="contact-cta"
            href={projectHref}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          >
            Start a Project <span aria-hidden="true">→</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  )
}
