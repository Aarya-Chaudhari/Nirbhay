'use client'

import React, { Component, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import { Float, Html, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useI18n } from '@/lib/i18n/provider'

type Mode = 'send' | 'approve' | 'receive'
type Props = { mode: Mode; amount: string; recipient: string; handle: string; reduceMotion?: boolean }

function AccountNode({ position, label, sublabel, active, color }: { position: [number, number, number]; label: string; sublabel: string; active: boolean; color: string }) {
  return <group position={position}>
    <mesh position={[0, -.09, 0]} rotation={[-Math.PI / 2, 0, 0]}><cylinderGeometry args={[.78, .9, .14, 48]}/><meshStandardMaterial color="#111a31" metalness={.84} roughness={.28}/></mesh>
    <mesh position={[0, .02, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[.58, .67, 48]}/><meshBasicMaterial color={color} transparent opacity={active ? .95 : .35}/></mesh>
    <mesh position={[0, .17, 0]}><cylinderGeometry args={[.38, .44, .22, 48]}/><meshStandardMaterial color={active ? color : '#293252'} metalness={.72} roughness={.24} emissive={color} emissiveIntensity={active ? .24 : .06}/></mesh>
    <mesh position={[0, .31, 0]}><sphereGeometry args={[.15, 24, 24]}/><meshStandardMaterial color="#f4f1ff" emissive={color} emissiveIntensity={.45}/></mesh>
    <pointLight position={[0, .5, .2]} color={color} intensity={active ? 1.3 : .45} distance={2.2}/>
    <Html position={[0, -.5, 0]} center distanceFactor={7} className="pi-world-label"><div><b>{label}</b><small>{sublabel}</small></div></Html>
  </group>
}

function Phone({ mode, amount, recipient, handle, reduceMotion = false }: Props) {
  const { t: tr } = useI18n()
  const shell = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (!reduceMotion && shell.current) { shell.current.position.y = .35 + Math.sin(clock.elapsedTime * .72) * .045; shell.current.rotation.y = -.1 + Math.sin(clock.elapsedTime * .24) * .025 } })
  const label = mode === 'approve' ? 'Unknown Refund Desk' : recipient
  const id = mode === 'approve' ? 'refund-help@paytm' : handle
  const accent = mode === 'approve' ? '#ff5364' : mode === 'receive' ? '#35ddb5' : '#9270ff'
  return <group ref={shell} position={[0, .35, .42]} rotation={[-.08, -.13, .04]}>
    <mesh castShadow><boxGeometry args={[1.42, 2.42, .16, 4, 4, 2]}/><meshStandardMaterial color="#9ca9bd" metalness={.92} roughness={.19}/></mesh>
    <mesh position={[0, 0, .09]}><boxGeometry args={[1.34, 2.32, .04]}/><meshStandardMaterial color="#030713" metalness={.52} roughness={.12}/></mesh>
    <mesh position={[0, -.02, .117]}><planeGeometry args={[1.21, 2.17]}/><meshBasicMaterial color="#0a1122"/></mesh>
    <mesh position={[0, 1.04, .14]}><boxGeometry args={[.28, .035, .01]}/><meshStandardMaterial color="#222b41"/></mesh>
    <Html transform position={[0, -.01, .145]} distanceFactor={1.6} occlude={false} className="pi-phone-html">
      <div className={`pi-phone-screen ${mode}`}>
        <div className="pi-phone-brand"><span className="pi-phone-mark">N</span><b>NIRBHAY</b><small>{tr('PAYMENT REQUEST')}</small></div>
        <div className="pi-phone-avatar" style={{'--phone-accent':accent} as React.CSSProperties}>{label.slice(0,1).toUpperCase()}</div>
        <small className="pi-phone-to">{tr(mode === 'receive' ? 'SENDING TO YOU' : mode === 'approve' ? 'REQUEST FROM' : 'PAYING TO')}</small>
        <b className="pi-phone-person">{label}</b><small className="pi-phone-upi">{id}</small>
        <strong className="pi-phone-amount">{amount}</strong><span className="pi-phone-status" style={{'--phone-accent':accent} as React.CSSProperties}>{tr(mode === 'receive' ? 'INCOMING · SIMULATED' : mode === 'approve' ? 'REVIEW BEFORE APPROVING' : 'OUTGOING · SIMULATED')}</span>
        {mode === 'approve' && <div className="pi-phone-alert">{tr('Unknown sender · review carefully')}</div>}
        <div className="pi-phone-button" style={{'--phone-accent':accent} as React.CSSProperties}>{tr('Review payment request')}</div>
      </div>
    </Html>
  </group>
}

function Coin({ index, mode, color, reduceMotion }: { index: number; mode: Mode; color: string; reduceMotion: boolean }) {
  const coin = useRef<THREE.Group>(null)
  const offset = index / 4
  useFrame(({ clock }) => {
    if (reduceMotion || !coin.current) return
    const progress = (clock.elapsedTime * .18 + offset) % 1
    const directed = mode === 'receive' ? 1 - progress : progress
    coin.current.position.x = -2.6 + directed * 5.2
    coin.current.position.y = .32 + Math.sin(directed * Math.PI) * .78 + Math.sin(clock.elapsedTime * 2 + index) * .045
    coin.current.position.z = .06 + Math.sin(directed * Math.PI) * .26
    coin.current.rotation.y += .035
    coin.current.rotation.x = .2 + Math.sin(clock.elapsedTime + index) * .08
  })
  return <group ref={coin}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[.19, .19, .055, 32]}/><meshStandardMaterial color="#d8c58d" metalness={.92} roughness={.22} emissive={color} emissiveIntensity={.13}/></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.145, .013, 8, 28]}/><meshStandardMaterial color="#fff0be" metalness={.88} roughness={.18}/></mesh>
    <Html center distanceFactor={10} position={[0, 0, .04]} className="pi-coin-rupee">₹</Html>
  </group>
}

function TransactionPath({ color, mode, reduceMotion }: { color: string; mode: Mode; reduceMotion: boolean }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(-2.8, .34, -.35), new THREE.Vector3(-1.5, .57, -.16), new THREE.Vector3(0, .22, -.13), new THREE.Vector3(1.5, .57, -.16), new THREE.Vector3(2.8, .34, -.35)]), [])
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 72, .018, 8, false), [curve])
  const beam = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { if (!reduceMotion && beam.current) { const t = (clock.elapsedTime * .12) % 1; const p = curve.getPoint(mode === 'receive' ? 1 - t : t); beam.current.position.copy(p) } })
  return <group><mesh geometry={geometry}><meshBasicMaterial color={color} transparent opacity={.56}/></mesh><mesh ref={beam}><sphereGeometry args={[.065, 16, 16]}/><meshBasicMaterial color={color}/><pointLight color={color} intensity={1.8} distance={1.2}/></mesh></group>
}

function Scanner({ color, mode, reduceMotion }: { color: string; mode: Mode; reduceMotion: boolean }) {
  const ring = useRef<THREE.Mesh>(null)
  const beam = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { if (!reduceMotion && ring.current) ring.current.rotation.z = clock.elapsedTime * .12; if (!reduceMotion && beam.current) beam.current.position.y = Math.sin(clock.elapsedTime * .68) * .82 + .25 })
  return <group position={[0, .23, -.22]}>
    <mesh ref={ring} rotation={[Math.PI / 2.15, .08, 0]}><torusGeometry args={[2.9, .012, 8, 120]}/><meshBasicMaterial color={color} transparent opacity={mode === 'approve' ? .55 : .31}/></mesh>
    <mesh ref={beam} position={[0, .2, .1]}><boxGeometry args={[5.5, .018, .035]}/><meshBasicMaterial color={color} transparent opacity={.54}/><pointLight color={color} intensity={1} distance={4}/></mesh>
    <mesh rotation={[0, 0, Math.PI / 2]} position={[-1.2, .4, -.4]}><torusGeometry args={[.19, .012, 8, 40]}/><meshBasicMaterial color={color} transparent opacity={.7}/></mesh>
  </group>
}

function SceneContents({ mode, amount, recipient, handle, reduceMotion = false }: Props) {
  const { t: tr } = useI18n()
  const color = mode === 'approve' ? '#ff5364' : mode === 'receive' ? '#35ddb5' : '#9270ff'
  const leftLabel = mode === 'receive' ? recipient : 'Asha Sharma'
  const rightLabel = mode === 'receive' ? 'Asha Sharma' : recipient
  return <>
    <color attach="background" args={['#080d1b']}/><fog attach="fog" args={['#080d1b', 8, 18]}/>
    <ambientLight intensity={.72}/><directionalLight position={[3, 6, 5]} intensity={2.3} color="#d7ddff"/><pointLight position={[-4, 2, 2]} intensity={3} color="#536bff"/><pointLight position={[4, 2, -2]} intensity={2.6} color={color}/>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.01, 0]}><planeGeometry args={[18, 12]}/><meshStandardMaterial color="#091021" metalness={.42} roughness={.65}/></mesh>
    <gridHelper args={[14, 34, '#223564', '#172344']} position={[0, -1, 0]}/>
    <Sparkles count={45} scale={[8, 4, 6]} size={1.7} speed={reduceMotion ? 0 : .22} opacity={.55} color={color}/>
    <Float speed={reduceMotion ? 0 : .65} rotationIntensity={reduceMotion ? 0 : .025} floatIntensity={reduceMotion ? 0 : .06}><Phone mode={mode} amount={amount} recipient={recipient} handle={handle} reduceMotion={reduceMotion}/></Float>
    <AccountNode position={[-3.05, -.45, .2]} label={leftLabel} sublabel={tr(mode === 'receive' ? 'SENDER' : 'YOUR ACCOUNT')} active={mode !== 'receive'} color={mode === 'approve' ? '#ff5364' : mode === 'receive' ? '#61a5ff' : '#a78bfa'}/>
    <AccountNode position={[3.05, -.45, .2]} label={rightLabel} sublabel={tr(mode === 'receive' ? 'YOUR ACCOUNT' : mode === 'approve' ? 'UNKNOWN RECIPIENT' : 'RECIPIENT')} active color={color}/>
    <TransactionPath color={color} mode={mode} reduceMotion={reduceMotion}/><Scanner color={color} mode={mode} reduceMotion={reduceMotion}/>
    {[0,1,2,3].map(index => <Coin key={index} index={index} mode={mode} color={color} reduceMotion={reduceMotion}/>)}
    {mode === 'approve' && <Html position={[2.95, 1.15, .5]} center distanceFactor={8} className="pi-warning-label"><span>{tr('UNVERIFIED')}</span><b>{tr('REVIEW REQUEST')}</b></Html>}
    <mesh position={[0, -1.02, -2]}><boxGeometry args={[8, .05, .05]}/><meshBasicMaterial color={color} transparent opacity={.16}/></mesh>
  </>
}

function StaticSceneFallback({ mode, amount, recipient, handle, reduceMotion = false }: Props) {
  const { t: tr } = useI18n()
  const color = mode === 'approve' ? '#ff5364' : mode === 'receive' ? '#35ddb5' : '#9270ff'
  const source = mode === 'receive' ? recipient : 'Asha Sharma'
  const target = mode === 'receive' ? 'Asha Sharma' : recipient
  return <div className={`pi-static-scene ${mode} ${reduceMotion ? 'reduce-motion' : ''}`} style={{'--scene-accent':color} as React.CSSProperties} role="img" aria-label={`${tr(mode === 'receive' ? 'Incoming' : 'Outgoing')} ${tr('simulated payment visualization')} ${source} ${tr('to')} ${target}, ${amount}`}>
    <div className="pi-static-grid"/><div className="pi-static-ring"/><div className="pi-static-source"><span>{source.slice(0,1).toUpperCase()}</span><b>{source}</b><small>{tr(mode === 'receive' ? 'SENDER' : 'YOUR ACCOUNT')}</small></div>
    <div className="pi-static-route"><i/><i/><i/><span className="pi-static-arrow">{mode === 'receive' ? '←' : '→'}</span><b>{amount}</b><small>{tr(mode === 'receive' ? 'INCOMING' : mode === 'approve' ? 'UNKNOWN REQUEST' : 'OUTGOING')}</small></div>
    <div className="pi-static-phone"><div className="pi-static-notch"/><span className="pi-static-brand">NIRBHAY <small>{tr('PAYMENT REQUEST')}</small></span><span className="pi-static-avatar">{target.slice(0,1).toUpperCase()}</span><small>{tr(mode === 'receive' ? 'SENDING TO YOU' : 'PAYING TO')}</small><b>{target}</b><small>{handle}</small><strong>{amount}</strong><span className="pi-static-badge">{tr(mode === 'receive' ? 'INCOMING' : mode === 'approve' ? 'REVIEW BEFORE APPROVING' : 'SIMULATED PAYMENT')}</span></div>
    <div className="pi-static-target"><span>{target.slice(0,1).toUpperCase()}</span><b>{target}</b><small>{tr(mode === 'receive' ? 'YOUR ACCOUNT' : mode === 'approve' ? 'UNKNOWN RECIPIENT' : 'RECIPIENT')}</small></div>
    {[0,1,2].map(index => <span key={index} className={`pi-static-coin coin-${index}`}>₹</span>)}
    <span className="pi-static-caption">{tr('INTERACTIVE 3D UNAVAILABLE · ACCESSIBLE SCENE VIEW')}</span>
  </div>
}

class SceneErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export default function PaymentIntelligenceScene(props: Props) {
  const prefersReducedMotion = useReducedMotion()
  const reduceMotion = Boolean(prefersReducedMotion || (typeof document !== 'undefined' && document.querySelector('.app-shell.reduce-motion')))
  const [webglAvailable] = React.useState(() => {
    if (typeof document === 'undefined') return false
    try {
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
      return Boolean(context && !context.isContextLost() && context.getParameter(context.MAX_TEXTURE_SIZE) > 0)
    } catch { return false }
  })
  const [sceneReady, setSceneReady] = React.useState(false)
  const fallback = <StaticSceneFallback {...props} reduceMotion={reduceMotion}/>
  if (!webglAvailable) return fallback
  return <div className="pi-canvas-shell"><SceneErrorBoundary fallback={fallback}><Canvas fallback={fallback} onCreated={() => setSceneReady(true)} dpr={[1, 1.5]} camera={{ position: [0, 3.35, 8.2], fov: 39 }} gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }} shadows>
    <SceneContents {...props} reduceMotion={reduceMotion}/>
  </Canvas></SceneErrorBoundary>{!sceneReady && fallback}</div>
}
