import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../lib/gsap'
import { skillGroups } from '../data/profile'
import { ChapterHeader } from './ChapterHeader'
import './Skills.css'

export function Skills() {
  const ref = useRef<HTMLElement>(null)
  // Rendered top-down as a stack: interface on top, device at the bottom.
  const layers = [...skillGroups].reverse()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        // The signal line climbs from the device layer to the interface as you scroll.
        gsap.fromTo(
          '.skills-signal-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.skills-stack', start: 'top 70%', end: 'bottom 50%', scrub: true },
          },
        )
        gsap.utils.toArray<HTMLElement>('.skills-layer').forEach((layer) => {
          gsap
            .timeline({ scrollTrigger: { trigger: layer, start: 'top 82%' } })
            .from(layer.querySelector('.skills-layer-title'), { yPercent: 100, opacity: 0, duration: 0.9, ease: 'power4.out' })
            .from(layer.querySelectorAll('.skills-items li'), { opacity: 0, y: 10, duration: 0.5, stagger: 0.035 }, 0.2)
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="wrap">
        <ChapterHeader no="03" kicker="Toolkit" title="From radio to screen" id="skills-title" />

        <div className="skills-grid">
          <aside className="skills-aside">
            <p className="serif skills-aside-lede">
              Read it bottom-up: from a Bluetooth signal on a device to something someone taps on a screen.
            </p>
            <p className="caption skills-legend">
              <span className="skills-legend-swatch" aria-hidden="true" /> Signal path · device → interface
            </p>
          </aside>

          <div className="skills-stack">
            <div className="skills-signal" aria-hidden="true">
              <span className="skills-signal-fill" />
            </div>
            <ol reversed>
              {layers.map((g) => (
                <li key={g.id} className="skills-layer">
                  <span className="skills-node" aria-hidden="true" />
                  <div className="skills-layer-head">
                    <p className="mono skills-layer-no">{g.layer}</p>
                    <h3 className="line-mask">
                      <span className="skills-layer-title">{g.title}</span>
                    </h3>
                    <p className="serif skills-note">{g.note}</p>
                  </div>
                  <ul className="skills-items">
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
