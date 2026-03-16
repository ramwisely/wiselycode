import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Footer from './Footer'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-slate-950/98 backdrop-blur-xl border-b border-slate-800/60 shadow-nav'
            : 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/30'
        }`}
      >
        <nav className="container-narrow">
          <div className="flex items-center justify-between h-18 lg:h-22">
            <Link
              to="/"
              className="text-xl font-bold tracking-tight transition-colors duration-200 hover:text-primary-400"
            >
              Wisely <span className="text-primary-500">Technologies</span>
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-3 -m-3 rounded-xl hover:bg-slate-800/50 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            <div
              className={`absolute top-full left-0 right-0 lg:static lg:flex lg:items-center lg:gap-1 bg-slate-950 lg:bg-transparent border-b lg:border-0 border-slate-800/50 lg:py-0 py-5 px-4 lg:px-0 ${
                menuOpen ? 'block' : 'hidden'
              }`}
            >
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-5 lg:px-4 py-2.5 lg:py-2 rounded-lg font-medium text-[15px] transition-all duration-200 ${
                    location.pathname === to
                      ? 'text-primary-400 bg-primary-500/10 lg:bg-transparent'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block mx-4 lg:mx-0 mt-4 lg:mt-0 btn-primary text-sm text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 pt-18 lg:pt-22">{children}</main>

      <Footer />
    </div>
  )
}
