// 作品サムネイル（仮の絵）。本番では作品の画像や動画に差し替える。
import { useId } from 'react'

export default function Thumb({ art }) {
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${uid}-${n}`
  const url = (n) => `url(#${id(n)})`

  const defs = (
    <defs>
      <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1f8ff0" />
        <stop offset=".65" stopColor="#8fd8ff" />
        <stop offset="1" stopColor="#eaf9ff" />
      </linearGradient>
      <linearGradient id={id('mist')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e9faff" />
        <stop offset="1" stopColor="#9fe3f7" />
      </linearGradient>
      <linearGradient id={id('meadow')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d9f7a8" />
        <stop offset="1" stopColor="#7ccf3e" />
      </linearGradient>
      <linearGradient id={id('grass')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9cec55" />
        <stop offset="1" stopColor="#3aa612" />
      </linearGradient>
      <radialGradient id={id('aqua')} cx=".36" cy=".3" r=".8">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".22" stopColor="#c9f5ff" />
        <stop offset=".65" stopColor="#22b2ea" />
        <stop offset="1" stopColor="#0670b5" />
      </radialGradient>
      <radialGradient id={id('leaf')} cx=".35" cy=".3" r=".9">
        <stop offset="0" stopColor="#d8ffa6" />
        <stop offset=".5" stopColor="#5fcf22" />
        <stop offset="1" stopColor="#2c8f0c" />
      </radialGradient>
      <linearGradient id={id('ring')} x1="0" x2="1">
        <stop offset="0" stopColor="#1fb8c7" />
        <stop offset=".5" stopColor="#d8fffb" />
        <stop offset="1" stopColor="#0d97b0" />
      </linearGradient>
      <filter id={id('blur')}>
        <feGaussianBlur stdDeviation="8" />
      </filter>
      <filter id={id('blur2')}>
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  )

  const shine = (cx, cy, rx, ry, rot = -30) => (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity=".85" transform={`rotate(${rot} ${cx} ${cy})`} filter={url('blur2')} />
  )

  const scenes = {
    orb: (
      <>
        <rect width="400" height="260" fill={url('sky')} />
        <ellipse cx="200" cy="300" rx="320" ry="90" fill={url('grass')} />
        <ellipse cx="200" cy="226" rx="64" ry="10" fill="#1d6a0c" opacity=".35" filter={url('blur2')} />
        <circle cx="200" cy="146" r="70" fill={url('aqua')} />
        {shine(176, 112, 30, 14)}
        <ellipse cx="206" cy="180" rx="44" ry="14" fill="#b8f6ff" opacity=".45" filter={url('blur2')} />
      </>
    ),
    drop: (
      <>
        <rect width="400" height="260" fill={url('mist')} />
        <ellipse cx="200" cy="232" rx="58" ry="9" fill="#2a86b0" opacity=".25" filter={url('blur2')} />
        <path d="M200 44 C 232 98, 262 132, 262 168 A 62 62 0 0 1 138 168 C 138 132, 168 98, 200 44 Z" fill={url('aqua')} />
        {shine(176, 150, 12, 26, 15)}
        <circle cx="226" cy="196" r="6" fill="#fff" opacity=".6" />
      </>
    ),
    leaf: (
      <>
        <rect width="400" height="260" fill={url('meadow')} />
        <ellipse cx="206" cy="226" rx="80" ry="10" fill="#2f7a12" opacity=".3" filter={url('blur2')} />
        <path d="M120 200 C 110 110, 200 52, 290 60 C 300 150, 220 214, 120 200 Z" fill={url('leaf')} />
        <path d="M126 196 C 180 150, 230 110, 284 66" stroke="#2c8a10" strokeWidth="3" fill="none" opacity=".6" />
        {shine(176, 112, 40, 10, -38)}
      </>
    ),
    ring: (
      <>
        <rect width="400" height="260" fill={url('sky')} />
        <circle cx="300" cy="40" r="60" fill="#fff" opacity=".5" filter={url('blur')} />
        <ellipse cx="200" cy="132" rx="84" ry="92" fill="none" stroke={url('ring')} strokeWidth="22" />
        <ellipse cx="200" cy="132" rx="84" ry="92" fill="none" stroke="#fff" strokeWidth="4" opacity=".7" strokeDasharray="90 500" strokeDashoffset="-330" strokeLinecap="round" />
      </>
    ),
    wave: (
      <>
        <rect width="400" height="260" fill="#eefbff" />
        <path d="M0 130 C 80 100, 160 160, 240 130 S 360 100, 400 120 V260 H0 Z" fill="#7fdcff" opacity=".7" />
        <path d="M0 160 C 90 130, 170 190, 260 160 S 370 140, 400 156 V260 H0 Z" fill="#2fb5ef" opacity=".8" />
        <path d="M0 198 C 100 172, 190 222, 280 196 S 380 182, 400 192 V260 H0 Z" fill="#0b88cf" />
        <path d="M10 128 C 70 106, 140 150, 200 136" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" filter={url('blur2')} />
      </>
    ),
    globe: (
      <>
        <rect width="400" height="260" fill={url('sky')} />
        <circle cx="200" cy="130" r="86" fill={url('aqua')} />
        <g fill="#5fcf2a" opacity=".85" filter={url('blur2')}>
          <path d="M150 96 Q170 74 202 88 Q214 108 190 120 Q168 130 158 118 Q140 108 150 96Z" />
          <path d="M214 142 Q244 130 262 152 Q258 182 230 190 Q210 176 214 142Z" />
        </g>
        {shine(170, 90, 34, 12)}
        <ellipse cx="100" cy="214" rx="90" ry="22" fill="#fff" opacity=".9" filter={url('blur')} />
        <ellipse cx="320" cy="60" rx="60" ry="14" fill="#fff" opacity=".8" filter={url('blur')} />
      </>
    ),
  }

  return (
    <svg className="thumb" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {defs}
      {scenes[art]}
    </svg>
  )
}
