import { useMemo } from 'react'
import * as THREE from 'three'
import { Environment, Lightformer } from '@react-three/drei'

// 反射用の環境：上が青空、地平線が白、下が芝生の緑。外部HDRIは使わない。
export default function SkyEnv({ resolution = 256, studio = false }) {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 16
    c.height = 256
    const g = c.getContext('2d')
    const grad = g.createLinearGradient(0, 0, 0, 256)
    const stops = studio
      ? [[0, '#8fd0ff'], [0.4, '#eef8ff'], [0.5, '#ffffff'], [0.6, '#e3e9ed'], [1, '#9aabb6']]
      : [[0, '#1580e6'], [0.3, '#5cbcff'], [0.47, '#dff6ff'], [0.5, '#ffffff'], [0.53, '#9be35a'], [1, '#2f8f10']]
    for (const [o, c] of stops) grad.addColorStop(o, c)
    g.fillStyle = grad
    g.fillRect(0, 0, 16, 256)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [studio])

  return (
    <Environment resolution={resolution} frames={1}>
      <mesh scale={60}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial map={tex} side={THREE.BackSide} toneMapped={false} />
      </mesh>
      {/* 太陽と窓のような光 */}
      <Lightformer form="circle" intensity={8} color="#fffbea" position={[8, 10, 6]} scale={4} />
      <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[-8, 4, 6]} scale={[8, 4, 1]} />
      <Lightformer form="rect" intensity={1.5} color="#e8f8ff" position={[0, 6, -10]} scale={[14, 3, 1]} />
      {studio && <Lightformer form="rect" intensity={4} color="#ffffff" position={[0, 9, 2]} rotation-x={Math.PI / 2} scale={[10, 1.2, 1]} />}
      {studio && <Lightformer form="rect" intensity={2} color="#ffffff" position={[9, 1, 3]} rotation-y={-Math.PI / 2} scale={[1, 8, 1]} />}
    </Environment>
  )
}
