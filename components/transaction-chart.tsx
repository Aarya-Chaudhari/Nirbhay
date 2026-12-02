'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useI18n } from '@/lib/i18n/provider'

type TransactionPoint = { day: string; incoming: number; outgoing: number }

export default function TransactionChart({ data }: { data: TransactionPoint[] }) {
  const { language, t: tr } = useI18n()
  const locale = language === 'हिन्दी' ? 'hi-IN' : language === 'मराठी' ? 'mr-IN' : 'en-IN'
  return <div className="tx-chart" role="img" aria-label={tr('Seven-day simulated incoming and outgoing transaction chart')}>
    <span className="sr-only">{data.map(point => `${point.day}: ${tr('Incoming')} ₹${point.incoming.toLocaleString(locale)}, ${tr('Outgoing')} ₹${point.outgoing.toLocaleString(locale)}`).join('. ')}</span>
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="incomingFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#29d6a0" stopOpacity={.28} /><stop offset="95%" stopColor="#29d6a0" stopOpacity={0} /></linearGradient>
          <linearGradient id="outgoingFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9270ff" stopOpacity={.28} /><stop offset="95%" stopColor="#9270ff" stopOpacity={0} /></linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(175,184,218,.1)" vertical={false} strokeDasharray="3 5" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9297b0', fontSize: 10 }} dy={8} />
        <Tooltip contentStyle={{ background: '#11182b', border: '1px solid rgba(160,170,220,.2)', borderRadius: 10, color: '#f5f4ff', fontSize: 12 }} formatter={(value) => [`₹${Number(value).toLocaleString(locale)}`, '']} labelStyle={{ color: '#c4c8dd' }} />
        <Area type="monotone" dataKey="incoming" name={tr('Incoming')} stroke="#29d6a0" strokeWidth={2} fill="url(#incomingFill)" activeDot={{ r: 4, fill: '#29d6a0', stroke: '#0d1124', strokeWidth: 2 }} />
        <Area type="monotone" dataKey="outgoing" name={tr('Outgoing')} stroke="#9270ff" strokeWidth={2} fill="url(#outgoingFill)" activeDot={{ r: 4, fill: '#9270ff', stroke: '#0d1124', strokeWidth: 2 }} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
}
