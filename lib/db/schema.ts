import { boolean, integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const products = pgTable('products', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  brand: text('brand').notNull(),
  model: text('model').notNull(),
  category: text('category').notNull(),
  capacity: text('capacity').notNull(),
  description: text('description').notNull(),
  imageUrl: text('image_url').notNull(),
  pricePkr: integer('price_pkr').notNull(),
  stock: integer('stock').notNull().default(0),
  featured: boolean('featured').notNull().default(false),
  reservedQty: integer('reserved_qty').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const publicOrders = pgTable('public_orders', {
  id: text('id').primaryKey(),
  orderNumber: text('order_number').notNull().unique(),
  customerName: text('customer_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  deliveryAddress: text('delivery_address').notNull(),
  city: text('city').notNull(),
  notes: text('notes'),
  subtotalPkr: integer('subtotal_pkr').notNull(),
  paymentMethod: text('payment_method').notNull().default('cod'),
  status: text('status').notNull().default('pending'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const publicOrderItems = pgTable('public_order_items', {
  id: text('id').primaryKey(),
  orderId: text('order_id').notNull(),
  productId: text('product_id').notNull(),
  productName: text('product_name').notNull(),
  quantity: integer('quantity').notNull(),
  unitPricePkr: integer('unit_price_pkr').notNull(),
  lineTotalPkr: integer('line_total_pkr').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const expenses = pgTable('expenses', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  amountPkr: integer('amount_pkr').notNull(),
  notes: text('notes'),
  expenseDate: timestamp('expense_date', { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export type Product = typeof products.$inferSelect
