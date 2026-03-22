import { useState, useEffect } from 'react'

const NAV = ['Home', 'Menu', 'Promos', 'Order', 'About', 'Contact']

export default function Navbar({ cartCount }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-5 md:px-[5%]
        ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="font-display text-2xl text-brown">
            Sip<span className="text-caramel">Sip</span> 🧋
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-6 list-none">
            {NAV.map(n => (
              <li key={n}>
                <a href={`#${n.toLowerCase()}`}
                  className="text-muted font-semibold text-sm hover:text-caramel transition-colors">
                  {n}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#order"
              className="relative bg-caramel text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-brown transition-colors">
              Order Now
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </a>
          </div>

          {/* Mobile right */}
          <div className="flex md:hidden items-center gap-2">
            {cartCount > 0 && (
              <a href="#order" className="relative">
                <span className="text-xl">🛒</span>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </a>
            )}
            <button onClick={() => setMenuOpen(o => !o)}
              className="flex flex-col gap-1.5 p-1 bg-none border-none cursor-pointer"
              aria-label="Toggle menu">
              <span className={`block h-0.5 bg-brown rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} style={{ width: 20 }} />
              <span className={`block h-0.5 bg-brown rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} style={{ width: 20 }} />
              <span className={`block h-0.5 bg-brown rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} style={{ width: 20 }} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-16 left-0 right-0 bg-white/98 backdrop-blur-md border-b border-amber-100 transition-all duration-300 ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'}`}>
          <div className="flex flex-col px-5 py-3">
            {NAV.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-sm font-semibold text-muted border-b border-amber-50 hover:text-caramel transition-colors last:border-0">
                {n}
              </a>
            ))}
            <a href="#order" onClick={() => setMenuOpen(false)}
              className="mt-3 mb-2 text-center py-3 rounded-full bg-caramel text-white font-bold text-sm">
              🧋 Order Now
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
