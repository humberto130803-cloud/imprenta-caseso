import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdMenu, MdClose } from 'react-icons/md'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'shadow-lg' : ''
      }`}
      style={{
        background: scrolled
          ? 'rgba(46,46,46,0.97)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-full overflow-hidden border-2 flex-shrink-0"
            style={{ borderColor: 'var(--color-kraft)' }}
          >
            <img src="/maps_photo_1.jpg" alt="CASESO" className="w-full h-full object-cover" />
          </div>
          <span
            className="text-xl font-bold tracking-wide"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
          >
            CASESO
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{
              background: 'var(--color-cta)',
              color: 'white',
              fontFamily: 'var(--font-body)',
            }}
          >
            Contáctanos
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-md"
          onClick={() => setOpen(!open)}
          style={{ color: 'var(--color-accent)' }}
        >
          {open ? <MdClose size={26} /> : <MdMenu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(46,46,46,0.98)' }}
          >
            <div className="px-5 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-2 border-b text-sm font-medium"
                  style={{
                    color: 'var(--color-accent)',
                    borderColor: 'rgba(245,236,215,0.15)',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 px-5 py-3 rounded-full text-sm font-semibold text-center"
                style={{ background: 'var(--color-cta)', color: 'white' }}
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
