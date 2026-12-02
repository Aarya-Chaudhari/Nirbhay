'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Check, CircleHelp, Fingerprint, Heart, LockKeyhole, QrCode, RotateCcw, ScanLine, Shield, ShieldAlert, ShieldCheck, UsersRound, WalletCards } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { useI18n } from '@/lib/i18n/provider'
import type { TranslationKey } from '@/lib/i18n/translations'

type Destination = 'lens' | 'xray' | 'guardian' | 'warning'
type Props = { onNavigate: (screen: Destination) => void }

function ShieldCore({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null)
  const shape = useMemo(() => {
    const path = new THREE.Shape()
    path.moveTo(0, 1.15)
    path.quadraticCurveTo(.55, .86, .82, .72)
    path.lineTo(.75, .05)
    path.quadraticCurveTo(.67, -.69, 0, -1.12)
    path.quadraticCurveTo(-.67, -.69, -.75, .05)
    path.lineTo(-.82, .72)
    path.quadraticCurveTo(-.55, .86, 0, 1.15)
    return new THREE.ExtrudeGeometry(path, { depth: .2, bevelEnabled: true, bevelSegments: 5, bevelSize: .06, bevelThickness: .06, curveSegments: 14 })
  }, [])
  useFrame(({ clock, pointer }) => {
    if (!group.current) return
    group.current.rotation.y = Math.sin(clock.elapsedTime * .45) * .15 + pointer.x * .08
    group.current.position.y = Math.sin(clock.elapsedTime * .8) * .07
    const pulse = active ? 1 + Math.sin(clock.elapsedTime * 4) * .025 : 1
    group.current.scale.setScalar(pulse)
  })
  return <group ref={group} rotation={[0, -.2, 0]}>
    <mesh geometry={shape} castShadow>
      <meshPhysicalMaterial color="#61e8ff" emissive="#1c94ff" emissiveIntensity={active ? 1.45 : .8} metalness={.35} roughness={.16} transmission={.32} thickness={.6} transparent opacity={.87} side={THREE.DoubleSide} />
    </mesh>
    <mesh geometry={shape} position={[0, 0, -.08]} scale={.78}>
      <meshPhysicalMaterial color="#9270ff" emissive="#633dff" emissiveIntensity={.65} transparent opacity={.38} metalness={.45} roughness={.2} side={THREE.DoubleSide} />
    </mesh>
    <Line points={[[0, .18, .27], [-.22, -.04, .27], [-.05, -.24, .27], [.29, .22, .27]]} color="#e7fdff" lineWidth={4} />
  </group>
}

function SecurityScene({ active }: { active: boolean }) {
  const ring = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (ring.current) ring.current.rotation.z = clock.elapsedTime * .18 })
  const links: [number, number, number][] = [[-2.5, .95, 0], [2.5, .95, 0], [-2.5, -.9, 0], [2.5, -.9, 0]]
  return <>
    <color attach="background" args={['#080d1b']} />
    <ambientLight intensity={1.1} />
    <directionalLight position={[-3, 4, 5]} intensity={2.2} color="#d9edff" />
    <pointLight position={[0, 1, 2]} intensity={26} color="#397bff" distance={8} />
    <pointLight position={[0, -1, -1]} intensity={18} color="#8d4dff" distance={7} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.36, 0]} receiveShadow>
      <cylinderGeometry args={[2.85, 2.9, .18, 64]} />
      <meshPhysicalMaterial color="#101a30" metalness={.86} roughness={.27} clearcoat={.8} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
      <torusGeometry args={[2.2, .014, 8, 96]} />
      <meshBasicMaterial color="#55e7ff" transparent opacity={.72} />
    </mesh>
    {links.map((point, i) => <group key={i}>
      <Line points={[point, [point[0] * .48, point[1] * .37, .08], [0, 0, .08]]} color={active ? '#55e7ff' : i % 2 ? '#9270ff' : '#397bff'} lineWidth={active ? 2 : 1.2} transparent opacity={.72} />
      <Float speed={.7 + i * .15} floatIntensity={.12}>
        <mesh position={point}>
          <icosahedronGeometry args={[.22, 1]} />
          <meshPhysicalMaterial color={i % 2 ? '#7560c7' : '#2b9db8'} emissive={i % 2 ? '#582cff' : '#087eaa'} emissiveIntensity={.65} metalness={.55} roughness={.2} />
        </mesh>
      </Float>
    </group>)}
    <group ref={ring} position={[0, 0, -.14]}>
      <mesh rotation={[Math.PI / 2.3, 0, 0]}><torusGeometry args={[1.23, .012, 8, 96]} /><meshBasicMaterial color="#9e76ff" transparent opacity={.8} /></mesh>
      <mesh rotation={[Math.PI / 2.3, 0, .8]}><torusGeometry args={[1.43, .008, 8, 96]} /><meshBasicMaterial color="#55e7ff" transparent opacity={.45} /></mesh>
    </group>
    <ShieldCore active={active} />
    <Sparkles count={52} scale={[6.5, 3.5, 3]} size={1.6} speed={.2} opacity={.62} color="#91dfff" />
  </>
}

const toolData: { id: Destination; number: string; title: string; description: string; action: string; tone: string }[] = [
  { id: 'lens', number: '01', title: 'Money Direction Lens', description: 'Understand where your money is actually going.', action: 'Open Money Lens', tone: 'blue' },
  { id: 'xray', number: '02', title: 'Scam X-Ray', description: 'Look beneath suspicious payment requests.', action: 'Investigate a Request', tone: 'red' },
  { id: 'guardian', number: '03', title: 'Guardian Circle', description: 'Bring someone you trust into an important payment decision.', action: 'Meet Your Circle', tone: 'teal' },
  { id: 'warning', number: '04', title: 'Scam Learning Centre', description: 'Learn the signals that can help you avoid common payment traps.', action: 'Explore Examples', tone: 'amber' },
]

function MoneyLensPreview({ direction, onToggle }: { direction: 'incoming' | 'outgoing'; onToggle: (direction: 'incoming' | 'outgoing') => void }) {
  const { t: tr } = useI18n()
  return <div className={`sc-visual sc-money ${direction}`} aria-label={`${tr(direction === 'incoming' ? 'Incoming' : 'Outgoing')} ${tr('payment flow preview')}`}>
    <div className="sc-flow-node user"><span><WalletCards size={17}/></span><small>{tr('YOUR ACCOUNT')}</small></div>
    <div className="sc-flow-line"><i/><i/><i/><b>₹</b></div>
    <div className="sc-flow-node receiver"><span><ArrowDownLeft size={17}/></span><small>{tr('RECIPIENT')}</small></div>
    <div className="sc-direction-label">{tr(direction === 'incoming' ? 'INCOMING · MONEY IN' : 'OUTGOING · MONEY OUT')}</div>
    <div className="sc-toggle" role="group" aria-label={tr('Payment direction')}><button aria-pressed={direction === 'incoming'} onClick={() => onToggle('incoming')}>{tr('INCOMING')}</button><button aria-pressed={direction === 'outgoing'} onClick={() => onToggle('outgoing')}>{tr('OUTGOING')}</button></div>
  </div>
}

function ScamXRayPreview({ hovered }: { hovered: boolean }) {
  const { t: tr } = useI18n()
  return <div className={`sc-visual sc-xray ${hovered ? 'scanning' : ''}`}>
    <div className="sc-xray-phone"><div className="sc-phone-top"><span className="sc-risk-dot"/> {' '}{tr("PAYMENT REQUEST")}{' '}<ShieldAlert size={13}/></div><b>{tr("₹5,000 refund")}</b><small>{tr("Approve to receive money")}</small><div className="sc-request-btn">{tr("APPROVE REQUEST")}</div><div className="sc-evidence-pin">{tr("UNKNOWN SENDER")}</div><div className="sc-scanbeam"/></div>
    <div className="sc-evidence"><span><i/> {tr('Outgoing direction')}</span><span><i/> {tr('Urgency language')}</span><span><i/> {tr('Unknown recipient')}</span></div>
    <div className="sc-mini-disclaimer">{tr('Illustrative signals · not fraud detection')}</div>
  </div>
}

function GuardianNetworkPreview({ hovered }: { hovered: boolean }) {
  const { t: tr } = useI18n()
  return <div className={`sc-visual sc-guardians ${hovered ? 'highlight' : ''}`}>
    <div className="sc-network-lines"><i/><i/><i/></div>
    <div className="sc-person central"><ShieldCheck size={21}/><small>{tr('YOU')}</small></div>
    {['RS', 'MS', 'AK'].map((initials, index) => <div className={`sc-person contact contact-${index}`} key={initials}><span>{initials}</span><small>{['ROHAN', 'MEERA', 'ANIKA'][index]}</small></div>)}
    <div className="sc-circle-note"><Heart size={12}/> {tr('TRUSTED BY YOU')}</div>
  </div>
}

function ScamLearningPreview({ hovered }: { hovered: boolean }) {
  const { t: tr } = useI18n()
  return <div className={`sc-visual sc-learning ${hovered ? 'inspect' : ''}`}>
    <div className="sc-learning-items"><div className="sc-qr-card"><QrCode size={45}/><span>{tr("SCAN TO GET REFUND")}</span></div><div className="sc-refund-card"><span><ShieldAlert size={13}/> {' '}{tr("REFUND ALERT")}</span><b>{tr("₹5,000 is waiting")}</b><small>{tr("Act now to claim it")}</small></div></div>
    <div className="sc-learning-glass"><ScanLine size={18}/></div>
    <div className="sc-topics"><span>{tr('FAKE REFUNDS')}</span><span>{tr('QR TRAPS')}</span><span>{tr('URGENCY')}</span></div>
  </div>
}

function ToolPanel({ tool, onNavigate, direction, onToggle }: { tool: typeof toolData[number]; onNavigate: Props['onNavigate']; direction: 'incoming'|'outgoing'; onToggle: (direction: 'incoming'|'outgoing') => void }) {
  const [hovered, setHovered] = useState(false)
  const { t: tr } = useI18n()
  const preview = tool.id === 'lens' ? <MoneyLensPreview direction={direction} onToggle={onToggle}/> : tool.id === 'xray' ? <ScamXRayPreview hovered={hovered}/> : tool.id === 'guardian' ? <GuardianNetworkPreview hovered={hovered}/> : <ScamLearningPreview hovered={hovered}/>
  return <motion.article className={`sc-tool sc-${tool.tone}`} onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .45 }}>
    <div className="sc-tool-top"><span>{tr("TOOL /")}{' '}{tool.number}</span><span className="sc-tool-mark">{tool.id === 'lens' ? <ArrowUpRight size={15}/> : tool.id === 'xray' ? <ScanLine size={15}/> : tool.id === 'guardian' ? <UsersRound size={15}/> : <CircleHelp size={15}/>}</span></div>
    {preview}
    <div className="sc-tool-copy"><span className="sc-tool-number">{tool.number} {tr('/ SAFETY TOOL')}</span><h3>{tr(tool.title as TranslationKey)}</h3><p>{tr(tool.description as TranslationKey)}</p><button onClick={() => onNavigate(tool.id)}>{tr(tool.action as TranslationKey)}<ArrowRight size={15}/></button></div>
  </motion.article>
}

function InteractiveScamScenario() {
  const [answer, setAnswer] = useState<'idle'|'approved'|'inspected'>('idle')
  const reducedMotion = useReducedMotion()
  const { t: tr } = useI18n()
  return <section className={`sc-scenario state-${answer}`} aria-labelledby="sc-scenario-title">
    <div className="sc-scenario-heading"><span className="sc-kicker">{tr("A TWO-SECOND PAUSE CAN CHANGE EVERYTHING")}</span><h2 id="sc-scenario-title">{tr("Test your instincts.")}</h2><p>{tr("Would you approve this payment request?")}</p></div>
    <div className="sc-scenario-stage">
      <div className={`sc-phone-alert ${answer !== 'idle' ? 'revealed' : ''}`}>
        {answer === 'approved' && <div className="sc-outflow-coins" aria-hidden="true"><span>₹</span><span>₹</span><span>₹</span></div>}
        <div className="sc-alert-header"><span className="sc-alert-app"><Shield size={15}/></span><span><b>{tr("PAYMENT REQUEST")}</b><small>{tr("NOW · UNKNOWN SENDER")}</small></span><span className="sc-alert-lock"><LockKeyhole size={13}/></span></div>
        <strong>{tr("Your ₹5,000 refund is ready.")}</strong><p>{tr("Approve the request to receive money.")}</p>
        <div className="sc-alert-buttons">{answer === 'idle' ? <><button className="approve" onClick={() => setAnswer('approved')}>{tr("Approve")}</button><button className="inspect" onClick={() => setAnswer('inspected')}><ScanLine size={14}/> {' '}{tr("Inspect first")}</button></> : <span className="sc-alert-result">{answer === 'approved' ? <ArrowUpRight size={16}/> : <Check size={16}/>} {answer === 'approved' ? tr("PAYMENT WOULD GO OUT") : tr("REQUEST INSPECTED")}</span>}</div>
      </div>
      <div className="sc-scenario-explainer" aria-live="polite">
        {answer === 'idle' ? <><div className="sc-question-mark">?</div><span className="sc-kicker">{tr("YOUR CALL")}</span><b>{tr("Take a closer look before you decide.")}</b><small>{tr("This is a simulated educational scenario.")}</small></> : answer === 'approved' ? <motion.div initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><span className="sc-outcome-icon danger"><ArrowUpRight size={18}/></span><span className="sc-kicker">{tr("PAUSE · SIMULATION ONLY")}</span><b>{tr("Approving can send money out.")}</b><p>{tr("Refunds arrive as money in. An approval request may authorize a payment from your account. No real payment took place.")}</p></motion.div> : <motion.div initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><span className="sc-outcome-icon success"><Check size={18}/></span><span className="sc-kicker">{tr("GOOD INSTINCT")}</span><b>{tr("You checked the direction first.")}</b><p>{tr("This request asks you to approve an outgoing payment—not receive a refund. Never enter your UPI PIN to receive money.")}</p></motion.div>}
      </div>
    </div>
    <div className="sc-scenario-footer"><b>{tr("Good decisions start with understanding the direction of money.")}</b>{answer !== 'idle' && <button onClick={() => setAnswer('idle')}><RotateCcw size={14}/> {' '}{tr("Reset scenario")}</button>}</div>
  </section>
}

function SecurityQuickGuide() {
  const { t: tr } = useI18n()
  const reminders = [
    { icon: ArrowDownLeft, label: 'RECEIVING MONEY', title: 'No PIN to receive.', text: 'Receiving money does not require you to enter your UPI PIN.', className: 'guide-cyan' },
    { icon: QrCode, label: 'QR CODES', title: 'Scan means pay.', text: 'Scanning a QR code to pay sends money. It does not automatically receive money.', className: 'guide-violet' },
    { icon: Fingerprint, label: 'APPROVALS', title: 'Read before you approve.', text: 'Read the request carefully before approving or entering your UPI PIN.', className: 'guide-amber' },
  ]
  return <section className="sc-guide" aria-labelledby="sc-guide-title"><div className="sc-guide-heading"><span className="sc-kicker">{tr("KEEP THESE CLOSE")}</span><h2 id="sc-guide-title">{tr("Three things to remember.")}</h2></div><div className="sc-guide-grid">{reminders.map(({ icon: Icon, label, title, text, className }, index) => <article className={`sc-guide-item ${className}`} key={label}><span className="sc-guide-number">0{index + 1}</span><span className="sc-guide-icon"><Icon size={20}/></span><span className="sc-kicker">{tr(label as TranslationKey)}</span><h3>{tr(title as TranslationKey)}</h3><p>{tr(text as TranslationKey)}</p></article>)}</div></section>
}

export default function SafetyCommandCentre({ onNavigate }: Props) {
  const { t: tr } = useI18n()
  const [direction, setDirection] = useState<'incoming'|'outgoing'>('outgoing')
  const [activeNode, setActiveNode] = useState<Destination | null>(null)
  const [webglAvailable, setWebglAvailable] = useState(false)
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    let renderer: THREE.WebGLRenderer | undefined
    const originalConsoleError = console.error
    try {
      console.error = (...args: Parameters<typeof console.error>) => {
        if (typeof args[0] === 'string' && args[0].startsWith('THREE.WebGLRenderer:')) return
        originalConsoleError(...args)
      }
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'low-power' })
      setWebglAvailable(true)
    } catch {
      setWebglAvailable(false)
    } finally {
      renderer?.dispose()
      renderer?.forceContextLoss()
      console.error = originalConsoleError
    }
    return () => {
      renderer?.dispose()
      renderer?.forceContextLoss()
    }
  }, [])
  const nodes: { id: Destination; label: string; detail: string; className: string; icon: typeof ShieldCheck }[] = [
    { id: 'lens', label: 'MONEY DIRECTION LENS', detail: 'Trace where every approval sends money.', className: 'node-lens', icon: ArrowUpRight },
    { id: 'xray', label: 'SCAM X-RAY', detail: 'Inspect a request for common warning signs.', className: 'node-xray', icon: ScanLine },
    { id: 'guardian', label: 'GUARDIAN CIRCLE', detail: 'Bring someone you trust into the decision.', className: 'node-guardian', icon: UsersRound },
    { id: 'warning', label: 'SCAM LEARNING CENTRE', detail: 'Learn to recognize common payment traps.', className: 'node-learning', icon: ShieldAlert },
  ]
  return <div className="safety-command-centre">
    <motion.section className="sc-hero" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} aria-labelledby="sc-hero-title">
      <div className="sc-hero-copy"><div className="sc-kicker"><span className="sc-live-dot"/> {' '}{tr("PERSONAL PAYMENT PROTECTION")}</div><h1 id="sc-hero-title">{tr("Your safety")}<br/><em>{tr("toolkit.")}</em></h1><p>{tr("Understand payment requests, uncover suspicious signals and make confident decisions before your money moves.")}</p><span className="sc-protection-status"><ShieldCheck size={14}/> {' '}{tr("YOUR PROTECTION SPACE")}{' '}<i/> {' '}{tr("PRIVATE DEMO")}</span></div>
      <div className="sc-command-scene" onPointerLeave={() => setActiveNode(null)}>
        <div className="sc-scene-topline"><span>{tr("PROTECTION SYSTEM / 01")}</span><span><i/> {' '}{tr("INTERACTIVE SCENE")}</span></div>
        {webglAvailable ? <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 7.2], fov: 35 }} gl={{ alpha: false, antialias: true, powerPreference: 'low-power' }} frameloop={reducedMotion ? 'demand' : 'always'} aria-label={tr("Interactive 3D holographic payment protection shield")}>
          <SecurityScene active={activeNode !== null}/>
        </Canvas> : <div className="sc-scene-fallback" role="img" aria-label={tr("Holographic shield with four connected payment safety tools")}><div className="sc-fallback-orbit orbit-a"/><div className="sc-fallback-orbit orbit-b"/><div className="sc-fallback-platform"/><div className="sc-fallback-shield"><ShieldCheck size={40}/></div><i/><i/><i/><i/></div>}
        <div className="sc-node-layer" aria-label={tr('Safety tools')}>
          {nodes.map(({ id, label, detail, className, icon: Icon }) => <button key={id} className={`sc-node ${className} ${activeNode === id ? 'active' : ''}`} onPointerEnter={() => setActiveNode(id)} onFocus={() => setActiveNode(id)} onBlur={() => setActiveNode(null)} onClick={() => onNavigate(id)} aria-label={`${tr(label as TranslationKey)}: ${tr(detail as TranslationKey)}`}><span className="sc-node-icon"><Icon size={15}/></span><span className="sc-node-label">{tr(label as TranslationKey)}</span><span className="sc-node-detail">{tr(detail as TranslationKey)}</span></button>)}
        </div>
        <div className="sc-scene-caption" aria-live="polite"><span className="sc-caption-orb"><ShieldCheck size={15}/></span><span><b>{activeNode ? tr(nodes.find(node => node.id === activeNode)?.label as TranslationKey) : tr("Protection, within reach")}</b><small>{activeNode ? tr(nodes.find(node => node.id === activeNode)?.detail as TranslationKey) : tr("Select a node to explore a safety tool")}</small></span></div>
        <span className="sc-scene-footnote">{tr("SIMULATED EDUCATIONAL EXPERIENCE · NO LIVE MONITORING")}</span>
      </div>
    </motion.section>

    <section className="sc-tools-section" aria-labelledby="sc-tools-title"><div className="sc-section-heading"><div><span className="sc-kicker">{tr("FOUR WAYS TO STAY IN CONTROL")}</span><h2 id="sc-tools-title">{tr("Your toolkit, in focus.")}</h2></div><p>{tr("Choose a tool to explore the details.")}<br/>{tr("No real transactions are performed.")}</p></div><div className="sc-tools-grid">{toolData.map(tool => <ToolPanel key={tool.id} tool={tool} onNavigate={onNavigate} direction={direction} onToggle={setDirection}/>)}</div></section>

    <InteractiveScamScenario/>
    <SecurityQuickGuide/>
    <div className="sc-page-disclaimer"><ShieldCheck size={16}/><span><b>{tr("Education, not surveillance.")}</b> {' '}{tr("Risk examples are illustrative and rule-based. They are not validated fraud detection, real-time monitoring, or a guarantee that a payment is safe.")}</span></div>
  </div>
}
