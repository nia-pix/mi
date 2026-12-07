import { useCallback, useEffect, useRef, useState } from 'react'

// 画面全体をゆっくり昇るシャボン玉。タップで弾ける。
const COUNT = 14
let seq = 0

function makeBubble(initial = false) {
  const size = 26 + Math.random() * 74
  return {
    id: ++seq,
    size,
    left: Math.random() * 96,
    dur: 16 + Math.random() * 18,
    delay: initial ? -Math.random() * 30 : Math.random() * 3,
    sway: 14 + Math.random() * 30,
    popped: false,
  }
}

let audioCtx
function popSound() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)()
    const t = audioCtx.currentTime
    const o = audioCtx.createOscillator()
    const g = audioCtx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(900 + Math.random() * 500, t)
    o.frequency.exponentialRampToValueAtTime(180, t + 0.09)
    g.gain.setValueAtTime(0.18, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12)
    o.connect(g).connect(audioCtx.destination)
    o.start(t)
    o.stop(t + 0.13)
  } catch {
    /* 音が鳴らなくても問題なし */
  }
}

export default function Bubbles() {
  const [bubbles, setBubbles] = useState(() => Array.from({ length: COUNT }, () => makeBubble(true)))
  const [splashes, setSplashes] = useState([])
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const pop = useCallback((e, id) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const splash = {
      id,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      r: rect.width / 2,
    }
    popSound()
    setSplashes((s) => [...s, splash])
    setBubbles((bs) => bs.map((b) => (b.id === id ? { ...b, popped: true } : b)))
    later(() => setSplashes((s) => s.filter((x) => x.id !== id)), 700)
    later(() => setBubbles((bs) => bs.map((b) => (b.id === id ? makeBubble() : b))), 1400)
  }, [])

  return (
    <div className="bubbles">
      {bubbles.map((b) => (
        <button
          key={b.id}
          type="button"
          aria-label="シャボン玉"
          tabIndex={-1}
          className={`bubble${b.popped ? ' is-popped' : ''}`}
          style={{
            '--size': `${b.size}px`,
            '--dur': `${b.dur}s`,
            '--delay': `${b.delay}s`,
            '--sway': `${b.sway}px`,
            left: `${b.left}%`,
          }}
          onPointerDown={(e) => !b.popped && pop(e, b.id)}
        >
          <span className="bubble__body" />
        </button>
      ))}
      {splashes.map((s) => (
        <div key={s.id} className="splash" style={{ left: s.x, top: s.y, '--r': `${s.r}px` }}>
          <span className="splash__ring" />
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{ '--a': `${i * 45 + Math.random() * 20}deg` }} />
          ))}
        </div>
      ))}
    </div>
  )
}
