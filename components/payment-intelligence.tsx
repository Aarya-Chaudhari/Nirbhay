'use client'

import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownLeft, ArrowLeftRight, ArrowRight, ArrowUpRight, Check, ChevronDown, RotateCcw, ScanLine, ShieldAlert, ShieldCheck, Sparkles, UserRound, WalletCards } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'
import type { TranslationKey } from '@/lib/i18n/translations'

function PaymentSceneLoading() {
  const { t: tr } = useI18n()
  return <div className="pi-scene-loading"><span /><b>{tr('Preparing the payment chamber')}</b><small>{tr('Loading interactive 3D scene')}</small></div>
}

const PaymentIntelligenceScene = dynamic(() => import('./payment-intelligence-scene'), { ssr: false, loading: () => <PaymentSceneLoading /> })

export type PaymentMode = 'send' | 'approve' | 'receive'
type Props = { name: string; handle: string; amount: string; initialMode: PaymentMode; onModeChange: (mode: PaymentMode) => void; onNameChange: (value: string) => void; onHandleChange: (value: string) => void; onAmountChange: (value: string) => void; onContinue: (mode: PaymentMode, values: { name: string; handle: string; amount: string }) => void; onBack: () => void }
const modeCopy = {
  send: { title: 'Your money is moving out.', label: 'OUTGOING PAYMENT', explanation: 'Review the recipient and amount before continuing. A UPI PIN authorizes a payment; it does not receive money.', color: 'violet' },
  approve: { title: 'An approval can authorize a payment.', label: 'POTENTIAL OUTGOING PAYMENT', explanation: 'Approving this request may send money from your account. A UPI PIN authorizes a payment; it does not receive money.', color: 'red' },
  receive: { title: 'Money is coming into your account.', label: 'INCOMING PAYMENT', explanation: 'Receiving money does not require you to enter your UPI PIN or approve an outgoing collect request.', color: 'teal' },
} as const

export default function PaymentIntelligence({ name, handle, amount, initialMode, onModeChange, onNameChange, onHandleChange, onAmountChange, onContinue, onBack }: Props) {
  const { t: tr } = useI18n()
  const [mode, setMode] = useState<PaymentMode>(initialMode)
  const [recipientDraft, setRecipientDraft] = useState(name || 'Meera Sharma')
  const [handleDraft, setHandleDraft] = useState(handle || 'meera@okaxis')
  const [amountDraft, setAmountDraft] = useState(amount || '850')
  const [purpose, setPurpose] = useState('Personal transfer')
  const [checking, setChecking] = useState(false)
  const reduceMotion = useReducedMotion()
  const suspicious = mode === 'approve'
  const actualName = suspicious ? 'Unknown Refund Desk' : recipientDraft
  const actualHandle = suspicious ? 'refund-help@paytm' : handleDraft
  const actualAmount = suspicious ? '5000' : amountDraft
  const formattedAmount = useMemo(() => `₹${(Number(actualAmount) || 0).toLocaleString('en-IN')}`, [actualAmount])
  const copy = modeCopy[mode]
  const chooseMode = (next: PaymentMode) => {
    setMode(next)
    onModeChange(next)
    setChecking(false)
    if (next === 'approve') { setRecipientDraft('Unknown Refund Desk'); setHandleDraft('refund-help@paytm'); setAmountDraft('5000'); onNameChange('Unknown Refund Desk'); onHandleChange('refund-help@paytm'); onAmountChange('5000') }
    else if (next === 'receive') { setRecipientDraft('Rohan Sharma'); setHandleDraft('rohan@okaxis'); setAmountDraft('1800'); onNameChange('Rohan Sharma'); onHandleChange('rohan@okaxis'); onAmountChange('1800') }
    else { setRecipientDraft('Meera Sharma'); setHandleDraft('meera@okaxis'); setAmountDraft('850'); onNameChange('Meera Sharma'); onHandleChange('meera@okaxis'); onAmountChange('850') }
  }
  const reset = () => { setMode('send'); onModeChange('send'); setRecipientDraft('Meera Sharma'); setHandleDraft('meera@okaxis'); setAmountDraft('850'); setPurpose('Personal transfer'); setChecking(false); onNameChange('Meera Sharma'); onHandleChange('meera@okaxis'); onAmountChange('850') }
  const continueToAnalysis = () => {
    if (!actualName.trim() || !actualHandle.trim() || !Number(actualAmount) || Number(actualAmount) < 1) return
    setChecking(true)
    window.setTimeout(() => onContinue(mode, { name: actualName, handle: actualHandle, amount: actualAmount }), reduceMotion ? 250 : 3600)
  }

  return <section className={`payment-intelligence mode-${copy.color}`} aria-label={tr('Payment direction and safety details')}>
    <div className="pi-modebar" role="group" aria-label={tr('Choose payment situation')}>
      <button className={mode === 'send' ? 'active' : ''} aria-pressed={mode === 'send'} onClick={() => chooseMode('send')}><ArrowUpRight size={16}/> {tr("I'm sending money")}</button>
      <button className={mode === 'approve' ? 'active' : ''} aria-pressed={mode === 'approve'} onClick={() => chooseMode('approve')}><ScanLine size={16}/> {tr('Someone asked me to approve')}</button>
      <button className={mode === 'receive' ? 'active' : ''} aria-pressed={mode === 'receive'} onClick={() => chooseMode('receive')}><ArrowDownLeft size={16}/> {tr("I'm receiving money")}</button>
    </div>
    <div className="pi-heading"><div><span className="eyebrow">{tr('PAYMENT INTELLIGENCE CHAMBER · SIMULATION')}</span><h1>{tr(copy.title as TranslationKey)}</h1><p>{tr('See the direction and details before you decide.')}</p></div><span className={`pi-direction ${copy.color}`}>{mode === 'send' ? <ArrowUpRight/> : mode === 'receive' ? <ArrowDownLeft/> : <ShieldAlert/>}{tr(copy.label as TranslationKey)}</span></div>
    <div className="pi-workspace">
      <div className="pi-visual" aria-label={`${mode === 'receive' ? 'Incoming' : 'Outgoing'} simulated payment visualization`}>
        <div className="pi-visual-top"><span><span className="pi-live"/> {' '}{tr("LIVE SCAN · EDUCATIONAL DEMO")}</span><span>01 <i/> 03</span></div>
        <PaymentIntelligenceScene mode={mode} amount={formattedAmount} recipient={actualName} handle={actualHandle}/>
        <div className="pi-visual-bottom"><span><ShieldCheck size={14}/> {' '}{tr("DIRECTION VERIFIED VISUALLY")}</span><span>{tr("NO BANK CONNECTION")}</span></div>
      </div>
      <aside className="pi-details">
        <div className="pi-details-header"><div><span className="eyebrow">{tr("PAYMENT DETAILS")}</span><h2>{tr("Review this transfer")}</h2></div><span className="pi-small-shield"><WalletCards size={17}/></span></div>
        <div className="pi-form">
          <label htmlFor="pi-recipient">{tr(mode === 'receive' ? 'Sender name' : 'Recipient name')}</label><div className="pi-input-wrap"><UserRound size={16}/><input id="pi-recipient" value={suspicious ? tr("Unknown Refund Desk") : recipientDraft} disabled={suspicious} onChange={event => { setRecipientDraft(event.target.value); onNameChange(event.target.value) }} placeholder={tr('e.g. Meera Sharma')} autoComplete="off"/></div>
          <label htmlFor="pi-upi">{tr("UPI ID")}</label><div className="pi-input-wrap"><span className="pi-at">@</span><input id="pi-upi" value={suspicious ? 'refund-help@paytm' : handleDraft} disabled={suspicious} onChange={event => { setHandleDraft(event.target.value); onHandleChange(event.target.value) }} placeholder={tr("name@bank")} autoComplete="off"/></div>
          <div className="pi-form-row"><div><label htmlFor="pi-amount">{tr("Amount")}</label><div className="pi-input-wrap pi-amount-input"><span>₹</span><input id="pi-amount" type="number" inputMode="numeric" min="1" max="1000000" value={suspicious ? 5000 : amountDraft} disabled={suspicious} onChange={event => { setAmountDraft(event.target.value); onAmountChange(event.target.value) }} aria-describedby="pi-amount-hint"/></div><small id="pi-amount-hint" className="sr-only">{tr("Enter an amount from one rupee to ten lakh rupees")}</small></div><div><label htmlFor="pi-purpose">{tr("Purpose")}</label><div className="pi-input-wrap pi-select-wrap"><select id="pi-purpose" value={purpose} onChange={event => setPurpose(event.target.value)}><option>{tr("Personal transfer")}</option><option>{tr("Shopping")}</option><option>{tr("Services")}</option><option>{tr("Refund")}</option></select><ChevronDown size={14}/></div></div></div>
        </div>
        <div className="pi-request-summary"><div className="pi-summary-icon"><ArrowLeftRight size={16}/></div><div><span>{tr(mode === 'receive' ? 'SENDER → YOUR ACCOUNT' : 'YOUR ACCOUNT → RECIPIENT')}</span><strong>{formattedAmount}</strong></div><b>{tr(mode === 'receive' ? 'IN' : 'OUT')}</b></div>
        <AnimatePresence mode="wait"><motion.div key={mode} className={`pi-safety-note ${copy.color}`} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-4}} transition={{duration:.2}}><span>{suspicious ? <ShieldAlert size={17}/> : mode === 'receive' ? <ArrowDownLeft size={17}/> : <ShieldCheck size={17}/>}</span><p><strong>{tr(suspicious ? 'Potential outgoing payment' : mode === 'receive' ? 'No PIN needed to receive' : 'Money leaves your account')}</strong>{tr(copy.explanation as TranslationKey)}</p></motion.div></AnimatePresence>
        {suspicious && <div className="pi-red-flag"><span/> {' '}{tr("₹5,000 · Unknown Refund Desk")}{' '}<small>{tr("Unfamiliar sender")}</small></div>}
        <div className="pi-actions"><button className="pi-reset" onClick={reset} aria-label={tr("Reset payment details")}><RotateCcw size={15}/> {' '}{tr("Reset")}</button><button className="pi-reset pi-example" onClick={()=>chooseMode(mode==='receive'?'send':'receive')}>{tr("Try an example")}</button><button className="pi-continue" onClick={continueToAnalysis} disabled={!actualName.trim() || !actualHandle.trim() || !Number(actualAmount) || Number(actualAmount) > 1000000 || checking}>{checking ? <><span className="pi-spinner"/> {' '}{tr("Checking direction…")}</> : <>{tr("Check for warning signs")}{' '}<ArrowRight size={16}/></>}</button></div>
        <button className="pi-edit-back" onClick={onBack}><ArrowRight size={14}/> {' '}{tr("Back to payment details")}</button>
        <small className="pi-disclaimer"><Sparkles size={12}/> {' '}{tr("Simulated educational analysis · no real-time fraud detection")}</small>
      </aside>
    </div>
    {checking && <div className="pi-checking" role="status" aria-live="polite"><div className="pi-checking-card"><div className="pi-checking-orbit"><ScanLine size={26}/></div><span className="eyebrow">{tr("SCAM X-RAY · SIMULATED")}</span><h2>{tr("Reading the payment request")}</h2><div className="pi-progress"><i/></div><ul><li><Check size={14}/> {' '}{tr("Reading payment details")}</li><li><Check size={14}/> {' '}{tr("Checking payment direction")}</li><li><span className="pi-stage-dot"/> {' '}{tr("Reviewing recipient information")}</li><li><span className="pi-stage-dot"/> {' '}{tr("Preparing safety explanation")}</li></ul></div></div>}
  </section>
}
