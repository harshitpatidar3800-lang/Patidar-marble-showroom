
import Link from 'next/link'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import { createClient } from '@/lib/supabase/server'

const categories = [
  {
    name: 'Marble',
    description: 'Elegant natural stone for timeless interiors.',
  },
  {
    name: 'Granite',
    description: 'Beautiful and durable natural surfaces.',
  },
  {
    name: 'Floor Tiles',
    description: 'Stylish flooring for every space.',
  },
  {
    name: 'Wall Tiles',
    description: 'Bring your walls to life with beautiful designs.',
  },
]

export default async function Home() {
  let products: any[] = []

  try {
    const s = await createClient()

    const { data } = await s
      .from('products')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .limit(6)

    products = data || []
  } catch {}

  return (
    <>
      <Header />

      {/* Premium Hero */}
      <section
        style={{
          background: 'linear-gradient(120deg, #101820, #263541, #101820)',
          color: '#fff',
          padding: '85px 20px',
          borderBottom: '4px solid #c6a15b',
        }}
      >
        <div className="wrap">
          <div className="eyebrow" style={{ color: '#d8b66e' }}>
            PATIDAR MARBLE INDUSTRIES
          </div>

          <h1
            style={{
              fontSize: 'clamp(38px, 6vw, 66px)',
              maxWidth: 750,
              lineHeight: 1.12,
              margin: '20px 0',
            }}
          >
            Where Luxury Meets Timeless Beauty.
          </h1>

          <p
            style={{
              color: '#e0e0e0',
              maxWidth: 620,
              lineHeight: 1.8,
            }}
          >
            Discover premium marble, granite, floor tiles and wall tiles.
            Find beautiful surfaces to transform your home and spaces.
          </p>

          <div
            style={{
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
              marginTop: 28,
            }}
          >
            <Link className="btn gold" href="/catalogue">
              Explore Collection
            </Link>

            <Link
              className="btn"
              href="/displays"
              style={{
                border: '1px solid #d8b66e',
                color: '#fff',
              }}
            >
              View Showroom Displays
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section wrap">
        <div className="eyebrow">Our collections</div>

        <h2>Find the perfect surface for your space</h2>

        <p className="muted">
          Explore carefully selected materials for homes, offices and
          commercial projects.
        </p>

        <div className="grid" style={{ marginTop: 25 }}>
          {categories.map((category) => (
            <div className="card" key={category.name}>
              <div className="cardbody">
                <h3>{category.name}</h3>

                <p className="muted">{category.description}</p>

                <Link
                  className="btn"
                  href={`/catalogue?category=${encodeURIComponent(category.name)}`}
                >
                  Explore products
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest products */}
      <section className="section" style={{ background: '#f4f1ea' }}>
        <div className="wrap">
          <div className="eyebrow">Featured collection</div>

          <h2>Discover our latest products</h2>

          <p className="muted">
            Explore our latest additions and enquire directly with our team.
          </p>

          {products.length ? (
            <div className="grid" style={{ marginTop: 25 }}>
              {products.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="notice" style={{ marginTop: 22 }}>
              Our online catalogue is being prepared.
              Please contact us for current designs and availability.
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link className="btn gold" href="/catalogue">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Showroom section */}
      <section
        className="section"
        style={{
          background: '#17232d',
          color: '#fff',
        }}
      >
        <div className="wrap two">
          <div>
            <div className="eyebrow" style={{ color: '#d8b66e' }}>
              Visit Patidar Marble Industries
            </div>

            <h2>See it. Feel it. Choose with confidence.</h2>

            <p style={{ color: '#ddd', lineHeight: 1.8 }}>
              Explore our showroom displays and discover materials
              for your dream home. Our team is ready to help you
              choose the right surface.
            </p>

            <Link className="btn gold" href="/displays">
              Explore Showroom Displays
            </Link>
          </div>

          <div
            style={{
              border: '1px solid #c6a15b',
              borderRadius: 12,
              padding: 35,
              textAlign: 'center',
              alignContent: 'center',
              minHeight: 220,
            }}
          >
            <div style={{ color: '#d8b66e', fontSize: 28 }}>
              PATIDAR
            </div>

            <h2 style={{ margin: '8px 0' }}>
              MARBLE INDUSTRIES
            </h2>

            <p style={{ color: '#ddd' }}>
              Quality • Elegance • Trust
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="wrap">
          © {new Date().getFullYear()} Patidar Marble Industries
          {' · '}
          <Link href="/contact">Contact Us</Link>
          {' · '}
          <Link href="/login">Staff Login</Link>
        </div>
      </footer>
    </>
  )
}
