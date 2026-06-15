import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logos/logoo.png'
import useAuth from '../../hooks/useAuth'

// Navigation links configuration with paths for routing
const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Restaurants', path: '/restaurants' },
  { label: 'About Us', path: '/about' },
]

/**
 * Navbar Component
 * 
 * Main navigation bar with:
 * - Responsive design (desktop and mobile)
 * - Scroll effect styling
 * - Active route highlighting
 * - Mobile hamburger menu
 */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const { isAuthenticated } = useAuth()
  const orderPath = isAuthenticated ? '/checkout' : '/login?redirect=%2Fcheckout'

  // Handle scroll effect for navbar styling
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-sm ${
        isScrolled
          ? 'border-b border-[#52b788]/25 bg-white/90 shadow-[0_18px_60px_rgba(18,55,42,0.12)]'
          : 'border-b border-white/50 bg-[#fffdf8]/80'
      }`}
    >
      <div
        className={`mx-auto flex max-w-full lg:max-w-[1400px] items-center justify-between px-4 sm:px-6 md:px-8 transition-all duration-300 ${
          isScrolled ? 'py-2 sm:py-2.5' : 'py-3 sm:py-4'
        }`}
      >
        {/* Logo - Links to home */}
        <Link to="/" className="flex items-center gap-3 transition-all duration-300">
          <img
            src={logo}
            alt="NomNum logo"
            className={`rounded-2xl object-contain transition-all duration-300 ${
              isScrolled
                ? 'h-12 w-12 sm:h-14 sm:w-14 shadow-sm'
                : 'h-14 w-14 sm:h-16 sm:w-16 shadow-none'
            }`}
          />
          <div
            className={`hidden sm:flex flex-col leading-none transition-all duration-300 ${
              isScrolled ? 'opacity-80' : 'opacity-100'
            }`}
          >
            {/* Brand name can be added here */}
          </div>
        </Link>
        {/* Desktop Navigation Menu */}
        <nav className="ml-auto hidden items-center gap-9 pr-8 text-lg font-bold text-[#12372A] lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative inline-flex items-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52b788] ${
                location.pathname === item.path
                  ? 'text-[#F77F00]'
                  : 'hover:text-[#F77F00]'
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
              {/* Underline animation on hover/active */}
              <span
                className={`pointer-events-none absolute -bottom-1 left-0 h-0.5 w-full transform bg-[#F77F00] transition-transform duration-200 ${
                  location.pathname === item.path
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Order Now Button */}
          <Link
            to={orderPath}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#12372A] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-[#1B5E4A] active:scale-95"
          >
            Order Now
          </Link>

          {/* Profile Menu Button - Desktop */}
          <Link
            to={isAuthenticated ? '/profile' : '/login'}
            className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF7EE] text-[#12372A] transition hover:bg-[#d5f0df] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52b788]"
            aria-label={isAuthenticated ? 'Open profile' : 'Login'}
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF7EE] text-[#12372A] transition hover:bg-[#d5f0df] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#52b788] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close mobile menu' : 'Open mobile menu'}
            onClick={() => setMobileOpen((value) => !value)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Shows when hamburger is clicked */}
      <div
        className={`lg:hidden overflow-hidden bg-white/95 transition-[max-height,opacity] duration-300 ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-2 border-t border-[#52b788]/30 px-4 py-4">
          {/* Mobile Navigation Links */}
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                location.pathname === item.path
                  ? 'bg-[#12372A] text-white'
                  : 'text-[#12372A] hover:bg-[#EAF7EE] hover:text-[#F77F00]'
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          {/* Mobile Order Now Button */}
          <Link
            to={orderPath}
            className="block rounded-lg bg-[#12372A] px-4 py-3 text-center text-sm font-semibold text-white transition duration-200 hover:bg-[#1B5E4A]"
            onClick={() => setMobileOpen(false)}
          >
            Order Now
          </Link>

          <Link
            to={isAuthenticated ? '/profile' : '/login'}
            className="block rounded-lg bg-white px-4 py-3 text-center text-sm font-semibold text-[#12372A] ring-1 ring-[#d5f0df] transition duration-200 hover:bg-[#EAF7EE]"
            onClick={() => setMobileOpen(false)}
          >
            {isAuthenticated ? 'Profile' : 'Login'}
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar
