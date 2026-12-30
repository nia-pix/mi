// 作品サムネイル（仮の絵・白黒）。本番では作品の画像に差し替える。
const scenes = {
  orb: (
    <>
      <rect width="400" height="300" fill="#f2f2f2" />
      <circle cx="200" cy="150" r="78" fill="#111" />
    </>
  ),
  drop: (
    <>
      <rect width="400" height="300" fill="#111" />
      <path d="M200 70 C 230 120, 256 152, 256 184 A 56 56 0 0 1 144 184 C 144 152, 170 120, 200 70 Z" fill="#f2f2f2" />
    </>
  ),
  leaf: (
    <>
      <rect width="400" height="300" fill="#e6e6e6" />
      <path d="M130 220 C 120 130, 200 72, 280 80 C 290 166, 220 230, 130 220 Z" fill="#111" />
      <path d="M136 214 C 186 170, 232 128, 276 86" stroke="#e6e6e6" strokeWidth="3" fill="none" />
    </>
  ),
  ring: (
    <>
      <rect width="400" height="300" fill="#f2f2f2" />
      <circle cx="200" cy="150" r="74" fill="none" stroke="#111" strokeWidth="18" />
    </>
  ),
  wave: (
    <>
      <rect width="400" height="300" fill="#f2f2f2" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M0 ${110 + i * 24} C 70 ${90 + i * 24}, 130 ${130 + i * 24}, 200 ${110 + i * 24} S 330 ${90 + i * 24}, 400 ${110 + i * 24}`}
          stroke="#111"
          strokeWidth="3"
          fill="none"
        />
      ))}
    </>
  ),
  globe: (
    <>
      <rect width="400" height="300" fill="#111" />
      <circle cx="200" cy="150" r="80" fill="none" stroke="#f2f2f2" strokeWidth="3" />
      <ellipse cx="200" cy="150" rx="34" ry="80" fill="none" stroke="#f2f2f2" strokeWidth="3" />
      <path d="M120 150 H280 M132 110 H268 M132 190 H268" stroke="#f2f2f2" strokeWidth="3" />
    </>
  ),
}

export default function Thumb({ art }) {
  return (
    <svg className="thumb" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {scenes[art]}
    </svg>
  )
}
