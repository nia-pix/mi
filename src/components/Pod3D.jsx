import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, RoundedBox } from '@react-three/drei'
import SkyEnv from '../three/SkyEnv.jsx'
import useInView from '../three/useInView.js'
import { makeScreenTexture } from '../three/screenTexture.js'

// AirPodsケースのような白いつやつやの3Dデバイス。ホイールで作品をめくる。
const W = 3.4
const H = 5.6
const D = 1.4
const R = 0.55
const SEAM_Y = 1.95
const SCREEN = { y: 0.55, w: 2.3, h: 1.87, r: 0.22 }
const WHEEL = { y: -1.4, r: 0.8 }
const FRONT = D / 2

export default function Pod3D({ works, index, setIndex }) {
  const wrap = useRef()
  const overlay = useRef()
  const inView = useInView(wrap)
  const press = useRef(0)

  const step = (d) => {
    press.current = 1
    setIndex((i) => (i + d + works.length) % works.length)
    navigator.vibrate?.(4)
  }

  // ホイール入力はキャンバスの上に重ねた透明な円で受ける（スマホのスクロールを邪魔しない）
  const drag = useRef(null)
  const angle = (e) => {
    const r = overlay.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    return { a: Math.atan2(dy, dx), dist: Math.hypot(dx, dy) / (r.width / 2) }
  }
  const onDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const { a, dist } = angle(e)
    drag.current = { a, start: a, acc: 0, moved: 0, dist }
  }
  const onMove = (e) => {
    if (!drag.current) return
    const { a } = angle(e)
    let d = a - drag.current.a
    if (d > Math.PI) d -= 2 * Math.PI
    if (d < -Math.PI) d += 2 * Math.PI
    drag.current.a = a
    drag.current.acc += d
    drag.current.moved += Math.abs(d)
    const notch = Math.PI / 5
    while (Math.abs(drag.current.acc) > notch) {
      const dir = Math.sign(drag.current.acc)
      step(dir)
      drag.current.acc -= dir * notch
    }
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d || d.moved > 0.25) return
    if (d.dist < 0.42) {
      press.current = 1
      document.getElementById(`work-${works[index].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    // 上・左 → 前、右・下 → 次
    const a = d.start
    const up = a < -Math.PI / 4 && a > (-3 * Math.PI) / 4
    const left = Math.abs(a) > (3 * Math.PI) / 4
    step(up || left ? -1 : 1)
  }

  return (
    <div ref={wrap} className="pod3d">
      <Canvas
        dpr={[1, 2]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 13], fov: 30 }}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1 }}
        style={{ touchAction: 'pan-y' }}
      >
        <SkyEnv studio />
        <directionalLight position={[4, 6, 8]} intensity={1.4} />
        <ambientLight intensity={0.25} />
        <Device works={works} index={index} overlay={overlay} press={press} />
        <ContactShadows position={[0, -H / 2 - 0.5, 0]} scale={9} blur={2.6} far={4} opacity={0.4} color="#0f5a3a" />
      </Canvas>
      <div
        ref={overlay}
        className="pod3d__wheel"
        role="group"
        aria-label="作品ホイール"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (drag.current = null)}
      />
      <div className="sr-only">
        <button onClick={() => step(-1)}>前の作品</button>
        <span aria-live="polite">{works[index].title}</span>
        <button onClick={() => step(1)}>次の作品</button>
      </div>
    </div>
  )
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

// ShapeGeometry の UV を 0..1 に正規化
function shapeGeo(w, h, r) {
  const g = new THREE.ShapeGeometry(roundedRectShape(w, h, r), 12)
  const uv = g.attributes.uv
  const pos = g.attributes.position
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5)
  return g
}

function Device({ works, index, overlay, press }) {
  const group = useRef()
  const wheel = useRef()
  const led = useRef()
  const front = useRef()
  const back = useRef()
  const fade = useRef(1)
  const { camera, size } = useThree()
  const [textures, setTextures] = useState([])

  useEffect(() => {
    let alive = true
    Promise.all(works.map((w, i) => makeScreenTexture(w, i, works.length))).then((t) => alive && setTextures(t))
    return () => {
      alive = false
    }
  }, [works])

  // 画面の切り替え：前の絵を後ろに回してクロスフェード
  const prev = useRef(index)
  useEffect(() => {
    if (!textures.length || !front.current) return
    back.current.map = textures[prev.current]
    back.current.needsUpdate = true
    front.current.map = textures[index]
    front.current.needsUpdate = true
    fade.current = prev.current === index ? 1 : 0
    prev.current = index
  }, [index, textures])

  const screenGeo = useMemo(() => shapeGeo(SCREEN.w, SCREEN.h, SCREEN.r), [])
  const bezelGeo = useMemo(() => shapeGeo(SCREEN.w + 0.12, SCREEN.h + 0.12, SCREEN.r + 0.06), [])
  const seamGeo = useMemo(
    () => new THREE.ExtrudeGeometry(roundedRectShape(W + 0.012, D + 0.012, R + 0.006), { depth: 0.018, bevelEnabled: false, curveSegments: 16 }),
    [],
  )

  const tmp = useMemo(() => new THREE.Vector3(), [])
  const tmp2 = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const g = group.current
    // ふわっと浮いて、ポインターの方へ少し傾く
    const ry = state.pointer.x * 0.35 + Math.sin(t * 0.5) * 0.08
    const rx = -state.pointer.y * 0.18 + Math.sin(t * 0.7) * 0.03
    g.rotation.y += (ry - g.rotation.y) * 0.06
    g.rotation.x += (rx - g.rotation.x) * 0.06
    g.position.y = Math.sin(t * 0.9) * 0.08

    // クリック時にホイールが少し沈む
    press.current = Math.max(0, press.current - dt * 6)
    wheel.current.position.z = FRONT + 0.03 - press.current * 0.02

    led.current.emissiveIntensity = 1.6 + Math.sin(t * 2.2) * 0.9

    if (fade.current < 1) {
      fade.current = Math.min(1, fade.current + dt * 3.5)
      front.current.opacity = fade.current
    }

    // HTMLの入力用の円をホイールの位置に合わせる
    if (overlay.current) {
      tmp.set(0, WHEEL.y, FRONT)
      wheel.current.parent.localToWorld(tmp)
      tmp2.set(WHEEL.r, WHEEL.y, FRONT)
      wheel.current.parent.localToWorld(tmp2)
      tmp.project(camera)
      tmp2.project(camera)
      const cx = (tmp.x * 0.5 + 0.5) * size.width
      const cy = (-tmp.y * 0.5 + 0.5) * size.height
      const ex = (tmp2.x * 0.5 + 0.5) * size.width
      const ey = (-tmp2.y * 0.5 + 0.5) * size.height
      const r = Math.hypot(ex - cx, ey - cy)
      const s = overlay.current.style
      s.width = s.height = `${r * 2}px`
      s.transform = `translate(${cx - r}px, ${cy - r}px)`
    }
  })

  return (
    <group ref={group}>
      {/* 本体 */}
      <RoundedBox args={[W, H, D]} radius={R} smoothness={8} bevelSegments={8} creaseAngle={0.6}>
        <meshPhysicalMaterial
          color="#fbfdfe"
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.06}
          sheen={0.3}
          sheenColor="#ffffff"
          envMapIntensity={1.15}
        />
      </RoundedBox>

      {/* フタの合わせ目 */}
      <mesh geometry={seamGeo} rotation-x={Math.PI / 2} position-y={SEAM_Y + 0.009}>
        <meshStandardMaterial color="#a9b6bf" roughness={0.6} />
      </mesh>

      {/* LED */}
      <mesh position={[0, SEAM_Y - 0.22, FRONT + 0.005]}>
        <circleGeometry args={[0.045, 24]} />
        <meshStandardMaterial ref={led} color="#5de34a" emissive="#5de34a" emissiveIntensity={2} toneMapped={false} />
      </mesh>

      {/* 画面 */}
      <group position={[0, SCREEN.y, FRONT + 0.004]}>
        <mesh geometry={bezelGeo}>
          <meshPhysicalMaterial color="#dfe8ee" roughness={0.3} clearcoat={1} />
        </mesh>
        <mesh geometry={screenGeo} position-z={0.002}>
          <meshBasicMaterial ref={back} toneMapped={false} color={textures.length ? '#ffffff' : '#9fdcff'} />
        </mesh>
        <mesh geometry={screenGeo} position-z={0.004}>
          <meshBasicMaterial ref={front} toneMapped={false} transparent color={textures.length ? '#ffffff' : '#9fdcff'} />
        </mesh>
        {/* ガラスの映り込み */}
        <mesh geometry={screenGeo} position-z={0.008}>
          <meshPhysicalMaterial transparent opacity={0.12} roughness={0} clearcoat={1} envMapIntensity={2.5} color="#ffffff" />
        </mesh>
      </group>

      {/* クリックホイール */}
      <group ref={wheel} position={[0, WHEEL.y, FRONT + 0.03]}>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[WHEEL.r, WHEEL.r + 0.02, 0.06, 96]} />
          <meshPhysicalMaterial color="#eef3f6" roughness={0.3} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position-z={0.04}>
          <cylinderGeometry args={[WHEEL.r * 0.4, WHEEL.r * 0.42, 0.06, 64]} />
          <meshPhysicalMaterial color="#f9fbfc" roughness={0.18} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh position-z={0.075} scale={[1, 1, 0.5]}>
          <sphereGeometry args={[0.075, 32, 16]} />
          <meshPhysicalMaterial color="#19b6ee" roughness={0.05} clearcoat={1} emissive="#0a86c8" emissiveIntensity={0.4} />
        </mesh>
        {/* 矢印 */}
        {[
          [0, 1, Math.PI / 2],
          [0, -1, -Math.PI / 2],
          [-1, 0, Math.PI],
          [1, 0, 0],
        ].map(([x, y, rot], i) => (
          <mesh key={i} position={[x * WHEEL.r * 0.72, y * WHEEL.r * 0.72, 0.035]} rotation-z={rot}>
            <circleGeometry args={[0.055, 3]} />
            <meshBasicMaterial color="#86a2b5" />
          </mesh>
        ))}
      </group>
    </group>
  )
}
