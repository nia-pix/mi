import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import SkyEnv from '../three/SkyEnv.jsx'
import useInView from '../three/useInView.js'

// ヒーローの3Dシーン：芝生の丘、ガラスの塔、リング、風車、湖、雲。
export default function HeroScene() {
  const wrap = useRef()
  const inView = useInView(wrap)
  return (
    <div ref={wrap} className="hero__3d" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 2]}
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 1.6, 14], fov: 34 }}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1 }}
      >
        <SkyEnv />
        <hemisphereLight args={['#dff4ff', '#4caa1d', 0.6]} />
        <directionalLight
          position={[8, 12, 6]}
          intensity={2.2}
          color="#fffaf0"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-14}
          shadow-camera-right={14}
          shadow-camera-top={10}
          shadow-camera-bottom={-6}
          shadow-bias={-0.0005}
        />
        <Rig />
        <World />
      </Canvas>
    </div>
  )
}

// カメラ：ポインターに少しついてくるパララックス。縦長画面では引いて全体を入れる。
function Rig() {
  const { camera, size } = useThree()
  const portrait = size.width / size.height < 0.9
  useFrame((state) => {
    const baseZ = portrait ? 22 : 14
    const tx = state.pointer.x * 0.8
    const ty = 1.1 + state.pointer.y * 0.3
    camera.position.x += (tx - camera.position.x) * 0.04
    camera.position.y += (ty - camera.position.y) * 0.04
    camera.position.z += (baseZ - camera.position.z) * 0.1
    camera.lookAt(0, portrait ? 3.6 : 2.6, 0)
  })
  return null
}

const glass = { color: '#36b6dc', roughness: 0.04, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.4 }
const glassPale = { ...glass, color: '#8fdcef', metalness: 0.4 }

function World() {
  return (
    <group scale={0.72} position={[0, 0, -3]}>
      {/* 地面と丘 */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -6]} receiveShadow>
        <planeGeometry args={[80, 40]} />
        <meshStandardMaterial color="#45b81a" roughness={0.75} envMapIntensity={0.5} />
      </mesh>
      <Hill pos={[-9, -13.2, -10]} r={15} color="#6fd02c" />
      <Hill pos={[10, -14, -12]} r={16} color="#7ad634" />
      <Hill pos={[-6, -19.4, 6]} r={20} color="#3fb012" />
      <Hill pos={[10, -21.5, 8]} r={22} color="#4cbc18" />

      {/* 湖 */}
      <mesh rotation-x={-Math.PI / 2} position={[3.2, 0.02, -2.2]} scale={[4.2, 1.5, 1]} receiveShadow>
        <circleGeometry args={[1, 64]} />
        <meshPhysicalMaterial color="#0c9ae0" emissive="#1aa8e8" emissiveIntensity={0.35} roughness={0.08} clearcoat={1} envMapIntensity={0.5} />
      </mesh>

      {/* ガラスの塔 */}
      <Tower pos={[-4.6, 0, -6]} r={0.7} h={6.2} />
      <Tower pos={[-3.2, 0, -7.5]} r={0.5} h={7.6} />
      <Tower pos={[-6.6, 0, -9]} r={0.45} h={4.4} pale />
      <Tower pos={[4.4, 0, -7]} r={0.6} h={5.4} />
      <Tower pos={[6.4, 0, -6.2]} r={0.75} h={4.6} />
      <Tower pos={[2.2, 0, -10]} r={0.4} h={6} pale />
      <BoxTower pos={[-1.4, 0, -11]} size={[1, 5, 1]} />
      <BoxTower pos={[8.4, 0, -10]} size={[0.9, 3.6, 0.9]} />

      {/* リング */}
      <mesh position={[5.3, 3.3, -8.2]} rotation-y={-0.35} castShadow>
        <torusGeometry args={[1.7, 0.13, 32, 128]} />
        <meshPhysicalMaterial color="#29c3c4" metalness={0.35} roughness={0.1} clearcoat={1} envMapIntensity={1.8} />
      </mesh>

      {/* 風車 */}
      <Turbine pos={[-0.6, 0, -4.4]} h={3.2} speed={1.1} />
      <Turbine pos={[0.8, 0, -5.4]} h={2.5} speed={0.8} />

      {/* 木 */}
      {[
        [-7.5, -1.5, 1],
        [-6.6, -1, 0.8],
        [-2.4, -2.2, 0.7],
        [7.6, -1.2, 1.1],
        [8.5, -2, 0.8],
        [0.2, -1.4, 0.6],
      ].map(([x, z, s], i) => (
        <Tree key={i} pos={[x, 0, z]} s={s} />
      ))}

      {/* 雲 */}
      <Cloud pos={[-7, 6.6, -14]} s={1.3} speed={0.05} />
      <Cloud pos={[7.5, 7.6, -16]} s={1.6} speed={0.035} />
      <Cloud pos={[0.5, 9.4, -20]} s={1.1} speed={0.04} />
      <Cloud pos={[-12, 4.6, -18]} s={1.4} speed={0.03} />
    </group>
  )
}

function Hill({ pos, r, color }) {
  return (
    <mesh position={pos} receiveShadow>
      <sphereGeometry args={[r, 64, 32]} />
      <meshPhysicalMaterial color={color} roughness={0.65} envMapIntensity={0.5} />
    </mesh>
  )
}

function Tower({ pos, r, h, pale }) {
  const bands = Math.floor((h - r * 1.6) / 0.6)
  return (
    <group position={pos}>
      <mesh position-y={h / 2} castShadow>
        <capsuleGeometry args={[r, h - r * 2, 12, 48]} />
        <meshPhysicalMaterial {...(pale ? glassPale : glass)} />
      </mesh>
      {Array.from({ length: bands }, (_, i) => (
        <mesh key={i} position-y={0.5 + i * 0.6} rotation-x={Math.PI / 2}>
          <torusGeometry args={[r * 1.005, 0.018, 8, 48]} />
          <meshStandardMaterial color="#f4fdff" emissive="#ffffff" emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  )
}

function BoxTower({ pos, size }) {
  return (
    <mesh position={[pos[0], size[1] / 2, pos[2]]} castShadow>
      <boxGeometry args={size} />
      <meshPhysicalMaterial {...glassPale} />
    </mesh>
  )
}

function Turbine({ pos, h, speed }) {
  const rotor = useRef()
  useFrame((_, dt) => (rotor.current.rotation.z -= dt * speed))
  const white = <meshPhysicalMaterial color="#ffffff" roughness={0.25} clearcoat={1} />
  return (
    <group position={pos}>
      <mesh position-y={h / 2} castShadow>
        <cylinderGeometry args={[0.04, 0.07, h, 16]} />
        {white}
      </mesh>
      <group ref={rotor} position={[0, h, 0.12]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation-z={(i * Math.PI * 2) / 3} castShadow>
            <mesh position-y={0.7}>
              <boxGeometry args={[0.09, 1.4, 0.02]} />
              {white}
            </mesh>
          </mesh>
        ))}
        <mesh rotation-x={Math.PI / 2}>
          <sphereGeometry args={[0.1, 16, 16]} />
          {white}
        </mesh>
      </group>
    </group>
  )
}

function Tree({ pos, s }) {
  return (
    <group position={pos} scale={s}>
      <mesh position-y={0.35} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.7, 10]} />
        <meshStandardMaterial color="#8a7650" />
      </mesh>
      <mesh position-y={0.95} castShadow>
        <sphereGeometry args={[0.45, 32, 24]} />
        <meshPhysicalMaterial color="#4cc02a" roughness={0.35} clearcoat={1} clearcoatRoughness={0.15} />
      </mesh>
    </group>
  )
}

function Cloud({ pos, s, speed }) {
  const ref = useRef()
  const puffs = useMemo(
    () => [
      [0, 0, 0, 1],
      [1.1, -0.15, 0.1, 0.8],
      [-1.1, -0.2, 0, 0.75],
      [0.5, 0.45, -0.1, 0.7],
      [-0.5, 0.3, 0.2, 0.65],
      [1.9, -0.35, 0, 0.5],
      [-1.9, -0.35, 0, 0.5],
    ],
    [],
  )
  useFrame((state) => {
    ref.current.position.x = pos[0] + Math.sin(state.clock.elapsedTime * speed) * 2
  })
  return (
    <group ref={ref} position={pos} scale={[s * 1.3, s * 0.8, s]}>
      {puffs.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 32, 24]} />
          <meshStandardMaterial color="#ffffff" roughness={1} envMapIntensity={0.35} emissive="#eef8ff" emissiveIntensity={0.75} />
        </mesh>
      ))}
    </group>
  )
}
