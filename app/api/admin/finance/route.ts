import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { pool } from '@/lib/db'

export const runtime = 'nodejs'

function toKarachiDateKey(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

export async function GET() {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  const [ordersRes, expensesRes] = await Promise.all([
    pool.query(
      `SELECT id, order_number AS "orderNumber", customer_name AS "customerName", city, phone, subtotal_pkr AS "subtotalPkr", status, created_at AS "createdAt"
       FROM public_orders
       ORDER BY created_at DESC`
    ),
    pool.query(
      `SELECT id, title, category, amount_pkr AS "amountPkr", notes, expense_date AS "expenseDate"
       FROM expenses
       ORDER BY expense_date DESC`
    ),
  ])

  const allOrders = ordersRes.rows as {
    id: string
    orderNumber: string
    customerName: string
    city: string
    phone: string
    subtotalPkr: number
    status: string
    createdAt: Date | string
  }[]
  const allExpenses = expensesRes.rows as {
    id: string
    title: string
    category: string
    amountPkr: number
    notes: string | null
    expenseDate: Date | string
  }[]

  const todayKey = toKarachiDateKey(new Date())
  const dailyMap = new Map<string, { date: string; salesPkr: number; ordersCount: number; expensesPkr: number; netProfitPkr: number }>()

  const ensureDay = (key: string) => {
    let entry = dailyMap.get(key)
    if (!entry) {
      entry = { date: key, salesPkr: 0, ordersCount: 0, expensesPkr: 0, netProfitPkr: 0 }
      dailyMap.set(key, entry)
    }
    return entry
  }

  ensureDay(todayKey)

  for (const order of allOrders) {
    if (order.status === 'cancelled') continue
    const key = toKarachiDateKey(new Date(order.createdAt))
    const entry = ensureDay(key)
    entry.salesPkr += order.subtotalPkr
    entry.ordersCount += 1
  }

  for (const exp of allExpenses) {
    const key = toKarachiDateKey(new Date(exp.expenseDate))
    const entry = ensureDay(key)
    entry.expensesPkr += exp.amountPkr
  }

  for (const entry of dailyMap.values()) {
    entry.netProfitPkr = entry.salesPkr - entry.expensesPkr
  }

  const dailyBreakdown = Array.from(dailyMap.values())
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 30)

  const today = dailyMap.get(todayKey)!
  const totalSalesPkr = dailyBreakdown.reduce((sum, d) => sum + d.salesPkr, 0)
  const totalExpensesPkr = dailyBreakdown.reduce((sum, d) => sum + d.expensesPkr, 0)

  return NextResponse.json({
    today,
    ordersCount: allOrders.length,
    recentOrders: allOrders.slice(0, 25),
    totalSalesPkr,
    totalExpensesPkr,
    totalNetProfitPkr: totalSalesPkr - totalExpensesPkr,
    dailyBreakdown,
    expenses: allExpenses.slice(0, 50),
  })
}

export async function POST(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid expense payload.' }, { status: 400 })
  }

  const input = body as Record<string, unknown>
  const title = typeof input.title === 'string' ? input.title.trim().slice(0, 120) : ''
  const category = typeof input.category === 'string' && input.category.trim() ? input.category.trim().slice(0, 60) : 'General'
  const notes = typeof input.notes === 'string' ? input.notes.trim().slice(0, 300) : ''
  const amountPkr = Number(input.amountPkr)

  if (!title || !Number.isFinite(amountPkr) || amountPkr <= 0) {
    return NextResponse.json({ error: 'Please enter a valid expense title and positive amount.' }, { status: 400 })
  }

  const insertRes = await pool.query(
    `INSERT INTO expenses (id, title, category, amount_pkr, notes)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, title, category, amount_pkr AS "amountPkr", notes, expense_date AS "expenseDate"`,
    [randomUUID(), title, category, Math.round(amountPkr), notes || null]
  )

  return NextResponse.json(insertRes.rows[0], { status: 201 })
}

export async function DELETE(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const orderId = searchParams.get('orderId')?.trim()
  if (!orderId) {
    return NextResponse.json({ error: 'Order ID is required.' }, { status: 400 })
  }

  await pool.query('DELETE FROM public_order_items WHERE order_id = $1', [orderId])
  await pool.query('DELETE FROM public_orders WHERE id = $1', [orderId])

  return NextResponse.json({ deleted: true, orderId })
}

export async function PATCH(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const { orderId, status } = (body ?? {}) as { orderId?: string; status?: string }
  if (!orderId || !status) {
    return NextResponse.json({ error: 'orderId and status are required.' }, { status: 400 })
  }

  await pool.query('UPDATE public_orders SET status = $1 WHERE id = $2', [status, orderId])
  return NextResponse.json({ updated: true, orderId, status })
}
