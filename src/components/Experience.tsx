import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../lib/gsap'
import { achievements, education, experience } from '../data/profile'
import { ChapterHeader } from './ChapterHeader'
import './Experience.css'

export function Experience() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from('.rec-figure-no > span', {
          yPercent: 100,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: { trigger: '.rec-figures', start: 'top 80%' },
        })
        gsap.utils.toArray<HTMLElement>('.rec-role').forEach((role) => {
          gsap
            .timeline({ scrollTrigger: { trigger: role, start: 'top 80%' } })
            .from(role.querySelector('.rule'), { scaleX: 0, duration: 1, ease: 'power3.inOut' })
            .from(role.querySelectorAll('.rec-anim'), { opacity: 0, y: 20, duration: 0.8, stagger: 0.08, ease: 'power3.out' }, 0.2)
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="record" className="section record" aria-labelledby="record-title">
      <div className="wrap">
        <ChapterHeader no="04" kicker="Experience & education" title="On the record" id="record-title" />

        <ul className="rec-figures">
          {achievements.map((a) => (
            <li key={a.label} className="rec-figure">
              <span className="line-mask rec-figure-no" aria-hidden="true">
                <span>{a.figure}</span>
              </span>
              <p>
                <span className="sr-only">{Number(a.figure)} </span>
                {a.label}
              </p>
              <p className="caption">{a.detail}</p>
            </li>
          ))}
        </ul>

        <div className="rec-roles">
          {experience.map((r) => (
            <article key={r.org} className="rec-role">
              <hr className="rule" />
              <div className="rec-role-grid">
                <p className="mono rec-period rec-anim">{r.period}</p>
                <div className="rec-anim">
                  <h3 className="rec-title">{r.title}</h3>
                  <p className="serif rec-org">{r.org}</p>
                </div>
                <ul className="rec-points rec-anim">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="rec-edu">
          <p className="caption rec-edu-head">Education</p>
          <ul>
            {education.map((e) => (
              <li key={e.degree}>
                <span className="mono">{e.period}</span>
                <span className="rec-edu-degree">{e.degree}</span>
                <span className="rec-edu-school">{e.school}</span>
                <span className="mono rec-edu-score">{e.score}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
