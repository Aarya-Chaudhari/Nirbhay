'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowDownLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, Fingerprint, LockKeyhole, Menu, MoveUpRight, Shield, ShieldAlert, ShieldCheck, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import LanguageSelect from '@/components/language-select'
import { useI18n } from '@/lib/i18n/provider'
import type { TranslationKey } from '@/lib/i18n/translations'
import './landing.css'

gsap.registerPlugin(ScrollTrigger)

const NirbhayHeroScene = dynamic(() => import('@/components/nirbhay-scenes').then(module => module.NirbhayHeroScene), { ssr: false, loading: () => <div className="hero-scene-loading" aria-hidden="true" /> })
const PaymentFlowScene = dynamic(() => import('@/components/nirbhay-scenes').then(module => module.PaymentFlowScene), { ssr: false, loading: () => <div className="section-scene-loading" aria-hidden="true" /> })
const InvestigationScene = dynamic(() => import('@/components/nirbhay-scenes').then(module => module.InvestigationScene), { ssr: false, loading: () => <div className="section-scene-loading" aria-hidden="true" /> })
const GuardianScene = dynamic(() => import('@/components/nirbhay-scenes').then(module => module.GuardianScene), { ssr: false, loading: () => <div className="section-scene-loading" aria-hidden="true" /> })

const navItems = [
  { id: 'why', label: 'The problem', href: '#why' },
  { id: 'lens', label: 'Money lens', href: '/app?screen=lens' },
  { id: 'xray', label: 'Scam X-Ray', href: '/app?screen=xray' },
  { id: 'guardian', label: 'Guardian Circle', href: '/app?screen=profile' },
]

const scenarios = [
  { title: 'Fake refund', eyebrow: '01 / THE REFUND TRAP', text: '“Approve this request to receive your refund.”', detail: 'A refund does not require you to approve an outgoing payment or share your UPI PIN.', mark: 'REFUND REQUEST' },
  { title: 'QR code trap', eyebrow: '02 / THE QR TRAP', text: '“Scan here to collect your prize.”', detail: 'Scanning a code and entering your PIN can authorize money to leave your account.', mark: 'QR PAYMENT' },
  { title: 'Urgent impersonation', eyebrow: '03 / THE PRESSURE TRAP', text: '“Pay now or your account will be blocked.”', detail: 'Pressure and threats are designed to hurry you past the details that matter.', mark: 'URGENT ACTION' },
]

const findings = [
  { title: 'Unknown recipient', short: 'No payment history with this name.', mark: '01' },
  { title: 'Outgoing direction', short: 'Approval can move money out of your account.', mark: '02' },
  { title: 'Urgency language', short: 'A deadline is pushing you to act quickly.', mark: '03' },
  { title: 'Unverified identity', short: 'The message does not prove who sent it.', mark: '04' },
]

export default function LandingPage() {
  const { t: tr } = useI18n()
  const reduceMotion = useReducedMotion()
  const [direction, setDirection] = useState<'outgoing' | 'incoming'>('outgoing')
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [activeFinding, setActiveFinding] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [inspectionStage, setInspectionStage] = useState(0)
  const [guardianOpen, setGuardianOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [webgl, setWebgl] = useState(false)
  const sequence = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    const reportError = console.error
    try {
      console.error = (...args: Parameters<typeof console.error>) => {
        const [message] = args
        if (typeof message === 'string' && message.startsWith('THREE.WebGLRenderer:')) return
        reportError(...args)
      }
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'default' })
      renderer.dispose()
      renderer.forceContextLoss()
      setWebgl(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    } catch {
      setWebgl(false)
    } finally {
      console.error = reportError
    }
  }, [])

  useEffect(() => {
    const ctx = reduceMotion ? null : gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.story-reveal').forEach(element => {
        gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 84%', once: true },
        })
      })
      gsap.to('.hero-scroll-depth', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.landing-hero', start: 'top top', end: 'bottom top', scrub: 0.7 },
      })
    }, document.querySelector('.landing') ?? undefined)

    const sectionObserver = new IntersectionObserver(entries => {
      const visibleSection = entries.find(entry => entry.isIntersecting)
      if (visibleSection) setActiveSection(visibleSection.target.id)
      else if (window.scrollY < window.innerHeight * 0.68) setActiveSection('')
    }, { rootMargin: '-24% 0px -62% 0px' })
    const clearHeroActive = () => {
      if (window.scrollY < window.innerHeight * 0.68) setActiveSection('')
    }
    document.querySelectorAll('.landing-section[id]').forEach(section => sectionObserver.observe(section))
    window.addEventListener('scroll', clearHeroActive, { passive: true })
    clearHeroActive()
    return () => {
      ctx?.revert()
      sectionObserver.disconnect()
      window.removeEventListener('scroll', clearHeroActive)
    }
  }, [reduceMotion])

  useEffect(() => () => { sequence.current?.kill() }, [])

  const startInspection = useCallback(() => {
    sequence.current?.kill()
    if (reduceMotion) {
      setInspectionStage(6)
      return
    }
    const timeline = gsap.timeline()
    sequence.current = timeline
    ;[1, 2, 3, 4, 5, 6].forEach((stage, index) => {
      timeline.call(() => setInspectionStage(stage), [], index === 0 ? 0 : '+=0.72')
    })
  }, [reduceMotion])

  const resetInspection = useCallback(() => {
    sequence.current?.kill()
    setInspectionStage(0)
  }, [])

  const jumpTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  const currentScenario = scenarios[scenarioIndex]
  const inspected = inspectionStage > 0

  return <main className="landing">
    <header className="landing-nav">
      <Link href="/" className="landing-brand" aria-label={tr('Nirbhay home')}><span className="brand-glyph"><Shield size={17}/></span><span>NIRBHAY<small>{tr('PAY WITH CLARITY')}</small></span></Link>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label={tr('Landing page navigation')}>
        {navItems.map(item => <a key={item.id} className={activeSection === item.id ? 'active' : ''} href={item.href} onClick={event => { if(item.id==='why'){event.preventDefault();jumpTo(item.id)}else setMenuOpen(false) }}>{tr(item.label as TranslationKey)}</a>)}
      </nav>
      <div className="nav-right"><LanguageSelect className="landing-language-select"/><span className="prototype-label"><i/> {tr('PROTOTYPE · NO REAL PAYMENTS')}</span><Link className="nav-enter" href="/app">{tr('Enter Nirbhay')} <ArrowRight size={15}/></Link></div>
      <button className="mobile-menu" aria-label={menuOpen ? tr('Close menu') : tr('Open menu')} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className={`landing-hero ${inspected ? `inspection-stage-${inspectionStage}` : ''}`} aria-labelledby="hero-title">
      <div className="hero-world-grid" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-scroll-depth"><NirbhayHeroScene stage={inspectionStage} webgl={webgl}/></div>
      <motion.div className="landing-hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease: 'easeOut', delay: 0.18 }}>
        <div className="hero-eyebrow"><span className="eyebrow-line"/> {tr('THE DIGITAL TRUST ENGINE')}</div>
        <h1 id="hero-title">{tr('Pause.')}<br/><span>{tr('See the signal.')}</span></h1>
        <p className="hero-subtitle">{tr('A closer look can change the direction of your money. Understand a payment before you approve it.')}</p>
        <div className="hero-ctas"><button className="cta-primary" onClick={inspected ? resetInspection : startInspection}>{inspected ? tr('Reset experience') : tr('Inspect payment')} {inspected ? <ArrowRight size={16}/> : <ShieldCheck size={16}/>}</button><a className="cta-secondary" href="#why" onClick={event=>{event.preventDefault();jumpTo('why')}}><span className="play-mark"><ArrowDown size={13}/></span> {tr('Explore the experience')}</a></div>
        <div className="hero-trust"><span className="trust-icon"><LockKeyhole size={14}/></span><span>{tr('Private by design · no real payments')}</span><i/></div>
      </motion.div>
      <div className="hero-console" aria-live="polite">
        {inspectionStage === 0 ? <div className="console-prompt"><span className="console-pulse"/><span className="inspect-kicker">{tr('PAYMENT REQUEST')}</span><b>₹5,000 · {tr('Unknown recipient')}</b></div> : <AnimatePresence mode="wait"><motion.div key={inspectionStage} className="console-result" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
          <span className="inspect-kicker">{inspectionStage < 6 ? `${tr('PAYMENT REVIEW')} · ${tr('STAGE')} 0${inspectionStage}` : tr('SECURITY CHECK COMPLETE')}</span>
          <b>{inspectionStage >= 6 ? <>{tr('YOU ARE SENDING MONEY,')}<br/>{tr('NOT RECEIVING A REFUND.')}</> : ['',tr('CLOSING IN ON THE REQUEST'),tr('READING PAYMENT DETAILS'),tr('FOLLOWING THE MONEY'),tr('OUTGOING PAYMENT DETECTED'),tr('PROTECTION ACTIVATED')][inspectionStage]}</b>
          <small>{inspectionStage >= 6 ? tr('Receiving money does not require you to approve an outgoing payment.') : tr('The inspection is revealing how this request works.')}</small>
          {inspectionStage >= 6 && <div className="console-actions"><button onClick={() => jumpTo('xray')}>{tr('Understand why')} <ChevronRight size={14}/></button><button className="quiet-action" onClick={resetInspection}>{tr('Reset experience')}</button></div>}
        </motion.div></AnimatePresence>}
      </div>
      <div className="hero-scroll-cue"><span>{tr('SCROLL TO ENTER THE TRUST ENGINE')}</span><i/></div>
      <span className="hero-index">01 <i/> 05</span>
    </section>

    <section className="trap-section landing-section" id="why" aria-labelledby="trap-title">
      <div className="section-kicker story-reveal"><span>01</span><i/> {tr('THE INVISIBLE TRAP')}</div>
      <div className="trap-heading story-reveal"><h2 id="trap-title">{tr('Not every request')}<br/>{tr('is what it')} <span>{tr('seems.')}</span></h2><p>{tr('Scams work by hiding the important part in plain sight. Pull the message apart before it pulls you in.')}</p></div>
      <div className="trap-workbench story-reveal">
        <div className="trap-interface">
          <div className="workbench-top"><span><span className="scanning-dot"/> {tr('MESSAGE DECONSTRUCTION')}</span><span>{tr('CASE')} 0{scenarioIndex + 1} / 03</span></div>
          <div className="message-layer layer-back"><span>{tr('RECIPIENT IDENTITY')}</span><b>?</b></div>
          <div className="message-layer layer-mid"><span>{tr('PAYMENT DIRECTION')}</span><b><ArrowUpRight size={18}/></b></div>
          <div className="message-request"><div className="request-head"><span className="unknown-avatar"><Fingerprint size={18}/></span><span><b>{tr(currentScenario.mark as TranslationKey)}</b><small>{tr('UNKNOWN SENDER · JUST NOW')}</small></span><ShieldAlert size={17}/></div><p>{tr(currentScenario.text as TranslationKey)}</p><div className="request-footer"><span>{tr('REQUEST REQUIRES ATTENTION')}</span><span>•••</span></div></div>
          <div className="workbench-scanline" />
          <div className="trap-finding"><span className="finding-index">{currentScenario.eyebrow}</span><b>{currentScenario.detail}</b></div>
        </div>
        <div className="scenario-rail" role="tablist" aria-label="Scam message scenarios">
          {scenarios.map((scenario, index) => <button key={scenario.title} role="tab" aria-selected={scenarioIndex === index} className={scenarioIndex === index ? 'selected' : ''} onClick={() => setScenarioIndex(index)}><span>0{index + 1}</span><b>{tr(scenario.title as TranslationKey)}</b><small>{tr(scenario.eyebrow.split('/ ')[1] as TranslationKey)}</small><ChevronRight size={15}/></button>)}
          <p>{tr('Look for the pressure, the sender and the direction of money—not just the promise.')}</p>
        </div>
      </div>
    </section>

    <section className="flow-section landing-section" id="lens" aria-labelledby="flow-title">
      <div className="section-kicker story-reveal"><span>02</span><i/> {tr('FOLLOW THE MONEY')}</div>
      <div className="flow-heading story-reveal"><div><h2 id="flow-title">{tr('See where your money actually goes.')}</h2><p>{tr('Trace a payment from the person approving it to the account receiving it.')}</p></div><div className="direction-switch" role="group" aria-label={tr('Choose payment direction')}><button className={direction === 'incoming' ? 'selected' : ''} aria-pressed={direction === 'incoming'} onClick={() => setDirection('incoming')}><ArrowDownLeft size={15}/> {tr('Incoming')}</button><button className={direction === 'outgoing' ? 'selected' : ''} aria-pressed={direction === 'outgoing'} onClick={() => setDirection('outgoing')}><ArrowUpRight size={15}/> {tr('Outgoing')}</button></div></div>
      <div className="flow-stage story-reveal"><div className={`flow-scene flow-${direction}`}><PaymentFlowScene direction={direction} webgl={webgl}/><div className="flow-scene-label flow-origin">{direction === 'outgoing' ? tr('YOU / YOUR ACCOUNT') : tr('SENDER')}</div><div className="flow-scene-label flow-destination">{direction === 'outgoing' ? tr('UNKNOWN RECIPIENT') : tr('YOU / YOUR ACCOUNT')}</div><div className="flow-amount">₹5,000 <small>{tr('PAYMENT PREVIEW')}</small></div><div className="flow-vector">{tr(direction === 'outgoing' ? 'OUTGOING' : 'INCOMING')} <span>{direction === 'outgoing' ? '→' : '←'}</span></div></div>
        <div className="flow-caption"><span className="caption-symbol"><ShieldCheck size={17}/></span><div><b>{tr(direction === 'outgoing' ? 'Approving a collect request can send money out.' : 'A sender can transfer money to you without your UPI PIN.')}</b><p>{tr(direction === 'outgoing' ? 'Entering your UPI PIN usually authorizes an outgoing payment. Never enter it to receive money.' : 'Be cautious if anyone asks you to approve a request or enter your PIN to collect a refund.')}</p></div><span className="flow-caption-index">{tr('DIRECTION')} / 02</span>        </div>
      </div>
      <Link className="text-cta" href="/app?screen=lens">{tr('Open Money Direction Lens')} <ArrowRight size={15}/></Link>
    </section>

    <section className="xray-section landing-section" id="xray" aria-labelledby="xray-title">
      <div className="section-kicker story-reveal"><span>03</span><i/> {tr('SCAM X-RAY')}</div>
      <div className="xray-heading story-reveal"><h2 id="xray-title">{tr('Look beneath the request.')}</h2><p>{tr('Four visible clues. One reason to pause. Select a signal to inspect it in the scene.')}</p></div>
      <div className="xray-room story-reveal"><div className="xray-scene"><InvestigationScene activeFinding={activeFinding} webgl={webgl}/><div className="xray-crosshair" aria-hidden="true"/><span className="xray-stamp">{tr('CASE 042')}<br/>{tr('ANALYSIS LIVE')}</span><div className="xray-alert"><ShieldAlert size={15}/> {tr('HIGH RISK · DEMO SIGNAL')}</div></div><div className="xray-evidence"><div className="evidence-header"><span>{tr('VISIBLE SIGNALS')}</span><span>{tr('04 INDICATORS')}</span></div>{findings.map((finding, index) => <button key={finding.mark} className={activeFinding === index ? 'evidence-item active' : 'evidence-item'} onClick={() => setActiveFinding(index)} aria-pressed={activeFinding === index}><span>{finding.mark}</span><span><b>{tr(finding.title as TranslationKey)}</b><small>{tr(finding.short as TranslationKey)}</small></span><ChevronRight size={15}/></button>)}<div className="evidence-disclaimer">{tr('Illustrative education only. This display is not a fraud prediction or a promise of safety.')}</div></div></div>
      <Link className="text-cta" href="/app?screen=xray">{tr('Investigate a payment')} <ArrowRight size={15}/></Link>
    </section>

    <section className="guardian-section landing-section" id="guardian" aria-labelledby="guardian-title">
      <div className="section-kicker story-reveal"><span>04</span><i/> {tr('GUARDIAN CIRCLE')}</div>
      <div className="guardian-layout story-reveal"><div className="guardian-copy"><h2 id="guardian-title">{tr('Protection is')}<br/>{tr('stronger')} <span>{tr('together.')}</span></h2><p>{tr('A trusted person can help you review an unusual payment. You choose the circle; you stay in control.')}</p><button className="text-cta" aria-expanded={guardianOpen} onClick={() => setGuardianOpen(!guardianOpen)}>{guardianOpen ? tr('Hide how it works') : tr('How guardian review works')} <ArrowRight size={15}/></button><AnimatePresence>{guardianOpen && <motion.div className="guardian-explainer" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}><b>{tr('A second set of eyes, never a second approver.')}</b><p>{tr('Share the situation with someone you trust. Their advice can support your choice, but cannot approve a payment or override a safety block.')}</p></motion.div>}</AnimatePresence><div className="guardian-promises"><span><Check size={13}/> {tr('You choose who to trust')}</span><span><Check size={13}/> {tr('You make every payment decision')}</span></div></div><div className={`guardian-network ${guardianOpen ? 'network-open' : ''}`}><GuardianScene selected={guardianOpen} webgl={webgl}/><div className="network-meta"><span>{tr('CONNECTED BY TRUST')}</span><span>{tr('YOU ARE ALWAYS IN CONTROL')}</span></div></div></div><Link className="text-cta" href="/app?screen=profile">{tr('Manage your trusted circle')} <ArrowRight size={15}/></Link>
    </section>

    <section className="final-cta landing-section" id="final" aria-labelledby="final-title"><div className="final-world" aria-hidden="true"><div className="final-circuit"/><div className="final-device"><div/></div><div className="final-shield"><ShieldCheck size={45}/></div></div><div className="final-inner story-reveal"><div className="section-kicker"><span>05</span><i/> {tr('YOUR NEXT PAYMENT')}</div><h2 id="final-title">{tr('Pause.')} {tr('Understand.')}<br/><em>{tr('Then pay.')}</em></h2><p>{tr('Build a safer habit around every payment.')}</p><Link className="cta-primary final-button" href="/app">{tr('Enter Nirbhay')} <MoveUpRight size={16}/></Link><span className="final-safety"><ShieldCheck size={13}/> {tr('Interactive prototype · no real payments')}</span></div></section>

    <footer className="landing-footer"><Link href="/" className="landing-brand"><span className="brand-glyph"><Shield size={16}/></span><span>NIRBHAY<small>{tr('PAY WITH CLARITY')}</small></span></Link><div className="footer-note">{tr('Your money deserves more than a confirmation button.')}</div><div className="footer-links"><a href="#why" onClick={event => { event.preventDefault(); jumpTo('why') }}>{tr('The problem')}</a><a href="#lens" onClick={event => { event.preventDefault(); jumpTo('lens') }}>{tr('Money lens')}</a><Link href="/app">{tr('Enter app')} <ArrowRight size={13}/></Link></div><div className="footer-disclaimer">{tr('A simulated educational experience. Not connected to banks, UPI networks or payment systems.')}</div><span className="footer-year">© NIRBHAY · 2026</span></footer>
  </main>
}
