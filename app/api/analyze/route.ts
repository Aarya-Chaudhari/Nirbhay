import { NextResponse } from 'next/server'
import { z } from 'zod'
import { analyzePayment } from '@/lib/payment-analysis'

const schema = z.object({
  mode: z.enum(['send', 'approve', 'receive']),
  name: z.string().trim().min(1).max(100),
  handle: z.string().trim().min(1).max(160),
  amount: z.number().positive().max(10_000_000),
  description: z.string().trim().max(500).optional(),
  reason: z.string().trim().max(500).optional(),
  paymentType: z.string().trim().max(100).optional(),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid payment analysis input.', issues: parsed.error.issues.map(issue => ({ field: issue.path.join('.'), message: issue.message })) },
      { status: 400 },
    )
  }

  return NextResponse.json(analyzePayment(parsed.data), { status: 200 })
}
