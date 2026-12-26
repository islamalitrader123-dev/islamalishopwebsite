import { Mail, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react'
import Link from 'next/link'

export default function ContactPage() {
  return (
    <section className="store-section" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center',
        }}
      >
        <div>
          <span className="store-eyebrow">WHOLESALE DESK · ISLAM ALI TRADERS</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', lineHeight: 1.15, margin: '0.75rem 0 1rem', color: '#14263a' }}>
            Get in touch with Islam Ali Traders
          </h1>
          <p style={{ color: '#475569', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '1.75rem' }}>
            Looking for bulk battery pricing, dealer rates, or stock availability? Reach out directly to our wholesale desk for fast quotes and nationwide Cash on Delivery.
          </p>

          <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
            <a
              href="tel:+923119538961"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                padding: '1rem 1.25rem',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                background: '#ffffff',
                textDecoration: 'none',
                color: '#14263a',
              }}
            >
              <span style={{ display: 'grid', placeItems: 'center', width: 42, height: 42, borderRadius: 10, background: '#ecfdf5', color: '#0c9b6b' }}>
                <Phone size={20} />
              </span>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>PHONE &amp; WHOLESALE DESK</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>+92 311 9538961 · Islam Ali</div>
              </div>
            </a>

            <a
              href="mailto:aliislam023@gmail.com"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                padding: '1rem 1.25rem',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                background: '#ffffff',
                textDecoration: 'none',
                color: '#14263a',
              }}
            >
              <span style={{ display: 'grid', placeItems: 'center', width: 42, height: 42, borderRadius: 10, background: '#eff6ff', color: '#2563eb' }}>
                <Mail size={20} />
              </span>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>EMAIL</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>aliislam023@gmail.com</div>
              </div>
            </a>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
                padding: '1rem 1.25rem',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                background: '#ffffff',
                color: '#14263a',
              }}
            >
              <span style={{ display: 'grid', placeItems: 'center', width: 42, height: 42, borderRadius: 10, background: '#f8fafc', color: '#334155' }}>
                <MapPin size={20} />
              </span>
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>SERVICE AREA</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>Lahore &amp; Nationwide Delivery Across Pakistan</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
            <a
              href="https://wa.me/923119538961"
              target="_blank"
              rel="noreferrer"
              className="store-button"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <Link href="/products" className="store-button store-button-light" style={{ border: '1px solid #cbd5e1' }}>
              Browse Battery Catalog
            </Link>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #e2e8f0',
              boxShadow: '0 20px 40px -24px rgba(20, 38, 58, 0.25)',
              background: '#0f172a',
            }}
          >
            <img
              src="/images/battery-warehouse-hero.png"
              alt="Islam Ali Traders battery warehouse"
              style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.9rem',
            }}
          >
            <div style={{ padding: '1rem', borderRadius: '14px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Truck size={18} color="#0c9b6b" />
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#14263a' }}>Cash on Delivery</span>
            </div>
            <div style={{ padding: '1rem', borderRadius: '14px', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <ShieldCheck size={18} color="#0c9b6b" />
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#14263a' }}>Genuine Wholesale Stock</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
