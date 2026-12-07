import { useRef } from 'react'
import Thumb from './Thumb.jsx'

// AirPodsケースのような白いつやつやデバイス。ホイールで作品をめくる。
export default function Pod({ works, index, setIndex }) {
  const work = works[index]
  const step = (d) => setIndex((i) => (i + d + works.length) % works.length)
  const drag = useRef(null)

  const angleOf = (e, el) => {
    const r = el.getBoundingClientRect()
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2))
  }

  const onDown = (e) => {
    if (e.target.closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { a: angleOf(e, e.currentTarget), acc: 0 }
  }
  const onMove = (e) => {
    if (!drag.current) return
    const a = angleOf(e, e.currentTarget)
    let d = a - drag.current.a
    if (d > Math.PI) d -= 2 * Math.PI
    if (d < -Math.PI) d += 2 * Math.PI
    drag.current.a = a
    drag.current.acc += d
    const notch = Math.PI / 5
    while (Math.abs(drag.current.acc) > notch) {
      const dir = Math.sign(drag.current.acc)
      step(dir)
      drag.current.acc -= dir * notch
      navigator.vibrate?.(4)
    }
  }
  const onUp = () => (drag.current = null)

  return (
    <div className="pod">
      <div className="pod__case">
        <div className="pod__lid">
          <span className="pod__seam" />
          <span className="pod__led" />
        </div>

        <div className="pod__screen">
          <div key={work.id} className="pod__slide">
            <Thumb art={work.art} />
          </div>
          <div className="pod__caption">
            <strong>{work.title}</strong>
            <span>
              {String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
            </span>
          </div>
          <div className="pod__dots">
            {works.map((w, i) => (
              <i key={w.id} className={i === index ? 'on' : ''} />
            ))}
          </div>
        </div>

        <div
          className="wheel"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          role="group"
          aria-label="作品ホイール"
        >
          <button className="wheel__key wheel__key--top" onClick={() => step(-1)} aria-label="前へ">
            ⌃
          </button>
          <button className="wheel__key wheel__key--left" onClick={() => step(-1)} aria-label="前へ">
            ‹
          </button>
          <button className="wheel__key wheel__key--right" onClick={() => step(1)} aria-label="次へ">
            ›
          </button>
          <button className="wheel__key wheel__key--bottom" onClick={() => step(1)} aria-label="次へ">
            ⌄
          </button>
          <a className="wheel__center" href={`#work-${work.id}`} aria-label={`${work.title} を見る`}>
            <span />
          </a>
        </div>
      </div>
      <div className="pod__shadow" />
    </div>
  )
}
