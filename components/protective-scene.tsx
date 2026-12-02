'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, RoundedBox, Sparkles, Text } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ShieldCheck } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'

function CircuitBoard() {
  const paths = useMemo(() => [
    [[-2.8, -.62, -.38], [-2.15, -.62, -.38], [-1.85, -.32, -.38], [-1.15, -.32, -.38]],
    [[2.8, -.62, -.38], [2.12, -.62, -.38], [1.82, -.3, -.38], [1.12, -.3, -.38]],
    [[-2.65, -.62, .36], [-2.1, -.62, .36], [-1.8, -.32, .36]],
    [[2.65, -.62, .36], [2.1, -.62, .36], [1.8, -.32, .36]],
    [[-1.5, -.62, -.42], [-1.15, -.62, -.42], [-.9, -.38, -.42]],
    [[1.5, -.62, .42], [1.15, -.62, .42], [.9, -.38, .42]],
  ], [])
  return <group>
    <mesh position={[0, -.78, 0]} castShadow receiveShadow><boxGeometry args={[5.8, .2, 2.4]} /><meshStandardMaterial color="#11182c" metalness={.82} roughness={.24} /></mesh>
    <mesh position={[0, -.665, 0]}><boxGeometry args={[5.56, .025, 2.16]} /><meshStandardMaterial color="#101a31" emissive="#10254a" emissiveIntensity={.8} metalness={.5} roughness={.35} /></mesh>
    {paths.map((path, i) => <group key={i}>
      <primitive object={new THREE.Line(new THREE.BufferGeometry().setFromPoints(path.map(point => new THREE.Vector3(...point as [number, number, number]))), new THREE.LineBasicMaterial({ color: i % 2 ? '#7c69fa' : '#4dddf4', transparent: true, opacity: .83 }))} />
      {path.slice(1).map((point, j) => <mesh key={`${i}-${j}`} position={point as [number, number, number]}><sphereGeometry args={[.025, 8, 8]} /><meshBasicMaterial color={i % 2 ? '#a795ff' : '#7cf0ff'} /></mesh>)}
    </group>)}
    <mesh position={[0, -.65, 0]}><boxGeometry args={[1.45, .025, .93]} /><meshBasicMaterial color="#8b72ff" /></mesh>
  </group>
}

function Phone() {
  const { t: tr } = useI18n()
  return <group position={[-.28, .08, .1]} rotation={[.02, -.16, -.025]}>
    <RoundedBox args={[1.16, 2.23, .16]} radius={.16} smoothness={5} castShadow><meshPhysicalMaterial color="#22283a" metalness={.92} roughness={.2} clearcoat={1} clearcoatRoughness={.13} /></RoundedBox>
    <RoundedBox args={[1.055, 2.1, .025]} radius={.12} smoothness={5} position={[0, 0, .095]}><meshPhysicalMaterial color="#070b17" metalness={.2} roughness={.14} clearcoat={1} /></RoundedBox>
    <mesh position={[0, 0, .113]}><planeGeometry args={[.96, 1.96]} /><meshBasicMaterial color="#0b1020" /></mesh>
    <Text position={[0, .78, .13]} fontSize={.084} color="#aab3cf" anchorX="center">{tr('NIRBHAY / PAYMENT CHECK')}</Text>
    <Text position={[0, .48, .13]} fontSize={.11} color="#e6eaff" anchorX="center">{tr('PAYMENT REQUEST')}</Text>
    <Text position={[0, .11, .13]} fontSize={.29} color="#ffffff" anchorX="center">₹5,000</Text>
    <Text position={[0, -.13, .13]} fontSize={.083} color="#adb5ce" anchorX="center">{tr('Unknown recipient')}</Text>
    <RoundedBox args={[.79, .46, .025]} radius={.07} smoothness={4} position={[0, -.54, .14]}><meshBasicMaterial color="#251c3d" /></RoundedBox>
    <Text position={[0, -.47, .165]} fontSize={.066} color="#d7aaff" anchorX="center">{tr('SECURITY ANALYSIS')}</Text>
    <Text position={[0, -.61, .165]} fontSize={.068} color="#ff8790" anchorX="center">{tr('HIGH RISK · PAUSE')}</Text>
    <RoundedBox args={[.37, .035, .012]} radius={.018} smoothness={3} position={[0, -.88, .14]}><meshBasicMaterial color="#5f6982" /></RoundedBox>
    <mesh position={[.593, .28, 0]}><boxGeometry args={[.025, .35, .055]} /><meshStandardMaterial color="#7b83a0" metalness={.85} /></mesh>
  </group>
}

function Shield({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, .82); shape.lineTo(.62, .58); shape.lineTo(.57, .02); shape.bezierCurveTo(.53, -.42, .25, -.73, 0, -.9); shape.bezierCurveTo(-.25, -.73, -.53, -.42, -.57, .02); shape.lineTo(-.62, .58); shape.closePath()
    return new THREE.ExtrudeGeometry(shape, { depth: .06, bevelEnabled: true, bevelSegments: 4, bevelSize: .035, bevelThickness: .035 })
  }, [])
  useFrame(({ clock }) => {     if (group.current) { group.current.rotation.y = -.38 + Math.sin(clock.elapsedTime * .35) * .08; group.current.scale.setScalar(active ? 1.08 + Math.sin(clock.elapsedTime * 5) * .025 : 1) } })
  return <group ref={group} position={[1.08, .16, .3]} rotation={[0, -.4, -.08]}>
    <mesh geometry={geometry}>
      <meshPhysicalMaterial color="#7cecff" emissive={active ? '#32d8ff' : '#158bff'} emissiveIntensity={active ? 2.4 : .85} roughness={.16} metalness={.3} transmission={.64} thickness={.8} transparent opacity={.75} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, -.02, .085]}><torusGeometry args={[.22, .018, 10, 48]} /><meshBasicMaterial color="#d9fdff" /></mesh>
  </group>
}

function Coin({ position, index, inspected }: { position: [number, number, number]; index: number; inspected: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const away = inspected ? (index % 2 ? 1 : -1) : 0
    ref.current.position.x = position[0] + away * Math.min(clock.elapsedTime % 1.5, 1) * .75
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * .8 + index) * .05
    ref.current.rotation.y = clock.elapsedTime * .3 + index
  })
  return <group ref={ref} position={position}>
    <Float speed={.7 + index * .12} floatIntensity={.14} rotationIntensity={.12}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[.17, .17, .07, 40]} /><meshStandardMaterial color="#d7b875" metalness={.9} roughness={.24} /></mesh>
      <Text position={[0, 0, .045]} fontSize={.18} color="#fff1c4" anchorX="center" anchorY="middle">₹</Text>
    </Float>
  </group>
}

function Scene({ inspected }: { inspected: boolean }) {
  const root = useRef<THREE.Group>(null)
  const trail = useRef<THREE.Mesh>(null)
  useFrame(({ clock, camera }) => {
    const target = inspected ? new THREE.Vector3(-.15, .08, 4.05) : new THREE.Vector3(0, 0, 5.1)
    camera.position.lerp(target, .025)
    camera.lookAt(0, 0, 0)
    if (root.current) root.current.position.y = Math.sin(clock.elapsedTime * .5) * .025
    if (trail.current) { trail.current.visible = inspected; (trail.current.material as THREE.MeshBasicMaterial).opacity = inspected ? .62 + Math.sin(clock.elapsedTime * 8) * .18 : 0 }
  })
  return <>
    <color attach="background" args={['#080b18']} />
    <ambientLight intensity={1.15} />
    <directionalLight position={[-3, 5, 5]} intensity={3.6} color="#e7e8ff" />
    <pointLight position={[2, 1, 3]} intensity={70} color="#317dff" distance={8} />
    <pointLight position={[-2, 2, -1]} intensity={45} color="#8c55ff" distance={7} />
    <Environment preset="night" />
    <group ref={root}>
      <CircuitBoard />
      <Phone />
      <Shield active={inspected} />
      <Coin index={0} position={[-1.4, .72, .38]} inspected={inspected} />
      <Coin index={1} position={[1.85, .88, .05]} inspected={inspected} />
      <Coin index={2} position={[1.9, -.28, .5]} inspected={inspected} />
      <mesh ref={trail} position={[1.22, -.03, .72]} rotation={[0, 0, -.18]}><boxGeometry args={[2.2, .023, .018]} /><meshBasicMaterial color="#ff5964" transparent opacity={0} /></mesh>
    </group>
    <Sparkles count={45} scale={[4.7, 3.2, 2.4]} size={1.5} speed={.16} opacity={.54} color="#94ddff" />
  </>
}

export default function ProtectiveScene({ inspected = false }: { inspected?: boolean }) {
  const { t: tr } = useI18n()
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null)
  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let context: WebGL2RenderingContext | null = null
    try { context = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: false }) } catch {}
    if (context) context.getExtension('WEBGL_lose_context')?.loseContext()
    setWebglAvailable(Boolean(context) && !reduced)
  }, [])
  if (webglAvailable === false) return <div className="phone-fallback" role="img" aria-label={tr('Nirbhay payment request for ₹5,000, marked high risk')}><div className="fallback-circuit"/><span className="fallback-coin fallback-coin-one">₹</span><span className="fallback-coin fallback-coin-two">₹</span><div className="fallback-phone"><small>{tr('NIRBHAY / PAYMENT CHECK')}</small><b>{tr('PAYMENT REQUEST')}</b><strong>₹5,000</strong><span>{tr('Unknown recipient')}</span><i>{tr('HIGH RISK · PAUSE')}</i></div><div className="fallback-shield"><ShieldCheck size={82} strokeWidth={1.2}/></div><div className="fallback-platform"/></div>
  if (webglAvailable === null) return <div className="scene-fallback scene-static" aria-hidden="true"><div className="fallback-rings"><div className="fallback-core">N</div></div></div>
  return <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 5.1], fov: 39 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} frameloop="always" aria-label={tr('Three-dimensional Nirbhay smartphone payment safety scene')}><Suspense fallback={null}><Scene inspected={inspected} /></Suspense></Canvas>
}
