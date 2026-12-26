import { asc, desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { products, publicOrders } from '@/lib/db/schema'

export type StoreProduct = {
  id: string
  slug: string
  name: string
  brand: string
  model: string
  category: string
  capacity: string
  description: string
  imageUrl: string
  pricePkr: number
  available: number
  featured: boolean
}

const publicProductFields = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  brand: products.brand,
  model: products.model,
  category: products.category,
  capacity: products.capacity,
  description: products.description,
  imageUrl: products.imageUrl,
  pricePkr: products.pricePkr,
  stock: products.stock,
  reservedQty: products.reservedQty,
  featured: products.featured,
}

function toStoreProduct(row: typeof products.$inferSelect): StoreProduct {
  const { stock, reservedQty, ...product } = row
  return { ...product, available: Math.max(0, stock - reservedQty) }
}

export async function getProducts(): Promise<StoreProduct[]> {
  const rows = await db.select(publicProductFields).from(products).orderBy(desc(products.featured), asc(products.name))
  return rows.map(({ stock, reservedQty, ...product }) => ({ ...product, available: Math.max(0, stock - reservedQty) }))
}

export async function getProductBySlug(slug: string): Promise<StoreProduct | null> {
  const [row] = await db.select(publicProductFields).from(products).where(eq(products.slug, slug)).limit(1)
  if (!row) return null
  const { stock, reservedQty, ...product } = row
  return { ...product, available: Math.max(0, stock - reservedQty) }
}

export async function getOrderConfirmation(orderNumber: string) {
  const [order] = await db
    .select({ orderNumber: publicOrders.orderNumber, subtotalPkr: publicOrders.subtotalPkr, status: publicOrders.status, createdAt: publicOrders.createdAt })
    .from(publicOrders)
    .where(eq(publicOrders.orderNumber, orderNumber))
    .limit(1)
  return order ?? null
}
