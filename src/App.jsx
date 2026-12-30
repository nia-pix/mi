import { useEffect, useState } from 'react'
import Thumb from './components/Thumb.jsx'
import { works } from './works.js'

export default function App() {
  const [open, setOpen] = useState(null)
  const work = open === null ? null : works[open]
  const go = (d) => setOpen((i) => (i + d + works.length) % works.length)

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="top">
        <span className="mark" aria-hidden="true" />
        <nav>
          <a href="#works">Works</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="works" className="grid">
        <h1 className="sr-only">Works</h1>
        {works.map((w, i) => (
          <button key={w.id} className="work" onClick={() => setOpen(i)}>
            <span className="work__img">
              <Thumb art={w.art} />
            </span>
            <span className="work__cap">
              <strong>{w.title}</strong>
              <span>{w.line}</span>
            </span>
          </button>
        ))}
      </main>

      <footer id="contact" className="foot">
        <a href="mailto:hello@example.com">Mail</a>
        <a href="#">Instagram</a>
        <a href="#">X</a>
      </footer>

      {work && (
        <div className="view" role="dialog" aria-modal="true" aria-label={work.title} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <Thumb art={work.art} />
            <figcaption>
              <strong>{work.title}</strong>
              <span>{work.line}</span>
            </figcaption>
          </figure>
          <button className="view__btn view__close" onClick={() => setOpen(null)} aria-label="閉じる">
            ×
          </button>
          <button className="view__btn view__prev" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="前へ">
            ←
          </button>
          <button className="view__btn view__next" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="次へ">
            →
          </button>
        </div>
      )}
    </>
  )
}
