import React, { useEffect, useMemo, useState } from 'react'
import {
  Search, ShoppingCart, Menu, X, Heart, UserRound, ChevronRight, ChevronLeft,
  Sparkles, Shirt, Gem, Flame, Shuffle, BriefcaseBusiness, Layers, Footprints,
  HardHat, Backpack, ShoppingBag, CircleDot, Link as LinkIcon, Glasses, Minus,
  Watch, Crown, TrendingUp, ArrowUpRight, Plus, Trash2, Sun, Moon, ArrowRight,
  Truck, ShieldCheck, Headphones, Award, Instagram, MessageCircle, SlidersHorizontal
} from 'lucide-react'
import products from './data/products'
import { categories } from './data/categories'
import { collections } from './data/collections'
import { quotes } from './data/quotes'
import { navigation, story } from './data/navigation'
import { useCart } from './context/CartContext'
import { useWishlist } from './context/WishlistContext'
import { useTheme } from './context/ThemeContext'

const iconMap = { Sparkles, Shirt, Gem, Flame, Shuffle, BriefcaseBusiness, Layers, Footprints, HardHat, Backpack, ShoppingBag, CircleDot, Link: LinkIcon, Glasses, Minus, Watch, Crown, Heart, TrendingUp }
const money = n => `K${Number(n).toLocaleString('en-ZM')}`

function Brand({ small = false }) {
  return <div className={`brand ${small ? 'brand-small' : ''}`}><span className="brand-mark">K</span><span className="brand-copy"><b>KATECK</b><small>cout bouti</small></span></div>
}

function QuoteSlider() {
  const [index, setIndex] = useState(0)
  useEffect(() => { const t = setInterval(() => setIndex(i => (i + 1) % quotes.length), 5200); return () => clearInterval(t) }, [])
  return <div className="quote-slider"><span className="quote-kicker">THE STYLE NOTE</span><span key={index} className="quote-text">“{quotes[index]}”</span><div className="quote-controls"><button onClick={() => setIndex(i => (i - 1 + quotes.length) % quotes.length)} aria-label="Previous quote"><ChevronLeft size={14}/></button><span>{index + 1} / {quotes.length}</span><button onClick={() => setIndex(i => (i + 1) % quotes.length)} aria-label="Next quote"><ChevronRight size={14}/></button></div></div>
}

function Header({ onMenu, onSearch, onView, view }) {
  const { count } = useCart()
  const { ids } = useWishlist()
  return <header className="site-header glass">
    <button className="brand-button" onClick={() => onView('home')}><Brand /></button>
    <nav className="desktop-nav">{navigation.map(item => <button key={item} className={view === item.toLowerCase().split(' ')[0] ? 'active' : ''} onClick={() => onView(item === 'Home' ? 'home' : item === 'Shop' ? 'shop' : item === 'Collections' ? 'collections' : item === 'Contact' ? 'contact' : 'about')}>{item}</button>)}</nav>
    <div className="header-actions">
      <button aria-label="Search" onClick={onSearch}><Search/></button>
      <button className="account-icon" aria-label="Account" onClick={() => onView('account')}><UserRound/></button>
      <button className="count-action" aria-label="Wishlist" onClick={() => onView('wishlist')}><Heart/><i>{ids.length}</i></button>
      <button className="count-action" aria-label="Cart" onClick={() => onView('cart')}><ShoppingCart/><i>{count}</i></button>
      <button className="menu-toggle" aria-label="Open menu" onClick={onMenu}><Menu/></button>
    </div>
  </header>
}

function ProductCard({ product, onOpen }) {
  const { add } = useCart()
  const { ids, toggle } = useWishlist()
  const saved = ids.includes(product.id)
  return <article className="product-card glass">
    <button className={`wish-btn ${saved ? 'saved' : ''}`} onClick={() => toggle(product.id)} aria-label="Toggle wishlist"><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button>
    {product.badge && <span className="product-badge">{product.badge}</span>}
    <button className="product-image" onClick={() => onOpen(product)}><img src={product.image} alt={product.name}/></button>
    <div className="product-info"><button className="product-name" onClick={() => onOpen(product)}>{product.name}</button><div className="product-bottom"><strong>{money(product.price)}</strong><button className="add-btn" onClick={() => add(product)} aria-label={`Add ${product.name} to cart`}><ShoppingCart size={17}/></button></div><small>{product.available ? 'Available' : 'Currently unavailable'}</small></div>
  </article>
}

function CategoryScroller({ selected, setSelected }) {
  return <div className="category-shell"><div className="category-scroller">{categories.map(cat => {
    const Icon = iconMap[cat.icon] || Sparkles
    return <button key={cat.name} className={`category-chip ${selected === cat.name ? 'selected' : ''}`} onClick={() => setSelected(cat.name)}><Icon size={21}/><span>{cat.name}</span></button>
  })}</div><span className="scroll-hint">SWIPE TO EXPLORE <ArrowRight size={12}/></span></div>
}

function CollectionCard({ item, onExplore }) {
  return <button className={`collection-card ${item.tone}`} onClick={() => onExplore(item.style)}>
    <div><span className="eyebrow">THE KATECK EDIT</span><h3>{item.title}</h3><p>{item.subtitle}</p><span className="collection-link">{item.cta} <ArrowUpRight size={15}/></span></div>
    <img src={item.image} alt=""/>
  </button>
}

function HamburgerMenu({ open, onClose, onView }) {
  useEffect(() => { document.body.classList.toggle('menu-open', open); return () => document.body.classList.remove('menu-open') }, [open])
  if (!open) return null
  return <div className="menu-backdrop" onClick={onClose}>
    <aside className="menu-panel" onClick={e => e.stopPropagation()}>
      <div className="menu-top"><Brand/><button onClick={onClose} aria-label="Close menu"><X/></button></div>
      <div className="menu-label">DISCOVER KATECK</div>
      <div className="menu-links">{['Home','Shop','Collections','New Arrivals','About KATECK','Contact','Wishlist','Shopping Cart'].map((label,i) => <button key={label} style={{'--delay': `${i * 65}ms`}} onClick={() => { onView(label === 'Home' ? 'home' : label === 'Shop' ? 'shop' : label === 'Collections' ? 'collections' : label === 'Wishlist' ? 'wishlist' : label === 'Shopping Cart' ? 'cart' : label === 'Contact' ? 'contact' : 'about'); onClose() }}>{label}<ArrowUpRight size={17}/></button>)}</div>
      <div className="fashion-story"><span className="eyebrow">A NOTE ON STYLE</span><h3>Fashion is a language.</h3><p>{story}</p></div>
      <div className="creator-note"><span>CREATED & DEVELOPED BY</span><b>MIZCYR ⚡ DIGITAL SOLUTIONS</b><p>Building meaningful digital experiences through design, technology and innovation.</p><a href="https://wa.me/260765416606" target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp 0765416606</a></div>
      <small className="menu-signature">MIZCYR://CREATIVE-DIRECTION</small>
    </aside>
  </div>
}

function SearchPanel({ open, close, setQuery }) {
  const [value, setValue] = useState('')
  if (!open) return null
  return <div className="search-overlay" onClick={close}><div className="search-box glass" onClick={e => e.stopPropagation()}><Search/><input autoFocus placeholder="Search styles, products, accessories..." value={value} onChange={e => { setValue(e.target.value); setQuery(e.target.value) }}/><button onClick={close}><X/></button></div></div>
}

function CartDrawer({ open, close }) {
  const { items, remove, change, total } = useCart()
  if (!open) return null
  return <div className="drawer-backdrop" onClick={close}><aside className="cart-drawer glass" onClick={e => e.stopPropagation()}><div className="drawer-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>Shopping bag</h2></div><button onClick={close}><X/></button></div>
    {!items.length ? <div className="empty-state"><ShoppingCart size={38}/><h3>Your bag is waiting.</h3><p>Discover pieces that make your style your own.</p></div> : <>
      <div className="cart-items">{items.map(item => <div className="cart-line" key={item.id}><img src={item.image}/><div className="cart-line-info"><b>{item.name}</b><strong>{money(item.price)}</strong><div className="qty-control"><button onClick={() => change(item.id,-1)}>−</button><span>{item.qty}</span><button onClick={() => change(item.id,1)}>+</button></div></div><button className="remove-btn" onClick={() => remove(item.id)}><Trash2 size={16}/></button></div>)}</div>
      <div className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></div><p className="cart-note">Checkout and payment options can be connected when your business process is ready.</p>
    </>}
    <button className="gold-button full" onClick={close}>Continue exploring <ArrowRight size={16}/></button>
  </aside></div>
}

function ProductModal({ product, close }) {
  const { add } = useCart()
  if (!product) return null
  return <div className="modal-backdrop" onClick={close}><div className="product-modal glass" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={close}><X/></button><img src={product.image} alt={product.name}/><div><span className="eyebrow">{product.style}</span><h2>{product.name}</h2><strong className="modal-price">{money(product.price)}</strong><p>{product.description}</p><small>{product.available ? 'Available' : 'Currently unavailable'}</small><button className="gold-button" disabled={!product.available} onClick={() => { add(product); close() }}>Add to bag <ShoppingCart size={17}/></button></div></div></div>
}

function BottomNav({ onView, view, cartCount }) {
  return <nav className="bottom-nav glass"><button className={view === 'home' ? 'active' : ''} onClick={() => onView('home')}><Sparkles/><span>Home</span></button><button className={view === 'shop' ? 'active' : ''} onClick={() => onView('shop')}><Layers/><span>Shop</span></button><button className={view === 'wishlist' ? 'active' : ''} onClick={() => onView('wishlist')}><Heart/><span>Wishlist</span></button><button className={view === 'account' ? 'active' : ''} onClick={() => onView('account')}><UserRound/><span>Account</span></button><button className={view === 'more' ? 'active' : ''} onClick={() => onView('more')}><Menu/><span>More</span></button></nav>
}

export default function App() {
  const [view, setView] = useState('home')
  const [selected, setSelected] = useState('All Styles')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [productOpen, setProductOpen] = useState(null)
  const { theme, setTheme } = useTheme()
  const { ids } = useWishlist()
  const { count } = useCart()

  const filtered = useMemo(() => products.filter(p => {
    const matchesCategory = selected === 'All Styles' || p.category === selected || p.style === selected || (selected === 'Headwear' && p.category === 'Headwear')
    const matchesQuery = !query || `${p.name} ${p.category} ${p.style} ${p.description}`.toLowerCase().includes(query.toLowerCase())
    const matchesView = view !== 'wishlist' || ids.includes(p.id)
    return matchesCategory && matchesQuery && matchesView && p.available
  }), [selected, query, view, ids])

  const go = target => {
    setView(target)
    if (target === 'cart') setCartOpen(true)
    if (target === 'shop') { setSelected('All Styles'); setQuery('') }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const explore = style => { setSelected(style); setView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return <div className={`app-shell theme-${theme}`}>
    <div className="ambient-layer"/>
    <div className="page-wrap">
      <Header onMenu={() => setMenuOpen(true)} onSearch={() => setSearchOpen(true)} onView={go} view={view}/>
      <main>
        {view === 'home' && <>
          <QuoteSlider/>
          <section className="hero-section">
            <div className="hero-copy glass"><span className="eyebrow">THE ART OF EVERYDAY ELEGANCE</span><h1>Classic Fashion<br/>For <em>Modern</em><br/>Lifestyles.</h1><div className="gold-rule"/><p>Premium clothing, footwear and accessories for men & women.</p><div className="hero-buttons"><button className="gold-button" onClick={() => go('shop')}>Shop Now <ArrowRight size={17}/></button><button className="text-button" onClick={() => go('collections')}>Explore collections</button></div></div>
            <div className="hero-brand"><div className="hero-orbit">K</div><Brand/><p>Timeless Style. Global Standards.</p><span className="hero-caption">KATECK COUT BOUTI — EST. FOR YOUR EXPRESSION</span></div>
            <div className="hero-benefits"><div className="glass benefit"><Truck/><span><b>Considered Service</b><small>Fashion with care</small></span></div><div className="glass benefit"><ShieldCheck/><span><b>Quality Focus</b><small>Details that matter</small></span></div><div className="glass benefit"><Award/><span><b>Personal Style</b><small>Made to express you</small></span></div></div>
          </section>
          <CategoryScroller selected={selected} setSelected={setSelected}/>
          <section className="section-block" id="featured"><div className="section-heading"><span className="eyebrow">CURATED FOR YOU</span><h2>Featured <em>Collection</em></h2><p>Handpicked styles for a timeless look.</p></div><div className="product-grid">{products.filter(p => p.featured).slice(0,8).map(p => <ProductCard key={p.id} product={p} onOpen={setProductOpen}/>)}</div><button className="outline-button center-button" onClick={() => go('shop')}>View the full collection <ArrowRight size={16}/></button></section>
          <section className="section-block style-discovery"><div className="section-heading left"><span className="eyebrow">FIND YOUR SIGNATURE</span><h2>Explore by <em>style</em></h2><p>Different moods. One unmistakable point of view.</p></div><div className="collection-grid">{collections.map(item => <CollectionCard key={item.title} item={item} onExplore={explore}/>)}</div></section>
          <section className="trust-strip glass"><div><Gem/><span><b>Premium Selection</b><small>Curated with intention</small></span></div><div><ShieldCheck/><span><b>Thoughtful Shopping</b><small>A clear shopping experience</small></span></div><div><Headphones/><span><b>Customer Support</b><small>Here when you need us</small></span></div><div><Award/><span><b>KATECK Identity</b><small>Timeless by design</small></span></div></section>
        </>}
        {view === 'shop' && <section className="inner-page"><div className="page-title"><span className="eyebrow">THE COMPLETE EDIT</span><h1>Shop <em>all styles</em></h1><p>Explore pieces across clothing, footwear and accessories.</p></div><CategoryScroller selected={selected} setSelected={setSelected}/><div className="shop-toolbar"><span>{filtered.length} pieces to explore</span><button onClick={() => {setSelected('All Styles');setQuery('')}}><SlidersHorizontal size={15}/> Clear filters</button></div>{filtered.length ? <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p} onOpen={setProductOpen}/>)}</div> : <div className="empty-state glass"><Search/><h3>No pieces found</h3><p>Try another style or search term.</p><button className="outline-button" onClick={() => {setSelected('All Styles');setQuery('')}}>Clear filters</button></div>}</section>}
        {view === 'collections' && <section className="inner-page"><div className="page-title"><span className="eyebrow">CURATED STORIES</span><h1>Our <em>collections</em></h1><p>Discover the look that feels like you.</p></div><div className="collection-grid">{collections.map(item => <CollectionCard key={item.title} item={item} onExplore={explore}/>)}</div></section>}
        {view === 'wishlist' && <section className="inner-page"><div className="page-title"><span className="eyebrow">YOUR PERSONAL EDIT</span><h1>Saved <em>pieces</em></h1><p>Your favourites, gathered in one place.</p></div>{filtered.length ? <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p} onOpen={setProductOpen}/>)}</div> : <div className="empty-state glass"><Heart/><h3>Your wishlist is ready for inspiration.</h3><p>Save pieces you love and find them here.</p><button className="gold-button" onClick={() => go('shop')}>Explore the shop <ArrowRight size={16}/></button></div>}</section>}
        {['about','contact','account','more'].includes(view) && <section className="inner-page info-page"><div className="page-title"><span className="eyebrow">KATECK COUT BOUTI</span><h1>{view === 'about' ? 'A story of ' : view === 'contact' ? 'Get in ' : view === 'account' ? 'Your ' : 'Discover '}<em>{view === 'about' ? 'style' : view === 'contact' ? 'touch' : view === 'account' ? 'account' : 'more'}</em></h1></div><div className="story-card glass"><Brand/><p>{story}</p><a className="gold-button inline-button" href="https://wa.me/260765416606" target="_blank" rel="noreferrer"><MessageCircle size={17}/> Contact KATECK on WhatsApp</a><small>WhatsApp: 0765416606</small></div></section>}
      </main>
      <footer className="site-footer"><div><Brand/><p>Timeless Style. Global Standards.</p></div><div className="footer-links"><button onClick={() => go('shop')}>Shop</button><button onClick={() => go('collections')}>Collections</button><button onClick={() => go('about')}>Our story</button><a href="https://wa.me/260765416606" target="_blank" rel="noreferrer">WhatsApp</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} KATECK COUT BOUTI.</span><span>MIZCYR://DEVELOPMENT · MIZCYR://UI-ENGINE · MIZCYR://SYSTEM-ARCHITECTURE</span></div></footer>
    </div>
    <button className="theme-switch glass" onClick={() => setTheme(theme === 'gold' ? 'blue' : 'gold')} title="Switch visual mode">{theme === 'gold' ? <Moon size={16}/> : <Sun size={16}/>}<span>{theme === 'gold' ? 'Blue mode' : 'Gold mode'}</span></button>
    <BottomNav onView={go} view={view} cartCount={count}/>
    <HamburgerMenu open={menuOpen} onClose={() => setMenuOpen(false)} onView={go}/>
    <SearchPanel open={searchOpen} close={() => setSearchOpen(false)} setQuery={q => {setQuery(q); if(q) setView('shop')}}/>
    <CartDrawer open={cartOpen} close={() => setCartOpen(false)}/>
    <ProductModal product={productOpen} close={() => setProductOpen(null)}/>
  </div>
}
