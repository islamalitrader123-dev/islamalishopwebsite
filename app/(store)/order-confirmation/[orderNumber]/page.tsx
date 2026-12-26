import { notFound } from 'next/navigation'
import { OrderConfirmation } from '@/components/order-confirmation'
import { getOrderConfirmation } from '@/lib/store-data'

export const dynamic = 'force-dynamic'

export default async function OrderConfirmationPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = await params
  const order = await getOrderConfirmation(orderNumber)
  if (!order) notFound()
  return <OrderConfirmation order={order}/>
}
