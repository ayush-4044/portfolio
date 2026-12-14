import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../lib/gsap'
import { profile } from '../data/profile'
import { Flashlight } from './Flashlight'
import './Hero.css'

const chars = (word: string) =>
  word.split('').map((c, i) => (
    <span className="hero-char" key={i}>
      {c}
    </span>
  ))

function Portrait({ mono }: { mono?: boolean }) {
  const src = mono ? 'portrait-mono' : 'portrait'
  return (
    <img
      className="hero-photo"
    src={`${import.meta.env.BASE_URL}images/${src}-1200.webp`}
srcSet={`${import.meta.env.BASE_URL}images/${src}-720.webp 720w, ${import.meta.env.BASE_URL}images/${src}-1200.webp 1200w`}
      sizes="(max-width: 860px) 92vw, 46vw"
      width={1200}
      height={1600}
      alt=""
      decoding="async"
      fetchPriority={mono ? 'high' : 'auto'}
    />
  )
}

/** Callouts pinned to points on the photograph; positions are % of the portrait box. */
const NOTES = [
  { id: 'a', x: 50, y: 30, label: 'Fig. 1a', text: 'The developer', side: 'left' },
  { id: 'b', x: 47, y: 68, label: 'Fig. 1b', text: 'Wristwatch — real-time is the brief', side: 'right' },
  { id: 'c', x: 64, y: 50, label: 'Fig. 1c', text: 'Embroidered eagle, white shirt', side: 'right' },
] as const

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
        tl.fromTo(
            '.hero-portrait',
            { clipPath: 'inset(100% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' },
            0.1,
          )
          .from('.hero-portrait .hero-photo', { scale: 1.18, duration: 2.2, ease: 'power3.out' }, 0.1)
          .from('.hero-name-solid .hero-char', { yPercent: 115, duration: 1.1, stagger: 0.045 }, 0.55)
          .from('.hero-name-outline .hero-char', { yPercent: -115, duration: 1.1, stagger: 0.04 }, 0.7)
          .from('.hero-role-rule', { scaleX: 0, duration: 1, ease: 'power3.inOut' }, 1.05)
          .from('.hero-reveal-item', { opacity: 0, y: 14, duration: 0.8, stagger: 0.08 }, 1.15)
          .from('.hero-meta > *', { opacity: 0, y: 8, duration: 0.6, stagger: 0.06 }, 1.2)
          // "Lights on": the beam's revealed layer fades up last.
          .from('.hero .fl-reveal, .hero .fl-glow', { opacity: 0, duration: 1.2, ease: 'power2.out' }, 1.5)

        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
          })
          .to('.hero-portrait', { yPercent: -10, ease: 'none' }, 0)
          .to('.hero-name-solid', { xPercent: -8, ease: 'none' }, 0)
          .to('.hero-name-outline', { xPercent: 6, ease: 'none' }, 0)
          .to('.hero-meta', { opacity: 0, ease: 'none' }, 0)
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-title">
      <Flashlight
        className="hero-fl"
        radius={260}
        core={0.3}
        glow={0.6}
        rest={{ x: 66, y: 34 }}
        label="Annotations on the portrait, revealed by the light"
        base={
          <div className="hero-stage">
            <div className="hero-ghost outline" aria-hidden="true">
              Kotlin
            </div>
            <div className="hero-portrait hero-portrait--base">
              <Portrait mono />
            </div>
          </div>
        }
        foreground={
          <div className="hero-front wrap">
            <div className="hero-meta">
              <p className="caption">No. 01 — A portfolio in five chapters</p>
              <p className="caption hero-meta-right">{profile.location} · Edition 2026</p>
            </div>

            <h1 id="hero-title" className="hero-name" aria-label={`${profile.name.first} ${profile.name.last}`}>
              <span className="line-mask hero-name-solid" aria-hidden="true">
                <span>{chars(profile.name.first.toUpperCase())}</span>
              </span>
              <span className="line-mask hero-name-outline outline" aria-hidden="true">
                <span>{chars(profile.name.last.toUpperCase())}</span>
              </span>
            </h1>

            <div className="hero-copy">
              <p className="hero-role">
                <span className="hero-role-rule" aria-hidden="true" />
                <span className="serif">{profile.role}</span>
              </p>
              <p className="hero-lede hero-reveal-item">
                Builds mobile apps that talk to hardware — native Kotlin for Classic Bluetooth, Flutter for everything
                the user touches.
              </p>
              <p className="mono hero-status hero-reveal-item">
                <span className="hero-dot" aria-hidden="true" /> Open to Android development internships
              </p>
            </div>

            <p className="caption hero-hint hero-reveal-item" aria-hidden="true">
              <span className="hint-pointer">Move the light across the photograph</span>
              <span className="hint-touch">Tap or drag sideways to move the light</span>
            </p>
            <a className="caption hero-scroll hero-reveal-item" href="#about">
              Scroll · Chapter 01 <span aria-hidden="true">↓</span>
            </a>
          </div>
        }
      >
        <div className="hero-stage">
          <div className="hero-ghost hero-ghost--lit" aria-hidden="true">
            Kotlin
          </div>
          <div className="hero-portrait hero-portrait--lit">
            <Portrait />
            {NOTES.map((n) => (
              <div
                key={n.id}
                className={`hero-note hero-note--${n.side}`}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
              >
                <span className="hero-note-dot" aria-hidden="true" />
                <span className="hero-note-line" aria-hidden="true" />
                <span className="hero-note-text">
                  <span className="caption">{n.label}</span>
                  {n.text}
                </span>
              </div>
            ))}
          </div>
          <p className="hero-secret hero-secret--1">
            <span className="caption">Hidden in the dark</span>
            Classic Bluetooth, streamed to Flutter in real time.
          </p>
          <p className="hero-secret hero-secret--2">
            <span className="caption">Under the hood</span>
            BluetoothSocket · MethodChannel · EventChannel
          </p>
        </div>
      </Flashlight>
    </section>
  )
}
