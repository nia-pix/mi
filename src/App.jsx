import { lazy, Suspense, useRef } from 'react'
import Sky from './components/Sky.jsx'
import Thumb from './components/Thumb.jsx'
import { works } from './works.js'

const BubbleLayer = lazy(() => import('./components/BubbleLayer.jsx'))
const CaseScene = lazy(() => import('./components/CaseScene.jsx'))

const Chevron = ({ dir = 'down' }) => {
  const rot = { down: 0, left: 90, right: -90 }[dir]
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const icons = {
  mail: <path d="M3 6h18v12H3z M3 7l9 6 9-6" />,
  insta: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17" cy="7" r="0.6" />
    </>
  ),
  x: <path d="M5 5l14 14 M19 5L5 19" />,
}

export default function App() {
  const track = useRef()
  const slide = (d) => {
    const el = track.current
    const card = el.querySelector('.window')
    el.scrollBy({ left: d * (card.offsetWidth + 28), behavior: 'smooth' })
  }

  return (
    <>
      <Suspense fallback={null}>
        <BubbleLayer />
      </Suspense>

      <header className="hero">
        <h1 className="sr-only">Works</h1>
        <Sky />
        <Suspense fallback={null}>
          <CaseScene />
        </Suspense>
        <a className="aqua-btn aqua-btn--round hero__next" href="#works" aria-label="作品へ">
          <Chevron />
        </a>
      </header>

      <main id="works" className="works">
        <div
          className="works__track"
          ref={track}
          tabIndex={0}
          aria-label="作品"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') slide(1)
            if (e.key === 'ArrowLeft') slide(-1)
          }}
        >
          {works.map((w) => (
            <article key={w.id} id={`work-${w.id}`} className="window">
              <div className="window__bar">
                <span className="orbs">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="window__view">
                <Thumb art={w.art} />
              </div>
              <div className="window__cap">
                <strong>{w.title}</strong>
                <span>{w.line}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="works__nav">
          <button className="aqua-btn aqua-btn--round" onClick={() => slide(-1)} aria-label="前へ">
            <Chevron dir="left" />
          </button>
          <button className="aqua-btn aqua-btn--round" onClick={() => slide(1)} aria-label="次へ">
            <Chevron dir="right" />
          </button>
        </div>
      </main>

      <footer className="pool">
        <div className="pool__caustics" />
        <nav className="pool__links">
          {[
            ['mail', 'mailto:hello@example.com', 'Mail'],
            ['insta', '#', 'Instagram'],
            ['x', '#', 'X'],
          ].map(([k, href, label]) => (
            <a key={k} className="aqua-btn aqua-btn--round" href={href} aria-label={label}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {icons[k]}
              </svg>
            </a>
          ))}
        </nav>
      </footer>
    </>
  )
}
