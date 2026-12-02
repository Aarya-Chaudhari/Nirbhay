export type PaymentMode = 'send' | 'approve' | 'receive'

export type AnalysisInput = {
  mode: PaymentMode
  name: string
  handle: string
  amount: number
  description?: string
  reason?: string
  paymentType?: string
}

export type RiskSignal = {
  name: string
  severity: 'low' | 'medium' | 'high'
  explanation: string
  whyItMatters: string
  recommendedAction: string
  evidence: string
}

export type RiskAnalysis = {
  riskCategory: 'LOW' | 'CAUTION' | 'HIGH'
  riskScore: number
  signals: RiskSignal[]
  explanation: string
  recommendedNextSteps: string[]
  analysisTimestamp: string
  disclaimer: 'Illustrative rule-based demo analysis; it is not fraud verification.'
}

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(maximum, Math.max(minimum, value))

export function getPaymentDirection(mode: PaymentMode) {
  if (mode === 'receive') return 'incoming' as const
  return 'outgoing' as const
}

export function analyzePayment(input: AnalysisInput): RiskAnalysis {
  let score = 0
  const signals: RiskSignal[] = []
  const normalizedName = input.name.trim().toLowerCase()
  const normalizedHandle = input.handle.trim().toLowerCase()
  const normalizedText = `${input.description ?? ''} ${input.reason ?? ''}`.toLowerCase()

  if (!/^[^\s@]+@[^\s@]+$/.test(normalizedHandle) || normalizedName === '') {
    score += 15
    signals.push({
      name: 'Unverified recipient details',
      severity: 'medium',
      explanation: 'The supplied name or demo identifier is incomplete or unusual.',
      whyItMatters: 'A small typing change can send the payment to an unintended recipient.',
      recommendedAction: 'Verify the recipient through an independently trusted channel.',
      evidence: `Supplied identifier: ${input.handle || '(missing)'}`,
    })
  }

  if (['unknown', 'new', 'refund', 'help desk', 'support'].some(word => normalizedName.includes(word))) {
    score += 20
    signals.push({
      name: 'Unknown or unfamiliar recipient',
      severity: 'high',
      explanation: 'The recipient name contains a new or unfamiliar-identity indicator.',
      whyItMatters: 'The supplied name is not proof of identity or payment ownership.',
      recommendedAction: 'Do not proceed until the recipient is verified independently.',
      evidence: `Supplied recipient name: ${input.name}`,
    })
  }

  if (input.mode === 'approve') {
    score += 25
    signals.push({
      name: 'Unexpected payment approval',
      severity: 'high',
      explanation: 'Approving this collect request can authorize an outgoing payment.',
      whyItMatters: 'An approval or UPI PIN can move money out even if the request claims it will receive money.',
      recommendedAction: 'Cancel the request and verify it through the official app or bank.',
      evidence: 'Selected situation: Someone asked me to approve',
    })
  }

  if (normalizedText.includes('refund') || normalizedName.includes('refund')) {
    score += 30
    signals.push({
      name: 'Refund-related collect request',
      severity: 'high',
      explanation: 'A refund request has been detected in the supplied demo context.',
      whyItMatters: 'Receiving a genuine refund should not require a PIN or outgoing approval.',
      recommendedAction: 'Do not approve; verify any refund through the official service or bank.',
      evidence: normalizedText.includes('refund')
        ? `Supplied text contains "refund": ${input.description || input.reason}`
        : `Recipient name contains "refund": ${input.name}`,
    })
  }

  if (/\b(pin|otp|password)\b/i.test(normalizedText) || /\b(pin|otp|password)\b/i.test(normalizedName)) {
    score += 35
    signals.push({
      name: 'Request for a payment secret',
      severity: 'high',
      explanation: 'The supplied context mentions a PIN, OTP, or password.',
      whyItMatters: 'No payment secret is required to receive money and it can give an attacker account access.',
      recommendedAction: 'Do not share it. Cancel and report the request.',
      evidence: 'The supplied description or reason mentions a PIN, OTP, or password.',
    })
  }

  if (/(urgent|immediately|now|blocked|deadline|account)/i.test(normalizedText)) {
    score += 20
    signals.push({
      name: 'Urgent or threatening language',
      severity: 'medium',
      explanation: 'The supplied description or reason uses pressure language.',
      whyItMatters: 'Pressure can stop users from checking the recipient and payment direction.',
      recommendedAction: 'Ignore the deadline and verify the request independently.',
      evidence: `Supplied text: ${input.description || input.reason}`,
    })
  }

  if (input.amount >= 25_000) {
    score += 15
    signals.push({
      name: 'Unusually large payment',
      severity: 'medium',
      explanation: 'The supplied amount is at or above ₹25,000 in this demo rule.',
      whyItMatters: 'Large or unexpected payments deserve additional verification.',
      recommendedAction: 'Check the amount and recipient, and involve a trusted person if needed.',
      evidence: `Supplied amount: ₹${input.amount.toLocaleString('en-IN')}`,
    })
  }

  if (normalizedText.includes('suspicious') || normalizedText.includes('prize') || normalizedText.includes('collect')) {
    score += 10
    if (!signals.some(signal => signal.name === 'Suspicious payment description')) {
      signals.push({
        name: 'Suspicious payment description',
        severity: 'medium',
        explanation: 'The description includes a commonly suspicious phrase.',
        whyItMatters: 'Prizes and collect requests are not evidence of a genuine obligation.',
        recommendedAction: 'Verify the full context rather than relying on the message wording.',
        evidence: `Supplied description: ${input.description || '(none)'}`,
      })
    }
  }

  score = clamp(score, 0, 100)
  const riskCategory = score >= 60 ? 'HIGH' : score >= 30 ? 'CAUTION' : 'LOW'

  return {
    riskCategory,
    riskScore: score,
    signals,
    explanation: riskCategory === 'HIGH'
      ? 'Multiple high-risk or pressure indicators were found in the supplied demo information.'
      : riskCategory === 'CAUTION'
        ? 'Some warning indicators were found. Independent verification is recommended.'
        : 'No important rule-based warning indicators were found in the supplied information.',
    recommendedNextSteps: [
      'Verify the recipient through an official or independent trusted channel.',
      'Never share a UPI PIN, OTP, bank password, or other payment secret.',
      'Cancel if the request becomes urgent or unclear.',
    ],
    analysisTimestamp: new Date().toISOString(),
    disclaimer: 'Illustrative rule-based demo analysis; it is not fraud verification.',
  }
}
