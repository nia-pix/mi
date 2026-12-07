// 作品サムネイル（仮の絵）。本番では画像や動画に差し替える。
import { useId } from 'react'

export default function Thumb({ art }) {
  const uid = useId().replace(/:/g, '')
  const id = (n) => `${uid}-${n}`
  const url = (n) => `url(#${id(n)})`

  const sky = (
    <>
      <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a9df4" />
        <stop offset=".7" stopColor="#9fe0ff" />
        <stop offset="1" stopColor="#e6f9ff" />
      </linearGradient>
      <linearGradient id={id('grass')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9be84a" />
        <stop offset="1" stopColor="#3aa612" />
      </linearGradient>
      <radialGradient id={id('orb')} cx=".35" cy=".3" r=".75">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".25" stopColor="#c8f6ff" />
        <stop offset=".7" stopColor="#24b4e8" />
        <stop offset="1" stopColor="#0a7fc0" />
      </radialGradient>
      <linearGradient id={id('water')} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7fe4ff" />
        <stop offset="1" stopColor="#0c8fd0" />
      </linearGradient>
    </>
  )

  const scenes = {
    orb: (
      <>
        <rect width="400" height="260" fill={url('sky')} />
        <ellipse cx="200" cy="270" rx="300" ry="70" fill={url('grass')} />
        <ellipse cx="200" cy="214" rx="70" ry="12" fill="#2f8a10" opacity=".35" />
        <circle cx="200" cy="140" r="72" fill={url('orb')} />
        <path d="M150 112 Q170 82 214 78" stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".85" />
        <ellipse cx="200" cy="170" rx="50" ry="16" fill="#9ef3ff" opacity=".5" />
        <circle cx="232" cy="186" r="6" fill="#fff" opacity=".7" />
      </>
    ),
    reef: (
      <>
        <rect width="400" height="260" fill={url('water')} />
        <path d="M0 40 Q100 20 200 40 T400 40" stroke="#fff" strokeOpacity=".4" strokeWidth="6" fill="none" />
        <path d="M0 260 V220 Q60 200 100 218 Q160 190 220 214 Q300 196 400 214 V260 Z" fill="#f1e6c4" />
        <g fill="#45d16a">
          <path d="M60 220 Q50 180 66 150 Q72 186 74 220Z" />
          <path d="M320 218 Q306 170 330 140 Q336 180 336 218Z" />
          <path d="M340 220 Q350 186 344 162 Q360 190 352 220Z" />
        </g>
        <Fish x={130} y={110} c1="#ff9f1a" c2="#fff" />
        <Fish x={250} y={150} c1="#1e7bff" c2="#ffd31a" flip s={0.8} />
        <Fish x={190} y={70} c1="#ffd31a" c2="#1e7bff" s={0.6} />
        <g fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2">
          <circle cx="90" cy="90" r="6" />
          <circle cx="100" cy="64" r="4" />
          <circle cx="300" cy="80" r="7" />
        </g>
      </>
    ),
    leaf: (
      <>
        <rect width="400" height="260" fill="#e9fbff" />
        <rect x="24" y="24" width="352" height="212" rx="16" fill={url('sky')} />
        <path d="M110 200 Q100 90 240 60 Q300 160 160 210 Q130 218 110 200Z" fill="#5fd12a" />
        <path d="M118 196 Q180 140 236 66" stroke="#2f9a0e" strokeWidth="4" fill="none" />
        <path d="M130 170 Q150 100 220 76" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".5" fill="none" />
        <rect x="270" y="170" width="86" height="44" rx="22" fill="#fff" opacity=".85" />
        <circle cx="292" cy="192" r="12" fill={url('orb')} />
      </>
    ),
    city: (
      <>
        <rect width="400" height="260" fill={url('sky')} />
        <ellipse cx="270" cy="112" rx="40" ry="46" fill="none" stroke="#2bc4c9" strokeWidth="7" />
        <g fill="#56c3e6">
          <path d="M80 220 V100 Q80 70 104 60 Q128 70 128 100 V220Z" />
          <rect x="146" y="80" width="34" height="140" rx="16" />
          <rect x="300" y="110" width="40" height="110" rx="8" />
        </g>
        <g fill="#fff" opacity=".55">
          <rect x="88" y="80" width="5" height="130" rx="2.5" />
          <rect x="152" y="96" width="5" height="114" rx="2.5" />
        </g>
        <path d="M0 210 Q200 180 400 206 V260 H0Z" fill={url('grass')} />
      </>
    ),
    wave: (
      <>
        <rect width="400" height="260" fill="#dff7ff" />
        <path d="M0 120 Q50 90 100 120 T200 120 T300 120 T400 120 V260 H0Z" fill="#79dbff" />
        <path d="M0 150 Q50 120 100 150 T200 150 T300 150 T400 150 V260 H0Z" fill="#2fb7ef" />
        <path d="M0 190 Q50 165 100 190 T200 190 T300 190 T400 190 V260 H0Z" fill="#0e8fd6" />
        <path d="M10 118 Q50 94 92 116" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="300" cy="64" r="30" fill="#fff8c4" />
        <circle cx="300" cy="64" r="48" fill="#fff8c4" opacity=".35" />
      </>
    ),
    globe: (
      <>
        <rect width="400" height="260" fill={url('sky')} />
        <circle cx="200" cy="130" r="88" fill={url('orb')} />
        <g fill="#62d23a" opacity=".9">
          <path d="M150 90 Q170 70 200 84 Q214 104 190 118 Q170 130 160 116 Q140 106 150 90Z" />
          <path d="M214 140 Q244 128 262 150 Q258 182 230 190 Q210 176 214 140Z" />
        </g>
        <path d="M140 92 Q162 58 210 52" stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".8" />
        <ellipse cx="90" cy="210" rx="70" ry="22" fill="#fff" opacity=".9" />
        <ellipse cx="320" cy="56" rx="50" ry="16" fill="#fff" opacity=".85" />
      </>
    ),
  }

  return (
    <svg className="thumb" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>{sky}</defs>
      {scenes[art]}
    </svg>
  )
}

export function Fish({ x = 0, y = 0, c1, c2, flip, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-30 0 L-46 -14 L-42 0 L-46 14Z" fill={c1} />
      <ellipse cx="0" cy="0" rx="32" ry="20" fill={c1} />
      <path d="M-6 -19 Q-2 0 -6 19" stroke={c2} strokeWidth="7" fill="none" />
      <path d="M10 -18 Q16 0 10 18" stroke={c2} strokeWidth="4" fill="none" opacity=".8" />
      <circle cx="18" cy="-4" r="4" fill="#fff" />
      <circle cx="19" cy="-4" r="2" fill="#0b2a44" />
      <path d="M-14 -12 Q4 -20 20 -10" stroke="#fff" strokeOpacity=".6" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  )
}
