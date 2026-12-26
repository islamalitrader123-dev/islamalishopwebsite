'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ShieldCheck, Truck } from 'lucide-react'
import type { StoreProduct } from '@/lib/store-data'
import { useCart, useLanguage } from '@/components/storefront-context'

export function ProductDetail({ product }: { product: StoreProduct }) {
  const { t } = useLanguage()
  const cart = useCart()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const price = `Rs. ${new Intl.NumberFormat('en-PK').format(product.pricePkr)}`
  const stock = product.available > 10 ? t('In stock') : product.available > 0 ? t('Limited stock') : t('Out of stock')
  return <section className="product-detail-page"><Link className="back-link" href="/products"><ArrowLeft size={16}/>{t('Continue shopping')}</Link><div className="product-detail-layout"><div className="product-detail-image"><Image src={product.imageUrl} alt={`${product.brand} ${product.model} battery`} width={1200} height={900} priority/></div><div className="product-detail-copy"><span className="store-eyebrow">{product.brand} · {product.category}</span><h1>{product.name}</h1><p className="detail-model">{t('Model')} {product.model} <span>·</span> {product.capacity}</p><div className="detail-price">{price}<small>{t('Wholesale price · PKR')}</small></div><div className={`detail-availability ${product.available ? '' : 'detail-out'}`}><i/>{stock}{product.available > 0 && <span> · {product.available} {t('units available')}</span>}</div><p className="detail-description">{product.description}</p><div className="detail-specs"><div><span>{t('Brand')}</span><strong>{product.brand}</strong></div><div><span>{t('Model')}</span><strong>{product.model}</strong></div><div><span>{t('Category')}</span><strong>{product.category}</strong></div><div><span>{t('Capacity')}</span><strong>{product.capacity}</strong></div></div><div className="detail-purchase"><div className="detail-quantity"><button aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((value) => value - 1)}>−</button><span>{quantity}</span><button aria-label="Increase quantity" disabled={quantity >= Math.min(100, product.available)} onClick={() => setQuantity((value) => value + 1)}>+</button></div><button className="store-button store-button-green" disabled={!product.available} onClick={() => { cart.add(product, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 1600) }}>{added ? <Check size={17}/> : <span>{t('Add to cart')}</span>}<ArrowRight size={17}/></button></div><div className="detail-assurance"><span><Truck size={16}/> Delivery across Pakistan</span><span><ShieldCheck size={16}/> Cash on delivery</span></div></div></div></section>
}
