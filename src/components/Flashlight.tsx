import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { isLowPowerDevice, usePrefersReducedMotion } from '../hooks/useMotionPrefs'
import './Flashlight.css'

export type FlashlightProps = {
  /** Always-visible layer beneath the darkness (dimmed, desaturated content). */
  base: ReactNode
  /** Content that only exists inside the beam. */
  children: ReactNode
  /** Layer above the beam for essential text and controls. */
  foreground?: ReactNode
  /** Beam radius in px. */
  radius?: number
  /** Fraction of the radius that stays fully lit (0–1). Lower = softer edge. */
  core?: number
  /** Opacity of the warm halo drawn over the beam (0 disables it). */
  glow?: number
  /** Where the beam rests before interaction / after the pointer leaves, in %. */
  rest?: { x: number; y: number }
  /** Easing factor per frame (0–1). 1 = no smoothing. */
  smoothing?: number
  /** Optional label announcing the interaction for assistive tech. */
  label?: string
  className?: string
  style?: CSSProperties
}

type Vec = { x: number; y: number }

/**
 * Torchlight reveal: a masked layer whose radial mask follows the pointer.
 * Pointer input writes to a ref; a single rAF loop eases toward it and writes
 * CSS custom properties, then stops when settled — no React renders per move.
 */
export function Flashlight({
  base,
  children,
  foreground,
  radius = 240,
  core = 0.32,
  glow = 0.55,
  rest = { x: 62, y: 42 },
  smoothing = 0.18,
  label,
  className = '',
  style,
}: FlashlightProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const restX = rest.x
  const restY = rest.y

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const lowPower = isLowPowerDevice()
    root.dataset.flPower = lowPower ? 'low' : 'full'
    // Smoothing is cosmetic; skip the easing loop when motion should be minimal.
    const ease = reduced || lowPower ? 1 : smoothing

    let rect = root.getBoundingClientRect()
    const toPx = (p: Vec): Vec => ({ x: (p.x / 100) * rect.width, y: (p.y / 100) * rect.height })
    const target = toPx({ x: restX, y: restY })
    const current = { ...target }
    let frame = 0
    let inView = false

    const write = () => {
      root.style.setProperty('--fl-x', `${current.x.toFixed(1)}px`)
      root.style.setProperty('--fl-y', `${current.y.toFixed(1)}px`)
    }

    const tick = () => {
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      write()
      const settled = Math.abs(target.x - current.x) < 0.3 && Math.abs(target.y - current.y) < 0.3
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const schedule = () => {
      if (!frame && inView) frame = requestAnimationFrame(tick)
    }

    const aim = (e: PointerEvent) => {
      target.x = e.clientX - rect.left
      target.y = e.clientY - rect.top
      root.dataset.flActive = 'true'
      schedule()
    }
    const onMove = (e: PointerEvent) => {
      // Touch only steers while the finger is down (tap or horizontal drag).
      if (e.pointerType === 'touch' && e.buttons === 0) return
      aim(e)
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return // touch keeps the last tapped position
      Object.assign(target, toPx({ x: restX, y: restY }))
      root.dataset.flActive = 'false'
      schedule()
    }
    const measure = () => {
      rect = root.getBoundingClientRect()
    }
    const onResize = () => {
      measure()
      if (root.dataset.flActive !== 'true') Object.assign(target, toPx({ x: restX, y: restY }))
      Object.assign(current, target)
      write()
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) measure()
      else if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    io.observe(root)
    const ro = new ResizeObserver(onResize)
    ro.observe(root)

    write()
    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerdown', aim, { passive: true })
    root.addEventListener('pointerleave', onLeave, { passive: true })
    window.addEventListener('scroll', measure, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', aim)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', measure)
    }
  }, [reduced, smoothing, restX, restY])

  const vars = {
    '--fl-r': `${radius}px`,
    '--fl-core': `${Math.round(core * 100)}%`,
    '--fl-mid': `${Math.round((core + (1 - core) * 0.45) * 100)}%`,
    '--fl-glow': glow,
    ...style,
  } as CSSProperties

  return (
    <div ref={rootRef} className={`fl ${className}`} style={vars} data-fl-active="false">
      <div className="fl-base" aria-hidden="true">
        {base}
      </div>
      <div className="fl-reveal" role={label ? 'group' : undefined} aria-label={label}>
        {children}
      </div>
      {glow > 0 && <div className="fl-glow" aria-hidden="true" />}
      {foreground && <div className="fl-front">{foreground}</div>}
    </div>
  )
}
