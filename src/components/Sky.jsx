// ヒーローの背景：青空・雲・ガラスの塔・芝生の丘・レンズフレア
export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__sun" />
      <div className="sky__flare">
        <i style={{ '--d': '0.18', '--s': '70px' }} />
        <i style={{ '--d': '0.34', '--s': '26px' }} />
        <i style={{ '--d': '0.52', '--s': '110px' }} />
        <i style={{ '--d': '0.7', '--s': '40px' }} />
      </div>

      <div className="clouds clouds--far">
        <Cloud x="4%" y="16%" w={260} />
        <Cloud x="58%" y="8%" w={200} />
        <Cloud x="34%" y="4%" w={170} />
      </div>
      <div className="clouds clouds--near">
        <Cloud x="-8%" y="44%" w={380} />
        <Cloud x="70%" y="40%" w={320} />
      </div>

      <svg className="scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="glassTower" x1="0" x2="1">
            <stop offset="0" stopColor="#bdf3ff" />
            <stop offset=".35" stopColor="#5cc8e8" />
            <stop offset=".6" stopColor="#2aa6cf" />
            <stop offset="1" stopColor="#8fe3f5" />
          </linearGradient>
          <linearGradient id="glassTower2" x1="0" x2="1">
            <stop offset="0" stopColor="#e6fbff" />
            <stop offset=".5" stopColor="#8ad6ec" />
            <stop offset="1" stopColor="#c8f2fb" />
          </linearGradient>
          <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9be35a" />
            <stop offset="1" stopColor="#4fb323" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fe03c" />
            <stop offset=".45" stopColor="#4cc11a" />
            <stop offset="1" stopColor="#2f9a0e" />
          </linearGradient>
          <linearGradient id="hillShine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9f4ff" />
            <stop offset="1" stopColor="#2fb7e6" />
          </linearGradient>
          <linearGradient id="ring" x1="0" x2="1">
            <stop offset="0" stopColor="#2bc4c9" />
            <stop offset=".5" stopColor="#c9fffb" />
            <stop offset="1" stopColor="#1aa9b8" />
          </linearGradient>
        </defs>

        {/* 遠くのガラスの塔 */}
        <g opacity=".55">
          <rect x="250" y="440" width="46" height="230" rx="23" fill="url(#glassTower2)" />
          <rect x="1060" y="420" width="52" height="260" rx="26" fill="url(#glassTower2)" />
          <rect x="1180" y="470" width="40" height="200" rx="8" fill="url(#glassTower2)" />
          <rect x="140" y="480" width="38" height="200" rx="8" fill="url(#glassTower2)" />
        </g>

        {/* リング */}
        <ellipse cx="1000" cy="470" rx="92" ry="104" fill="none" stroke="url(#ring)" strokeWidth="13" opacity=".9" />

        {/* 手前の塔 */}
        <g className="towers">
          <path d="M330 690 V430 Q330 360 375 340 Q420 360 420 430 V690 Z" fill="url(#glassTower)" />
          <path d="M438 690 V380 Q438 330 470 316 Q502 330 502 380 V690 Z" fill="url(#glassTower)" />
          <rect x="880" y="400" width="66" height="290" rx="30" fill="url(#glassTower)" />
          <path d="M1110 690 V460 Q1110 410 1150 396 Q1190 410 1190 460 V690 Z" fill="url(#glassTower)" />
          {/* 窓の反射 */}
          <g stroke="#fff" strokeOpacity=".55" strokeWidth="2">
            <path d="M345 450 H405 M345 490 H405 M345 530 H405 M345 570 H405 M345 610 H405" />
            <path d="M450 400 H490 M450 440 H490 M450 480 H490 M450 520 H490 M450 560 H490" />
            <path d="M892 430 H934 M892 470 H934 M892 510 H934 M892 550 H934 M892 590 H934" />
            <path d="M1122 480 H1178 M1122 520 H1178 M1122 560 H1178 M1122 600 H1178" />
          </g>
          <g fill="#fff" opacity=".6">
            <rect x="342" y="380" width="8" height="300" rx="4" />
            <rect x="447" y="350" width="6" height="330" rx="3" />
            <rect x="890" y="420" width="7" height="260" rx="3.5" />
            <rect x="1120" y="430" width="7" height="250" rx="3.5" />
          </g>
          {/* 風車 */}
          <g className="turbine" transform="translate(650 520)">
            <rect x="-3" y="0" width="6" height="170" rx="3" fill="#f4fbff" />
            <g className="turbine__blades">
              <path d="M0 0 Q8 -40 0 -78 Q-6 -40 0 0" fill="#fff" />
              <path d="M0 0 Q8 -40 0 -78 Q-6 -40 0 0" fill="#fff" transform="rotate(120)" />
              <path d="M0 0 Q8 -40 0 -78 Q-6 -40 0 0" fill="#fff" transform="rotate(240)" />
            </g>
            <circle r="7" fill="#dff7ff" stroke="#9fdcf0" />
          </g>
          <g className="turbine turbine--slow" transform="translate(740 560)">
            <rect x="-2.5" y="0" width="5" height="130" rx="2.5" fill="#f4fbff" />
            <g className="turbine__blades">
              <path d="M0 0 Q7 -32 0 -60 Q-5 -32 0 0" fill="#fff" />
              <path d="M0 0 Q7 -32 0 -60 Q-5 -32 0 0" fill="#fff" transform="rotate(120)" />
              <path d="M0 0 Q7 -32 0 -60 Q-5 -32 0 0" fill="#fff" transform="rotate(240)" />
            </g>
            <circle r="5.5" fill="#dff7ff" stroke="#9fdcf0" />
          </g>
        </g>

        {/* 奥の丘 */}
        <path d="M0 640 Q240 560 520 620 T1040 600 T1440 610 V900 H0 Z" fill="url(#hillBack)" />
        {/* 湖 */}
        <path d="M700 676 Q960 640 1250 668 Q1340 690 1240 712 Q960 744 700 716 Q620 696 700 676 Z" fill="url(#lake)" />
        <path d="M760 684 Q960 662 1180 678" stroke="#fff" strokeOpacity=".8" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* 手前の丘 */}
        <path d="M0 730 Q300 650 640 720 Q980 790 1440 690 V900 H0 Z" fill="url(#hillFront)" />
        <path d="M0 742 Q300 668 640 736 Q980 804 1440 706 V740 Q980 830 640 762 Q300 694 0 770 Z" fill="url(#hillShine)" opacity=".55" />
        {/* 小さな木 */}
        <g className="trees">
          <Tree x={150} y={706} s={1} />
          <Tree x={210} y={700} s={0.75} />
          <Tree x={1290} y={706} s={1.1} />
          <Tree x={1350} y={712} s={0.8} />
          <Tree x={560} y={712} s={0.7} />
        </g>
      </svg>
    </div>
  )
}

function Cloud({ x, y, w }) {
  return <div className="cloud" style={{ left: x, top: y, '--w': `clamp(${w * 0.4}px, ${(w / 14.4).toFixed(2)}vw, ${w}px)` }} />
}

function Tree({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-6" width="6" height="26" rx="3" fill="#7a9a52" />
      <circle cx="0" cy="-20" r="22" fill="#5ccc2b" />
      <circle cx="-7" cy="-27" r="9" fill="#b6f57e" opacity=".8" />
    </g>
  )
}
