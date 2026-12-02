import { describe, expect, it } from 'vitest'
import { analyzePayment, getPaymentDirection } from './payment-analysis'

describe('payment direction', () => {
  it('marks receiving money as incoming', () => {
    expect(getPaymentDirection('receive')).toBe('incoming')
  })

  it('marks sending money and approving a collect request as outgoing', () => {
    expect(getPaymentDirection('send')).toBe('outgoing')
    expect(getPaymentDirection('approve')).toBe('outgoing')
  })
})

describe('rule-based risk analysis', () => {
  it('warns when a refund collect request is approved', () => {
    const result = analyzePayment({
      mode: 'approve',
      name: 'Unknown Refund Desk',
      handle: 'refund-help@paytm',
      amount: 5000,
      description: 'Urgent refund approval',
      reason: 'Receive a refund immediately',
    })

    expect(result.riskCategory).toBe('HIGH')
    expect(result.riskScore).toBeGreaterThanOrEqual(60)
    expect(result.signals.map(signal => signal.name)).toContain('Refund-related collect request')
  })

  it('warns if payment secrets are requested', () => {
    const result = analyzePayment({
      mode: 'send',
      name: 'Unknown Sender',
      handle: 'sender@upi',
      amount: 100,
      reason: 'Enter your UPI PIN to receive money',
    })

    expect(result.signals.map(signal => signal.name)).toContain('Request for a payment secret')
  })

  it('returns a transparent illustrative disclaimer', () => {
    const result = analyzePayment({
      mode: 'receive',
      name: 'Rohan Sharma',
      handle: 'rohan@okaxis',
      amount: 1800,
    })

    expect(result.disclaimer).toContain('Illustrative')
  })

  it('clamps the risk score to 100', () => {
    const result = analyzePayment({
      mode: 'approve',
      name: 'Unknown Refund Support',
      handle: 'refund@upi',
      amount: 50_000,
      description: 'Urgent blocked account refund, share OTP',
    })

    expect(result.riskScore).toBeLessThanOrEqual(100)
  })
})
