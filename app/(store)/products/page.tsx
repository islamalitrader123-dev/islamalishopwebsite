import { CatalogPage } from '@/components/storefront-pages'
import { getProducts } from '@/lib/store-data'

export const dynamic = 'force-dynamic'

export default async function ProductsPage() {
  const products = await getProducts()
  return <CatalogPage products={products}/>
}
