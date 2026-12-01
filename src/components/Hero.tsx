import { useRef, type CSSProperties, type PointerEvent } from 'react'
import portrait from '../assets/ahmed.webp'
import { profile } from '../data/profile'
import { Circuit } from './Circuit'

const BADGES = [
  { title: 'Google Summer of Code', detail: 'Synfig Studio, 2026', side: 'soft' },
  { title: 'SI-Vision', detail: 'ASIC design intern', side: 'hard' },
  { title: 'IEEE CUSB', detail: 'Webmaster', side: 'soft' },
]

/** Each letter rises on its own. Screen readers get the plain name. */
function Letters({ text, from }: { text: string; from: number }) {
  return (
    <span className="word" aria-hidden="true">
      {[...text].map((letter, i) => <span key={i} style={{ '--i': from + i } as CSSProperties}>{letter}</span>)}
    </span>
  )
}

export function Hero() {
  const card = useRef<HTMLDivElement>(null)

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || !card.current) return
    const box = event.currentTarget.getBoundingClientRect()
    card.current.style.setProperty('--tx', String((event.clientX - box.left) / box.width - 0.5))
    card.current.style.setProperty('--ty', String((event.clientY - box.top) / box.height - 0.5))
  }

  function rest() {
    card.current?.style.setProperty('--tx', '0')
    card.current?.style.setProperty('--ty', '0')
  }

  const [first = '', last = ''] = profile.name.split(' ')

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <Circuit />
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>
            <span className="sr-only">{profile.name}</span>
            <Letters text={first} from={0} /> <Letters text={last} from={first.length} />
          </h1>
          <p className="lead">I’m a computer engineer. I design <b className="hard">hardware</b> and build the <b className="soft">software</b> that runs on it.</p>
          <p className="sub">Computer engineering at Cairo University, class of 2027.</p>
          <div className="actions">
            <a className="button" href="#contact">Get in touch</a>
            {profile.cvs.map((cv) => (
              <a key={cv.href} className="button quiet" href={cv.href} target="_blank" rel="noreferrer">{cv.label}</a>
            ))}
          </div>
        </div>
        <div className="portrait" onPointerMove={tilt} onPointerLeave={rest}>
          <div className="portrait-card" ref={card}>
            <div className="portrait-frame">
              <img src={portrait} alt="Ahmed Fathy smiling, wearing glasses and a beige T-shirt" width="960" height="1040" fetchPriority="high" />
            </div>
            {BADGES.map((badge, i) => (
              <div key={badge.title} className={`badge b${i} ${badge.side}`}>
                <b>{badge.title}</b>
                <span>{badge.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
