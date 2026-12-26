'use client'

import Link from 'next/link'
import { Check, PackageCheck } from 'lucide-react'
import type { getOrderConfirmation } from '@/lib/store-data'
import { useLanguage } from '@/components/storefront-context'

type Confirmation = NonNullable<Awaited<ReturnType<typeof getOrderConfirmation>>>

export function OrderConfirmation({ order }: { order: Confirmation }) {
  const { t } = useLanguage()
  const total = `Rs. ${new Intl.NumberFormat('en-PK').format(order.subtotalPkr)}`
  return <section className="confirmation-page"><div className="confirmation-card"><span className="confirmation-icon"><Check size={26}/></span><span className="store-eyebrow">ISLAM ALI TRADERS · CASH ON DELIVERY</span><h1>{t('Order placed')}</h1><p>{t('Your order is confirmed for cash on delivery.')}</p><div className="confirmation-summary"><div><span>{t('Order number')}</span><strong>{order.orderNumber}</strong></div><div><span>{t('Estimated total')}</span><strong>{total}</strong></div><div><span>Payment method</span><strong>{t('Cash on delivery')}</strong></div><div><span>Status</span><strong className="confirmation-status"><i/>{order.status}</strong></div></div><div className="confirmation-next"><PackageCheck size={18}/><span>Our wholesale team will contact you to confirm availability and delivery details.</span></div><Link href="/products" className="store-button store-button-green">{t('Continue exploring')} <Check size={16}/></Link></div></section>
}
