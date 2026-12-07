import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { createBubbleMaterial, popSound } from '../three/bubbleMaterial.js'

// 画面全体を昇る3Dのシャボン玉。キャンバス自体はクリックを通し、
// #root でポインターを拾って玉だけ当たり判定する。
const COUNT = 14
const DROPS = 64

export default function BubbleLayer() {
  return (
    <Canvas
      className="bubble-layer"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50 }}
      eventSource={document.getElementById('root')}
      eventPrefix="client"
      camera={{ position: [0, 0, 10], fov: 40 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
    >
      <Bubbles />
    </Canvas>
  )
}

function Bubbles() {
  const { viewport, size } = useThree()
  const pxToWorld = viewport.height / size.height
  const mobile = size.width < 640

  const geo = useMemo(() => new THREE.SphereGeometry(1, 48, 48), [])
  const items = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        mat: createBubbleMaterial(Math.random() * 10),
        state: spawn(true),
        key: i,
      })),
    [],
  )
  const meshes = useRef([])
  const drops = useRef(Array.from({ length: DROPS }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 0 })))
  const dropMesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  function spawn(initial) {
    const px = 26 + Math.random() * 74
    return {
      px,
      x: (Math.random() - 0.5) * 0.95,
      y: initial ? Math.random() : -0.1,
      speed: 0.018 + Math.random() * 0.02,
      sway: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      pop: -1,
    }
  }

  const burst = (pos, r) => {
    let n = 0
    for (const d of drops.current) {
      if (d.life > 0) continue
      d.life = 1
      d.p.copy(pos)
      const a = Math.random() * Math.PI * 2
      const sp = r * (2.2 + Math.random() * 2)
      d.v.set(Math.cos(a) * sp, Math.sin(a) * sp, (Math.random() - 0.5) * sp)
      d.s = r * (0.05 + Math.random() * 0.06)
      if (++n >= 10) break
    }
  }

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05)
    const t = state.clock.elapsedTime
    const H = viewport.height
    const W = viewport.width

    items.forEach((it, i) => {
      const s = it.state
      const m = meshes.current[i]
      if (!m) return
      const r = (s.px / 2) * pxToWorld * (mobile ? 0.65 : 1)
      it.mat.uniforms.uTime.value = t

      if (s.pop >= 0) {
        s.pop += dt
        const k = s.pop / 0.22
        m.scale.setScalar(r * (1 + k * 0.4))
        it.mat.uniforms.uOpacity.value = Math.max(0, 1 - k)
        if (s.pop > 1.2) it.state = spawn(false)
        return
      }

      s.y += s.speed * dt * (H / 6)
      const y = -H / 2 - r + s.y * (H + 2 * r)
      const x = s.x * W + Math.sin(t * 0.5 + s.phase) * s.sway
      m.position.set(x, y, 0)
      m.scale.setScalar(r)
      m.rotation.y = t * 0.2 + s.phase
      it.mat.uniforms.uOpacity.value = Math.min(1, it.mat.uniforms.uOpacity.value + dt * 2)
      if (y > H / 2 + r) it.state = { ...spawn(false), y: -0.02 }
      m.userData.r = r
    })

    // 弾けたしずく
    const dm = dropMesh.current
    drops.current.forEach((d, i) => {
      if (d.life > 0) {
        d.life -= dt * 1.8
        d.v.y -= dt * 2.5
        d.p.addScaledVector(d.v, dt)
        dummy.position.copy(d.p)
        dummy.scale.setScalar(Math.max(0, d.s * d.life))
      } else {
        dummy.scale.setScalar(0)
      }
      dummy.updateMatrix()
      dm.setMatrixAt(i, dummy.matrix)
    })
    dm.instanceMatrix.needsUpdate = true
  })

  return (
    <>
      {items.map((it, i) => (
        <mesh
          key={it.key}
          ref={(el) => (meshes.current[i] = el)}
          geometry={geo}
          material={it.mat}
          onPointerDown={(e) => {
            const s = items[i].state
            if (s.pop >= 0) return
            e.stopPropagation()
            s.pop = 0
            popSound()
            burst(e.object.position, e.object.userData.r || 0.3)
            navigator.vibrate?.(8)
          }}
        />
      ))}
      <instancedMesh ref={dropMesh} args={[null, null, DROPS]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#e9fdff" transparent opacity={0.9} />
      </instancedMesh>
    </>
  )
}
