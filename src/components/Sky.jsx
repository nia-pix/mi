// ヒーローの背景：写真っぽい空、やわらかい雲、つやのある芝生の丘
export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__sun" />
      <div className="sky__cloud sky__cloud--a" />
      <div className="sky__cloud sky__cloud--b" />
      <div className="sky__cloud sky__cloud--c" />

      <svg className="sky__land" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c6f08e" />
            <stop offset="1" stopColor="#7fd145" />
          </linearGradient>
          <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8f05a" />
            <stop offset=".25" stopColor="#5fd024" />
            <stop offset=".7" stopColor="#38ad12" />
            <stop offset="1" stopColor="#2b960c" />
          </linearGradient>
          <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="haze">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
          <filter id="grass" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" seed="3" />
            <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.35  0 0 0 0 0  0 0 0 1.4 -0.55" />
          </filter>
          <clipPath id="nearClip">
            <path d="M0 700 C 260 610, 620 600, 900 640 S 1300 700, 1440 660 V900 H0 Z" />
          </clipPath>
        </defs>

        {/* 遠くの丘（かすんでいる） */}
        <path d="M0 640 C 300 560, 700 590, 1000 600 S 1340 560, 1440 590 V900 H0 Z" fill="url(#hillFar)" filter="url(#haze)" />
        {/* 手前の丘 */}
        <path d="M0 700 C 260 610, 620 600, 900 640 S 1300 700, 1440 660 V900 H0 Z" fill="url(#hillNear)" />
        <rect width="1440" height="900" filter="url(#grass)" clipPath="url(#nearClip)" opacity=".5" />
        {/* 丘の稜線のつや */}
        <path
          d="M40 690 C 280 616, 620 606, 900 646 S 1290 704, 1420 668"
          fill="none"
          stroke="#f4ffe0"
          strokeWidth="10"
          strokeLinecap="round"
          opacity=".75"
          filter="url(#soft)"
        />
      </svg>
    </div>
  )
}
