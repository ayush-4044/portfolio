import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../lib/gsap'
import './ChapterHeader.css'

type Props = {
  no: string
  kicker: string
  title: string
  id: string
  tone?: 'dark' | 'light'
}

export function ChapterHeader({ no, kicker, title, id, tone = 'dark' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%' } })
          .from('.ch-rule', { scaleX: 0, duration: 1.2, ease: 'power3.inOut' })
          .from('.ch-no', { yPercent: 100, duration: 1, ease: 'power4.out' }, 0.15)
          .from('.ch-title > span', { yPercent: 110, duration: 1, ease: 'power4.out' }, 0.25)
          .from('.ch-kicker', { opacity: 0, x: -12, duration: 0.6 }, 0.5)
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`ch ch--${tone}`}>
      <hr className="rule ch-rule" />
      <div className="ch-row">
        <span className="line-mask ch-no-mask" aria-hidden="true">
          <span className="ch-no outline">{no}</span>
        </span>
        <div>
          <p className="caption ch-kicker">
            Chapter {no} — {kicker}
          </p>
          <h2 id={id} className="ch-title line-mask">
            <span>{title}</span>
          </h2>
        </div>
      </div>
    </div>
  )
}
