import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { gsap, MQ, ScrollTrigger, useGSAP } from '../lib/gsap'
import { isLowPowerDevice, useMediaQuery } from '../hooks/useMotionPrefs'
import { ChapterHeader } from './ChapterHeader'
import { ContactOverlay } from './ContactOverlay'
import { HandIllustration } from './HandIllustration'
import { HAND_GRIP_POINTS } from './handGeometry'
import './Collaborate.css'

type Layout = {
  vw: number
  vh: number
  btn: { x: number; y: number; w: number; h: number }
  hand: { x: number; y: number; rot: number; scale: number }
}

// Two compositions sharing one coordinate system with the HTML button.
const WIDE: Layout = {
  vw: 1000,
  vh: 560,
  btn: { x: 470, y: 150, w: 420, h: 116 },
  hand: { x: 250, y: 420, rot: 8, scale: 1.65 },
}
const TALL: Layout = {
  vw: 600,
  vh: 780,
  btn: { x: 70, y: 110, w: 460, h: 128 },
  hand: { x: 190, y: 580, rot: -6, scale: 1.75 },
}

/** Attachment points on the pill's lower-left curve: angle on the end cap, or a fraction along the bottom edge. */
const ANCHORS: Array<{ cap: number } | { bottom: number }> = [
  { cap: 172 },
  { cap: 146 },
  { cap: 118 },
  { bottom: 0.02 },
  { bottom: 0.14 },
]
/** Per-string irregularity: perpendicular offsets of the two control points, sway phase and speed. */
const WOBBLE = [
  [7, -4, 0.0, 0.9],
  [-5, 6, 1.7, 1.1],
  [4, 9, 3.1, 0.8],
  [-8, -3, 4.4, 1.25],
  [6, -7, 5.6, 1.0],
]

const GLOSS = 'inset 0 1.5px 0 rgba(255,255,255,0.28), inset 0 -3px 8px rgba(0,0,0,0.7)'
const SHADOW_REST = `${GLOSS}, 0 6px 14px -6px rgba(0,0,0,0.4)`
const SHADOW_LIFT = `${GLOSS}, 0 28px 40px -14px rgba(0,0,0,0.5)`

function anchorPoint(l: Layout, a: (typeof ANCHORS)[number]) {
  const { x, y, w, h } = l.btn
  const r = h / 2
  if ('cap' in a) {
    const rad = (a.cap * Math.PI) / 180
    return { x: x + r + Math.cos(rad) * r, y: y + r + Math.sin(rad) * r }
  }
  return { x: x + r + a.bottom * (w - h), y: y + h }
}

export function Collaborate() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const handRef = useRef<SVGGElement>(null)
  const stringRefs = useRef<Array<SVGPathElement | null>>([])
  const buttonRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  const [open, setOpen] = useState(false)
  const tall = useMediaQuery('(max-width: 700px)')
  const layout = tall ? TALL : WIDE

  // ---- Framer Motion: pointer tilt for the pill ----
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 260, damping: 22 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 260, damping: 22 })

  const onTilt = (e: RPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const resetTilt = () => {
    px.set(0)
    py.set(0)
  }

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (open) wasOpen.current = true
    else if (wasOpen.current) {
      // Return focus to the trigger once it has re-mounted.
      requestAnimationFrame(() => buttonRef.current?.focus())
    }
  }, [open])

  // ---- GSAP: entrance, strings, hand ----
  useGSAP(
    () => {
      const strings = stringRefs.current.filter(Boolean) as SVGPathElement[]
      const hand = handRef.current!
      const anchors = ANCHORS.map((a) => anchorPoint(layout, a))
      const btnCx = layout.btn.x + layout.btn.w / 2
      const btnCy = layout.btn.y + layout.btn.h / 2
      // Unit vector pointing from the button toward the hand: the direction of pull.
      const pdx = layout.hand.x - btnCx
      const pdy = layout.hand.y - btnCy
      const plen = Math.hypot(pdx, pdy)
      const pull = { x: pdx / plen, y: pdy / plen }

      const state = { enter: 0, p: 0, t: 0 }
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

      const draw = () => {
        const { hand: h } = layout
        const offX = pull.x * (state.p * 12 + state.enter * 140)
        const offY = pull.y * (state.p * 12 + state.enter * 140)
        const rot = h.rot - state.p * 4 + pointer.x * 2
        const hx = h.x + offX
        const hy = h.y + offY
        hand.setAttribute('transform', `translate(${hx.toFixed(2)} ${hy.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${h.scale})`)

        const rad = (rot * Math.PI) / 180
        const cos = Math.cos(rad) * h.scale
        const sin = Math.sin(rad) * h.scale
        const tension = Math.min(1, state.p * 0.85)

        strings.forEach((path, i) => {
          const [gx, gy] = HAND_GRIP_POINTS[i % HAND_GRIP_POINTS.length]
          const e = { x: hx + gx * cos - gy * sin, y: hy + gx * sin + gy * cos }
          const s = anchors[i]
          const dx = e.x - s.x
          const dy = e.y - s.y
          const len = Math.hypot(dx, dy) || 1
          const nx = -dy / len
          const ny = dx / len
          const [o1, o2, phase, speed] = WOBBLE[i]
          const sway = Math.sin(state.t * speed + phase) * 3.2
          const sag = (16 + i * 2) * (1 - tension)
          const c1o = o1 * (1 - tension * 0.6) + sway + pointer.x * 9
          const c2o = o2 * (1 - tension * 0.6) - sway * 0.7 + pointer.x * 6
          const c1x = s.x + dx * 0.33 + nx * c1o
          const c1y = s.y + dy * 0.33 + ny * c1o + sag * 0.8 + pointer.y * 8
          const c2x = s.x + dx * 0.68 + nx * c2o
          const c2y = s.y + dy * 0.68 + ny * c2o + sag + pointer.y * 6
          path.setAttribute(
            'd',
            `M${s.x.toFixed(1)} ${s.y.toFixed(1)} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`,
          )
        })
      }

      // Static composition first, so reduced-motion users see the finished scene.
      draw()

      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const lowPower = isLowPowerDevice()
        state.enter = 1
        gsap.set(strings, { strokeDasharray: 1, strokeDashoffset: 1 })
        draw()

        const tick = (_time: number, deltaMs: number) => {
          state.t += deltaMs / 1000
          pointer.x += (pointer.tx - pointer.x) * 0.06
          pointer.y += (pointer.ty - pointer.y) * 0.06
          draw()
        }

        const pullTl = gsap
          .timeline({ repeat: -1, repeatDelay: 1.6, paused: true, delay: 0.4 })
          .to(state, { p: 1, duration: 0.45, ease: 'power2.in' })
          .to(state, { p: 0.8, duration: 0.25, ease: 'sine.out' })
          .to(state, { p: 0, duration: 1.4, ease: 'sine.inOut' })

        let ticking = false
        const run = (on: boolean) => {
          if (on && !ticking) {
            gsap.ticker.add(tick)
            if (!lowPower) pullTl.play()
            ticking = true
          } else if (!on && ticking) {
            gsap.ticker.remove(tick)
            pullTl.pause()
            ticking = false
          }
        }

        const vis = ScrollTrigger.create({
          trigger: stageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => run(self.isActive),
        })

        gsap
          .timeline({ scrollTrigger: { trigger: stageRef.current, start: 'top 75%' } })
          .from('.collab-lede .line-mask > span', { yPercent: 110, duration: 1, stagger: 0.08, ease: 'power4.out' })
          .from('.collab-btn-wrap', { opacity: 0, y: 40, scale: 0.92, duration: 1, ease: 'power3.out' }, 0.1)
          .to(state, { enter: 0, duration: 1.2, ease: 'power3.out' }, 0.3)
          .to(strings, { strokeDashoffset: 0, duration: 1.2, stagger: 0.08, ease: 'power2.inOut' }, 0.55)
          .from('.collab-note', { opacity: 0, y: 10, duration: 0.6 }, 1.2)

        const stage = stageRef.current!
        const onMove = (e: PointerEvent) => {
          const r = stage.getBoundingClientRect()
          pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2
          pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2
        }
        const onLeave = () => {
          pointer.tx = 0
          pointer.ty = 0
        }
        stage.addEventListener('pointermove', onMove, { passive: true })
        stage.addEventListener('pointerleave', onLeave, { passive: true })

        return () => {
          run(false)
          vis.kill()
          pullTl.kill()
          stage.removeEventListener('pointermove', onMove)
          stage.removeEventListener('pointerleave', onLeave)
          state.enter = 0
          state.p = 0
          draw()
        }
      })
      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [layout], revertOnUpdate: true },
  )

  const { vw, vh, btn } = layout
  const btnBox: CSSProperties = {
    left: `${(btn.x / vw) * 100}%`,
    top: `${(btn.y / vh) * 100}%`,
    width: `${(btn.w / vw) * 100}%`,
    height: `${(btn.h / vh) * 100}%`,
  }

  return (
    <section ref={sectionRef} id="collaborate" className="collab" aria-labelledby="collab-title">
      <div className="wrap">
        <ChapterHeader no="05" kicker="Hire me" title="Let's work together" id="collab-title" tone="light" />

        <div className="collab-grid">
          <div className="collab-lede">
            <p className="collab-big">
              <span className="line-mask">
                <span>Have an app</span>
              </span>
              <span className="line-mask">
                <span>that needs to</span>
              </span>
              <span className="line-mask">
                <span>
                  <em className="serif">talk</em> to hardware?
                </span>
              </span>
            </p>
            <p className="collab-sub">
              Open to Android development internships and collaborations. Native Kotlin, Flutter, Bluetooth IoT.
            </p>
          </div>

          <div
            ref={stageRef}
            className="collab-stage"
            style={{ aspectRatio: `${vw} / ${vh}`, '--btn-fs': `${((btn.h * 0.17) / vw) * 100}cqw` } as CSSProperties}
          >
            <svg className="collab-svg" viewBox={`0 0 ${vw} ${vh}`} aria-hidden="true" focusable="false">
              <g className="collab-strings">
                {ANCHORS.map((_, i) => (
                  <path
                    key={i}
                    ref={(el) => {
                      stringRefs.current[i] = el
                    }}
                    pathLength={1}
                    className={`collab-string collab-string--${i}`}
                  />
                ))}
              </g>
              <g ref={handRef}>
                <HandIllustration />
              </g>
            </svg>

            <div className="collab-btn-wrap" style={btnBox}>
              {!open && (
                <motion.button
                  ref={buttonRef}
                  layoutId="collab-surface"
                  className="collab-btn"
                  aria-haspopup="dialog"
                  onClick={() => setOpen(true)}
                  onPointerMove={onTilt}
                  onPointerLeave={resetTilt}
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                  whileFocus="hover"
                  whileTap="tap"
                  variants={{
                    rest: { y: 0, scale: 1, boxShadow: SHADOW_REST },
                    hover: { y: -6, scale: 1.015, boxShadow: SHADOW_LIFT },
                    tap: { y: -2, scale: 0.97, boxShadow: SHADOW_REST },
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  style={{ rotateX, rotateY, borderRadius: 999 }}
                >
                  <motion.span
                    className="collab-btn-sheen"
                    aria-hidden="true"
                    variants={{
                      rest: { x: '-130%', transition: { duration: 0 } },
                      hover: { x: '130%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  />
                  <span className="collab-btn-label">Let’s collaborate</span>
                </motion.button>
              )}
            </div>
          </div>
        </div>
        <p className="caption collab-note">Opens contact details · Email, LinkedIn, GitHub</p>
      </div>

      <AnimatePresence>{open && <ContactOverlay onClose={close} />}</AnimatePresence>
    </section>
  )
}
