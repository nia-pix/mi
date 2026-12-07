import { lazy, Suspense, useState } from 'react'
import Sky from './components/Sky.jsx'
const BubbleLayer = lazy(() => import('./components/BubbleLayer.jsx'))
const HeroScene = lazy(() => import('./components/HeroScene.jsx'))
const Pod3D = lazy(() => import('./components/Pod3D.jsx'))
import Thumb, { Fish } from './components/Thumb.jsx'
import { works } from './works.js'

export default function App() {
  const [index, setIndex] = useState(0)

  return (
    <>
      <Suspense fallback={null}>
        <BubbleLayer />
      </Suspense>

      <header className="hero">
        <Sky />
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        <div className="hero__inner">
          <h1 className="logo">
            MIME <span>SATO</span>
          </h1>
          <p className="hero__line">空と水と、つくったもの。</p>
          <a className="aqua-btn" href="#works">
            Works
          </a>
        </div>
      </header>

      <main className="field">
        <section className="spot" aria-label="ピックアップ">
          <Suspense fallback={<div className="pod3d" />}>
            <Pod3D works={works} index={index} setIndex={setIndex} />
          </Suspense>
        </section>

        <section id="works" className="works" aria-label="作品">
          {works.map((w, i) => (
            <article
              key={w.id}
              id={`work-${w.id}`}
              className={`window${i === index ? ' is-active' : ''}`}
              style={{ '--i': i }}
              onMouseEnter={() => setIndex(i)}
            >
              <div className="window__bar">
                <span className="orbs">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="window__name">{w.title}</span>
              </div>
              <div className="window__view">
                <Thumb art={w.art} />
              </div>
              <p className="window__line">{w.line}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="tank">
        <div className="tank__glass">
          <div className="tank__fish tank__fish--a">
            <svg viewBox="-50 -25 100 50"><Fish c1="#ff9f1a" c2="#fff" /></svg>
          </div>
          <div className="tank__fish tank__fish--b">
            <svg viewBox="-50 -25 100 50"><Fish c1="#1e7bff" c2="#ffd31a" /></svg>
          </div>
          <div className="tank__caustics" />
          <nav className="tank__links">
            <a className="aqua-btn aqua-btn--round" href="mailto:hello@example.com" aria-label="Mail">
              ✉
            </a>
            <a className="aqua-btn aqua-btn--round" href="#" aria-label="Instagram">
              ◎
            </a>
            <a className="aqua-btn aqua-btn--round" href="#" aria-label="X">
              ✕
            </a>
          </nav>
          <p className="tank__copy">© 2026 MIME SATO</p>
        </div>
      </footer>
    </>
  )
}
