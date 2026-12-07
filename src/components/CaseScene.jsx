import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, RoundedBox } from '@react-three/drei'
import SkyEnv from '../three/SkyEnv.jsx'
import useInView from '../three/useInView.js'
import { popSound } from '../three/bubbleMaterial.js'

// 主役：AirPodsケースのような白い小石。タップでフタが開き、光る玉が浮かぶ。
const W = 5.4
const H = 4.4
const D = 2.2
const R = 1.0
const SEAM = H / 2 - 1.25

export default function CaseScene() {
  const wrap = useRef()
  const inView = useInView(wrap)
  return (
    <div ref={wrap} className="case3d">
      <Canvas
        dpr={[1, 2]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 1.2, 16], fov: 30 }}
        gl={{ alpha: true, antialias: true, localClippingEnabled: true, toneMapping: THREE.NeutralToneMapping }}
        style={{ touchAction: 'pan-y' }}
      >
        <SkyEnv studio />
        <directionalLight position={[-6, 9, 8]} intensity={2.2} />
        <directionalLight position={[8, 2, -6]} intensity={1.2} color="#bfe9ff" />
        <Fit />
        <Case />
        <ContactShadows position={[0, -H / 2 - 1.3, 0]} scale={14} blur={3} far={5} opacity={0.32} color="#1d6b2a" />
      </Canvas>
    </div>
  )
}

// 画面の縦横比に合わせてカメラを引く
function Fit() {
  const { camera, size } = useThree()
  useFrame(() => {
    const aspect = size.width / size.height
    const need = Math.max(8.5 / aspect, 9) // 見せたい高さ
    const z = need / (2 * Math.tan(THREE.MathUtils.degToRad(15)))
    camera.position.z += (z - camera.position.z) * 0.2
    camera.lookAt(0, -0.3, 0)
  })
  return null
}

function roundedRect(w, h, r) {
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

function Case() {
  const root = useRef()
  const lid = useRef()
  const lidShell = useRef()
  const orb = useRef()
  const glow = useRef()
  const [open, setOpen] = useState(false)
  const hover = useRef(false)
  const amt = useRef(0)

  const white = useMemo(
    () => ({ color: '#fbfdfe', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.3 }),
    [],
  )
  // ケースを上下に切る面（ワールド座標で毎フレーム更新）
  const local = useMemo(
    () => ({ body: new THREE.Plane(new THREE.Vector3(0, -1, 0), SEAM), lid: new THREE.Plane(new THREE.Vector3(0, 1, 0), -SEAM) }),
    [],
  )
  const planes = useMemo(() => ({ body: local.body.clone(), lid: local.lid.clone() }), [local])
  const cap = useMemo(() => new THREE.ShapeGeometry(roundedRect(W - 0.1, D - 0.1, R - 0.05), 24), [])
  const seam = useMemo(() => {
    const ring = roundedRect(W + 0.012, D + 0.012, R + 0.006)
    ring.holes.push(roundedRect(W - 0.08, D - 0.08, R - 0.04))
    return new THREE.ExtrudeGeometry(ring, { depth: 0.025, bevelEnabled: false, curveSegments: 24 })
  }, [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const g = root.current

    // ゆっくり回って浮かぶ
    const ry = Math.sin(t * 0.25) * 0.4 + state.pointer.x * 0.25
    const rx = 0.28 - state.pointer.y * 0.08
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ry, 2.5, dt)
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, rx, 2.5, dt)
    g.position.y = Math.sin(t * 0.8) * 0.12

    // フタ：開く / ホバーで少しだけ / 最初に一度だけチラ見せ
    const intro = t > 1.4 && t < 2.4 ? 0.3 : 0
    const target = open ? 1 : Math.max(hover.current ? 0.16 : 0, intro)
    amt.current = THREE.MathUtils.damp(amt.current, target, open ? 3.2 : 6, dt)
    lid.current.rotation.x = -amt.current * 1.85

    g.updateMatrixWorld()
    planes.body.copy(local.body).applyMatrix4(g.matrixWorld)
    planes.lid.copy(local.lid).applyMatrix4(lidShell.current.matrixWorld)

    // 中の光と玉
    glow.current.emissiveIntensity = 0.3 + amt.current * 2.4
    const o = THREE.MathUtils.smoothstep(amt.current, 0.55, 1)
    orb.current.position.y = SEAM - 0.4 + o * 2.2 + Math.sin(t * 1.4) * 0.1 * o
    orb.current.scale.setScalar(0.05 + o * 0.85)
    orb.current.visible = o > 0.01
    orb.current.rotation.y = t * 0.6
  })

  const toggle = (e) => {
    e.stopPropagation()
    setOpen((v) => !v)
    navigator.vibrate?.(6)
  }

  return (
    <group ref={root}>
      <group
        onClick={toggle}
        onPointerOver={() => {
          hover.current = true
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          hover.current = false
          document.body.style.cursor = ''
        }}
      >
        {/* 本体（下側） */}
        <RoundedBox args={[W, H, D]} radius={R} smoothness={12} creaseAngle={0.6}>
          <meshPhysicalMaterial {...white} clippingPlanes={[planes.body]} />
        </RoundedBox>
        {/* 中（開くとアクアに光る） */}
        <mesh geometry={cap} rotation-x={-Math.PI / 2} position-y={SEAM - 0.005}>
          <meshPhysicalMaterial ref={glow} color="#d8f6ff" emissive="#3ccfff" emissiveIntensity={0.4} roughness={0.3} />
        </mesh>
        {/* 合わせ目 */}
        <mesh geometry={seam} rotation-x={Math.PI / 2} position-y={SEAM + 0.012}>
          <meshStandardMaterial color="#b3bfc7" roughness={0.6} />
        </mesh>
        {/* LED */}
        <mesh position={[0, SEAM - 0.6, D / 2 + 0.004]}>
          <circleGeometry args={[0.06, 24]} />
          <meshBasicMaterial color="#6af05a" toneMapped={false} />
        </mesh>

        {/* フタ：後ろの蝶番を軸に回る */}
        <group ref={lid} position={[0, SEAM, -D / 2]}>
          <group ref={lidShell} position={[0, -SEAM, D / 2]}>
            <RoundedBox args={[W, H, D]} radius={R} smoothness={12} creaseAngle={0.6}>
              <meshPhysicalMaterial {...white} clippingPlanes={[planes.lid]} />
            </RoundedBox>
            <mesh geometry={cap} rotation-x={Math.PI / 2} position-y={SEAM + 0.005}>
              <meshPhysicalMaterial color="#eef3f6" roughness={0.35} />
            </mesh>
          </group>
        </group>
      </group>

      {/* 浮かび上がる玉：タップで作品へ */}
      <mesh
        ref={orb}
        visible={false}
        onClick={(e) => {
          e.stopPropagation()
          popSound()
          document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        <sphereGeometry args={[0.85, 64, 64]} />
        <meshPhysicalMaterial
          color="#3fd0ff"
          emissive="#0aa6e6"
          emissiveIntensity={0.6}
          roughness={0.02}
          clearcoat={1}
          iridescence={0.6}
          iridescenceIOR={1.4}
          envMapIntensity={2}
        />
      </mesh>
    </group>
  )
}
