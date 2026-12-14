import { useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap, MQ, useGSAP } from '../lib/gsap'
import { projects, type Project } from '../data/profile'
import { ChapterHeader } from './ChapterHeader'
import { Flashlight } from './Flashlight'
import { CroccoSchematic, JarSchematic, RentalSchematic, SaffranovaSchematic, SkorxSchematic } from './ProjectPlates'
import './Work.css'

const PLATES: Record<string, () => React.JSX.Element> = {
  skorx: SkorxSchematic,
  crocco: CroccoSchematic,
  saffranova: SaffranovaSchematic,
  bookyourev: RentalSchematic,
}

function ProjectLink({ project }: { project: Project }) {
  if (project.url) {
    return (
      <motion.a
        className="work-link"
        href={project.url}
        target="_blank"
        rel="noreferrer"
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.97 }}
      >
        {project.urlLabel ?? 'View project'} <span aria-hidden="true">↗</span>
      </motion.a>
    )
  }
  if (project.channel) return <p className="caption work-channel">Published · {project.channel}</p>
  return null
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="work-stack" aria-label="Technologies">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  )
}

export function Work() {
  const ref = useRef<HTMLElement>(null)
  const [lead, ...rest] = projects

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MQ.motion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.work-lead', start: 'top 70%' } })
          .from('.work-lead-title .line-mask > span', { yPercent: 110, duration: 1.1, stagger: 0.08, ease: 'power4.out' })
          .fromTo(
            '.work-lead-plate',
            { clipPath: 'inset(0% 100% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut' },
            0.1,
          )
          .from('.work-lead-steps li', { opacity: 0, x: -16, duration: 0.7, stagger: 0.1 }, 0.6)
      })

      // Horizontal sequence: pinned on wide screens, a plain vertical stack otherwise.
      mm.add(`${MQ.motion} and ${MQ.wide}`, () => {
        const track = ref.current!.querySelector<HTMLElement>('.work-track')!
        const distance = () => track.scrollWidth - window.innerWidth

        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-seq',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        gsap.to('.work-seq-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.work-seq',
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })

        gsap.utils.toArray<HTMLElement>('.work-panel').forEach((panel) => {
          gsap.fromTo(
            panel.querySelector('.work-panel-visual'),
            { clipPath: 'inset(12% 12% 12% 12%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scroll,
                start: 'left right',
                end: 'left 30%',
                scrub: true,
              },
            },
          )
          gsap.from(panel.querySelector('.work-panel-index'), {
            xPercent: 40,
            ease: 'none',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: scroll,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          })
        })
      })

      mm.add(`${MQ.motion} and (max-width: 899px)`, () => {
        gsap.utils.toArray<HTMLElement>('.work-panel').forEach((panel) => {
          gsap.from(panel, {
            opacity: 0,
            y: 48,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: panel, start: 'top 85%' },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="work" className="work" aria-labelledby="work-title">
      <div className="section work-intro">
        <div className="wrap">
          <ChapterHeader no="02" kicker="Case studies" title="Selected work" id="work-title" />

          <article className="work-lead" aria-labelledby={`p-${lead.id}`}>
            <div className="work-lead-copy">
              <p className="caption work-kicker">
                <span>{lead.index}</span> Lead story — {lead.kicker}
              </p>
              <h3 id={`p-${lead.id}`} className="work-lead-title">
                <span className="line-mask">
                  <span>Jar Weight</span>
                </span>
                <span className="line-mask">
                  <span className="outline">Scaling</span>
                </span>
              </h3>
              <p className="work-brief">{lead.brief}</p>
              <ol className="work-lead-steps">
                {lead.build.map((b, i) => (
                  <li key={b}>
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    {b}
                  </li>
                ))}
              </ol>
              <Stack items={lead.stack} />
            </div>

            <figure className="work-lead-figure">
              <Flashlight
                className="work-lead-plate"
                radius={190}
                core={0.36}
                glow={0.45}
                rest={{ x: 50, y: 48 }}
                label="Jar Weight Scaling data path, annotated"
                base={<JarSchematic />}
              >
                <JarSchematic lit />
              </Flashlight>
              <figcaption className="caption">
                Fig. 2 — Data path, from scale to screen. Schematic, not a screenshot.{' '}
                <span className="work-hint">Move the light to read the annotations.</span>
              </figcaption>
            </figure>
          </article>
        </div>
      </div>

      <div className="work-seq" aria-label="More case studies">
        <div className="work-seq-head wrap">
          <p className="caption">More work — {rest.length} projects</p>
          <div className="work-seq-bar" aria-hidden="true">
            <span className="work-seq-progress" />
          </div>
        </div>
        <div className="work-track">
          {rest.map((p, i) => {
            const Plate = PLATES[p.id]
            return (
              <article key={p.id} className={`work-panel work-panel--${i % 2 ? 'b' : 'a'}`} aria-labelledby={`p-${p.id}`}>
                <span className="work-panel-index outline" aria-hidden="true">
                  {p.index}
                </span>
                <div className="work-panel-copy">
                  <p className="caption work-kicker">{p.kicker}</p>
                  <h3 id={`p-${p.id}`} className="work-panel-title">
                    {p.title}
                  </h3>
                  <p className="work-brief">{p.brief}</p>
                  <ul className="work-panel-build">
                    {p.build.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <Stack items={p.stack} />
                  <ProjectLink project={p} />
                </div>
                <figure className="work-panel-figure">
                  <div className="work-panel-visual">
                    <Plate />
                  </div>
                  <figcaption className="caption">
                    Fig. {i + 3} — {p.title}. Schematic, not a screenshot.
                  </figcaption>
                </figure>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
