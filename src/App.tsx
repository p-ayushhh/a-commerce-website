import { useState, useMemo } from 'react'
import logo from '@/imports/Frame_12.png'

// ─── Types ──────────────────────────────────────────────────────────────────

interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  category: string
  rating: number
  reviews: number
  badge?: string
  image: string
  description: string
}

interface CartItem extends Product {
  qty: number
}

// ─── Data ────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'home', label: 'Home' },
  { id: 'appliances', label: 'Appliances' },
  { id: 'toys', label: 'Toys' },
  { id: 'food', label: 'Food & Health' },
  { id: 'sports', label: 'Sports' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'books', label: 'Books' },
]

const PRODUCTS: Product[] = [
  { id: 1, name: 'Premium Slim-Fit Blazer', price: 1299, originalPrice: 2199, category: 'fashion', rating: 4.8, reviews: 312, badge: 'BESTSELLER', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format', description: 'Tailored Italian fabric, modern cut' },
  { id: 2, name: 'Wireless Noise-Cancel Headphones', price: 3499, originalPrice: 5999, category: 'electronics', rating: 4.9, reviews: 874, badge: 'TOP RATED', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format', description: '40hr battery, ANC, premium sound' },
  { id: 3, name: 'Vitamin C Glow Serum', price: 699, originalPrice: 1199, category: 'beauty', rating: 4.7, reviews: 521, badge: 'NEW', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&auto=format', description: '15% Vitamin C, hyaluronic acid' },
  { id: 4, name: 'Ceramic Dinner Set (12pc)', price: 2199, originalPrice: 3499, category: 'home', rating: 4.6, reviews: 198, badge: 'SALE', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&auto=format', description: 'Microwave safe, dishwasher-friendly' },
  { id: 5, name: 'Smart Air Fryer 5L', price: 4299, originalPrice: 6999, category: 'appliances', rating: 4.8, reviews: 445, badge: 'HOT', image: 'https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=400&h=400&fit=crop&auto=format', description: 'Touch screen, 8 cooking presets' },
  { id: 6, name: 'LEGO Architecture Set', price: 1899, originalPrice: 2799, category: 'toys', rating: 4.9, reviews: 267, badge: 'KIDS FAV', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop&auto=format', description: '520 pieces, ages 12+' },
  { id: 7, name: 'Organic Green Tea (100g)', price: 349, originalPrice: 499, category: 'food', rating: 4.5, reviews: 1023, badge: 'ORGANIC', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop&auto=format', description: 'First flush, Darjeeling origin' },
  { id: 8, name: 'Yoga Mat Pro 6mm', price: 899, originalPrice: 1499, category: 'sports', rating: 4.7, reviews: 388, badge: 'ECO', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop&auto=format', description: 'Non-slip, natural rubber base' },
  { id: 9, name: 'Solid Wood Coffee Table', price: 8999, originalPrice: 14999, category: 'furniture', rating: 4.8, reviews: 142, badge: 'PREMIUM', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop&auto=format', description: 'Sheesham wood, hand-finished' },
  { id: 10, name: 'Atomic Habits — James Clear', price: 299, originalPrice: 499, category: 'books', rating: 4.9, reviews: 5621, badge: '#1 BESTSELLER', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop&auto=format', description: 'Paperback, English edition' },
  { id: 11, name: 'Oversized Graphic Hoodie', price: 799, originalPrice: 1299, category: 'fashion', rating: 4.6, reviews: 433, badge: 'TRENDING', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=400&fit=crop&auto=format', description: '100% cotton fleece, unisex fit' },
  { id: 12, name: 'Smart Watch Series X', price: 6999, originalPrice: 10999, category: 'electronics', rating: 4.8, reviews: 712, badge: 'NEW', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&auto=format', description: 'Health tracking, 7-day battery' },
]

// ─── Star Rating ─────────────────────────────────────────────────────────────

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: (p: Product) => void }) {
  const [bought, setBought] = useState(false)
  const [added, setAdded] = useState(false)
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  function handleBuy() {
    setBought(true)
    setTimeout(() => setBought(false), 2000)
  }

  function handleCart() {
    onAddToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="card-hover bg-white rounded-2xl overflow-hidden border border-blue-100 flex flex-col shadow-sm">
      {/* Image */}
      <div className="relative bg-blue-50 overflow-hidden" style={{ height: '200px' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full bg-blue-600 text-white shadow">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 text-[10px] font-bold text-red-500 bg-white px-2 py-0.5 rounded-full shadow">
          -{discount}%
        </span>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <p className="text-[10px] font-semibold tracking-widest text-blue-400 uppercase">
          {CATEGORIES.find(c => c.id === product.category)?.label}
        </p>
        <h3 className="font-semibold text-slate-800 text-sm leading-snug line-clamp-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
          {product.name}
        </h3>
        <p className="text-xs text-slate-400">{product.description}</p>

        <div className="flex items-center gap-2 mt-1">
          <Stars rating={product.rating} />
          <span className="text-[11px] text-slate-400">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="flex items-end gap-2 mt-1">
          <span className="text-lg font-bold text-blue-700" style={{ fontFamily: 'Outfit, sans-serif' }}>
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-xs text-slate-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto pt-2">
          <button
            onClick={handleBuy}
            className="shimmer-btn relative flex-1 text-xs font-bold py-2.5 rounded-xl overflow-hidden transition-all"
            style={{
              background: bought ? '#10b981' : 'linear-gradient(135deg, #1a56db, #06b6d4)',
              color: 'white',
            }}
          >
            {bought ? '✓ ORDERED!' : 'BUY NOW'}
          </button>
          <button
            onClick={handleCart}
            className="flex-1 text-xs font-bold py-2.5 rounded-xl border-2 transition-all"
            style={{
              borderColor: added ? '#10b981' : '#1a56db',
              color: added ? '#10b981' : '#1a56db',
              background: added ? '#f0fdf4' : 'white',
            }}
          >
            {added ? '✓ Added!' : '+ Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Cart Drawer ──────────────────────────────────────────────────────────────

function CartDrawer({ cart, onClose, onRemove, onQty }: {
  cart: CartItem[]
  onClose: () => void
  onRemove: (id: number) => void
  onQty: (id: number, delta: number) => void
}) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-blue-100"
          style={{ background: 'linear-gradient(135deg, #1a56db, #3b82f6)' }}>
          <h2 className="text-white font-bold text-lg" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Shopping Cart ({cart.reduce((s, i) => s + i.qty, 0)})
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white text-2xl leading-none">×</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
              <svg className="w-16 h-16 text-blue-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
              </svg>
              <p className="font-medium">Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 line-clamp-1">{item.name}</p>
                  <p className="text-blue-700 font-bold text-sm">₹{item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <button onClick={() => onQty(item.id, -1)} className="w-6 h-6 rounded-full bg-white border border-blue-200 text-blue-600 font-bold text-sm flex items-center justify-center hover:bg-blue-50">−</button>
                    <span className="text-sm font-semibold w-4 text-center">{item.qty}</span>
                    <button onClick={() => onQty(item.id, 1)} className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-sm flex items-center justify-center hover:bg-blue-700">+</button>
                    <button onClick={() => onRemove(item.id)} className="ml-auto text-slate-300 hover:text-red-400 text-lg leading-none">×</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 border-t border-blue-100 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-600">Total</span>
              <span className="text-xl font-bold text-blue-700" style={{ fontFamily: 'Outfit, sans-serif' }}>₹{total.toLocaleString()}</span>
            </div>
            <button className="w-full py-3.5 rounded-xl text-white font-bold text-sm tracking-wide shimmer-btn relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1a56db, #06b6d4)' }}>
              PROCEED TO CHECKOUT →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [activeCategory, search])

  function addToCart(p: Product) {
    setCart(prev => {
      const existing = prev.find(i => i.id === p.id)
      if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...p, qty: 1 }]
    })
  }

  function removeFromCart(id: number) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  function adjustQty(id: number, delta: number) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setTimeout(() => setSubscribed(false), 3000)
      setEmail('')
    }
  }

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl overflow-hidden bg-white shadow">
                <img src={logo} alt="A-ecommerce logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-black tracking-tight text-blue-700" style={{ fontFamily: 'Outfit, sans-serif' }}>
                A-ecommerce
              </span>
            </div>

            {/* Search bar */}
            <div className="flex-1 max-w-xl mx-2">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-blue-50 border border-blue-100 text-sm text-slate-700 placeholder:text-blue-300 focus:outline-none focus:border-blue-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Cart + hamburger */}
            <div className="flex items-center gap-3 ml-auto">
              <button
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setMenuOpen(!menuOpen)} className="sm:hidden p-2 rounded-lg border border-blue-100 text-blue-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Category menu */}
        <div className={`border-t border-blue-50 overflow-x-auto ${menuOpen ? 'block' : 'hidden sm:block'}`}>
          <div className="max-w-7xl mx-auto px-4">
            <nav className="flex gap-1 py-2 min-w-max sm:min-w-0">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setMenuOpen(false) }}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
                  style={{
                    background: activeCategory === cat.id ? 'linear-gradient(135deg,#1a56db,#06b6d4)' : 'transparent',
                    color: activeCategory === cat.id ? 'white' : '#64748b',
                    border: activeCategory === cat.id ? 'none' : '1px solid transparent',
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="mirror-hero mirror-reflect py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="A-ecommerce logo mark" className="w-8 h-8 object-contain rounded-lg overflow-hidden bg-white" />
              <span className="text-blue-500 font-semibold text-sm tracking-widest uppercase">Welcome to</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-none tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              A-ecommerce
            </h1>
            <p className="mt-4 text-lg text-slate-600 font-light max-w-lg">
              Everything you love, delivered to your door. Shop fashion, electronics, beauty & more — all in one place.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button
                onClick={() => setActiveCategory('all')}
                className="shimmer-btn relative overflow-hidden px-8 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide shadow-lg transition-transform hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg,#1a56db,#06b6d4)' }}
              >
                Shop Now →
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide border-2 border-blue-600 text-blue-700 bg-white/70 hover:bg-white transition-all"
              >
                View Cart ({cartCount})
              </button>
            </div>
          </div>

          {/* Floating logo cards */}
          <div className="hidden md:flex absolute right-0 top-0 gap-4 items-center" style={{ right: '0', top: '10px' }}>
            <div className="bg-white/90 backdrop-blur rounded-2xl p-4 shadow-xl border border-blue-100 flex flex-col items-center gap-2">
              <img src={logo} alt="A-ecommerce brand logo" className="w-20 h-20 object-contain" />
              <p className="text-xs font-bold text-blue-600">Trusted Brand</p>
            </div>
            <div className="bg-blue-600/90 backdrop-blur rounded-2xl p-5 shadow-xl flex flex-col items-center gap-1 text-white">
              <span className="text-3xl font-black" style={{ fontFamily: 'Outfit, sans-serif' }}>10K+</span>
              <span className="text-xs font-medium text-blue-200">Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="bg-blue-600 text-white py-3 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-6 md:gap-16">
          {[
            { label: 'Products', value: '50,000+' },
            { label: 'Brands', value: '500+' },
            { label: 'Cities', value: '200+' },
            { label: 'Reviews', value: '1M+' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="text-xl font-black" style={{ fontFamily: 'Outfit, sans-serif' }}>{stat.value}</p>
              <p className="text-xs text-blue-200 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Products Grid ── */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-800" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {activeCategory === 'all' ? 'All Products' : CATEGORIES.find(c => c.id === activeCategory)?.label}
            </h2>
            <p className="text-sm text-slate-400 mt-0.5">{filtered.length} items found</p>
          </div>
          {search && (
            <button onClick={() => setSearch('')} className="text-xs text-blue-500 hover:text-blue-700 font-semibold flex items-center gap-1">
              Clear search ×
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-300 gap-4">
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-semibold text-lg text-slate-400">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="mt-12" style={{ background: 'linear-gradient(160deg,#0f172a 0%,#1e3a8a 50%,#1a56db 100%)' }}>
        {/* Email bar */}
        <div className="mirror-reflect py-10 px-4" style={{ background: 'linear-gradient(135deg,#1a56db,#06b6d4)' }}>
          <div className="max-w-xl mx-auto text-center relative z-10">
            <h3 className="text-2xl font-black text-white mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Get Exclusive Deals
            </h3>
            <p className="text-blue-100 text-sm mb-5">Subscribe and save up to 40% on your first order.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder:text-blue-200 text-sm focus:outline-none focus:bg-white/30 transition-all"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-white text-blue-700 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all flex-shrink-0"
              >
                {subscribed ? '✓ Done!' : 'Subscribe'}
              </button>
            </form>
            <p className="text-blue-200 text-xs mt-3">
              Or reach us: <a href="mailto:ayushkrprajapati@gmail.com" className="text-white font-semibold hover:underline">ayushkrprajapati@gmail.com</a>
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img src={logo} alt="A-ecommerce logo" className="w-full h-full object-contain" />
                </div>
                <span className="text-xl font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>A-ecommerce</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Your one-stop destination for quality products across all categories. Fast delivery, genuine products, best prices.
              </p>
              <div className="mt-4">
                <p className="text-white text-sm font-semibold">📞 6370094797</p>
                <p className="text-slate-400 text-xs mt-1">Mon–Sat, 9am–6pm IST</p>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-widest">Categories</h4>
              <ul className="space-y-2">
                {CATEGORIES.slice(1, 7).map(cat => (
                  <li key={cat.id}>
                    <button onClick={() => setActiveCategory(cat.id)} className="text-slate-400 text-xs hover:text-blue-300 transition-colors">
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* More Categories */}
            <div>
              <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-widest">More</h4>
              <ul className="space-y-2">
                {CATEGORIES.slice(7).map(cat => (
                  <li key={cat.id}>
                    <button onClick={() => setActiveCategory(cat.id)} className="text-slate-400 text-xs hover:text-blue-300 transition-colors">
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold text-sm mb-3 uppercase tracking-widest">Contact</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <a href="mailto:ayushkrprajapati@gmail.com" className="hover:text-blue-300 transition-colors break-all">
                    ayushkrprajapati@gmail.com
                  </a>
                </li>
                <li className="hover:text-blue-300 transition-colors cursor-pointer">+91 6370094797</li>
                <li className="text-slate-500">India — Worldwide Shipping</li>
              </ul>
              <div className="flex gap-3 mt-5">
                {['FB', 'IG', 'TW', 'YT'].map(s => (
                  <div key={s} className="w-8 h-8 rounded-full bg-blue-900 border border-blue-700 flex items-center justify-center text-[10px] font-bold text-blue-300 hover:bg-blue-700 cursor-pointer transition-colors">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-slate-500 text-xs">© 2026 <strong className="text-slate-300">A-ecommerce</strong>. All rights reserved.</p>
            <div className="flex gap-4 text-xs text-slate-500">
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-slate-300 cursor-pointer transition-colors">Refund Policy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Cart Drawer ── */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onQty={adjustQty}
        />
      )}
    </div>
  )
}
