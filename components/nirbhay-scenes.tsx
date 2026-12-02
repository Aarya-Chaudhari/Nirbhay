'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Line, RoundedBox, Sparkles, Text } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useI18n } from '@/lib/i18n/provider'
import type { TranslationKey } from '@/lib/i18n/translations'

type HeroSceneProps = { stage: number; webgl: boolean }
type Direction = 'incoming' | 'outgoing'

function PhoneModel({ stage }: { stage: number }) {
  const { t: tr } = useI18n()
  const phone = useRef<THREE.Group>(null)

  useFrame(({ clock, pointer }) => {
    if (!phone.current) return
    phone.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.045
    phone.current.rotation.y = -0.22 + pointer.x * 0.08
    phone.current.rotation.x = 0.12 - pointer.y * 0.035
  })

  return <group ref={phone} position={[-0.18, 0.12, 0]} rotation={[0.12, -0.22, -0.08]}>
    <RoundedBox args={[1.48, 2.88, 0.18]} radius={0.19} smoothness={8} castShadow>
      <meshPhysicalMaterial color="#68718a" metalness={0.94} roughness={0.19} clearcoat={1} clearcoatRoughness={0.08} />
    </RoundedBox>
    <RoundedBox args={[1.405, 2.79, 0.135]} radius={0.17} smoothness={8} position={[0, 0, 0.018]}>
      <meshPhysicalMaterial color="#080d1b" metalness={0.48} roughness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
    </RoundedBox>
    <RoundedBox args={[1.31, 2.66, 0.02]} radius={0.13} smoothness={8} position={[0, 0, 0.093]}>
      <meshBasicMaterial color="#0a1022" />
    </RoundedBox>
    <mesh position={[0, 0, 0.106]}>
      <planeGeometry args={[1.17, 2.47]} />
      <meshBasicMaterial color="#0a1227" />
    </mesh>
    <mesh position={[0, 1.23, 0.12]}>
      <capsuleGeometry args={[0.026, 0.15, 4, 10]} />
      <meshStandardMaterial color="#222b40" metalness={0.9} roughness={0.24} />
    </mesh>
    <mesh position={[0.18, 1.23, 0.12]}>
      <circleGeometry args={[0.035, 24]} />
      <meshPhysicalMaterial color="#182438" metalness={0.8} roughness={0.12} clearcoat={1} />
    </mesh>
    <mesh position={[-0.77, 0.48, 0]}><boxGeometry args={[0.055, 0.36, 0.11]} /><meshStandardMaterial color="#8791aa" metalness={0.95} roughness={0.2} /></mesh>
    <mesh position={[0.77, 0.42, 0]}><boxGeometry args={[0.055, 0.29, 0.11]} /><meshStandardMaterial color="#8791aa" metalness={0.95} roughness={0.2} /></mesh>
    <Text position={[0, 0.94, 0.125]} fontSize={0.067} color="#b9c8e5" anchorX="center" letterSpacing={0.08}>{tr('NIRBHAY / PAYMENT CHECK')}</Text>
    <Text position={[0, 0.59, 0.125]} fontSize={0.105} color="#f2f5ff" anchorX="center">{tr(stage >= 2 ? 'PAYMENT ANALYSIS' : 'PAYMENT REQUEST')}</Text>
    <Text position={[0, 0.17, 0.125]} fontSize={0.29} color={stage >= 2 ? '#fff2d8' : '#ffffff'} anchorX="center">₹5,000</Text>
    <Text position={[0, -0.1, 0.125]} fontSize={0.082} color="#b7c3dc" anchorX="center">{tr('Unknown recipient')}</Text>
    {stage < 2 ? <>
      <RoundedBox args={[1.01, 0.44, 0.016]} radius={0.07} smoothness={5} position={[0, -0.56, 0.125]}>
        <meshBasicMaterial color="#231d3a" />
      </RoundedBox>
      <Text position={[0, -0.52, 0.14]} fontSize={0.065} color="#d2c5ff" anchorX="center">{tr('APPROVE TO RECEIVE REFUND')}</Text>
      <Text position={[0, -0.65, 0.14]} fontSize={0.052} color="#cbd6e9" anchorX="center">{tr('A message is asking you to act now')}</Text>
    </> : <>
      <RoundedBox args={[1.02, 0.56, 0.016]} radius={0.07} smoothness={5} position={[0, -0.57, 0.125]}>
        <meshBasicMaterial color={stage >= 6 ? '#341c2b' : '#162b3c'} />
      </RoundedBox>
      <Text position={[0, -0.45, 0.14]} fontSize={0.063} color={stage >= 6 ? '#ff8790' : '#79e7ff'} anchorX="center">{tr(stage >= 6 ? 'OUTGOING PAYMENT' : 'PAYMENT DIRECTION')}</Text>
      <Text position={[0, -0.61, 0.14]} fontSize={0.07} color={stage >= 6 ? '#ffd7d9' : '#e7f6ff'} anchorX="center">{tr(stage >= 6 ? 'HIGH RISK · PAUSE' : 'MONEY LEAVES YOU')}</Text>
    </>}
    <Text position={[0, -0.99, 0.125]} fontSize={0.052} color="#8390aa" anchorX="center">{tr('SECURE PAYMENT REVIEW')}</Text>
  </group>
}

function ShieldModel({ active }: { active: boolean }) {
  const shield = useRef<THREE.Group>(null)
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0.96)
    shape.bezierCurveTo(0.25, 0.79, 0.63, 0.67, 0.7, 0.62)
    shape.lineTo(0.65, 0.04)
    shape.bezierCurveTo(0.61, -0.45, 0.25, -0.82, 0, -0.99)
    shape.bezierCurveTo(-0.25, -0.82, -0.61, -0.45, -0.65, 0.04)
    shape.lineTo(-0.7, 0.62)
    shape.bezierCurveTo(-0.63, 0.67, -0.25, 0.79, 0, 0.96)
    return new THREE.ExtrudeGeometry(shape, { depth: 0.19, bevelEnabled: true, bevelSegments: 6, bevelSize: 0.065, bevelThickness: 0.085, curveSegments: 18 })
  }, [])
  const outline = useMemo(() => {
    const points = [
      new THREE.Vector3(0, 0.98, 0.25), new THREE.Vector3(0.71, 0.63, 0.25),
      new THREE.Vector3(0.65, 0.02, 0.25), new THREE.Vector3(0.47, -0.57, 0.25),
      new THREE.Vector3(0, -1.02, 0.25), new THREE.Vector3(-0.47, -0.57, 0.25),
      new THREE.Vector3(-0.65, 0.02, 0.25), new THREE.Vector3(-0.71, 0.63, 0.25),
      new THREE.Vector3(0, 0.98, 0.25),
    ]
    return new THREE.CatmullRomCurve3(points)
  }, [])

  useFrame(({ clock }) => {
    if (!shield.current) return
    shield.current.rotation.y = -0.2 + Math.sin(clock.elapsedTime * 0.38) * 0.09
    const pulse = active ? 1 + Math.sin(clock.elapsedTime * 1.4) * 0.012 : 1
    shield.current.position.y = 0.06 + Math.sin(clock.elapsedTime * 0.42 + 1.1) * 0.035
    shield.current.scale.setScalar(0.45 * pulse)
  })

  return <group ref={shield} position={[1.34, 0.06, -0.34]} rotation={[0.03, -0.2, -0.08]} scale={0.45}>
    <mesh geometry={geometry}>
      <meshPhysicalMaterial color="#9addec" emissive={active ? '#57d9e6' : '#478b9e'} emissiveIntensity={active ? 0.48 : 0.12} metalness={0.12} roughness={0.24} transmission={0.92} thickness={0.22} transparent opacity={0.24} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0, -0.045]} scale={0.76} geometry={geometry}>
      <meshPhysicalMaterial color="#a18bd0" emissive="#7865a4" emissiveIntensity={0.08} roughness={0.34} metalness={0.12} transparent opacity={0.1} side={THREE.DoubleSide} />
    </mesh>
    <mesh>
      <tubeGeometry args={[outline, 96, 0.012, 8, false]} />
      <meshBasicMaterial color={active ? '#a8f4f4' : '#77c9cf'} transparent opacity={active ? 0.82 : 0.5} />
    </mesh>
    <Line points={[[ -0.24, -0.04, 0.34], [-0.04, -0.25, 0.34], [0.31, 0.22, 0.34]]} color="#d7eeee" lineWidth={1.4} transparent opacity={0.58} />
    <mesh position={[0, 0, 0.3]}><torusGeometry args={[0.18, 0.008, 8, 56]} /><meshBasicMaterial color="#b8e6e8" transparent opacity={0.55} /></mesh>
  </group>
}

function CircuitPlatform({ stage }: { stage: number }) {
  const traces = [
    [[-2.8, -1.25, 0], [-2.15, -1.25, 0], [-1.92, -1.02, 0], [-1.42, -1.02, 0]],
    [[2.8, -1.25, 0], [2.15, -1.25, 0], [1.92, -1.02, 0], [1.42, -1.02, 0]],
    [[-2.3, -1.25, -0.42], [-1.85, -1.25, -0.42], [-1.65, -1.04, -0.42]],
    [[2.3, -1.25, 0.42], [1.85, -1.25, 0.42], [1.65, -1.04, 0.42]],
  ] as [number, number, number][][]
  return <group position={[0, -0.72, -0.22]}>
    <RoundedBox args={[5.9, 0.085, 2.2]} radius={0.1} smoothness={4} castShadow receiveShadow>
      <meshPhysicalMaterial color="#111722" metalness={0.78} roughness={0.34} clearcoat={0.65} />
    </RoundedBox>
    {traces.map((trace, index) => <group key={index}>
      <Line points={trace} color={index % 2 ? '#87769f' : '#688f94'} lineWidth={0.75} transparent opacity={stage >= 3 ? 0.5 : 0.2} />
      <mesh position={trace[trace.length - 1]}><sphereGeometry args={[0.023, 12, 10]} /><meshBasicMaterial color={index % 2 ? '#a99ac1' : '#94c5c3'} transparent opacity={stage >= 3 ? 0.6 : 0.25} /></mesh>
    </group>)}
  </group>
}

function DataCoin({ index, stage }: { index: number; stage: number }) {
  const coin = useRef<THREE.Group>(null)
  const starts = [[0.42, 0.05, 0.42], [0.52, -0.17, 0.28], [0.72, 0.2, 0.5]] as const
  const start = starts[index]

  useFrame(({ clock }) => {
    if (!coin.current) return
    const elapsed = clock.elapsedTime
    const travel = stage >= 4 ? Math.min(1, Math.max(0, (elapsed % 4.8) / 4.8)) : 0
    coin.current.position.set(start[0] + travel * 1.22, start[1] + Math.sin(elapsed * 0.72 + index) * 0.025 + travel * 0.12, start[2])
    coin.current.rotation.y = elapsed * (0.18 + index * 0.035)
  })

  return <group ref={coin} position={start}>
    <Float speed={0.8 + index * 0.14} floatIntensity={0.11} rotationIntensity={0.08}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.19, 0.19, 0.075, 48, 1]} />
        <meshPhysicalMaterial color="#d5b56e" metalness={0.95} roughness={0.19} clearcoat={1} />
      </mesh>
      <Text position={[0, 0, 0.048]} fontSize={0.19} color="#fff0c4" anchorX="center" anchorY="middle">₹</Text>
    </Float>
  </group>
}

function HeroWorld({ stage }: { stage: number }) {
  const scene = useRef<THREE.Group>(null)
  const trail = useRef<THREE.Mesh>(null)
  useFrame(({ clock, camera, pointer }) => {
    const close = stage > 0 ? 5.1 - Math.min(stage, 3) * 0.12 : 6.35
    camera.position.lerp(new THREE.Vector3(pointer.x * -0.32, pointer.y * 0.18, close), 0.025)
    camera.lookAt(0, 0, 0)
    if (scene.current) {
      scene.current.position.y = Math.sin(clock.elapsedTime * 0.5) * 0.018
      scene.current.rotation.y = pointer.x * 0.018
    }
    if (trail.current) {
      trail.current.visible = stage >= 4
      ;(trail.current.material as THREE.MeshBasicMaterial).color.set(stage >= 5 ? '#c96973' : '#8bb7b5')
      ;(trail.current.material as THREE.MeshBasicMaterial).opacity = stage >= 4 ? 0.26 + Math.sin(clock.elapsedTime * 1.4) * 0.05 : 0
    }
  })
  return <>
    <color attach="background" args={['#050817']} />
    <fog attach="fog" args={['#050817', 7.5, 16]} />
    <ambientLight intensity={0.52} color="#b9bdc8" />
    <directionalLight position={[-4, 5, 5]} intensity={2.35} color="#e7e8e4" />
    <pointLight position={[1.8, 1.1, 3]} intensity={7} color="#c8c4e2" distance={7} />
    <pointLight position={[-2.5, 1.8, -1]} intensity={4} color="#806f9b" distance={6} />
    <pointLight position={[1.7, -0.1, 2]} intensity={stage >= 6 ? 4.5 : 1.2} color="#79b4b6" distance={4} />
    <Environment preset="studio" />
    <group ref={scene}>
      <CircuitPlatform stage={stage} />
      <PhoneModel stage={stage} />
      <ShieldModel active={stage >= 6} />
      {[0, 1, 2].map(index => <DataCoin key={index} index={index} stage={stage} />)}
      <mesh ref={trail} position={[1.1, -0.02, 0.43]} rotation={[0, 0, -0.04]}>
        <boxGeometry args={[1.3, 0.009, 0.008]} />
        <meshBasicMaterial color="#8bb7b5" transparent opacity={0} />
      </mesh>
    </group>
    <Sparkles count={18} scale={[6.5, 3.5, 3]} size={0.8} speed={0.08} opacity={0.2} color="#a9aaa9" />
  </>
}

function FlowWorld({ direction }: { direction: Direction }) {
  const { t: tr } = useI18n()
  const coins = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!coins.current) return
    coins.current.children.forEach((coin, index) => {
      const phase = (clock.elapsedTime * 0.18 + index * 0.24) % 1
      coin.position.x = direction === 'outgoing' ? -2.15 + phase * 4.3 : 2.15 - phase * 4.3
      coin.position.y = Math.sin(clock.elapsedTime * 1.6 + index) * 0.08
    })
  })
  return <>
    <color attach="background" args={['#07101f']} />
    <ambientLight intensity={1.2} />
    <pointLight position={[0, 2, 2]} intensity={30} color={direction === 'outgoing' ? '#9772ff' : '#35ddb5'} distance={9} />
    <Environment preset="night" />
    <Line points={[[-2.65, 0, 0], [-1.6, 0, 0], [-0.7, 0, 0], [0, 0, 0], [0.7, 0, 0], [1.6, 0, 0], [2.65, 0, 0]]} color={direction === 'outgoing' ? '#9270ff' : '#35ddb5'} lineWidth={2} />
    <mesh position={[-2.7, 0, 0]}><sphereGeometry args={[0.34, 28, 20]} /><meshStandardMaterial color="#162845" metalness={0.7} roughness={0.25} emissive="#194272" emissiveIntensity={0.35} /></mesh>
    <mesh position={[2.7, 0, 0]}><dodecahedronGeometry args={[0.34, 2]} /><meshPhysicalMaterial color="#8c78bd" metalness={0.62} roughness={0.23} clearcoat={0.8} /></mesh>
    <Text position={[-2.7, -0.62, 0]} fontSize={0.14} color="#e8edff" anchorX="center">{tr('YOU')}</Text>
    <Text position={[2.7, -0.62, 0]} fontSize={0.14} color="#e8edff" anchorX="center">{tr('RECIPIENT')}</Text>
    <group ref={coins}>
      {[0, 1, 2, 3].map(index => <mesh key={index} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.06, 32]} />
        <meshPhysicalMaterial color="#d8bb7b" metalness={0.94} roughness={0.2} clearcoat={1} />
      </mesh>)}
    </group>
    <Sparkles count={28} scale={[6.8, 2.1, 2.4]} size={1.2} speed={0.18} color={direction === 'outgoing' ? '#be9bff' : '#82ffe2'} />
  </>
}

function InvestigationWorld({ activeFinding }: { activeFinding: number }) {
  const { t: tr } = useI18n()
  const root = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (root.current) root.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.09
  })
  const labels = ['UNKNOWN RECIPIENT', 'OUTGOING DIRECTION', 'URGENT LANGUAGE', 'UNVERIFIED IDENTITY']
  const nodes = [[-1.55, 0.8, 0.18], [1.55, 0.78, 0.18], [-1.55, -0.78, 0.18], [1.55, -0.8, 0.18]] as [number, number, number][]
  return <>
    <color attach="background" args={['#060a16']} />
    <ambientLight intensity={1.05} />
    <pointLight position={[0, 0, 3]} intensity={28} color="#486dff" distance={7} />
    <Environment preset="night" />
    <group ref={root}>
      <RoundedBox args={[1.22, 1.95, 0.17]} radius={0.12} smoothness={6}>
        <meshPhysicalMaterial color="#172641" metalness={0.82} roughness={0.2} clearcoat={1} />
      </RoundedBox>
      <Text position={[0, 0.58, 0.1]} fontSize={0.09} color="#b8c7e7" anchorX="center">{tr('PAYMENT REQUEST')}</Text>
      <Text position={[0, 0.12, 0.1]} fontSize={0.25} color="#ffffff" anchorX="center">₹5,000</Text>
      <Text position={[0, -0.2, 0.1]} fontSize={0.065} color="#ff8692" anchorX="center">{tr('REVIEW REQUIRED')}</Text>
      {nodes.map((point, index) => <group key={index}>
        <Line points={[point, [point[0] * 0.53, point[1] * 0.42, 0.12], [0, 0, 0.12]]} color={activeFinding === index ? '#ff5364' : '#4d78b9'} lineWidth={activeFinding === index ? 2.4 : 1} transparent opacity={0.8} />
        <mesh position={point}><sphereGeometry args={[activeFinding === index ? 0.11 : 0.075, 20, 16]} /><meshBasicMaterial color={activeFinding === index ? '#ff6374' : '#72dfff'} /></mesh>
      </group>)}
      <Text position={[0, 1.36, 0.12]} fontSize={0.085} color="#ff8790" anchorX="center">{tr(labels[activeFinding] as TranslationKey)}</Text>
    </group>
    <Sparkles count={34} scale={[4.5, 3.5, 2]} size={1.1} speed={0.16} color="#78cfff" />
  </>
}

function GuardianWorld({ selected }: { selected: boolean }) {
  const { t: tr } = useI18n()
  const network = useRef<THREE.Group>(null)
  const points: [number, number, number][] = [[0, 0, 0], [-1.45, 0.7, 0], [1.45, 0.7, 0], [-1.45, -0.7, 0], [1.45, -0.7, 0]]
  useFrame(({ clock }) => {
    if (network.current) network.current.rotation.y = Math.sin(clock.elapsedTime * 0.2) * 0.07
  })
  return <>
    <color attach="background" args={['#070d1b']} />
    <ambientLight intensity={1} />
    <pointLight position={[0, 0, 2.5]} intensity={30} color="#397bff" distance={7} />
    <Environment preset="night" />
    <group ref={network}>
      {points.slice(1).map((point, index) => <Line key={index} points={[points[0], point]} color={selected ? '#35ddb5' : '#6673b1'} lineWidth={selected ? 2 : 1} transparent opacity={selected ? 0.9 : 0.5} />)}
      {points.map((point, index) => <group key={index} position={point}>
        <Float speed={0.45 + index * 0.08} floatIntensity={0.07}>
          <mesh>
            <icosahedronGeometry args={[index === 0 ? 0.39 : 0.24, 2]} />
            <meshPhysicalMaterial color={index === 0 ? '#6978e6' : '#283c5a'} emissive={selected ? '#1ea67e' : '#263e75'} emissiveIntensity={selected ? 0.85 : 0.35} metalness={0.55} roughness={0.2} clearcoat={1} />
          </mesh>
          {index === 0 && <Text position={[0, 0, 0.42]} fontSize={0.13} color="#ffffff" anchorX="center">{tr('YOU')}</Text>}
        </Float>
      </group>)}
    </group>
    <Sparkles count={30} scale={[4.6, 3, 2]} size={1.1} speed={0.15} color={selected ? '#76f0c8' : '#a494ff'} />
  </>
}

function SceneCanvas({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const container = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = container.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={container} className={`scene-canvas ${className}`}>
    <Canvas frameloop={visible ? 'always' : 'demand'} dpr={[1, 1.25]} camera={{ position: [0, 0, 6.2], fov: 34 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
      {children}
    </Canvas>
  </div>
}

export function NirbhayHeroScene({ stage, webgl }: HeroSceneProps) {
  if (!webgl) return <HeroFallback stage={stage} />
  return <SceneCanvas><HeroWorld stage={stage} /></SceneCanvas>
}

export function HeroFallback({ stage }: { stage: number }) {
  const { t: tr } = useI18n()
  return <div className={`hero-fallback-stage stage-${Math.min(stage, 6)}`} role="img" aria-label={tr('Nirbhay payment safety scene with a phone, coins and an activated shield')}>
    <div className="fallback-atmosphere" />
    <div className="fallback-circuit-plane"><i/><i/><i/><i/></div>
    <div className="fallback-coins" aria-hidden="true"><i><b>₹</b></i><i><b>₹</b></i><i><b>₹</b></i></div>
    <div className="fallback-device"><div className="device-camera"/><small>{tr('NIRBHAY / PAYMENT CHECK')}</small><b>{tr(stage >= 2 ? 'PAYMENT ANALYSIS' : 'PAYMENT REQUEST')}</b><strong>₹5,000</strong><span>{tr('Unknown recipient')}</span>{stage >= 2 ? <em>{tr(stage >= 6 ? 'OUTGOING PAYMENT · HIGH RISK' : 'MONEY LEAVES YOU')}</em> : <em>{tr('APPROVE TO RECEIVE REFUND')}</em>}<i/></div>
    <div className="fallback-shield-shell"><div className="fallback-shield-core">✓</div></div>
    {stage >= 4 && <div className="fallback-beam" />}
  </div>
}

export function PaymentFlowScene({ direction, webgl }: { direction: Direction; webgl: boolean }) {
  const { t: tr } = useI18n()
  if (!webgl) return <div className={`flow-fallback flow-fallback-${direction}`} aria-hidden="true"><span className="flow-fallback-end">{tr(direction === 'outgoing' ? 'YOU' : 'SENDER')}</span><div className="flow-fallback-track"><i/><i/><i/><i/><b>{direction === 'outgoing' ? '→' : '←'}</b></div><span className="flow-fallback-end">{tr(direction === 'outgoing' ? 'RECIPIENT' : 'YOU')}</span></div>
  return <SceneCanvas><FlowWorld direction={direction} /></SceneCanvas>
}

export function InvestigationScene({ activeFinding, webgl }: { activeFinding: number; webgl: boolean }) {
  const { t: tr } = useI18n()
  if (!webgl) return <div className="scene-placeholder investigation-placeholder" aria-hidden="true"><div className="investigation-card"><span>{tr('PAYMENT REQUEST')}</span><strong>₹5,000</strong><i>{tr('REVIEW REQUIRED')}</i></div><div className="investigation-nodes"><b/><b/><b/><b/></div></div>
  return <SceneCanvas><InvestigationWorld activeFinding={activeFinding} /></SceneCanvas>
}

export function GuardianScene({ selected, webgl }: { selected: boolean; webgl: boolean }) {
  if (!webgl) return <div className="scene-placeholder guardian-placeholder" aria-hidden="true"><div className="network-lines"><i/><i/><i/><i/></div><span className="network-center-mark">N</span><b/><b/><b/><b/></div>
  return <SceneCanvas><GuardianWorld selected={selected} /></SceneCanvas>
}

