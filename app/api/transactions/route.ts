import { randomUUID } from 'node:crypto'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const ownerId = process.env.NIRBHAY_DEMO_OWNER_ID || 'demo-user'
const dataDirectory = path.join(process.cwd(), '.nirbhay-data')
const dataFile = path.join(dataDirectory, 'demo-transactions.json')

const transactionSchema = z.object({
  counterpartName: z.string().trim().min(1).max(100),
  counterpartIdentifier: z.string().trim().min(1).max(160),
  amount: z.number().positive().max(10_000_000),
  direction: z.enum(['incoming', 'outgoing']),
  transactionType: z.string().trim().min(1).max(100),
  status: z.enum(['COMPLETED', 'CANCELLED', 'DRAFT']),
  riskLevel: z.enum(['LOW', 'CAUTION', 'HIGH']),
  analysis: z.record(z.string(), z.unknown()).optional(),
})

type StoredTransaction = z.infer<typeof transactionSchema> & {
  id: string
  userId: string
  createdAt: string
}

async function readTransactions(): Promise<StoredTransaction[]> {
  try {
    return JSON.parse(await readFile(dataFile, 'utf8')) as StoredTransaction[]
  } catch {
    return []
  }
}

export async function GET() {
  const transactions = await readTransactions()
  return NextResponse.json({
    transactions: transactions
      .filter(transaction => transaction.userId === ownerId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  })
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const parsed = transactionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid transaction input.', issues: parsed.error.issues.map(issue => ({ field: issue.path.join('.'), message: issue.message })) },
      { status: 400 },
    )
  }

  const transaction: StoredTransaction = {
    ...parsed.data,
    id: randomUUID(),
    userId: ownerId,
    createdAt: new Date().toISOString(),
  }

  await mkdir(dataDirectory, { recursive: true })
  const all = await readTransactions()
  all.push(transaction)
  await writeFile(dataFile, JSON.stringify(all, null, 2), 'utf8')

  return NextResponse.json({ transaction }, { status: 201 })
}
