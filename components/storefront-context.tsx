'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { BatteryCharging, ChevronDown, Menu, ShoppingBag, X, Zap } from 'lucide-react'
import Link from 'next/link'
import type { StoreProduct } from '@/lib/store-data'

export type CartLine = { product: StoreProduct; quantity: number }
export type Language = 'en' | 'roman'
const CART_KEY = 'islam-ali-traders-cart-v1'
const CART_EVENT = 'iat-cart-change'

const translations: Record<string, [string, string]> = {
  Home: ['Home', 'Home'], Products: ['Products', 'Products'], Brands: ['Brands', 'Brands'], 'About us': ['About us', 'Hamare Baare Mein'], Contact: ['Contact', 'Rabta'],
  'Reliable battery solutions for every business': ['Reliable battery solutions for every business', 'Har karobar ke liye behtareen battery'],
  'Power your business with a partner you can count on. Explore dependable automotive, solar and backup batteries, supplied with wholesale care across Pakistan.': ['Power your business with a partner you can count on. Explore dependable automotive, solar and backup batteries, supplied with wholesale care across Pakistan.', 'Apne karobar ko ek qabil-e-aitmad saathi ke saath taqat dein. Pakistan bhar mein gariyon, solar aur backup batteries ki wholesale farahmi.'],
  'Browse products': ['Browse products', 'Products Dekhein'], 'Talk to our team': ['Talk to our team', 'Hamari Team Se Baat Karein'], 'Wholesale supply, made dependable.': ['Wholesale supply, made dependable.', 'Qabil-e-aitmad wholesale farahmi.'], 'Featured batteries': ['Featured batteries', 'Khaas Batteries'], 'See all products': ['See all products', 'Tamam Products Dekhein'],
  'Built for business': ['Built for business', 'Karobar ke liye tayyar'], 'Wholesale pricing': ['Wholesale pricing', 'Wholesale Qeematein'], 'Trusted brands': ['Trusted brands', 'Mashhoor Brands'], 'Stock you can count on': ['Stock you can count on', 'Mukammal Stock'], 'Nationwide delivery': ['Nationwide delivery', 'Poore Pakistan Mein Delivery'],
  'Our brands': ['Our brands', 'Hamare Brands'], 'A focused selection for your business': ['A focused selection for your business', 'Aap ke karobar ke liye behtareen intekhab'],
  'Shop batteries': ['Shop batteries', 'Batteries Khareedein'], 'Ask about bulk pricing': ['Ask about bulk pricing', 'Bulk Qeemat Maloom Karein'], 'Cash on delivery': ['Cash on delivery', 'Cash on Delivery'],
  'Add to cart': ['Add to cart', 'Cart Mein Daalein'], 'View details': ['View details', 'Tafseel Dekhein'], 'In stock': ['In stock', 'Dastiyab Hai'], 'Limited stock': ['Limited stock', 'Kam Stock'], 'Out of stock': ['Out of stock', 'Stock Khatam'],
  'Your cart': ['Your cart', 'Aap Ki Cart'], 'Your cart is ready for a charge.': ['Your cart is ready for a charge.', 'Aap ki cart tayyar hai.'], 'Remove': ['Remove', 'Hatayein'], 'Continue shopping': ['Continue shopping', 'Kharidari Jari Rakhein'], 'Order summary': ['Order summary', 'Order Ka Khulasa'], Subtotal: ['Subtotal', 'Kul Raqam'], 'Cash on delivery only': ['Cash on delivery only', 'Sirf Cash on Delivery'], 'Place COD order': ['Place COD order', 'COD Order Karein'],
  'Delivery details': ['Delivery details', 'Delivery Ki Tafseelat'], Name: ['Name', 'Naam'], Phone: ['Phone', 'Phone Number'], Email: ['Email', 'Email'], City: ['City', 'Shehar'], 'Delivery address': ['Delivery address', 'Delivery Ka Pata'], 'Order notes (optional)': ['Order notes (optional)', 'Order Notes (Ikhtiyari)'],
  'Order placed': ['Order placed', 'Order Confirm Ho Gaya'], 'Your order is confirmed for cash on delivery.': ['Your order is confirmed for cash on delivery.', 'Aap ka Cash on Delivery order confirm ho gaya hai.'], 'Order number': ['Order number', 'Order Number'], 'Estimated total': ['Estimated total', 'Andazan Kul Raqam'], 'Continue exploring': ['Continue exploring', 'Mazeed Dekhein'],
  'Choose a category': ['Choose a category', 'Category Chunein'], 'All batteries': ['All batteries', 'Tamam Batteries'], Search: ['Search', 'Talash'], 'Search by product or brand': ['Search by product or brand', 'Product ya brand talash karein'],
  Model: ['Model', 'Model'], Brand: ['Brand', 'Brand'], Category: ['Category', 'Category'], Capacity: ['Capacity', 'Capacity'], 'Wholesale price · PKR': ['Wholesale price · PKR', 'Wholesale Qeemat · PKR'], 'units available': ['units available', 'units dastiyab'], 'Delivery across Pakistan': ['Delivery across Pakistan', 'Poore Pakistan mein delivery'], 'Payment method': ['Payment method', 'Adaigi Ka Tareeqa'], 'Pay the courier at your door.': ['Pay the courier at your door.', 'Delivery ke waqt cash ada karein.'],
  'Filter by brand': ['Filter by brand', 'Brand ke hisab se'], 'Filter by capacity': ['Filter by capacity', 'Capacity ke hisab se'], 'Filter by availability': ['Filter by availability', 'Dastiyabi ke hisab se'], 'All brands': ['All brands', 'Tamam Brands'], 'All capacities': ['All capacities', 'Tamam Capacities'], 'Any availability': ['Any availability', 'Tamam Dastiyabi'], 'No batteries match your search': ['No batteries match your search', 'Aap ki talash se koi battery nahi mili'], 'Clear filters': ['Clear filters', 'Filters Saaf Karein'],
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within StorefrontProvider')
  return context
}

const LanguageContext = createContext<{ language: Language; setLanguage: (value: Language) => void; t: (value: string) => string } | null>(null)

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')
  useEffect(() => {
    const stored = window.localStorage.getItem('iat-language')
    if (stored === 'en' || stored === 'roman') setLanguageState(stored)
  }, [])
  const setLanguage = (value: Language) => {
    setLanguageState(value)
    window.localStorage.setItem('iat-language', value)
  }
  useEffect(() => {
    document.documentElement.lang = language === 'roman' ? 'en' : language
    document.documentElement.dir = 'ltr'
  }, [language])
  const t = useMemo(() => (value: string) => translations[value]?.[language === 'roman' ? 1 : 0] ?? value, [language])
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([])
  useEffect(() => {
    const read = () => {
      try {
        const stored = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]') as CartLine[]
        setLines(Array.isArray(stored) ? stored.filter((line) => line?.product?.id && Number.isInteger(line.quantity) && line.quantity > 0) : [])
      } catch {
        setLines([])
      }
    }
    read()
    window.addEventListener('storage', read)
    window.addEventListener(CART_EVENT, read)
    return () => {
      window.removeEventListener('storage', read)
      window.removeEventListener(CART_EVENT, read)
    }
  }, [])
  const save = (next: CartLine[]) => {
    setLines(next)
    window.localStorage.setItem(CART_KEY, JSON.stringify(next))
    window.dispatchEvent(new Event(CART_EVENT))
  }
  const add = (product: StoreProduct, quantity = 1) => {
    const next = [...lines]
    const existing = next.find((line) => line.product.id === product.id)
    if (existing) existing.quantity = Math.min(100, existing.quantity + quantity)
    else next.push({ product, quantity: Math.max(1, Math.min(100, quantity)) })
    save(next)
    window.dispatchEvent(new CustomEvent('iat-cart-toast', { detail: product.name }))
  }
  const setQuantity = (id: string, quantity: number) => save(lines.map((line) => line.product.id === id ? { ...line, quantity: Math.max(1, Math.min(100, quantity)) } : line))
  const remove = (id: string) => save(lines.filter((line) => line.product.id !== id))
  const clear = () => save([])
  return { lines, add, setQuantity, remove, clear, count: lines.reduce((sum, line) => sum + line.quantity, 0), subtotal: lines.reduce((sum, line) => sum + line.quantity * line.product.pricePkr, 0) }
}

export function StorefrontHeader() {
  const { language, setLanguage, t } = useLanguage()
  const cart = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="store-header">
    <div className="store-header-inner">
      <Link className="store-brand" href="/" aria-label="Islam Ali Traders home"><span className="store-brand-icon"><BatteryCharging size={22} /></span><span><strong>ISLAM ALI TRADERS</strong><small>BATTERY WHOLESALE</small></span></Link>
      <button className="store-mobile-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
      <nav className={`store-nav ${menuOpen ? 'store-nav-open' : ''}`} aria-label="Main navigation">
        {[['/', 'Home'], ['/products', 'Products'], ['/#brands', 'Brands'], ['/#about', 'About us'], ['/contact', 'Contact']].map(([href, label]) => <Link href={href} key={label} onClick={(e) => { setMenuOpen(false); if (href.startsWith('/#') && window.location.pathname === '/') { e.preventDefault(); const el = document.getElementById(href.slice(2)); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}>{t(label)}</Link>)}
        <button className="language-toggle" onClick={() => setLanguage(language === 'en' ? 'roman' : 'en')} aria-label="Change language">{language === 'en' ? 'English' : 'Roman'} <ChevronDown size={13}/></button>
        <Link className="store-cart-link" href="/cart" aria-label={`${t('Your cart')}, ${cart.count} items`}><ShoppingBag size={18}/><span>{t('Your cart')}</span><b>{cart.count}</b></Link>
      </nav>
    </div>
  </header>
}

export function StorefrontShell({ children }: { children: ReactNode }) {
  const [cartToast, setCartToast] = useState('')
  useEffect(() => {
    let timer: number | undefined
    const onToast = (e: Event) => {
      const name = (e as CustomEvent<string>).detail
      setCartToast(name ? `${name} added to cart! Click "Your cart" to place your order.` : 'Product added to cart! Click "Your cart" to place your order.')
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setCartToast(''), 4000)
    }
    window.addEventListener('iat-cart-toast', onToast)
    return () => { window.removeEventListener('iat-cart-toast', onToast); window.clearTimeout(timer) }
  }, [])
  return <StorefrontProvider><div className="store-site"><StorefrontHeader/><main>{children}</main><footer className="store-footer"><div className="store-footer-inner"><Link className="store-brand store-brand-footer" href="/"><span className="store-brand-icon"><Zap size={20}/></span><span><strong>ISLAM ALI TRADERS</strong><small>BATTERY WHOLESALE</small></span></Link><p>Reliable power for the businesses that keep Pakistan moving.</p><div className="footer-contact"><a href="tel:+923119538961">+92 311 9538961</a><a href="mailto:aliislam023@gmail.com">aliislam023@gmail.com</a><a href="https://wa.me/923119538961" target="_blank" rel="noreferrer">WhatsApp · Islam Ali</a></div><small>© {new Date().getFullYear()} Islam Ali Traders · Cash on delivery</small></div></footer>{cartToast && <div role="status" style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 9999, background: '#14263a', color: '#fff', padding: '12px 16px', borderRadius: 12, boxShadow: '0 12px 28px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: 12, maxWidth: 'calc(100vw - 32px)', fontSize: 14 }}><span>{cartToast}</span><Link href="/cart" onClick={() => setCartToast('')} style={{ background: '#0c9b6b', color: '#fff', padding: '6px 12px', borderRadius: 8, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>Go to Cart</Link><button type="button" onClick={() => setCartToast('')} aria-label="Close" style={{ background: 'transparent', border: 'none', color: '#cbd5e1', cursor: 'pointer', padding: 2 }}><X size={16}/></button></div>}</div></StorefrontProvider>
}
