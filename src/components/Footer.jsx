import { Link } from 'react-router-dom'
import { COMPANY } from '../data/constants'

const footerLinks = {
  pages: [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/solutions', label: 'Solutions' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ],
  services: [
    { to: '/services#ai-chatbot', label: 'AI Chatbots' },
    { to: '/services#digital-transformation', label: 'Digital Transformation' },
    { to: '/services#automation', label: 'Automation' },
  ],
  connect: [
    { href: '#', label: 'LinkedIn' },
    { href: '#', label: 'Twitter' },
  ],
}

export default function Footer() {
  return (
    <footer className="mt-30 border-t border-slate-800/80 bg-slate-900/30">
      <div className="container-narrow py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16">
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="text-lg font-bold tracking-tight hover:text-primary-400 transition-colors"
            >
              Wisely <span className="text-primary-500">Technologies</span>
            </Link>
            <p className="mt-4 text-[15px] text-slate-400 leading-relaxed max-w-xs">
              {COMPANY.tagline}
            </p>
            <p className="mt-4 text-sm text-slate-500 leading-relaxed">
              {COMPANY.address}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 mb-5">
              Pages
            </h4>
            <ul className="space-y-3">
              {footerLinks.pages.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[15px] text-slate-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[15px] text-slate-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 mb-5">
              Connect
            </h4>
            <ul className="space-y-3">
              {footerLinks.connect.map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => href === '#' && e.preventDefault()}
                    className="text-[15px] text-slate-400 hover:text-primary-400 transition-colors duration-200 cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-800/60">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Wisely Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
