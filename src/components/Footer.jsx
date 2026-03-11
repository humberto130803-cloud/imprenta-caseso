import { siteConfig } from '../siteConfig'
import { MdLocationOn, MdPhone, MdWhatsapp } from 'react-icons/md'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="py-14 px-5"
      style={{ background: '#1A1A1A' }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 rounded-full overflow-hidden border-2"
              style={{ borderColor: 'var(--color-kraft)' }}
            >
              <img src="/maps_photo_1.jpg" alt="CASESO" className="w-full h-full object-cover" />
            </div>
            <span
              className="text-xl font-bold"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
            >
              Imprenta CASESO
            </span>
          </div>
          <p
            className="text-sm leading-relaxed mb-4"
            style={{ color: 'rgba(245,236,215,0.55)', fontFamily: 'var(--font-body)' }}
          >
            Diseño e impresión de calidad en Panamá. Tu aliado creativo para tarjetas, flyers, etiquetas y más.
          </p>
          <p
            className="text-xs italic"
            style={{ fontFamily: 'var(--font-accent)', color: 'var(--color-kraft)', fontSize: '1rem' }}
          >
            "Tu visión, impresa con pasión"
          </p>
        </div>

        {/* Links */}
        <div>
          <p
            className="font-semibold text-sm uppercase tracking-widest mb-4"
            style={{ color: 'var(--color-kraft)', fontFamily: 'var(--font-body)' }}
          >
            Navegación
          </p>
          <ul className="space-y-2">
            {[
              { label: 'Inicio', href: '#inicio' },
              { label: 'Nosotros', href: '#nosotros' },
              { label: 'Servicios', href: '#servicios' },
              { label: 'Reseñas', href: '#resenas' },
              { label: 'Ubicación', href: '#ubicacion' },
              { label: 'Preguntas frecuentes', href: '#faq' },
            ].map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'rgba(245,236,215,0.6)', fontFamily: 'var(--font-body)' }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p
            className="font-semibold text-sm uppercase tracking-widest mb-4"
            style={{ color: 'var(--color-kraft)', fontFamily: 'var(--font-body)' }}
          >
            Contacto
          </p>
          <div className="space-y-3">
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm hover:opacity-80 transition-opacity"
              style={{ color: 'rgba(245,236,215,0.6)', fontFamily: 'var(--font-body)' }}
            >
              <MdLocationOn size={18} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-kraft)' }} />
              {siteConfig.address}
            </a>
            <a
              href="tel:5075130094"
              className="flex items-center gap-3 text-sm hover:opacity-80 transition-opacity"
              style={{ color: 'rgba(245,236,215,0.6)', fontFamily: 'var(--font-body)' }}
            >
              <MdPhone size={18} style={{ color: 'var(--color-kraft)' }} />
              {siteConfig.phone}
            </a>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm hover:opacity-80 transition-opacity"
              style={{ color: 'rgba(245,236,215,0.6)', fontFamily: 'var(--font-body)' }}
            >
              <MdWhatsapp size={18} style={{ color: '#25D366' }} />
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="max-w-6xl mx-auto mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 border-t"
        style={{ borderColor: 'rgba(245,236,215,0.1)' }}
      >
        <p
          className="text-xs"
          style={{ color: 'rgba(245,236,215,0.35)', fontFamily: 'var(--font-body)' }}
        >
          © {year} Imprenta CASESO. Todos los derechos reservados.
        </p>
        <p
          className="text-xs"
          style={{ color: 'rgba(245,236,215,0.35)', fontFamily: 'var(--font-body)' }}
        >
          Desarrollado por{' '}
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
            style={{ color: 'var(--color-kraft)' }}
          >
            Axiom Software & AI Solutions
          </a>
        </p>
      </div>
    </footer>
  )
}
