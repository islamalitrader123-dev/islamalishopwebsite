'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowDownLeft, ArrowLeftRight, ArrowUpRight, BadgeCheck, Battery,
  Bell, Box, BriefcaseBusiness, Building2, CalendarDays, ChartNoAxesCombined,
  Check, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, ClipboardList,
  CreditCard, Download, FileBarChart, FileText, Filter, Gauge, LayoutDashboard,
  LifeBuoy, LogOut, Menu, MoreHorizontal, Package, Plus, Search, Settings,
  ShieldCheck, ShoppingBag, Trash2, Truck, Users, Wallet, Warehouse, X, Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Product = { id: number; name: string; brand: string; model: string; category: string; capacity: string; cost: number; price: number; stock: number; warehouse: string; status: string }
type Row = { id: number; dbId?: string; name: string; sub: string; amount: string; status: string; date: string; initials: string }
type DailyPnl = { date: string; salesPkr: number; ordersCount: number; expensesPkr: number; netProfitPkr: number }
type ExpenseRow = { id: string; title: string; category: string; amountPkr: number; notes: string | null; expenseDate: string }
type PublicOrderRow = { id: string; orderNumber: string; customerName: string; city: string; phone: string; subtotalPkr: number; status: string; createdAt: string }
type FinanceData = { today: DailyPnl; ordersCount?: number; recentOrders?: PublicOrderRow[]; totalSalesPkr: number; totalExpensesPkr: number; totalNetProfitPkr: number; dailyBreakdown: DailyPnl[]; expenses: ExpenseRow[] }

const productSeed: Product[] = [
  { id: 1, name: 'Voltmax Gold 45Ah', brand: 'Voltmax', model: 'VM-45G', category: 'Car battery', capacity: '45 Ah', cost: 14200, price: 16800, stock: 84, warehouse: 'Central Depot', status: 'In stock' },
  { id: 2, name: 'Phoenix TX-2000', brand: 'Phoenix', model: 'TX-2000', category: 'Tubular', capacity: '200 Ah', cost: 38600, price: 44200, stock: 36, warehouse: 'Central Depot', status: 'In stock' },
  { id: 3, name: 'AGS GX-165', brand: 'AGS', model: 'GX-165', category: 'Solar', capacity: '165 Ah', cost: 32900, price: 37800, stock: 8, warehouse: 'Lahore Warehouse', status: 'Low stock' },
  { id: 4, name: 'Osaka MF-100', brand: 'Osaka', model: 'MF-100', category: 'Maintenance-free', capacity: '100 Ah', cost: 26400, price: 30400, stock: 52, warehouse: 'Central Depot', status: 'In stock' },
  { id: 5, name: 'Volta V-110', brand: 'Volta', model: 'V-110', category: 'Car battery', capacity: '110 Ah', cost: 28700, price: 33200, stock: 4, warehouse: 'Karachi Hub', status: 'Low stock' },
  { id: 6, name: 'Exide N-70Z', brand: 'Exide', model: 'N-70Z', category: 'Car battery', capacity: '70 Ah', cost: 21900, price: 25400, stock: 47, warehouse: 'Lahore Warehouse', status: 'In stock' },
  { id: 7, name: 'Phoenix XP-180', brand: 'Phoenix', model: 'XP-180', category: 'Tubular', capacity: '180 Ah', cost: 35400, price: 40500, stock: 21, warehouse: 'Karachi Hub', status: 'In stock' },
  { id: 8, name: 'AGS AG-100', brand: 'AGS', model: 'AG-100', category: 'AGM', capacity: '100 Ah', cost: 29800, price: 34600, stock: 0, warehouse: 'Central Depot', status: 'Out of stock' },
  { id: 9, name: 'Volta V-65', brand: 'Volta', model: 'V-65', category: 'Bike battery', capacity: '9 Ah', cost: 3800, price: 4650, stock: 126, warehouse: 'Lahore Warehouse', status: 'In stock' },
  { id: 10, name: 'Exide Solar S-200', brand: 'Exide', model: 'S-200', category: 'Solar', capacity: '200 Ah', cost: 41700, price: 47900, stock: 17, warehouse: 'Central Depot', status: 'In stock' },
  { id: 11, name: 'Osaka P-135', brand: 'Osaka', model: 'P-135', category: 'UPS', capacity: '135 Ah', cost: 30100, price: 34900, stock: 31, warehouse: 'Karachi Hub', status: 'In stock' },
  { id: 12, name: 'Voltmax Lithium 100', brand: 'Voltmax', model: 'VL-100', category: 'Lithium', capacity: '100 Ah', cost: 78500, price: 91200, stock: 12, warehouse: 'Central Depot', status: 'In stock' },
  { id: 13, name: 'Phoenix XP-150', brand: 'Phoenix', model: 'XP-150', category: 'Tubular', capacity: '150 Ah', cost: 32200, price: 37200, stock: 27, warehouse: 'Lahore Warehouse', status: 'In stock' },
  { id: 14, name: 'AGS GR-65', brand: 'AGS', model: 'GR-65', category: 'Car battery', capacity: '65 Ah', cost: 19400, price: 22600, stock: 63, warehouse: 'Central Depot', status: 'In stock' },
  { id: 15, name: 'Osaka 12N-7', brand: 'Osaka', model: '12N-7', category: 'Bike battery', capacity: '7 Ah', cost: 3100, price: 3900, stock: 3, warehouse: 'Karachi Hub', status: 'Low stock' },
  { id: 16, name: 'Exide HP-150', brand: 'Exide', model: 'HP-150', category: 'Inverter', capacity: '150 Ah', cost: 34500, price: 39800, stock: 25, warehouse: 'Lahore Warehouse', status: 'In stock' },
  { id: 17, name: 'Volta V-200', brand: 'Volta', model: 'V-200', category: 'Deep cycle', capacity: '200 Ah', cost: 49200, price: 56600, stock: 14, warehouse: 'Central Depot', status: 'In stock' },
  { id: 18, name: 'Phoenix XP-100', brand: 'Phoenix', model: 'XP-100', category: 'Tubular', capacity: '100 Ah', cost: 25600, price: 29800, stock: 42, warehouse: 'Karachi Hub', status: 'In stock' },
  { id: 19, name: 'AGS GR-46', brand: 'AGS', model: 'GR-46', category: 'Car battery', capacity: '46 Ah', cost: 14600, price: 17100, stock: 74, warehouse: 'Central Depot', status: 'In stock' },
  { id: 20, name: 'Exide N-50Z', brand: 'Exide', model: 'N-50Z', category: 'Car battery', capacity: '50 Ah', cost: 16100, price: 18900, stock: 55, warehouse: 'Lahore Warehouse', status: 'In stock' },
  { id: 21, name: 'Volta V-150', brand: 'Volta', model: 'V-150', category: 'Tubular', capacity: '150 Ah', cost: 34600, price: 39900, stock: 19, warehouse: 'Karachi Hub', status: 'In stock' },
  { id: 22, name: 'Osaka 12N-5', brand: 'Osaka', model: '12N-5', category: 'Bike battery', capacity: '5 Ah', cost: 2500, price: 3150, stock: 93, warehouse: 'Central Depot', status: 'In stock' },
  { id: 23, name: 'Phoenix TX-2500', brand: 'Phoenix', model: 'TX-2500', category: 'Tubular', capacity: '250 Ah', cost: 47600, price: 54800, stock: 9, warehouse: 'Lahore Warehouse', status: 'Low stock' },
  { id: 24, name: 'AGS SP-120', brand: 'AGS', model: 'SP-120', category: 'Solar', capacity: '120 Ah', cost: 26900, price: 31200, stock: 33, warehouse: 'Central Depot', status: 'In stock' },
  { id: 25, name: 'Exide N-200', brand: 'Exide', model: 'N-200', category: 'Industrial', capacity: '200 Ah', cost: 44800, price: 51900, stock: 11, warehouse: 'Karachi Hub', status: 'In stock' },
]
const ordersSeed: Row[] = [
  { id: 8412, name: 'Al-Hassan Auto Parts', sub: '12 items · Bulk order', amount: 'PKR 284,600', status: 'Processing', date: 'Today, 10:42 AM', initials: 'HA' },
  { id: 8411, name: 'City Motors & Traders', sub: '8 items · Credit sale', amount: 'PKR 196,400', status: 'Ready to dispatch', date: 'Today, 09:18 AM', initials: 'CM' },
  { id: 8410, name: 'Raza Battery House', sub: '5 items · Cash sale', amount: 'PKR 128,900', status: 'Delivered', date: 'Yesterday', initials: 'RB' },
  { id: 8409, name: 'United Electric Store', sub: '16 items · Bulk order', amount: 'PKR 412,000', status: 'In transit', date: 'Yesterday', initials: 'UE' },
  { id: 8408, name: 'Malik & Sons Distribution', sub: '7 items · Partial payment', amount: 'PKR 177,200', status: 'Confirmed', date: '10 Jun, 2025', initials: 'MS' },
]
const customerSeed: Row[] = [
  { id: 1, name: 'Al-Hassan Auto Parts', sub: 'Dealer · Lahore', amount: 'PKR 184,200', status: 'Active', date: 'Today', initials: 'HA' },
  { id: 2, name: 'City Motors & Traders', sub: 'Distributor · Karachi', amount: 'PKR 96,400', status: 'Active', date: 'Today', initials: 'CM' },
  { id: 3, name: 'Raza Battery House', sub: 'Retailer · Islamabad', amount: 'PKR 0', status: 'Active', date: 'Yesterday', initials: 'RB' },
  { id: 4, name: 'United Electric Store', sub: 'Dealer · Faisalabad', amount: 'PKR 212,000', status: 'Over limit', date: 'Yesterday', initials: 'UE' },
  { id: 5, name: 'Malik & Sons Distribution', sub: 'Distributor · Multan', amount: 'PKR 77,200', status: 'Active', date: '10 Jun, 2025', initials: 'MS' },
  { id: 6, name: 'New Era Auto Traders', sub: 'Retailer · Rawalpindi', amount: 'PKR 42,800', status: 'Active', date: '09 Jun, 2025', initials: 'NE' },
]
const suppliersSeed: Row[] = [
  { id: 1, name: 'Exide Pakistan Ltd.', sub: 'Lahore · +92 42 111 394 333', amount: 'PKR 428,000', status: 'Due in 8 days', date: 'Last purchase · 12 Jun', initials: 'EX' },
  { id: 2, name: 'Phoenix Batteries', sub: 'Karachi · +92 21 3568 9012', amount: 'PKR 182,500', status: 'Due in 14 days', date: 'Last purchase · 10 Jun', initials: 'PH' },
  { id: 3, name: 'Atlas Battery Limited', sub: 'Lahore · +92 42 111 000 111', amount: 'PKR 96,000', status: 'Overdue', date: 'Last purchase · 08 Jun', initials: 'AT' },
  { id: 4, name: 'Osaka Battery', sub: 'Karachi · +92 21 111 672 527', amount: 'PKR 0', status: 'Settled', date: 'Last purchase · 05 Jun', initials: 'OS' },
]
const navGroups: { label: string; items: { label: string; icon: LucideIcon }[] }[] = [
  { label: 'OVERVIEW', items: [{ label: 'Dashboard', icon: LayoutDashboard }] },
  { label: 'INVENTORY', items: [{ label: 'Products', icon: Battery }, { label: 'Categories', icon: Box }, { label: 'Warehouses', icon: Warehouse }, { label: 'Stock Transfers', icon: ArrowLeftRight }, { label: 'Damaged / Expired', icon: ShieldCheck }] },
  { label: 'OPERATIONS', items: [{ label: 'Wholesale Sales', icon: ShoppingBag }, { label: 'Orders', icon: ClipboardList }, { label: 'Warehouse Dispatch', icon: Truck }, { label: 'Purchases', icon: Package }] },
  { label: 'ACCOUNTS', items: [{ label: 'Customers / Dealers', icon: Users }, { label: 'Customer Payments', icon: CreditCard }, { label: 'Suppliers', icon: Building2 }, { label: 'Supplier Payments', icon: Wallet }, { label: 'Salespersons', icon: BriefcaseBusiness }] },
  { label: 'FINANCE', items: [{ label: 'Expenses', icon: CircleDollarSign }, { label: 'Cash Management', icon: Wallet }, { label: 'Bank Management', icon: Building2 }, { label: 'Profit & Loss', icon: ChartNoAxesCombined }] },
  { label: 'REPORTS', items: [{ label: 'Business Reports', icon: FileBarChart }, { label: 'Sales Reports', icon: ChartNoAxesCombined }, { label: 'Inventory Reports', icon: Package }, { label: 'Financial Reports', icon: FileText }] },
  { label: 'OTHER', items: [{ label: 'Invoice Generator', icon: FileText }, { label: 'Settings', icon: Settings }] },
]
const pkr = (value: number) => new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(value)
const barValues = [42, 58, 48, 72, 64, 88, 66, 78, 56, 96, 72, 84, 63, 90, 68, 76, 58, 86, 70, 98, 74, 82, 61, 91, 69, 86, 75, 94]

const romanMap: Record<string, string> = {
  OVERVIEW: 'JAAIZA',
  Dashboard: 'Dashboard',
  INVENTORY: 'STOCK / MAAL',
  Products: 'Products',
  Categories: 'Categories',
  Warehouses: 'Godam',
  'Stock Transfers': 'Stock Transfer',
  'Damaged / Expired': 'Kharab / Expired',
  OPERATIONS: 'KAAM KAAJ',
  'Wholesale Sales': 'Wholesale Farokht',
  Orders: 'Orders',
  'Warehouse Dispatch': 'Dispatch',
  Purchases: 'Kharidari',
  ACCOUNTS: 'KHATAY',
  'Customers / Dealers': 'Customers / Dealers',
  'Customer Payments': 'Customer Wasooli',
  Suppliers: 'Suppliers',
  'Supplier Payments': 'Supplier Adaigi',
  Salespersons: 'Sales Staff',
  FINANCE: 'HISAAB KITAAB',
  Expenses: 'Akhrajaat',
  'Cash Management': 'Cash Hisaab',
  'Bank Management': 'Bank Hisaab',
  'Profit & Loss': 'Nafa o Nuqsan',
  REPORTS: 'REPORTS',
  'Business Reports': 'Karobari Reports',
  'Sales Reports': 'Farokht Reports',
  'Inventory Reports': 'Stock Reports',
  'Financial Reports': 'Maali Reports',
  OTHER: 'DIGAR',
  'Invoice Generator': 'Bill Banayein',
  Settings: 'Settings',
  Workspace: 'Workspace',
  'All systems operational': 'Sab system theek chal raha hai',
  'Need a hand?': 'Madad chahiye?',
  'Visit our help center': 'Help center dekhein',
  'Good morning, Ahmed': 'Assalam-o-Alaikum, Ahmed',
  "Here's what's happening across your business today.": 'Aaj aap ke karobar ki taza surat-e-haal.',
  'Export report': 'Report download karein',
  'Create wholesale order': 'Naya wholesale order',
}

export default function VoltixApp({ initialAuthenticated = false, initialUsername = '' }: { initialAuthenticated?: boolean; initialUsername?: string }) {
  const [active, setActive] = useState('Dashboard')
  const [products, setProducts] = useState<Product[]>(productSeed)
  const [orders, setOrders] = useState<Row[]>(ordersSeed)
  const [customers, setCustomers] = useState<Row[]>(customerSeed)
  const [suppliers, setSuppliers] = useState<Row[]>(suppliersSeed)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All products')
  const [period, setPeriod] = useState('Last 30 days')
  const [modal, setModal] = useState('')
  const [toast, setToast] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [signedIn, setSignedIn] = useState(initialAuthenticated)
  const [adminUsername, setAdminUsername] = useState(initialUsername || 'admin')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [adminLang, setAdminLang] = useState<'en' | 'roman'>('en')
  const [newName, setNewName] = useState('')
  const [newBrand, setNewBrand] = useState('')
  const [newStock, setNewStock] = useState('')
  const [newPrice, setNewPrice] = useState('')
  const [newCategory, setNewCategory] = useState('Car battery')
  const [newImage, setNewImage] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [paymentAmount, setPaymentAmount] = useState('')
  const [invoiceLanguage, setInvoiceLanguage] = useState('English')
  const [settingsSaved, setSettingsSaved] = useState(false)
  const [storageReady, setStorageReady] = useState(false)
  const [transferAmount, setTransferAmount] = useState('')
  const [dispatchStatus, setDispatchStatus] = useState('Ready to dispatch')
  const [finance, setFinance] = useState<FinanceData | null>(null)
  const [seenOrdersCount, setSeenOrdersCount] = useState<number | null>(null)
  const [hasNewOrder, setHasNewOrder] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const loadFinance = async () => {
    try {
      const res = await fetch('/api/admin/finance')
      if (res.ok) {
        const data: FinanceData = await res.json()
        setFinance(data)
        if (Array.isArray(data.recentOrders)) {
          const mapped: Row[] = data.recentOrders.map((o, idx) => ({
            id: 90000 + idx,
            dbId: o.id,
            name: `${o.orderNumber} · ${o.customerName}`,
            sub: `${o.city} · ${o.phone}`,
            amount: `PKR ${pkr(o.subtotalPkr)}`,
            status: o.status === 'pending' ? 'Confirmed' : o.status,
            date: new Date(o.createdAt).toLocaleString('en-PK', { timeZone: 'Asia/Karachi', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            initials: o.customerName.trim().split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase() || 'OR',
          }))
          setOrders([...mapped, ...ordersSeed])
        }
        if (typeof data.ordersCount === 'number') {
          let lastSeen = seenOrdersCount
          if (lastSeen === null) {
            try {
              const saved = localStorage.getItem('voltix-seen-orders')
              lastSeen = saved !== null ? Number(saved) : data.ordersCount
            } catch {
              lastSeen = data.ordersCount
            }
          }
          if (data.ordersCount > lastSeen) {
            setHasNewOrder(true)
            setToast('New order received! Check Orders to view details.')
          }
          setSeenOrdersCount(data.ordersCount)
        }
      }
    } catch { /* Ignore network errors */ }
  }

  useEffect(() => {
    if (!signedIn) return
    loadFinance()
    const interval = window.setInterval(loadFinance, 5000)
    return () => window.clearInterval(interval)
  }, [signedIn])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('voltix-demo-v1')
      if (saved) {
        const data = JSON.parse(saved)
        if (data.products) setProducts(data.products)
        if (data.orders) setOrders(data.orders)
        if (data.customers) setCustomers(data.customers)
        if (data.suppliers) setSuppliers(data.suppliers)
      }
      const savedLang = localStorage.getItem('voltix-admin-lang')
      if (savedLang === 'roman' || savedLang === 'en') setAdminLang(savedLang)
    } catch { /* Use demo data if browser storage is unavailable. */ }
    finally { setStorageReady(true) }
  }, [])

  useEffect(() => {
    if (!storageReady) return
    try { localStorage.setItem('voltix-demo-v1', JSON.stringify({ products, orders, customers, suppliers })) } catch { /* Storage can be disabled by the browser. */ }
  }, [storageReady, products, orders, customers, suppliers])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const filteredProducts = useMemo(() => products.filter((p) => {
    const matchesQuery = `${p.name} ${p.brand} ${p.model} ${p.category} ${p.warehouse}`.toLowerCase().includes(query.toLowerCase())
    const matchesFilter = filter === 'All products' || (filter === 'Low stock' ? p.stock > 0 && p.stock <= 10 : filter === 'Out of stock' ? p.stock === 0 : p.category === filter)
    return matchesQuery && matchesFilter
  }), [products, query, filter])

  const tr = (text: string) => (adminLang === 'roman' ? romanMap[text] ?? text : text)
  const toggleAdminLang = () => {
    const next = adminLang === 'en' ? 'roman' : 'en'
    setAdminLang(next)
    try { localStorage.setItem('voltix-admin-lang', next) } catch { /* Ignore storage errors */ }
  }
  const adminInitials = (adminUsername.trim().slice(0, 2) || 'AD').toUpperCase()
  const notify = (message: string) => setToast(message)
  const go = (label: string) => { setActive(label); setQuery(''); setMobileNav(false) }
  const login = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoginError('')
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setLoginError(data.error || 'Invalid username or password.')
        return
      }
      setSignedIn(true)
      setAdminUsername(data.username || username.trim())
      setPassword('')
    } catch {
      setLoginError('Unable to sign in right now. Please try again.')
    }
  }
  const logout = async () => {
    try { await fetch('/api/admin/auth', { method: 'DELETE' }) } catch { /* Ignore network errors */ }
    setSignedIn(false)
  }
  const addProduct = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!newName.trim() || !newBrand.trim() || !Number(newStock) || !Number(newPrice)) { notify('Add a product name, brand, positive stock, and price.'); return }
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName.trim(),
          brand: newBrand.trim(),
          category: newCategory,
          stock: Number(newStock),
          pricePkr: Number(newPrice),
          imageUrl: newImage || undefined,
        }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        notify(err.error || 'Could not save product to database.')
        return
      }
      const created = await res.json()
      const product: Product = { id: Date.now(), name: created.name, brand: created.brand, model: created.model, category: created.category, capacity: created.capacity, cost: Math.round(Number(newPrice) * .82), price: Number(newPrice), stock: Number(newStock), warehouse: 'Central Depot', status: Number(newStock) <= 10 ? 'Low stock' : 'In stock' }
      setProducts((current) => [product, ...current]); setModal(''); setNewName(''); setNewBrand(''); setNewStock(''); setNewPrice(''); setNewImage(''); notify('Product added to inventory & storefront')
    } catch {
      notify('Unable to save product right now.')
    }
  }
  const addCustomer = (event: React.FormEvent) => {
    event.preventDefault()
    if (!customerName.trim()) return
    setCustomers((rows) => [{ id: Date.now(), name: customerName.trim(), sub: 'Retailer · Pakistan', amount: 'PKR 0', status: 'Active', date: 'Just now', initials: customerName.trim().split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase() }, ...rows]); setCustomerName(''); setModal(''); notify('Customer account created')
  }
  const addPayment = (event: React.FormEvent) => {
    event.preventDefault()
    if (!Number(paymentAmount) || Number(paymentAmount) <= 0) return
    setCustomers((rows) => rows.map((row, i) => i === 0 ? { ...row, amount: `PKR ${pkr(Math.max(0, Number(row.amount.replace(/\D/g, '')) - Number(paymentAmount)))}` } : row))
    setPaymentAmount(''); setModal(''); notify('Customer payment recorded')
  }
  const addOrder = () => {
    const row: Row = { id: 8413 + orders.length - ordersSeed.length, name: customers[0]?.name ?? 'Walk-in customer', sub: '6 items · Bulk order', amount: 'PKR 142,800', status: 'Confirmed', date: 'Just now', initials: 'NW' }
    setOrders((rows) => [row, ...rows]); notify('Wholesale order created')
  }
  const downloadCsv = () => {
    const csv = ['Product,Brand,Model,Category,Capacity,Cost,Wholesale Price,Stock,Warehouse', ...filteredProducts.map(p => [p.name,p.brand,p.model,p.category,p.capacity,p.cost,p.price,p.stock,p.warehouse].map(v => `"${String(v).replaceAll('"', '""')}"`).join(','))].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' })); const link = document.createElement('a'); link.href = url; link.download = 'voltix-inventory.csv'; link.click(); URL.revokeObjectURL(url); notify('Inventory CSV exported')
  }

  if (!signedIn) return <Login username={username} setUsername={setUsername} password={password} setPassword={setPassword} onSubmit={login} error={loginError} />

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup"><div className="brand-symbol"><Zap size={17} fill="currentColor" /></div><div><div className="brand-name">ISLAM ALI<span>TRADERS</span></div><div className="brand-caption">BATTERY WHOLESALE</div></div><button aria-label="Close menu" className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
        <div className="business-switch"><div className="business-avatar">IA</div><div className="business-details"><strong>Islam Ali Traders</strong><span>Wholesale Portal</span></div><ChevronDown size={15} className="switch-chevron" /></div>
        <nav className="main-nav" aria-label="Main navigation">
          {navGroups.map((group) => <div className="nav-group" key={group.label}><p className="nav-label">{tr(group.label)}</p>{group.items.map(({ label, icon: Icon }) => <button key={label} className={`nav-item ${active === label ? 'nav-active' : ''}`} onClick={() => go(label)}><Icon size={17} strokeWidth={1.8}/><span>{tr(label)}</span>{label === 'Products' && <span className="nav-count">{products.length}</span>}{label === 'Warehouse Dispatch' && <span className="nav-dot"/>}</button>)}</div>)}
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><LifeBuoy size={16}/></div><div><strong>{tr('Need a hand?')}</strong><span>{tr('Visit our help center')}</span></div><ChevronRight size={15}/></div><button className="profile-row" onClick={() => go('Settings')}><div className="profile-avatar">{adminInitials}</div><div className="profile-text"><strong>{adminUsername}</strong><span>Administrator</span></div><MoreHorizontal size={18}/></button></div>
      </aside>
      {mobileNav && <button aria-label="Close navigation overlay" className="nav-scrim" onClick={() => setMobileNav(false)} />}
      <main className="workspace">
        <header className="topbar"><div className="topbar-left"><button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={20}/></button><div className="breadcrumbs"><span>{tr('Workspace')}</span><ChevronRight size={14}/><strong>{tr(active)}</strong></div></div><div className="topbar-right"><button type="button" className="primary-button small-button" onClick={toggleAdminLang} aria-label="Toggle Roman English">{adminLang === 'en' ? 'Roman English' : 'English'}</button><div className="live-status"><span/>{tr('All systems operational')}</div><div style={{ position: 'relative' }}><button className="icon-button" aria-label="Notifications" onClick={() => setNotifOpen((v) => !v)}><Bell size={18}/>{hasNewOrder && <i/>}</button>{notifOpen && <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 10px)', width: 320, maxWidth: 'calc(100vw - 24px)', background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 14, boxShadow: '0 16px 36px rgba(15, 23, 42, 0.14)', zIndex: 100, padding: '12px' }}><div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid #f1f5f9' }}><strong style={{ fontSize: 13, color: '#0f172a' }}>Notifications</strong><button type="button" onClick={() => { setHasNewOrder(false); setNotifOpen(false); go('Orders') }} style={{ background: 'transparent', border: 'none', color: '#0c9b6b', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>View Orders</button></div>{(finance?.recentOrders?.length ?? 0) === 0 ? <p style={{ fontSize: 13, color: '#64748b', margin: '8px 0' }}>No new orders yet.</p> : <div style={{ display: 'grid', gap: 8 }}>{finance!.recentOrders!.slice(0, 4).map((o) => <button key={o.id} type="button" onClick={() => { setHasNewOrder(false); setNotifOpen(false); go('Orders') }} style={{ textAlign: 'left', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: '8px 10px', cursor: 'pointer', display: 'grid', gap: 2 }}><strong style={{ fontSize: 12.5, color: '#0f172a' }}>New order · {o.orderNumber}</strong><span style={{ fontSize: 12, color: '#475569' }}>{o.customerName} ({o.city}) · PKR {pkr(o.subtotalPkr)}</span></button>)}</div>}</div>}</div><span className="topbar-divider"/><button className="top-avatar" aria-label="Sign out" title="Sign out" onClick={logout}>{adminInitials}</button></div></header>
        <div className="page-content">{active === 'Dashboard' ? <Dashboard period={period} setPeriod={setPeriod} go={go} products={products} orders={orders} customers={customers} adminUsername={adminUsername} onCreateOrder={addOrder} onNotify={notify}/> : active === 'Products' ? <ProductsPage products={filteredProducts} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} onAdd={() => setModal('product')} onExport={downloadCsv} onDelete={(id) => { setProducts(rows => rows.filter(p => p.id !== id)); notify('Product removed') }} onStock={(id, delta) => setProducts(rows => rows.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta), status: Math.max(0, p.stock + delta) === 0 ? 'Out of stock' : Math.max(0, p.stock + delta) <= 10 ? 'Low stock' : 'In stock' } : p))}/> : active === 'Customers / Dealers' ? <EntityPage title="Customers & dealers" eyebrow="ACCOUNTS" description="Manage retailer, dealer, and distributor accounts, credit limits, and outstanding balances." rows={customers} search={query} setSearch={setQuery} action="Add customer" onAction={() => setModal('customer')} onPayment={() => setModal('payment')}/> : active === 'Suppliers' ? <EntityPage title="Supplier accounts" eyebrow="ACCOUNTS" description="Keep your supplier relationships, purchase history, and payables in one place." rows={suppliers} search={query} setSearch={setQuery} action="Add supplier" onAction={() => setModal('supplier')} onPayment={() => setModal('supplier-payment')}/> : active === 'Orders' || active === 'Wholesale Sales' ? <OrdersPage orders={orders} onCreate={addOrder} onDispatch={() => go('Warehouse Dispatch')} onDelete={async (row) => { setOrders((rows) => rows.filter((r) => r.id !== row.id)); if (row.dbId) { try { await fetch(`/api/admin/finance?orderId=${encodeURIComponent(row.dbId)}`, { method: 'DELETE' }) } catch {} } notify('Order deleted') }}/> : active === 'Warehouses' ? <WarehousePage products={products} onTransfer={() => setModal('transfer')}/> : active === 'Invoice Generator' ? <InvoicePage language={invoiceLanguage} setLanguage={setInvoiceLanguage} onPrint={() => window.print()}/> : active === 'Settings' ? <SettingsPage saved={settingsSaved} adminUsername={adminUsername} onUsernameChange={setAdminUsername} onNotify={notify} onSave={() => { setSettingsSaved(true); notify('Business settings saved') }} onReset={() => { localStorage.removeItem('voltix-demo-v1'); setProducts(productSeed); setOrders(ordersSeed); setCustomers(customerSeed); setSuppliers(suppliersSeed); notify('Demo data restored to defaults') }}/> : active === 'Dashboard' ? null : <OperationsPage active={active} products={products} finance={finance} dispatchStatus={dispatchStatus} setDispatchStatus={async (nextStatus) => { setDispatchStatus(nextStatus); const firstOrder = orders[0]; setOrders((rows) => rows.map((r, idx) => idx === 0 ? { ...r, status: nextStatus } : r)); if (firstOrder?.dbId) { try { await fetch('/api/admin/finance', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: firstOrder.dbId, status: nextStatus }) }) } catch {} } notify(`Dispatch & order status updated to ${nextStatus}`) }} onAction={() => active === 'Customer Payments' ? setModal('payment') : active === 'Purchases' ? setModal('purchase') : active === 'Expenses' ? setModal('expense') : active === 'Warehouse Dispatch' ? setModal('dispatch') : active === 'Stock Transfers' ? setModal('transfer') : active === 'Damaged / Expired' ? setModal('damage') : active === 'Suppliers' ? setModal('supplier') : active.includes('Payment') ? setModal('supplier-payment') : active === 'Salespersons' ? setModal('salesperson') : notify(`${active} report exported`)}/> }</div>
      </main>
      {modal && <Modal title={modalTitle(modal)} onClose={() => setModal('')}><ModalForm modal={modal} newName={newName} setNewName={setNewName} newBrand={newBrand} setNewBrand={setNewBrand} newStock={newStock} setNewStock={setNewStock} newPrice={newPrice} setNewPrice={setNewPrice} newCategory={newCategory} setNewCategory={setNewCategory} newImage={newImage} setNewImage={setNewImage} customerName={customerName} setCustomerName={setCustomerName} paymentAmount={paymentAmount} setPaymentAmount={setPaymentAmount} transferAmount={transferAmount} setTransferAmount={setTransferAmount} onProduct={addProduct} onCustomer={addCustomer} onPayment={addPayment} onRefreshFinance={loadFinance} onClose={() => setModal('')} onSuccess={(message) => { setModal(''); notify(message) }}/></Modal>}
      {toast && <div role="status" className="toast"><span className="toast-check"><Check size={14}/></span>{toast}<button aria-label="Dismiss notification" onClick={() => setToast('')}><X size={15}/></button></div>}
    </div>
  )
}

function Login({ username, setUsername, password, setPassword, onSubmit, error }: { username:string; setUsername:(s:string)=>void; password:string; setPassword:(s:string)=>void; onSubmit:(e:React.FormEvent)=>void; error:string }) {
  const [visible, setVisible] = useState(false)
  return <main className="login-screen"><section className="login-left"><div className="login-brand"><span className="login-mark"><Zap size={20} fill="currentColor"/></span><span>ISLAM ALI<small>TRADERS</small></span></div><div className="login-message"><span className="eyebrow light-eyebrow">DISTRIBUTION, IN CONTROL</span><h1>Powering the<br/><em>business</em> behind<br/>every battery.</h1><p>One clear view of your stock, sales, and operations. Built for the people who keep businesses moving.</p><div className="login-metrics"><div><strong>25+</strong><span>PRODUCT LINES</span></div><div><strong>03</strong><span>WAREHOUSE HUBS</span></div><div><strong>PKR</strong><span>BUILT FOR YOUR BUSINESS</span></div></div></div><div className="login-foot">© 2025 Islam Ali Traders <span>Smart distribution. Powerful business.</span></div></section><section className="login-right"><form className="login-form" onSubmit={onSubmit}><div className="login-form-icon"><ShieldCheck size={22}/></div><span className="eyebrow">ADMINISTRATOR PORTAL</span><h2>Welcome back</h2><p>Sign in to your wholesale workspace.</p>{error && <div className="form-error" role="alert">{error}</div>}<label>Username<input value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required/></label><label>Password<div className="password-field"><input value={password} onChange={e => setPassword(e.target.value)} type={visible ? 'text' : 'password'} autoComplete="current-password" required/><button type="button" onClick={() => setVisible(v => !v)}>{visible ? 'Hide' : 'Show'}</button></div></label><button className="primary-button login-submit" type="submit">Sign in to dashboard <ChevronRight size={17}/></button><div className="secure-note"><ShieldCheck size={14}/> Protected administrator session</div></form></section></main>
}

function Dashboard({ period, setPeriod, go, products, orders, customers, adminUsername, onCreateOrder, onNotify }: { period:string; setPeriod:(s:string)=>void; go:(s:string)=>void; products:Product[]; orders:Row[]; customers:Row[]; adminUsername:string; onCreateOrder:()=>void; onNotify:(s:string)=>void }) {
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Karachi' }).format(new Date()).toUpperCase()
  const totalStock = products.reduce((a,p) => a + p.stock, 0)
  const lowStock = products.filter(p => p.stock <= 10).length
  const kpis = [
    { label:'Gross revenue', value:'PKR 8.42M', change:'+12.8%', up:true, icon:CircleDollarSign, note:'vs. previous period' },
    { label:'Wholesale orders', value:'284', change:'+8.2%', up:true, icon:ShoppingBag, note:'vs. previous period' },
    { label:'Gross profit', value:'PKR 1.26M', change:'+6.4%', up:true, icon:ChartNoAxesCombined, note:'15.0% margin' },
    { label:'Customer receivables', value:'PKR 570K', change:'4 overdue', up:false, icon:CreditCard, note:'from 18 accounts' },
  ]
  const activities = [
    { title:'Order #8412 confirmed', subtitle:'Al-Hassan Auto Parts · 12 items', time:'10:42 AM', amount:'+ PKR 284,600', color:'emerald' },
    { title:'Payment collected', subtitle:'Raza Battery House · Bank transfer', time:'10:18 AM', amount:'+ PKR 86,000', color:'blue' },
    { title:'Purchase received', subtitle:'Exide Pakistan · 45 units', time:'09:52 AM', amount:'PKR 642,000', color:'gold' },
    { title:'Dispatch in transit', subtitle:'United Electric Store · #DSP-0241', time:'09:24 AM', amount:'On the way', color:'slate' },
  ]
  return <>
    <div className="page-heading"><div><span className="eyebrow">{today} <span className="heading-dot">·</span> LAHORE, PK</span><h1>Good morning, {adminUsername}</h1><p>Here&apos;s what&apos;s happening across your business today.</p></div><div className="heading-actions"><button className="secondary-button" onClick={() => onNotify('Your business report is ready to print')}><Download size={16}/> Export report</button><button className="primary-button" onClick={onCreateOrder}><Plus size={17}/> Create wholesale order</button></div></div>
    <div className="demo-strip"><span className="demo-chip"><span/>DEMO DATA</span><span>Sample figures for Voltix Wholesale · Your updates are saved in this browser.</span><button onClick={() => onNotify('Demo workspace is ready to explore')}>About demo <ChevronRight size={13}/></button></div>
    <section className="kpi-grid">{kpis.map(({label,value,change,up,icon:Icon,note}) => <article className="kpi-card" key={label}><div className="kpi-top"><span>{label}</span><span className="kpi-icon"><Icon size={17}/></span></div><div className="kpi-value">{value}</div><div className="kpi-bottom"><span className={up ? 'trend-up' : 'trend-neutral'}>{up ? <ArrowUpRight size={14}/> : <Activity size={13}/>} {change}</span><span>{note}</span></div></article>)}</section>
    <section className="analytics-grid"><article className="panel sales-panel"><div className="panel-heading"><div><div className="panel-title">Sales performance</div><div className="panel-subtitle">Revenue across all channels</div></div><div className="panel-actions"><select value={period} onChange={e => setPeriod(e.target.value)} aria-label="Sales date range"><option>Last 30 days</option><option>Last 7 days</option><option>This month</option><option>This year</option></select><button aria-label="More sales options" className="subtle-icon" onClick={() => onNotify('Sales chart options')}><MoreHorizontal size={19}/></button></div></div><div className="chart-summary"><strong>PKR 2,841,300</strong><span className="trend-up"><ArrowUpRight size={14}/> 12.8%</span><span>vs. previous period</span></div><div className="chart"><div className="chart-y-labels"><span>400k</span><span>300k</span><span>200k</span><span>100k</span><span>0</span></div><div className="chart-area"><div className="chart-grid-lines"><i/><i/><i/><i/><i/></div><svg className="line-chart" viewBox="0 0 700 180" preserveAspectRatio="none" role="img" aria-label="Daily sales trend is generally increasing"><defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity=".16"/><stop offset="100%" stopColor="#10b981" stopOpacity="0"/></linearGradient></defs><path d="M0 137 C30 134 32 112 58 121 S92 141 116 112 S151 100 174 105 S205 120 230 88 S261 101 284 78 S320 88 342 70 S375 78 399 61 S431 78 456 51 S485 64 512 44 S545 71 570 39 S604 55 628 27 S664 43 700 12 L700 180 L0 180Z" fill="url(#salesFill)"/><path d="M0 137 C30 134 32 112 58 121 S92 141 116 112 S151 100 174 105 S205 120 230 88 S261 101 284 78 S320 88 342 70 S375 78 399 61 S431 78 456 51 S485 64 512 44 S545 71 570 39 S604 55 628 27 S664 43 700 12" fill="none" stroke="#0c9b6b" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round"/><circle cx="628" cy="27" r="5" fill="#fff" stroke="#0c9b6b" strokeWidth="3" vectorEffect="non-scaling-stroke"/></svg><div className="chart-x-labels"><span>May 19</span><span>May 24</span><span>May 29</span><span>Jun 03</span><span>Jun 08</span><span>Jun 13</span><span>Jun 17</span></div></div></div><div className="chart-legend"><span><i className="legend-dot sales-dot"/>This period</span><span><i className="legend-dot prev-dot"/>Previous period</span><button onClick={() => go('Sales Reports')}>View sales report <ChevronRight size={14}/></button></div></article>
    <article className="panel stock-panel"><div className="panel-heading"><div><div className="panel-title">Inventory health</div><div className="panel-subtitle">Across 3 warehouse locations</div></div><button className="text-link" onClick={() => go('Products')}>View inventory <ChevronRight size={14}/></button></div><div className="stock-hero"><div className="stock-ring"><div><strong>{pkr(totalStock)}</strong><span>UNITS ON HAND</span></div></div><div className="stock-legend"><div><i className="legend-dot sales-dot"/><span>Healthy stock</span><strong>{pkr(totalStock - 15)}</strong></div><div><i className="legend-dot gold-dot"/><span>Low stock</span><strong>{lowStock}</strong></div><div><i className="legend-dot red-dot"/><span>Out of stock</span><strong>{products.filter(p => p.stock === 0).length}</strong></div></div></div><div className="stock-alert"><div className="alert-symbol"><Activity size={15}/></div><div><strong>{lowStock} products need attention</strong><span>Review low-stock items before your next dispatch.</span></div><button aria-label="View low stock" onClick={() => { go('Products'); }}> <ChevronRight size={16}/></button></div></article></section>
    <section className="lower-grid"><article className="panel orders-panel"><div className="panel-heading"><div><div className="panel-title">Recent wholesale orders</div><div className="panel-subtitle">Your latest order activity</div></div><button className="text-link" onClick={() => go('Orders')}>All orders <ChevronRight size={14}/></button></div><div className="table-scroll"><table className="data-table"><thead><tr><th>ORDER & CUSTOMER</th><th>ORDER VALUE</th><th>STATUS</th><th>DATE</th><th/></tr></thead><tbody>{orders.slice(0,4).map(order => <tr key={order.id}><td><div className="customer-cell"><div className="customer-initials">{order.initials}</div><div><strong>#{order.id} · {order.name}</strong><span>{order.sub}</span></div></div></td><td className="amount-cell">{order.amount}</td><td><StatusBadge status={order.status}/></td><td className="date-cell">{order.date}</td><td><button className="row-more" aria-label={`More actions for order ${order.id}`} onClick={() => go('Orders')}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div></article><article className="panel activity-panel"><div className="panel-heading"><div><div className="panel-title">Business activity</div><div className="panel-subtitle">Today across your business</div></div><button className="subtle-icon" aria-label="Activity options" onClick={() => onNotify('Showing today’s activity')}><MoreHorizontal size={19}/></button></div><div className="activity-list">{activities.map(item => <div className="activity-row" key={item.title}><div className={`activity-icon activity-${item.color}`}>{item.color === 'emerald' ? <ShoppingBag size={15}/> : item.color === 'blue' ? <ArrowDownLeft size={15}/> : item.color === 'gold' ? <Package size={15}/> : <Truck size={15}/>}</div><div className="activity-copy"><strong>{item.title}</strong><span>{item.subtitle}</span></div><div className="activity-data"><strong>{item.amount}</strong><span>{item.time}</span></div></div>)}</div><button className="activity-footer" onClick={() => go('Business Reports')}>View activity log <ChevronRight size={14}/></button></article></section>
    <section className="bottom-quick"><div><span className="quick-icon"><Gauge size={16}/></span><div><strong>Business at a glance</strong><span>Live summary across your operations</span></div></div><button onClick={() => go('Financial Reports')}>Open business overview <ChevronRight size={15}/></button><div className="quick-stat"><span>On-time dispatch</span><strong>96.4%</strong></div><div className="quick-stat"><span>Active accounts</span><strong>{customers.length + 126}</strong></div><div className="quick-stat"><span>Warehouse stock value</span><strong>PKR 12.8M</strong></div></section>
    <footer className="page-footer"><span>© 2025 Islam Ali Traders <span>·</span> Smart distribution. Powerful business.</span><span><BadgeCheck size={14}/> Admin workspace</span></footer>
  </>
}

function ProductsPage({ products, query, setQuery, filter, setFilter, onAdd, onExport, onDelete, onStock }: { products:Product[]; query:string; setQuery:(s:string)=>void; filter:string; setFilter:(s:string)=>void; onAdd:()=>void; onExport:()=>void; onDelete:(id:number)=>void; onStock:(id:number,delta:number)=>void }) {
  return <><PageHeader eyebrow="INVENTORY MANAGEMENT" title="Products" description="Keep every battery line, stock level, and wholesale price in one clear view." action="Add product" onAction={onAdd}/><div className="stat-strip"><div><span>Active products</span><strong>{products.length}<small>SKUs</small></strong></div><div><span>Stock on hand</span><strong>{pkr(products.reduce((a,p)=>a+p.stock,0))}<small>UNITS</small></strong></div><div><span>Inventory value</span><strong>PKR {pkr(products.reduce((a,p)=>a+p.stock*p.cost,0))}</strong></div><div><span>Low stock alerts</span><strong className="danger-number">{products.filter(p=>p.stock<=10).length}<small>PRODUCTS</small></strong></div></div><section className="panel table-panel"><div className="table-toolbar"><div className="search-field"><Search size={16}/><input placeholder="Search products, brands, models..." value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search products"/><kbd>⌘ K</kbd></div><div className="toolbar-actions"><select value={filter} onChange={e=>setFilter(e.target.value)} aria-label="Filter products"><option>All products</option><option>Low stock</option><option>Out of stock</option><option>Car battery</option><option>Tubular</option><option>Solar</option><option>Bike battery</option></select><button className="secondary-button small-button" onClick={onExport}><Download size={15}/> Export</button><button className="secondary-button small-button filter-button" onClick={() => setFilter(filter === 'All products' ? 'Low stock' : 'All products')}><Filter size={15}/> Filter</button></div></div><div className="table-scroll"><table className="data-table product-table"><thead><tr><th>PRODUCT</th><th>BRAND / MODEL</th><th>CATEGORY</th><th>CAPACITY</th><th>WHOLESALE</th><th>STOCK</th><th>WAREHOUSE</th><th>STATUS</th><th/></tr></thead><tbody>{products.map(product=><tr key={product.id}><td><div className="product-name-cell"><div className="battery-thumb"><Battery size={18}/></div><strong>{product.name}</strong></div></td><td><div className="brand-model"><strong>{product.brand}</strong><span>{product.model}</span></div></td><td>{product.category}</td><td>{product.capacity}</td><td className="amount-cell">PKR {pkr(product.price)}</td><td><div className="stock-cell"><strong>{product.stock}</strong><button title="Add 1 unit" aria-label={`Add stock to ${product.name}`} onClick={()=>onStock(product.id,1)}><Plus size={12}/></button><button title="Remove 1 unit" aria-label={`Remove stock from ${product.name}`} onClick={()=>onStock(product.id,-1)} disabled={product.stock===0}>−</button></div></td><td>{product.warehouse}</td><td><StatusBadge status={product.stock===0?'Out of stock':product.stock<=10?'Low stock':'In stock'}/></td><td><button className="row-more" title={`Delete ${product.name}`} aria-label={`Delete ${product.name}`} onClick={()=>onDelete(product.id)}><Trash2 size={16}/></button></td></tr>)}</tbody></table>{products.length===0&&<div className="empty-state"><Package size={24}/><strong>No products match that search</strong><span>Try another name, brand, or filter.</span></div>}</div><div className="table-pagination"><span>Showing <strong>{products.length}</strong> of <strong>{products.length}</strong> products</span><div><button aria-label="Previous page" disabled><ChevronLeft size={16}/></button><button className="page-selected">1</button><button aria-label="Next page" disabled><ChevronRight size={16}/></button></div></div></section><div className="page-footer"><span>Prices shown in Pakistani Rupees (PKR)</span><span><BadgeCheck size={14}/> Inventory sync up to date</span></div></>
}

function EntityPage({ title, eyebrow, description, rows, search, setSearch, action, onAction, onPayment }: { title:string; eyebrow:string; description:string; rows:Row[]; search:string; setSearch:(s:string)=>void; action:string; onAction:()=>void; onPayment:()=>void }) {
  const filtered = rows.filter(r=>`${r.name} ${r.sub}`.toLowerCase().includes(search.toLowerCase()))
  return <><PageHeader eyebrow={eyebrow} title={title} description={description} action={action} onAction={onAction}/><div className="stat-strip"><div><span>Active accounts</span><strong>{rows.length + (title.startsWith('Customer') ? 128 : 32)}<small>ACCOUNTS</small></strong></div><div><span>Outstanding balance</span><strong>PKR {title.startsWith('Customer')?'570,400':'706,500'}</strong></div><div><span>Payments collected</span><strong>PKR {title.startsWith('Customer')?'1,284,000':'2,410,600'}</strong></div><div><span>Needs attention</span><strong className="danger-number">{title.startsWith('Customer')?'4':'2'}<small>ACCOUNTS</small></strong></div></div><section className="panel table-panel"><div className="table-toolbar"><div className="search-field"><Search size={16}/><input placeholder={`Search ${title.toLowerCase()}...`} value={search} onChange={e=>setSearch(e.target.value)} aria-label={`Search ${title}`}/></div><div className="toolbar-actions"><button className="secondary-button small-button" onClick={onPayment}><CreditCard size={15}/>{title.startsWith('Customer')?'Record collection':'Record payment'}</button><button className="secondary-button small-button" onClick={()=>window.print()}><Download size={15}/> Export</button></div></div><div className="table-scroll"><table className="data-table"><thead><tr><th>ACCOUNT</th><th>OUTSTANDING</th><th>ACCOUNT STATUS</th><th>LAST ACTIVITY</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(row=><tr key={row.id}><td><div className="customer-cell"><div className="customer-initials">{row.initials}</div><div><strong>{row.name}</strong><span>{row.sub}</span></div></div></td><td className="amount-cell">{row.amount}</td><td><StatusBadge status={row.status}/></td><td className="date-cell">{row.date}</td><td><button className="row-action" onClick={onPayment}>View ledger <ChevronRight size={13}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state"><Search size={22}/><strong>No matching accounts</strong><span>Try a different search term.</span></div>}</div><div className="table-pagination"><span>Showing <strong>{filtered.length}</strong> accounts</span><div><button disabled><ChevronLeft size={16}/></button><button className="page-selected">1</button><button disabled><ChevronRight size={16}/></button></div></div></section><div className="page-footer"><span>Account balances shown in Pakistani Rupees</span><span><BadgeCheck size={14}/> Updated just now</span></div></>
}

function OrdersPage({ orders, onCreate, onDispatch, onDelete }: { orders:Row[]; onCreate:()=>void; onDispatch:()=>void; onDelete:(row:Row)=>void }) {
  return <><PageHeader eyebrow="WHOLESALE OPERATIONS" title="Wholesale orders" description="Bulk sales, negotiated pricing, and delivery status from quote to customer." action="Create wholesale order" onAction={onCreate}/><div className="stat-strip"><div><span>Orders this month</span><strong>284<small>ORDERS</small></strong></div><div><span>Order value</span><strong>PKR 8.42M</strong></div><div><span>Awaiting dispatch</span><strong>18<small>ORDERS</small></strong></div><div><span>On-time delivery</span><strong>96.4<small>%</small></strong></div></div><section className="panel table-panel"><div className="table-toolbar"><div className="search-field"><Search size={16}/><input placeholder="Search order or customer..." aria-label="Search orders" onChange={e=>{const rows=document.querySelectorAll('[data-order-row]');rows.forEach(row=>row.classList.toggle('hidden-row',!row.textContent?.toLowerCase().includes(e.target.value.toLowerCase())))}}/></div><div className="toolbar-actions"><select aria-label="Filter orders"><option>All orders</option><option>Confirmed</option><option>Processing</option><option>In transit</option><option>Delivered</option></select><button className="secondary-button small-button" onClick={()=>window.print()}><Download size={15}/> Export</button></div></div><div className="table-scroll"><table className="data-table"><thead><tr><th>ORDER & CUSTOMER</th><th>ORDER VALUE</th><th>PAYMENT</th><th>STATUS</th><th>DATE</th><th/></tr></thead><tbody>{orders.map(order=><tr key={order.id} data-order-row style={order.status.toLowerCase()==='delivered'?{textDecoration:'line-through',opacity:0.6}:undefined}><td><div className="customer-cell"><div className="customer-initials">{order.initials}</div><div><strong>#{order.id} · {order.name}</strong><span>{order.sub}</span></div></div></td><td className="amount-cell">{order.amount}</td><td><StatusBadge status={order.id%2?'Partial payment':'Credit'}/></td><td><StatusBadge status={order.status}/></td><td className="date-cell">{order.date}</td><td><div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><button className="row-more" title={`Delete order ${order.id}`} aria-label={`Delete order ${order.id}`} onClick={()=>onDelete(order)}><Trash2 size={16}/></button><button className="row-more" aria-label={`Open order ${order.id}`} onClick={onDispatch}><MoreHorizontal size={18}/></button></div></td></tr>)}</tbody></table></div><div className="table-pagination"><span>Showing <strong>{orders.length}</strong> of <strong>284</strong> orders</span><div><button disabled><ChevronLeft size={16}/></button><button className="page-selected">1</button><button onClick={()=>{}}>2</button><button>3</button><button aria-label="Next page"><ChevronRight size={16}/></button></div></div></section></>
}

function WarehousePage({ products, onTransfer }: { products:Product[]; onTransfer:()=>void }) {
  const locations=['Central Depot','Lahore Warehouse','Karachi Hub']
  return <><PageHeader eyebrow="INVENTORY MANAGEMENT" title="Warehouse network" description="Track stock levels and valuation across every distribution hub." action="Transfer stock" onAction={onTransfer}/><div className="warehouse-grid">{locations.map((location,i)=>{const stock=products.filter(p=>p.warehouse===location);const units=stock.reduce((a,p)=>a+p.stock,0);return <article className="warehouse-card" key={location}><div className="warehouse-card-top"><span className="warehouse-icon"><Warehouse size={19}/></span><button aria-label={`Options for ${location}`}><MoreHorizontal size={19}/></button></div><span className="eyebrow">{['HEADQUARTERS','REGIONAL HUB','DISTRIBUTION CENTER'][i]}</span><h3>{location}</h3><p>{['18-A Industrial Area, Lahore','22 Shahrah-e-Faisal, Lahore','Plot 14, Korangi Creek, Karachi'][i]}</p><div className="warehouse-stats"><div><span>PRODUCT LINES</span><strong>{stock.length + [22,14,9][i]}</strong></div><div><span>UNITS ON HAND</span><strong>{pkr(units + [820,430,296][i])}</strong></div><div><span>STOCK VALUE</span><strong>PKR {pkr(stock.reduce((a,p)=>a+p.stock*p.cost,0)+[4210000,2830000,1940000][i])}</strong></div></div><div className="warehouse-card-bottom"><span><span className="online-dot"/>Manager {['Bilal Ahmed','Sana Khalid','Usman Ali'][i]}</span><button onClick={()=>onTransfer()}>Manage stock <ChevronRight size={14}/></button></div></article>})}</div><section className="panel warehouse-inventory"><div className="panel-heading"><div><div className="panel-title">Warehouse stock overview</div><div className="panel-subtitle">Selected product availability by location</div></div><button className="text-link">All products <ChevronRight size={14}/></button></div><div className="table-scroll"><table className="data-table"><thead><tr><th>PRODUCT</th><th>CENTRAL DEPOT</th><th>LAHORE WAREHOUSE</th><th>KARACHI HUB</th><th>TOTAL</th></tr></thead><tbody>{products.slice(0,5).map(p=><tr key={p.id}><td><div className="product-name-cell"><div className="battery-thumb"><Battery size={18}/></div><strong>{p.name}</strong></div></td><td>{p.warehouse==='Central Depot'?p.stock:Math.round(p.stock*.3)}</td><td>{p.warehouse==='Lahore Warehouse'?p.stock:Math.round(p.stock*.4)}</td><td>{p.warehouse==='Karachi Hub'?p.stock:Math.round(p.stock*.3)}</td><td className="amount-cell">{p.stock}</td></tr>)}</tbody></table></div></section></>
}

function OperationsPage({ active, products, finance, dispatchStatus, setDispatchStatus, onAction }: { active:string; products:Product[]; finance:FinanceData|null; dispatchStatus:string; setDispatchStatus:(s:string)=>void; onAction:()=>void }) {
  const reports = ['Business Reports','Sales Reports','Inventory Reports','Financial Reports','Profit & Loss']
  const actionLabel:Record<string,string> = {'Warehouse Dispatch':'Create dispatch','Purchases':'Record a purchase','Stock Transfers':'Transfer stock','Damaged / Expired':'Record damaged stock','Customer Payments':'Record collection','Supplier Payments':'Record supplier payment','Expenses':'Add expense','Cash Management':'Record transaction','Bank Management':'Record transaction','Salespersons':'Add salesperson','Categories':'Add category'}
  const isReport=reports.includes(active)
  const realExpenses = finance?.expenses ?? []
  const dailyBreakdown = finance?.dailyBreakdown ?? []
  const rows = active==='Warehouse Dispatch' ? [ ['DSP-0241','United Electric Store','18 batteries · Driver: Asif Mahmood','In transit','10:30 AM'],['DSP-0240','Raza Battery House','6 batteries · Driver: Imran Shah','Delivered','Yesterday'],['DSP-0239','Al-Hassan Auto Parts','12 batteries · Driver: Bilal Khan','Ready to dispatch','Yesterday'],['DSP-0238','City Motors & Traders','9 batteries · Driver: Usman Ali','Preparing','11 Jun'] ] : active==='Purchases' ? [['PUR-0318','Exide Pakistan Ltd.','45 units · INV-EX-1092','Partially paid','Today, 09:52 AM'],['PUR-0317','Phoenix Batteries','28 units · INV-PH-8041','Paid','Yesterday'],['PUR-0316','Atlas Battery Limited','18 units · INV-AT-3390','Unpaid','11 Jun'],['PUR-0315','Osaka Battery','62 units · INV-OS-2187','Paid','09 Jun']] : active==='Expenses' ? realExpenses.map(e => [e.id.slice(0, 8).toUpperCase(), e.title, `${e.category}${e.notes ? ` · ${e.notes}` : ''}`, 'Paid', new Date(e.expenseDate).toLocaleDateString('en-PK', { timeZone: 'Asia/Karachi' }), String(e.amountPkr)]) : active==='Profit & Loss' ? dailyBreakdown.map(d => [d.date, `Orders: ${d.ordersCount}`, `Sales: PKR ${pkr(d.salesPkr)} · Expenses: PKR ${pkr(d.expensesPkr)}`, d.netProfitPkr >= 0 ? 'Profit' : 'Loss', d.date, String(d.netProfitPkr)]) : active==='Stock Transfers' ? [['TRF-0084','Central Depot → Lahore','Phoenix TX-2000 · 8 units','Completed','Today'],['TRF-0083','Karachi Hub → Central Depot','Exide N-70Z · 12 units','In transit','Yesterday'],['TRF-0082','Central Depot → Karachi','Voltmax Gold 45Ah · 6 units','Completed','11 Jun']] : active==='Damaged / Expired' ? [['DMG-0038','Volta V-110','2 units · Physical damage','Under review','Today'],['DMG-0037','AGS GX-165','1 unit · Dead battery','Written off','Yesterday'],['DMG-0036','Osaka MF-100','1 unit · Warranty return','Returned to supplier','10 Jun']] : active==='Customer Payments' ? [['REC-1062','Al-Hassan Auto Parts','Invoice #8412 · PKR 84,600','Bank transfer','Today, 10:18 AM'],['REC-1061','United Electric Store','Invoice #8399 · PKR 120,000','Cash','Yesterday'],['REC-1060','Raza Battery House','Invoice #8394 · PKR 42,900','JazzCash','Yesterday']] : [['TXN-0241','Business transaction','Financial activity · Demo record','Completed','Today'],['TXN-0240','Operating account','Monthly transaction · Demo record','Completed','Yesterday'],['TXN-0239','Wholesale operation','Financial activity · Demo record','Completed','11 Jun']]
  const title = active==='Warehouse Dispatch'?'Warehouse dispatch':active==='Damaged / Expired'?'Damaged & expired stock':active
  return <><PageHeader eyebrow={isReport?'ANALYTICS & REPORTS':'BUSINESS OPERATIONS'} title={title} description={isReport?`A clear financial and operational picture of ${active.toLowerCase()} across your business.`:`Manage ${active.toLowerCase()} and keep your wholesale operations moving.`} action={actionLabel[active]??(isReport?'Export report':'Add record')} onAction={onAction}/><div className="stat-strip"><div><span>{active==='Warehouse Dispatch'?'Open dispatches':'Records this month'}</span><strong>{active==='Warehouse Dispatch'?'18':'126'}<small>{active==='Warehouse Dispatch'?'DISPATCHES':'RECORDS'}</small></strong></div><div><span>{active==='Expenses'?'Expenses this month':'Total value'}</span><strong>PKR {active==='Expenses'?'384,200':'1.84M'}</strong></div><div><span>{active==='Purchases'?'Supplier payables':'Completed this month'}</span><strong>{active==='Purchases'?'PKR 706,500':'112'}<small>{active==='Purchases'?'DUE':'RECORDS'}</small></strong></div><div><span>Needs attention</span><strong className="danger-number">{active==='Warehouse Dispatch'?'3':'4'}<small>ITEMS</small></strong></div></div>{active==='Warehouse Dispatch'&&<div className="dispatch-statusbar"><div><span className="dispatch-pulse"/><div><strong>Dispatch status board</strong><span>Update the active dispatch stage</span></div></div><select value={dispatchStatus} onChange={e=>setDispatchStatus(e.target.value)} aria-label="Update dispatch status"><option>Pending</option><option>Preparing</option><option>Ready to dispatch</option><option>Dispatched</option><option>In transit</option><option>Delivered</option><option>Cancelled</option></select><span className="dispatch-current"><StatusBadge status={dispatchStatus}/></span></div>}{active==='Inventory Reports'&&<div className="report-cards">{['Stock valuation','Low stock products','Fast moving SKUs'].map((n,i)=><article className="report-card" key={n}><span>{n}</span><strong>{i===0?'PKR 12.8M':i===1?products.filter(p=>p.stock<=10).length:'16'}</strong><span>{i===0?'At current purchase cost':i===1?'Below minimum level':'This month'}</span></article>)}</div>}{active==='Profit & Loss'&&<div className="pl-highlight"><div><span>TODAY&apos;S NET PROFIT / LOSS ({finance?.today.date ?? 'TODAY'})</span><strong>PKR {pkr(finance?.today.netProfitPkr ?? 0)}</strong><small><ArrowUpRight size={14}/> {finance?.today.ordersCount ?? 0} orders today · Real-time from database</small></div><div className="pl-formula"><span>Today&apos;s sales <strong>PKR {pkr(finance?.today.salesPkr ?? 0)}</strong></span><span>Today&apos;s expenses <strong>− PKR {pkr(finance?.today.expensesPkr ?? 0)}</strong></span><span>30-day net total <strong>PKR {pkr(finance?.totalNetProfitPkr ?? 0)}</strong></span><i/></div></div>}<section className="panel table-panel"><div className="panel-heading report-heading"><div><div className="panel-title">{active} overview</div><div className="panel-subtitle">Recently updated · Sample demo records</div></div><select className="period-select" defaultValue="This month" aria-label="Report time period"><option>Today</option><option>This week</option><option>This month</option><option>This year</option></select></div><div className="table-scroll"><table className="data-table"><thead><tr><th>REFERENCE & ACCOUNT</th><th>DETAILS</th><th>VALUE</th><th>STATUS</th><th>DATE</th><th/></tr></thead><tbody>{rows.map((row,i)=><tr key={row[0]}><td><div className="customer-cell"><div className="row-reference">{row[0].slice(0,3)}</div><div><strong>{row[0]} · {row[1]}</strong><span>{row[2]}</span></div></div></td><td>{row[2].split('·')[0]}</td><td className="amount-cell">PKR {row[5] ? pkr(Number(row[5])) : ['284,600','86,000','642,000','128,900'][i%4]}</td><td><StatusBadge status={row[3]}/></td><td className="date-cell">{row[4]}</td><td><button className="row-more" aria-label={`View ${row[0]}`} onClick={onAction}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div><div className="table-pagination"><span>Showing <strong>{rows.length}</strong> records of <strong>126</strong></span><div><button disabled><ChevronLeft size={16}/></button><button className="page-selected">1</button><button>2</button><button>3</button><button><ChevronRight size={16}/></button></div></div></section><div className="page-footer"><span>All figures shown in Pakistani Rupees (PKR)</span><span><BadgeCheck size={14}/> Data updated just now</span></div></>
}

function InvoicePage({ language, setLanguage, onPrint }: { language:string; setLanguage:(s:string)=>void; onPrint:()=>void }) {
  const urdu=language==='Urdu'
  return <><PageHeader eyebrow="DOCUMENTS & BILLING" title="Invoice generator" description="Prepare a clear, professional invoice in English or Urdu for any wholesale order." action="Print invoice" onAction={onPrint}/><div className="invoice-controls"><div><span className="eyebrow">INVOICE LANGUAGE</span><div className="segmented"><button className={!urdu?'selected':''} onClick={()=>setLanguage('English')}>English</button><button className={urdu?'selected':''} onClick={()=>setLanguage('Urdu')}>اردو · Urdu</button></div></div><button className="secondary-button" onClick={onPrint}><Download size={15}/> Print / save as PDF</button></div><article className={`invoice-sheet ${urdu?'invoice-rtl':''}`} dir={urdu?'rtl':'ltr'}><div className="invoice-top"><div><div className="invoice-brand"><span><Zap size={17} fill="currentColor"/></span>VOLTIX <small>WHOLESALE</small></div><p>Smart distribution. Powerful business.</p></div><div className="invoice-label"><span>{urdu?'انوائس':'WHOLESALE INVOICE'}</span><strong>#INV-2025-0842</strong><small>17 June 2025</small></div></div><div className="invoice-business"><div><span>{urdu?'فروخت کنندہ':'FROM'}</span><strong>Voltix Wholesale</strong><p>18-A Industrial Area, Lahore, Pakistan<br/>+92 300 123 4567 · accounts@voltix.pk</p></div><div><span>{urdu?'بل برائے':'BILL TO'}</span><strong>Al-Hassan Auto Parts</strong><p>Attn: Hassan Mahmood<br/>Gulberg III, Lahore · +92 321 456 7890</p></div></div><table className="invoice-items"><thead><tr><th>{urdu?'مصنوعات':'PRODUCT'}</th><th>{urdu?'مقدار':'QTY'}</th><th>{urdu?'فی یونٹ':'UNIT PRICE'}</th><th>{urdu?'رقم':'AMOUNT'}</th></tr></thead><tbody><tr><td><strong>Phoenix TX-2000 Tubular</strong><small>200 Ah · Model TX-2000</small></td><td>4</td><td>PKR 44,200</td><td>PKR 176,800</td></tr><tr><td><strong>Voltmax Gold 45Ah</strong><small>45 Ah · Model VM-45G</small></td><td>6</td><td>PKR 16,800</td><td>PKR 100,800</td></tr><tr><td><strong>AGS GX-165 Solar</strong><small>165 Ah · Model GX-165</small></td><td>2</td><td>PKR 37,800</td><td>PKR 75,600</td></tr></tbody></table><div className="invoice-bottom"><div className="invoice-note"><span>{urdu?'نوٹس':'PAYMENT NOTES'}</span><p>Payment due within 14 days.<br/>Thank you for your continued partnership.</p></div><div className="invoice-totals"><div><span>Subtotal</span><strong>PKR 353,200</strong></div><div><span>Wholesale discount</span><strong>− PKR 8,600</strong></div><div><span>Tax</span><strong>PKR 0</strong></div><div className="invoice-total"><span>{urdu?'کل رقم':'TOTAL DUE'}</span><strong>PKR 344,600</strong></div><div className="invoice-paid"><span>Amount paid</span><strong>PKR 200,000</strong></div><div className="invoice-balance"><span>Remaining balance</span><strong>PKR 144,600</strong></div></div></div><div className="invoice-footer">Voltix Wholesale · PKR · Invoice #INV-2025-0842 <span>Payment terms: Net 14 days</span></div></article></>
}

function SettingsPage({ saved, adminUsername, onUsernameChange, onNotify, onSave, onReset }: { saved:boolean; adminUsername:string; onUsernameChange:(u:string)=>void; onNotify:(s:string)=>void; onSave:()=>void; onReset:()=>void }) {
  const [name,setName]=useState('Islam Ali Traders')
  const [phone,setPhone]=useState('+92 311 9538961')
  const [email,setEmail]=useState('aliislam023@gmail.com')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newUsername, setNewUsername] = useState(adminUsername)
  const [newPassword, setNewPassword] = useState('')
  const [credError, setCredError] = useState('')
  const [credSaving, setCredSaving] = useState(false)

  const updateCredentials = async (e: React.FormEvent) => {
    e.preventDefault()
    setCredError('')
    setCredSaving(true)
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newUsername, newPassword }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setCredError(data.error || 'Could not update credentials.')
        return
      }
      onUsernameChange(data.username || newUsername.trim())
      setCurrentPassword('')
      setNewPassword('')
      onNotify('Admin username and password updated')
    } catch {
      setCredError('Unable to update credentials right now.')
    } finally {
      setCredSaving(false)
    }
  }

  return <><PageHeader eyebrow="WORKSPACE PREFERENCES" title="Settings" description="Configure your business profile, invoice preferences, and stock alerts." action={saved?'Changes saved':'Save changes'} onAction={onSave}/><div className="settings-layout"><nav className="settings-nav"><button className="settings-nav-active"><Building2 size={16}/> Business profile</button><button onClick={()=>document.getElementById('account-security')?.scrollIntoView({behavior:'smooth'})}><ShieldCheck size={16}/> Admin account</button><button onClick={()=>document.getElementById('invoice-settings')?.scrollIntoView({behavior:'smooth'})}><FileText size={16}/> Invoice preferences</button><button onClick={()=>document.getElementById('stock-settings')?.scrollIntoView({behavior:'smooth'})}><Battery size={16}/> Inventory alerts</button><button onClick={()=>document.getElementById('data-settings')?.scrollIntoView({behavior:'smooth'})}><Settings size={16}/> Data & security</button></nav><div className="settings-content"><section className="panel settings-panel" id="account-security"><div className="settings-panel-heading"><div><h2>Admin account</h2><p>Change your admin username or password anytime.</p></div><span className="settings-status">PROTECTED</span></div><form onSubmit={updateCredentials} style={{ display: 'grid', gap: '0.9rem' }}>{credError && <div className="form-error" role="alert">{credError}</div>}<div className="settings-two-col"><label>New username<input value={newUsername} onChange={e=>setNewUsername(e.target.value)} required minLength={3}/></label><label>Current password<input type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} required/></label></div><label>New password (leave blank to keep current)<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} placeholder="Minimum 6 characters"/></label><div><button type="submit" className="primary-button small-button" disabled={credSaving}>{credSaving ? 'Updating...' : 'Update username & password'}</button></div></form></section><section className="panel settings-panel"><div className="settings-panel-heading"><div><h2>Business profile</h2><p>Information displayed on invoices and account statements.</p></div><div className="business-logo">VW</div></div><label>Business name<input value={name} onChange={e=>setName(e.target.value)}/></label><div className="settings-two-col"><label>Phone number<input value={phone} onChange={e=>setPhone(e.target.value)}/></label><label>Email address<input value={email} onChange={e=>setEmail(e.target.value)}/></label></div><label>Business address<input defaultValue="18-A Industrial Area, Lahore, Pakistan"/></label><div className="settings-two-col"><label>Currency<select defaultValue="PKR"><option>PKR · Pakistani Rupee</option></select></label><label>Default invoice language<select defaultValue="English"><option>English</option><option>Urdu</option></select></label></div><label id="invoice-settings">Invoice footer<input defaultValue="Thank you for your continued partnership."/></label></section><section className="panel settings-panel" id="stock-settings"><div className="settings-panel-heading"><div><h2>Inventory alerts</h2><p>Get notified before you run short on essential lines.</p></div><span className="settings-status">ENABLED</span></div><div className="settings-two-col"><label>Default minimum stock level<input type="number" defaultValue="10"/></label><label>Customer default credit limit<input defaultValue="PKR 250,000"/></label></div></section><section className="panel settings-panel" id="data-settings"><div className="settings-panel-heading"><div><h2>Demo workspace data</h2><p>Demo records are saved in this browser only.</p></div><span className="demo-chip"><span/>DEMO</span></div><div className="data-reset-row"><div><strong>Restore original demo data</strong><span>Remove your demo changes and reload the original sample records.</span></div><button className="secondary-button" onClick={onReset}>Restore data</button></div></section><div className="settings-mobile-save"><button className="primary-button" onClick={onSave}>Save changes <Check size={15}/></button></div></div></div></>
}

function PageHeader({ eyebrow, title, description, action, onAction }: { eyebrow:string; title:string; description:string; action:string; onAction:()=>void }) {
  return <div className="page-heading module-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div><div className="heading-actions"><button className="secondary-button" onClick={()=>window.print()}><Download size={15}/> Export</button><button className="primary-button" onClick={onAction}><Plus size={17}/>{action}</button></div></div>
}
function StatusBadge({ status }: { status:string }) {
  let state='status-neutral';const key=status.toLowerCase();if(['in stock','delivered','paid','active','completed','confirmed','settled'].some(x=>key.includes(x)))state='status-good';if(['low stock','overdue','out of stock','cancelled','over limit','unpaid','under review'].some(x=>key.includes(x)))state='status-warning';if(['processing','in transit','preparing','partial','ready','dispatched','due'].some(x=>key.includes(x)))state='status-progress';return <span className={`status-badge ${state}`}><i/>{status}</span>
}
function modalTitle(modal:string) { return ({product:'Add a product',customer:'Add customer account',supplier:'Add supplier',payment:'Record customer payment','supplier-payment':'Record supplier payment',purchase:'Record a purchase',expense:'Add business expense',damage:'Record damaged stock',dispatch:'Create warehouse dispatch',transfer:'Transfer warehouse stock',salesperson:'Add salesperson'} as Record<string,string>)[modal] ?? 'Add a record' }
function Modal({ title, onClose, children }: { title:string; onClose:()=>void; children:React.ReactNode }) { return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><span className="eyebrow">ISLAM ALI TRADERS</span><h2 id="modal-title">{title}</h2></div><button aria-label="Close dialog" className="subtle-icon" onClick={onClose}><X size={19}/></button></div>{children}</section></div> }
function ModalForm({ modal, newName, setNewName, newBrand, setNewBrand, newStock, setNewStock, newPrice, setNewPrice, newCategory, setNewCategory, newImage, setNewImage, customerName, setCustomerName, paymentAmount, setPaymentAmount, transferAmount, setTransferAmount, onProduct, onCustomer, onPayment, onRefreshFinance, onClose, onSuccess }: { modal:string; newName:string; setNewName:(s:string)=>void; newBrand:string; setNewBrand:(s:string)=>void; newStock:string; setNewStock:(s:string)=>void; newPrice:string; setNewPrice:(s:string)=>void; newCategory:string; setNewCategory:(s:string)=>void; newImage:string; setNewImage:(s:string)=>void; customerName:string; setCustomerName:(s:string)=>void; paymentAmount:string; setPaymentAmount:(s:string)=>void; transferAmount:string; setTransferAmount:(s:string)=>void; onProduct:(e:React.FormEvent)=>void; onCustomer:(e:React.FormEvent)=>void; onPayment:(e:React.FormEvent)=>void; onRefreshFinance:()=>Promise<void>; onClose:()=>void; onSuccess:(s:string)=>void }) {
  const isProduct=modal==='product', isCustomer=modal==='customer', isPayment=modal==='payment'||modal==='supplier-payment', isTransfer=modal==='transfer'
  const [expTitle, setExpTitle] = useState('')
  const [expCategory, setExpCategory] = useState('Transportation')
  const [expAmount, setExpAmount] = useState('')
  const [expNotes, setExpNotes] = useState('')
  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) { setNewImage(''); return }
    const reader = new FileReader()
    reader.onload = () => { if (typeof reader.result === 'string') setNewImage(reader.result) }
    reader.readAsDataURL(file)
  }
  const submit=async (e:React.FormEvent)=>{
    e.preventDefault()
    if(isProduct){onProduct(e);return}
    if(isCustomer){onCustomer(e);return}
    if(modal==='payment'){onPayment(e);return}
    if(modal==='expense'){
      try {
        const res = await fetch('/api/admin/finance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: expTitle, category: expCategory, amountPkr: Number(expAmount), notes: expNotes }),
        })
        if (!res.ok) return
        await onRefreshFinance()
        onSuccess('Expense saved to database')
      } catch { /* Ignore */ }
      return
    }
    if(isTransfer){if(Number(transferAmount)<=0)return;onSuccess('Stock transfer recorded · warehouse balances updated');return}
    onSuccess(`${modalTitle(modal).replace(/^(Add|Record|Create) /,'')} saved successfully`)
  }
  return <form className="modal-form" onSubmit={submit}>{isProduct?<><label>Product name<input autoFocus placeholder="e.g. Voltmax Gold 45Ah" value={newName} onChange={e=>setNewName(e.target.value)} required/></label><div className="modal-two"><label>Brand<input placeholder="e.g. Voltmax" value={newBrand} onChange={e=>setNewBrand(e.target.value)} required/></label><label>Category<select value={newCategory} onChange={e=>setNewCategory(e.target.value)}><option>Car battery</option><option>Bike battery</option><option>Solar</option><option>Tubular</option><option>Lithium</option><option>UPS</option><option>AGM</option></select></label></div><div className="modal-two"><label>Opening stock<input type="number" min="1" placeholder="0" value={newStock} onChange={e=>setNewStock(e.target.value)} required/></label><label>Wholesale price (PKR)<input type="number" min="1" placeholder="0" value={newPrice} onChange={e=>setNewPrice(e.target.value)} required/></label></div><label>Product image (optional — uses default if empty)<input type="file" accept="image/*" onChange={handleImageFile}/></label><label>Warehouse<select defaultValue="Central Depot"><option>Central Depot</option><option>Lahore Warehouse</option><option>Karachi Hub</option></select></label></>:isCustomer?<><label>Customer or business name<input autoFocus placeholder="e.g. Metro Battery House" value={customerName} onChange={e=>setCustomerName(e.target.value)} required/></label><div className="modal-two"><label>Customer type<select><option>Retailer</option><option>Dealer</option><option>Distributor</option><option>Business customer</option></select></label><label>Phone number<input placeholder="+92 300 000 0000"/></label></div><label>Business address<input placeholder="City, area, street"/></label></>:isPayment?<><label>{modal==='payment'?'Customer':'Supplier'}<select><option>{modal==='payment'? 'Al-Hassan Auto Parts':'Exide Pakistan Ltd.'}</option><option>City Motors & Traders</option><option>Raza Battery House</option></select></label><label>Invoice number<input placeholder="INV-2025-0842" defaultValue={modal==='payment'?'INV-2025-0842':'PUR-0318'}/></label><div className="modal-two"><label>Payment amount (PKR)<input autoFocus type="number" min="1" placeholder="0" value={paymentAmount} onChange={e=>setPaymentAmount(e.target.value)} required/></label><label>Payment method<select><option>Bank transfer</option><option>Cash</option><option>JazzCash</option><option>EasyPaisa</option><option>Cheque</option></select></label></div><label>Reference / notes<input placeholder="Optional payment reference"/></label></>:isTransfer?<><div className="modal-two"><label>From warehouse<select><option>Central Depot</option><option>Lahore Warehouse</option><option>Karachi Hub</option></select></label><label>To warehouse<select><option>Lahore Warehouse</option><option>Karachi Hub</option><option>Central Depot</option></select></label></div><label>Battery product<select>{['Phoenix TX-2000','Voltmax Gold 45Ah','AGS GX-165'].map(x=><option key={x}>{x}</option>)}</select></label><div className="modal-two"><label>Quantity to transfer<input type="number" min="1" placeholder="0" value={transferAmount} onChange={e=>setTransferAmount(e.target.value)} required/></label><label>Transfer date<input type="date" defaultValue="2025-06-17"/></label></div><label>Notes<input placeholder="Optional transfer notes"/></label></>:<><label>{modal==='dispatch'?'Customer / dealer':modal==='damage'?'Battery product':modal==='purchase'?'Supplier':modal==='expense'?'Expense title':'Name'}<input autoFocus placeholder={modal==='dispatch'?'Select a customer':modal==='damage'?'Select a product':'Enter details'} value={modal==='expense'?expTitle:undefined} onChange={modal==='expense'?e=>setExpTitle(e.target.value):undefined} required/></label><div className="modal-two"><label>{modal==='expense'?'Category':'Warehouse'}<select value={modal==='expense'?expCategory:undefined} onChange={modal==='expense'?e=>setExpCategory(e.target.value):undefined}><option>{modal==='expense'?'Transportation':'Central Depot'}</option><option>{modal==='expense'?'Warehouse rent':'Lahore Warehouse'}</option><option>{modal==='expense'?'Electricity':'Karachi Hub'}</option></select></label><label>Amount / quantity<input type="number" min="1" placeholder="0" value={modal==='expense'?expAmount:undefined} onChange={modal==='expense'?e=>setExpAmount(e.target.value):undefined} required/></label></div><label>Notes<input placeholder="Add a reference or note" value={modal==='expense'?expNotes:undefined} onChange={modal==='expense'?e=>setExpNotes(e.target.value):undefined}/></label></>}<div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Check size={15}/>{isProduct?'Add to inventory':isCustomer?'Create account':isPayment?'Record payment':isTransfer?'Confirm transfer':'Save record'}</button></div><p className="modal-footnote"><ShieldCheck size={13}/> Demo data only · Changes are saved in this browser</p></form>
}
