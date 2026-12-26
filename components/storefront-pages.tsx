'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BatteryCharging, Check, ChevronRight, PackageCheck, ShieldCheck, Truck } from 'lucide-react'
import type { StoreProduct } from '@/lib/store-data'
import { useCart, useLanguage } from '@/components/storefront-context'

const money = (amount: number) => `Rs. ${new Intl.NumberFormat('en-PK').format(amount)}`

export function ProductCard({ product }: { product: StoreProduct }) {
  const { t } = useLanguage()
  const cart = useCart()
  const [added, setAdded] = useState(false)
  const stockLabel = product.available === 0 ? t('Out of stock') : product.available <= 10 ? t('Limited stock') : t('In stock')
  return <article className="shop-card">
    <Link href={`/products/${product.slug}`} className="shop-card-image" aria-label={`${t('View details')}: ${product.name}`}>
      <Image src={product.imageUrl} alt={`${product.brand} ${product.model} battery`} width={700} height={480} sizes="(max-width: 680px) 90vw, (max-width: 1100px) 45vw, 24vw" />
      <span className={`availability ${product.available === 0 ? 'availability-out' : ''}`}><i/>{stockLabel}</span>
    </Link>
    <div className="shop-card-body"><div className="product-overline">{product.brand} <span>·</span> {product.category}</div>
      <Link href={`/products/${product.slug}`} className="shop-product-name">{product.name}</Link>
      <p className="shop-product-spec">{product.model} <span>·</span> {product.capacity}</p>
      <div className="shop-card-bottom"><strong>{money(product.pricePkr)}</strong><button aria-label={`${t('Add to cart')} ${product.name}`} disabled={!product.available} onClick={() => { cart.add(product); setAdded(true); window.setTimeout(() => setAdded(false), 1500) }}>{added ? <Check size={17}/> : <ArrowRight size={17}/>}</button></div>
    </div>
  </article>
}

export function ProductGrid({ products }: { products: StoreProduct[] }) {
  return <div className="shop-product-grid">{products.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
}

export function HomePage({ products }: { products: StoreProduct[] }) {
  const { t } = useLanguage()
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const brands = Array.from(new Set(products.map((product) => product.brand)))
  return <>
    <section className="store-hero">
      <Image className="store-hero-image" src="/images/battery-warehouse-hero.png" alt="Battery specialist checking inventory in a wholesale warehouse" fill priority sizes="100vw"/>
      <div className="store-hero-shade"/>
      <div className="store-hero-content"><span className="store-kicker"><i/> {t('Wholesale supply, made dependable.')}</span><h1>{t('Reliable battery solutions for every business')}</h1><p>{t('Power your business with a partner you can count on. Explore dependable automotive, solar and backup batteries, supplied with wholesale care across Pakistan.')}</p><div className="store-hero-actions"><Link href="/products" className="store-button store-button-green">{t('Browse products')} <ArrowRight size={17}/></Link><a className="store-button store-button-outline" href="https://wa.me/923001234567" target="_blank" rel="noreferrer">{t('Talk to our team')}</a></div><div className="hero-assurance"><span><ShieldCheck size={16}/> Verified brands</span><span><Truck size={16}/> Delivery across Pakistan</span><span><PackageCheck size={16}/> COD available</span></div></div>
      <div className="hero-caption"><span>ISLAM ALI TRADERS</span><i/> <span>LAHORE · PAKISTAN</span></div>
    </section>
    <section className="trust-strip"><div><strong>4+</strong><span>{t('Trusted brands')}</span></div><i/><div><strong>COD</strong><span>{t('Cash on delivery')}</span></div><i/><div><strong>Nationwide</strong><span>{t('Nationwide delivery')}</span></div><i/><div><strong>Wholesale</strong><span>{t('Wholesale pricing')}</span></div></section>
    <section className="store-section" id="products"><div className="section-heading"><div><span className="store-eyebrow">{t('Featured batteries')}</span><h2>{t('A focused selection for your business')}</h2><p>Practical battery lines with transparent wholesale pricing and reliable availability.</p></div><Link className="store-text-link" href="/products">{t('See all products')} <ArrowRight size={16}/></Link></div>{featured.length ? <ProductGrid products={featured}/> : <p className="catalog-empty">No featured products are available right now.</p>}</section>
    <section className="store-brands" id="brands"><div><span className="store-eyebrow">{t('Our brands')}</span><h2>Names your customers already know.</h2></div><div className="brand-rail">{brands.map((brand) => <span key={brand}>{brand}</span>)}</div></section>
    <section className="benefits-section" id="about"><div className="benefits-intro"><span className="store-eyebrow">{t('Built for business')}</span><h2>Stock the power.<br/>We’ll help with the rest.</h2><p>From fast-moving car batteries to deep-cycle backup, our wholesale desk makes it easier to source the right product for your customers.</p><Link href="/products" className="store-text-link">{t('Shop batteries')} <ArrowRight size={16}/></Link></div><div className="benefits-list"><article><span><BatteryCharging size={20}/></span><div><h3>One dependable source</h3><p>Automotive, solar, UPS and tubular batteries brought together in one catalog.</p></div></article><article><span><Check size={20}/></span><div><h3>Clear availability</h3><p>See current stock indications and request bulk pricing from our team.</p></div></article><article><span><Truck size={20}/></span><div><h3>Easy COD ordering</h3><p>Place your order online and pay the courier when your delivery arrives.</p></div></article></div></section>
    <section className="store-contact" id="contact"><div><span className="store-eyebrow">WHOLESALE DESK · ISLAM ALI</span><h2>Need a bulk quote or product advice?</h2><p>Tell us what your business needs. Call <strong>+92 311 9538961</strong> or email <strong>aliislam023@gmail.com</strong>.</p></div><a href="https://wa.me/923119538961" target="_blank" rel="noreferrer" className="store-button store-button-light">{t('Ask about bulk pricing')} <ArrowRight size={17}/></a></section>
  </>
}

export function CatalogPage({ products }: { products: StoreProduct[] }) {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [brand, setBrand] = useState('')
  const [capacity, setCapacity] = useState('')
  const [availability, setAvailability] = useState('')
  const categories = useMemo(() => Array.from(new Set(products.map((product) => product.category))), [products])
  const brands = useMemo(() => Array.from(new Set(products.map((product) => product.brand))), [products])
  const capacities = useMemo(() => Array.from(new Set(products.map((product) => product.capacity))), [products])
  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = !category || product.category === category
    const matchesBrand = !brand || product.brand === brand
    const matchesCapacity = !capacity || product.capacity === capacity
    const matchesAvailability = !availability || (availability === 'available' ? product.available > 0 : product.available === 0)
    const normalized = query.trim().toLowerCase()
    const matchesQuery = !normalized || `${product.name} ${product.brand} ${product.model} ${product.category} ${product.capacity}`.toLowerCase().includes(normalized)
    return matchesCategory && matchesBrand && matchesCapacity && matchesAvailability && matchesQuery
  }), [availability, brand, capacity, category, products, query])
  const clearFilters = () => { setCategory(''); setBrand(''); setCapacity(''); setAvailability(''); setQuery('') }
  return <section className="catalog-page"><div className="catalog-heading"><span className="store-eyebrow">ISLAM ALI TRADERS · WHOLESALE CATALOG</span><h1>{t('Products')}</h1><p>Browse batteries for vehicles, solar, backup and business use. Prices are shown in PKR.</p></div>
    <div className="catalog-toolbar"><label className="catalog-search"><span className="sr-only">{t('Search by product or brand')}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('Search by product or brand')}/><span>⌕</span></label>
      <label className="catalog-select"><span className="sr-only">{t('Choose a category')}</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">{t('All batteries')}</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronRight size={16}/></label>
      <label className="catalog-select"><span className="sr-only">{t('Filter by brand')}</span><select value={brand} onChange={(event) => setBrand(event.target.value)}><option value="">{t('All brands')}</option>{brands.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronRight size={16}/></label>
      <label className="catalog-select"><span className="sr-only">{t('Filter by capacity')}</span><select value={capacity} onChange={(event) => setCapacity(event.target.value)}><option value="">{t('All capacities')}</option>{capacities.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronRight size={16}/></label>
      <label className="catalog-select"><span className="sr-only">{t('Filter by availability')}</span><select value={availability} onChange={(event) => setAvailability(event.target.value)}><option value="">{t('Any availability')}</option><option value="available">{t('In stock')}</option><option value="out">{t('Out of stock')}</option></select><ChevronRight size={16}/></label>
      <span className="catalog-count">{filtered.length} products</span></div>
    {filtered.length ? <ProductGrid products={filtered}/> : <div className="catalog-empty"><BatteryCharging size={30}/><strong>{t('No batteries match your search')}</strong><button onClick={clearFilters}>{t('Clear filters')}</button></div>}
  </section>
}
