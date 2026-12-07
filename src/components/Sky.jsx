// ヒーローの背景（3Dの後ろ）：青空のグラデーション、太陽、レンズフレア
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
    </div>
  )
}
