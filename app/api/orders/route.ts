import { randomUUID } from 'node:crypto'
import { and, eq, inArray, sql } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { products, publicOrderItems, publicOrders } from '@/lib/db/schema'

export const runtime = 'nodejs'

function cleanText(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please check your order details and try again.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Please check your order details and try again.' }, { status: 400 })
  }

  const input = body as Record<string, unknown>
  const customerName = cleanText(input.customerName, 120)
  const phone = cleanText(input.phone, 24)
  const email = cleanText(input.email, 180)
  const deliveryAddress = cleanText(input.deliveryAddress, 400)
  const city = cleanText(input.city, 100)
  const notes = cleanText(input.notes, 500)
  const phoneDigits = phone.replace(/\D/g, '')

  if (customerName.length < 2 || deliveryAddress.length < 8 || city.length < 2 || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return NextResponse.json({ error: 'Please enter a valid name, phone number, city, and delivery address.' }, { status: 400 })
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const rawItems = input.items
  if (!Array.isArray(rawItems) || rawItems.length < 1 || rawItems.length > 20) {
    return NextResponse.json({ error: 'Your cart is empty or has too many line items.' }, { status: 400 })
  }

  const quantities = new Map<string, number>()
  for (const item of rawItems) {
    if (!item || typeof item !== 'object') return NextResponse.json({ error: 'One of the cart items is invalid.' }, { status: 400 })
    const row = item as Record<string, unknown>
    const id = typeof row.id === 'string' ? row.id : ''
    const quantity = row.quantity
    if (!id || typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
      return NextResponse.json({ error: 'Each quantity must be a whole number between 1 and 100.' }, { status: 400 })
    }
    quantities.set(id, (quantities.get(id) ?? 0) + (quantity as number))
  }
  if (Array.from(quantities.values()).some((quantity) => quantity > 100)) {
    return NextResponse.json({ error: 'Please keep each product quantity at 100 or less.' }, { status: 400 })
  }

  const ids = Array.from(quantities.keys())
  const id = randomUUID()
  const orderNumber = `IAT-${Date.now().toString(36).toUpperCase()}-${randomUUID().slice(0, 6).toUpperCase()}`

  try {
    const order = await db.transaction(async (tx) => {
      const lockedProducts = await tx.select().from(products).where(inArray(products.id, ids)).for('update')
      if (lockedProducts.length !== ids.length) throw new Error('CATALOG_CHANGED')

      const lines = ids.map((productId) => {
        const product = lockedProducts.find((row) => row.id === productId)
        const quantity = quantities.get(productId)!
        if (!product || product.stock - product.reservedQty < quantity) throw new Error('STOCK_UNAVAILABLE')
        return { product, quantity, lineTotal: product.pricePkr * quantity }
      })
      const subtotalPkr = lines.reduce((sum, line) => sum + line.lineTotal, 0)
      if (!Number.isSafeInteger(subtotalPkr) || subtotalPkr <= 0) throw new Error('INVALID_TOTAL')

      await tx.insert(publicOrders).values({
        id, orderNumber, customerName, phone, email: email || null,
        deliveryAddress, city, notes: notes || null, subtotalPkr,
        paymentMethod: 'cod', status: 'pending',
      })
      await tx.insert(publicOrderItems).values(lines.map(({ product, quantity, lineTotal }) => ({
        id: randomUUID(), orderId: id, productId: product.id, productName: product.name,
        quantity, unitPricePkr: product.pricePkr, lineTotalPkr: lineTotal,
      })))
      for (const { product, quantity } of lines) {
        await tx.update(products)
          .set({ reservedQty: sql`${products.reservedQty} + ${quantity}` })
          .where(and(eq(products.id, product.id), sql`${products.stock} - ${products.reservedQty} >= ${quantity}`))
      }
      return { orderNumber, subtotalPkr }
    })
    return NextResponse.json(order, { status: 201, headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    const status = message === 'STOCK_UNAVAILABLE' ? 409 : 400
    const errorMessage = message === 'STOCK_UNAVAILABLE'
      ? 'A product in your cart no longer has enough available stock. Please review your cart.'
      : message === 'CATALOG_CHANGED'
        ? 'A product in your cart is no longer available.'
        : 'We could not place the order. Please review your details and try again.'
    return NextResponse.json({ error: errorMessage }, { status })
  }
}
