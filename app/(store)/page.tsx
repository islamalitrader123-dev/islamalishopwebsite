import { HomePage } from '@/components/storefront-pages'
import { getProducts } from '@/lib/store-data'

export const dynamic = 'force-dynamic'

export default async function PublicHomePage() {
  const products = await getProducts()
  return <HomePage products={products}/>
}
