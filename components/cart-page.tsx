'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { useCart, useLanguage } from '@/components/storefront-context'

const formatPkr = (amount: number) => `Rs. ${new Intl.NumberFormat('en-PK').format(amount)}`

export function CartPage() {
  const cart = useCart()
  const { t } = useLanguage()
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ customerName: '', phone: '', email: '', city: '', deliveryAddress: '', notes: '' })

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }))
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const response = await fetch('/api/orders', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, items: cart.lines.map(({ product, quantity }) => ({ id: product.id, quantity })) }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'We could not place the order. Please try again.')
      cart.clear()
      router.push(`/order-confirmation/${encodeURIComponent(result.orderNumber)}`)
      router.refresh()
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'We could not place the order. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (!cart.lines.length) return <section className="cart-page"><Link href="/products" className="back-link"><ArrowLeft size={16}/>{t('Continue shopping')}</Link><div className="empty-cart"><span className="empty-cart-icon">+</span><span className="store-eyebrow">{t('Your cart')}</span><h1>Your cart is ready for a charge.</h1><p>Add a battery from our wholesale catalog, then complete your order with cash on delivery.</p><Link href="/products" className="store-button store-button-green">{t('Browse products')} <ArrowRight size={17}/></Link></div></section>

  return <section className="cart-page"><div className="cart-heading"><div><span className="store-eyebrow">ISLAM ALI TRADERS · COD CHECKOUT</span><h1>{t('Your cart')}</h1><p>{t('Your cart is ready for a charge.')}</p></div><Link href="/products" className="back-link"><ArrowLeft size={16}/>{t('Continue shopping')}</Link></div>
    <div className="cart-layout"><div className="cart-items-panel"><div className="cart-panel-head"><strong>{cart.count} items</strong><span>Wholesale catalog · PKR</span></div>{cart.lines.map(({ product, quantity }) => <article className="cart-line" key={product.id}><Link href={`/products/${product.slug}`} className="cart-line-image"><Image src={product.imageUrl} alt={`${product.brand} ${product.model} battery`} width={140} height={110}/></Link><div className="cart-line-info"><Link href={`/products/${product.slug}`}><strong>{product.name}</strong></Link><span>{product.brand} · {product.capacity}</span><b>{formatPkr(product.pricePkr)}</b></div><div className="cart-line-actions"><div className="quantity-control"><button aria-label={`Decrease ${product.name} quantity`} disabled={quantity <= 1} onClick={() => cart.setQuantity(product.id, quantity - 1)}><Minus size={14}/></button><span>{quantity}</span><button aria-label={`Increase ${product.name} quantity`} disabled={quantity >= 100 || quantity >= product.available} onClick={() => cart.setQuantity(product.id, quantity + 1)}><Plus size={14}/></button></div><button className="remove-line" onClick={() => cart.remove(product.id)}><Trash2 size={14}/>{t('Remove')}</button></div></article>)}</div>
      <aside className="checkout-panel"><div className="checkout-section-title"><span className="store-eyebrow">{t('Delivery details')}</span><span>01 / 02</span></div><form onSubmit={submit} className="checkout-form"><label>{t('Name')}<input value={form.customerName} onChange={(event) => update('customerName', event.target.value)} minLength={2} maxLength={120} autoComplete="name" required/></label><div className="checkout-form-row"><label>{t('Phone')}<input value={form.phone} onChange={(event) => update('phone', event.target.value)} type="tel" autoComplete="tel" maxLength={24} required/></label><label>{t('City')}<input value={form.city} onChange={(event) => update('city', event.target.value)} autoComplete="address-level2" maxLength={100} required/></label></div><label>{t('Email')}<input value={form.email} onChange={(event) => update('email', event.target.value)} type="email" autoComplete="email" maxLength={180}/></label><label>{t('Delivery address')}<textarea value={form.deliveryAddress} onChange={(event) => update('deliveryAddress', event.target.value)} autoComplete="street-address" minLength={8} maxLength={400} required rows={2}/></label><label>{t('Order notes (optional)')}<textarea value={form.notes} onChange={(event) => update('notes', event.target.value)} maxLength={500} rows={2}/></label>
        <div className="cod-callout"><span><ShieldCheck size={17}/></span><div><strong>{t('Cash on delivery')}</strong><small>{t('Cash on delivery only')} · Pay the courier at your door.</small></div><i>COD</i></div><div className="order-total-row"><span>{t('Subtotal')}</span><strong>{formatPkr(cart.subtotal)}</strong></div><p className="delivery-note">Delivery cost, if applicable, is confirmed with you before dispatch.</p>{error && <p className="checkout-error" role="alert">{error}</p>}<button disabled={busy || !cart.lines.length} className="store-button store-button-green checkout-submit" type="submit">{busy ? 'Placing order…' : t('Place COD order')} <ArrowRight size={17}/></button><p className="secure-note">Your price and stock are rechecked when you place the order.</p>
      </form></aside></div>
  </section>
}
