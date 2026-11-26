import { useEffect, useState } from 'react'
import { navigation, type NavItem } from './data/navigation'

const noop = (event: React.MouseEvent) => event.preventDefault()

function MegaMenu({ item, close }: { item: NavItem; close: () => void }) {
  return <div className={`mega ${item.label === 'Cards' ? 'cards-mega' : ''}`} role="menu">
    <div className="mega-inner">
      <div className="mega-heading"><span>Explore</span><h2>{item.label}</h2></div>
      {item.groups.map((group) => <section key={group.title} className="mega-group"><h3>{group.title}</h3>{group.items.map((name) => <a key={name} href="#" onClick={(e) => { noop(e); close() }}>{name}<span>→</span></a>)}</section>)}
    </div>
  </div>
}

function App() {
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState<string | null>(null)
  const widgetUrl = import.meta.env.VITE_KOOSHI_WIDGET_URL as string | undefined
  const tenant = import.meta.env.VITE_KOOSHI_TENANT as string | undefined

  useEffect(() => {
    if (!widgetUrl) return
    const script = document.createElement('script')
    script.src = widgetUrl; script.async = true
    if (tenant) script.dataset.tenant = tenant
    script.dataset.kooshiWidget = 'true'
    document.body.appendChild(script)
    return () => script.remove()
  }, [widgetUrl, tenant])

  return <div className="page" onMouseLeave={() => setActive(null)}>
    <div className="demo-notice">Unofficial Hackathon Demo — Not affiliated with Bank of Cyprus.</div>
    <header className="site-header">
      <div className="utility"><span>Personal</span><span>Business</span><span>Private Banking</span><div /><a href="#" onClick={noop}>Contact us</a><a href="#" onClick={noop}>EN⌄</a></div>
      <div className="nav-wrap">
        <a href="#" className="brand" onClick={noop} aria-label="Home"><i></i><span>bank<br/>of cyprus</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map((item) => <button key={item.label} className={active === item.label ? 'selected' : ''} onMouseEnter={() => setActive(item.label)} onClick={() => setActive(active === item.label ? null : item.label)}>{item.label}<b>⌄</b></button>)}</nav>
        <div className="header-actions"><a href="#" onClick={noop}>⌕ <span>Search</span></a><button className="login" onClick={noop}>Log in <b>↗</b></button><button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">☰</button></div>
      </div>
      {active && <MegaMenu item={navigation.find(x => x.label === active)!} close={() => setActive(null)} />}
    </header>
    {mobileOpen && <div className="mobile-nav">{navigation.map(item => <div className="mobile-item" key={item.label}><button onClick={() => setMobileMenu(mobileMenu === item.label ? null : item.label)}>{item.label}<span>{mobileMenu === item.label ? '−' : '+'}</span></button>{mobileMenu === item.label && <div className="mobile-sub">{item.groups.map(group => <div key={group.title}><strong>{group.title}</strong>{group.items.map(name => <a href="#" key={name} onClick={noop}>{name}</a>)}</div>)}</div>}</div>)}</div>}
    <main>
      <section className="hero"><div className="hero-content"><p className="eyebrow">BANKING MADE HUMAN</p><h1>What matters<br/>to you, matters<br/>to us.</h1><p className="hero-copy">Simple, secure banking for every moment that matters.</p><a href="#" className="round-link" onClick={noop}>Discover more <b>→</b></a></div><div className="hero-art"><div className="sun"></div><div className="shape shape-a"></div><div className="shape shape-b"></div><div className="person"><div className="head"></div><div className="body"></div></div></div></section>
      <section className="quick"><h2>How can we help?</h2><div className="quick-grid">{[['⌂','Buy a home'],['▣','Get a card'],['◌','Open an account'],['↗','Make a payment']].map(([icon,text]) => <a href="#" onClick={noop} key={text}><i>{icon}</i>{text}<b>→</b></a>)}</div></section>
      <section className="feature"><div className="feature-visual"><div className="phone"><span>bank<br/>of cyprus</span><div className="phone-card">Your everyday<br/><b>banking app</b></div></div></div><div className="feature-copy"><p className="eyebrow">BOC MOBILE APP</p><h2>Everything banking,<br/>all in one place.</h2><p>Manage your money, make payments and stay in control — wherever life takes you.</p><a href="#" className="text-link" onClick={noop}>Find out more <b>→</b></a></div></section>
      <section className="cards-section"><div className="section-title"><div><p className="eyebrow">DISCOVER MORE</p><h2>Made for the way<br/>you live.</h2></div><a href="#" onClick={noop} className="text-link">View all services <b>→</b></a></div><div className="promo-grid"><article className="promo green"><p>YOUR NEXT CHAPTER</p><h3>A home that feels<br/>like yours.</h3><a href="#" onClick={noop}>Explore home loans →</a><div className="house">⌂</div></article><article className="promo peach"><p>CARDS THAT FIT</p><h3>More ways to pay,<br/>more freedom.</h3><a href="#" onClick={noop}>Explore cards →</a><div className="card-art">◧</div></article><article className="promo dark"><p>PRONOMIA</p><h3>Benefits made<br/>for you.</h3><a href="#" onClick={noop}>Discover pronomia →</a><div className="dots">● ● ●</div></article></div></section>
      <section className="support"><div><p className="eyebrow">HERE WHEN YOU NEED US</p><h2>Let's make banking<br/>easier.</h2></div><div className="support-links"><a href="#" onClick={noop}>Find a branch <b>→</b></a><a href="#" onClick={noop}>Get in touch <b>→</b></a><a href="#" onClick={noop}>Help & support <b>→</b></a></div></section>
    </main>
    <footer><a href="#" className="brand footer-brand" onClick={noop}><i></i><span>bank<br/>of cyprus</span></a><div>© 2026 Hackathon prototype</div><div><a href="#" onClick={noop}>Privacy</a><a href="#" onClick={noop}>Accessibility</a></div></footer>
  </div>
}
export default App
