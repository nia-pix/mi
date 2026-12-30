import { useEffect, useRef, useState } from 'react'
import { works } from './works.js'

const MAIL = 'sato.mimec@gmail.com'
const IG = 'Chopsticks7v'

export default function App() {
  const [open, setOpen] = useState(null)
  const work = open === null ? null : works[open]
  const go = (d) => setOpen((i) => (i + d + works.length) % works.length)
  const viewRef = useRef(null)

  useEffect(() => {
    if (open === null) return
    viewRef.current?.scrollTo(0, 0)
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
        <a href="#works" className="mark" aria-label="Top">
          <img src={import.meta.env.BASE_URL + 'mark.png'} alt="" />
        </a>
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
              <img src={w.cover} alt="" loading={i < 3 ? 'eager' : 'lazy'} />
            </span>
            <span className="work__cap">
              <strong>{w.title}</strong>
              <span>{w.tag}</span>
            </span>
          </button>
        ))}
      </main>

      <footer id="contact" className="foot">
        <a href={`mailto:${MAIL}`}>{MAIL}</a>
        <a href={`https://www.instagram.com/${IG}/`} target="_blank" rel="noreferrer">
          Instagram @{IG}
        </a>
      </footer>

      {work && (
        <div className="view" ref={viewRef} role="dialog" aria-modal="true" aria-label={work.title}>
          <article className="view__body">
            <header className="view__head">
              <h2>{work.title}</h2>
              <p className="view__tag">{work.tag}</p>
              <p className="view__ja">{work.ja}</p>
              <p className="view__en" lang="en">{work.en}</p>
              {(work.video || work.link || work.reels) && (
                <p className="view__links">
                  {work.video && (
                    <a href={work.video} target="_blank" rel="noreferrer">
                      Video ↗
                    </a>
                  )}
                  {work.link && (
                    <a href={work.link} target="_blank" rel="noreferrer">
                      Website ↗
                    </a>
                  )}
                  {work.reels?.map((url, i) => (
                    <a key={url} href={url} target="_blank" rel="noreferrer">
                      Instagram{work.reels.length > 1 ? ` ${i + 1}` : ''} ↗
                    </a>
                  ))}
                </p>
              )}
            </header>
            {work.media.map((src, i) =>
              src.endsWith('.mp4') ? (
                <video key={src} src={src} autoPlay muted loop playsInline preload="metadata" />
              ) : (
                <img key={src} src={src} alt={`${work.title} ${i + 1}`} loading={i < 2 ? 'eager' : 'lazy'} />
              ),
            )}
          </article>
          <button className="view__btn view__close" onClick={() => setOpen(null)} aria-label="閉じる">
            ×
          </button>
          <button className="view__btn view__prev" onClick={() => go(-1)} aria-label="前の作品">
            ←
          </button>
          <button className="view__btn view__next" onClick={() => go(1)} aria-label="次の作品">
            →
          </button>
        </div>
      )}
    </>
  )
}
