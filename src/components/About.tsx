import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../lib/gsap'
import { education, profile } from '../data/profile'
import { ChapterHeader } from './ChapterHeader'
import './About.css'

const PRINCIPLES = [
  {
    no: 'i.',
    title: 'Start at the device.',
    body: 'Classic Bluetooth lives in native Kotlin — RFCOMM sockets on background threads, so the radio never blocks the interface.',
  },
  {
    no: 'ii.',
    title: 'Bridge cleanly.',
    body: 'MethodChannel for commands, EventChannel for streams: live readings cross from Android into Flutter without ceremony.',
  },
  {
    no: 'iii.',
    title: 'Test without the hardware.',
    body: 'A mock-data mode in the Jar Weight Scaling plugin keeps the UI buildable when the scale is not on the desk.',
  },
]

const PLATES = [
  { src: `${import.meta.env.BASE_URL}images/detail-face.webp`, w: 360, h: 384, fig: 'Plate A', cap: 'Rajkot, Gujarat' },
  { src: `${import.meta.env.BASE_URL}images/detail-watch.webp`, w: 264, h: 208, fig: 'Plate B', cap: 'Real-time, on the wrist' },
  { src: `${import.meta.env.BASE_URL}images/detail-eagle.webp`, w: 204, h: 224, fig: 'Plate C', cap: 'Detail, embroidered eagle' },
]
export function About() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from('.about-statement .line-mask > span', {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.08,
          ease: 'power4.out',
          scrollTrigger: { trigger: '.about-statement', start: 'top 80%' },
        })
        gsap.utils.toArray<HTMLElement>('.about-plate').forEach((plate, i) => {
          gsap.fromTo(
            plate,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.3,
              ease: 'power3.inOut',
              scrollTrigger: { trigger: plate, start: 'top 85%' },
              delay: i * 0.1,
            },
          )
          gsap.to(plate.querySelector('img'), {
            yPercent: -12,
            ease: 'none',
            scrollTrigger: { trigger: plate, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
        gsap.from('.about-principle', {
          opacity: 0,
          y: 32,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-principles', start: 'top 80%' },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <ChapterHeader no="01" kicker="Background" title="The developer" id="about-title" />

        <p className="about-statement">
          <span className="line-mask">
            <span>A Flutter developer</span>
          </span>
          <span className="line-mask">
            <span>
              who goes <em className="serif">native</em>
            </span>
          </span>
          <span className="line-mask">
            <span>when the hardware</span>
          </span>
          <span className="line-mask">
            <span className="about-statement-accent">asks for it.</span>
          </span>
        </p>

        <div className="about-grid">
          <div className="about-body">
            <p className="about-dropcap">{profile.summary}</p>
            <p className="about-seeking">{profile.seeking}</p>

            <dl className="about-facts">
              <div>
                <dt className="caption">Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt className="caption">Education</dt>
                <dd>
                  {education[0].degree}
                  <span className="about-fact-sub">
                    {education[0].school}, {education[0].period}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="caption">Languages</dt>
                <dd>{profile.languages.join(' · ')}</dd>
              </div>
              <div>
                <dt className="caption">Works with</dt>
                <dd>{profile.softSkills.join(' · ')}</dd>
              </div>
            </dl>
          </div>

          <div className="about-plates" aria-label="Portrait details">
            {PLATES.map((p) => (
              <figure key={p.fig} className="about-figure">
                <div className="about-plate">
                  <img src={p.src} width={p.w} height={p.h} alt="" loading="lazy" decoding="async" />
                </div>
                <figcaption className="caption">
                  <span>{p.fig}</span> {p.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="about-principles">
          <p className="caption about-principles-head">Working approach — drawn from the projects</p>
          <ol>
            {PRINCIPLES.map((p) => (
              <li key={p.no} className="about-principle">
                <span className="serif about-principle-no">{p.no}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
