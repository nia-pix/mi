import * as THREE from 'three'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server.browser'
import Thumb from '../components/Thumb.jsx'

// 作品サムネイル(SVG)＋キャプションを1枚のテクスチャに焼く。デバイスの画面に貼る。
const W = 960
const H = 780

function loadSvg(art) {
  let svg = renderToStaticMarkup(createElement(Thumb, { art }))
  svg = svg.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"`)
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = reject
    img.src = url
  })
}

export async function makeScreenTexture(work, index, total) {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')
  const img = await loadSvg(work.art)
  g.drawImage(img, 0, 0, W, H)

  // つやの反射
  const shine = g.createLinearGradient(0, 0, W * 0.6, H * 0.7)
  shine.addColorStop(0, 'rgba(255,255,255,0.45)')
  shine.addColorStop(0.45, 'rgba(255,255,255,0)')
  g.fillStyle = shine
  g.fillRect(0, 0, W, H)

  // ドット
  const dotY = 44
  const gap = 26
  const start = W / 2 - ((total - 1) * gap) / 2 - 12
  for (let i = 0; i < total; i++) {
    g.fillStyle = i === index ? '#ffffff' : 'rgba(255,255,255,0.55)'
    const x = start + i * gap + (i > index ? 24 : 0)
    g.beginPath()
    if (i === index) g.roundRect(x - 9, dotY - 9, 42, 18, 9)
    else g.arc(x, dotY, 9, 0, Math.PI * 2)
    g.fill()
  }

  // キャプション
  const ph = 104
  const py = H - ph - 28
  g.fillStyle = 'rgba(255,255,255,0.72)'
  g.strokeStyle = 'rgba(255,255,255,0.95)'
  g.lineWidth = 3
  g.beginPath()
  g.roundRect(28, py, W - 56, ph, 34)
  g.fill()
  g.stroke()
  g.fillStyle = '#0d4a6e'
  g.textBaseline = 'middle'
  g.font = '600 44px "Segoe UI", "Hiragino Sans", system-ui, sans-serif'
  g.fillText(work.title, 64, py + ph / 2 + 2)
  g.font = '500 30px "Segoe UI", system-ui, sans-serif'
  g.globalAlpha = 0.65
  const num = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  g.fillText(num, W - 64 - g.measureText(num).width, py + ph / 2 + 2)
  g.globalAlpha = 1

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}
