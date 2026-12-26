import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { db } from '@/lib/db'
import { products } from '@/lib/db/schema'
import { getProducts } from '@/lib/store-data'

export const runtime = 'nodejs'

export async function GET() {
  const catalog = await getProducts()
  return NextResponse.json(catalog, {
    headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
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
    return NextResponse.json({ error: 'Invalid product payload.' }, { status: 400 })
  }

  const input = body as Record<string, unknown>
  const name = typeof input.name === 'string' ? input.name.trim().slice(0, 120) : ''
  const brand = typeof input.brand === 'string' ? input.brand.trim().slice(0, 80) : ''
  const category = typeof input.category === 'string' && input.category.trim() ? input.category.trim().slice(0, 60) : 'Car battery'
  const capacity = typeof input.capacity === 'string' && input.capacity.trim() ? input.capacity.trim().slice(0, 40) : '100 Ah'
  const model = typeof input.model === 'string' && input.model.trim() ? input.model.trim().slice(0, 60) : `IAT-${Math.floor(100 + Math.random() * 900)}`
  const description = typeof input.description === 'string' && input.description.trim()
    ? input.description.trim().slice(0, 500)
    : `${brand} ${name} wholesale battery.`
  const pricePkr = Number(input.pricePkr)
  const stock = Number(input.stock)

  if (!name || !brand || !Number.isFinite(pricePkr) || pricePkr <= 0 || !Number.isFinite(stock) || stock < 0) {
    return NextResponse.json({ error: 'Please provide a valid product name, brand, price, and stock.' }, { status: 400 })
  }

  let imageUrl = typeof input.imageUrl === 'string' ? input.imageUrl.trim() : ''
  if (!imageUrl) {
    const [existing] = await db.select({ imageUrl: products.imageUrl }).from(products).limit(1)
    imageUrl = existing?.imageUrl || '/images/battery-warehouse-hero.png'
  }

  const baseSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'battery'
  const slug = `${baseSlug}-${randomUUID().slice(0, 6)}`
  const id = randomUUID()

  const [created] = await db
    .insert(products)
    .values({
      id,
      slug,
      name,
      brand,
      model,
      category,
      capacity,
      description,
      imageUrl,
      pricePkr: Math.round(pricePkr),
      stock: Math.round(stock),
      featured: true,
    })
    .returning()

  return NextResponse.json(created, { status: 201 })
}
