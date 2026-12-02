'use client'

import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'
export type RiskLevel = 'safe'|'caution'|'danger'
export function ProtectiveOrb({level='safe',size='medium'}:{level?:RiskLevel,size?:'small'|'medium'|'large'}){
  const {t:tr}=useI18n()
  const Icon=level==='safe'?ShieldCheck:level==='caution'?Shield:ShieldAlert
  const status=level==='safe'?'Safe':level==='caution'?'Caution':'Blocked'
  return <div className={`protective-orb orb-${level} orb-${size}`} aria-label={`${tr(status)} ${tr('payment safety state')}`} role="img"><span className="orb-ring ring-a"/><span className="orb-ring ring-b"/><span className="orb-ring ring-c"/><span className="orb-core"><Icon/></span><i className="orb-spark spark-a"/><i className="orb-spark spark-b"/><i className="orb-spark spark-c"/><i className="orb-scan"/></div>
}
export function RiskMeter({score}:{score:number}){const {t:tr}=useI18n();const color=score>=60?'var(--coral)':score>=30?'var(--amber)':'var(--mint)';return <div className="risk-meter"><div className="risk-meter-track"><span style={{width:`${score}%`,background:color}}/></div><div className="risk-meter-labels"><span>{tr('LOW')}</span><span>{tr('CAUTION')}</span><span>{tr('HIGH')}</span></div></div>}
export function MoneyFlow({direction,amount,recipient}:{direction:'out'|'in',amount:string,recipient:string}){const {t:tr}=useI18n();return <div className={`money-flow ${direction==='in'?'flow-in':''}`}><div className="flow-actor user"><span className="flow-avatar">AS</span><b>{tr('You')}</b><small>{tr('YOUR ACCOUNT')}</small></div><div className="flow-track"><span className="flow-track-line"/><span className="flow-particle particle-one"/><span className="flow-particle particle-two"/><span className="flow-particle particle-three"/><div className="flow-amount"><b>{amount}</b><small>{tr(direction==='out'?'MONEY GOES OUT':'MONEY COMES IN')}</small></div><span className="flow-arrow">{direction==='out'?'→':'←'}</span></div><div className="flow-actor recipient"><span className="flow-avatar">{recipient.slice(0,2).toUpperCase()}</span><b>{recipient}</b><small>{tr(direction==='out'?'RECIPIENT':'SENDER')}</small></div></div>}
