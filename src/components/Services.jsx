import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import {
  MdBadge,
  MdOutlineDocumentScanner,
  MdLabel,
  MdCelebration,
  MdBrush,
  MdPrint,
} from 'react-icons/md'

const iconMap = {
  MdBadge: MdBadge,
  MdOutlineDocumentScanner: MdOutlineDocumentScanner,
  MdLabel: MdLabel,
  MdCelebration: MdCelebration,
  MdBrush: MdBrush,
  MdPrint: MdPrint,
}

const serviceImages = [
  'https://images.unsplash.com/photo-1542621334-a254cf47733d?w=600&q=80',
  'https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&q=80',
  'https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=600&q=80',
  'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&q=80',
  'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=600&q=80',
  'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=600&q=80',
]

export default function Services() {
  return (
    <section
      id="servicios"
      className="py-20 px-5 overflow-hidden isolate"
      style={{ background: 'var(--color-charcoal)', WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm uppercase tracking-widest mb-3 font-medium"
            style={{ color: 'var(--color-kraft)', fontFamily: 'var(--font-body)' }}
          >
            Lo que hacemos
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
          >
            Nuestros Servicios
          </h2>
          <p
            className="max-w-xl mx-auto text-base"
            style={{ color: 'rgba(245,236,215,0.65)', fontFamily: 'var(--font-body)' }}
          >
            Desde el diseño hasta la impresión final, te acompañamos en cada paso del proceso creativo.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || MdPrint
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden cursor-default"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,184,150,0.15)' }}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={serviceImages[i]}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to bottom, rgba(46,46,46,0.2), rgba(46,46,46,0.8))',
                    }}
                  />
                  <div
                    className="absolute bottom-3 left-4 p-2 rounded-xl"
                    style={{ background: 'var(--color-primary)', color: 'var(--color-accent)' }}
                  >
                    <Icon size={22} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'rgba(245,236,215,0.65)', fontFamily: 'var(--font-body)' }}
                  >
                    {service.description}
                  </p>
                  <a
                    href={`${siteConfig.whatsapp}?text=${encodeURIComponent(`Hola, me interesa el servicio de ${service.title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-4 text-sm font-semibold transition-colors duration-200 hover:opacity-80"
                    style={{ color: 'var(--color-kraft)', fontFamily: 'var(--font-body)' }}
                  >
                    Solicitar cotización →
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p
            className="mb-4 text-base"
            style={{ color: 'rgba(245,236,215,0.7)', fontFamily: 'var(--font-body)' }}
          >
            ¿No encuentras lo que buscas? Consúltanos directamente.
          </p>
          <a
            href={`${siteConfig.whatsapp}?text=${encodeURIComponent('Hola, tengo una consulta sobre sus servicios de impresión.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{ background: 'var(--color-cta)', color: 'white' }}
          >
            Consultar ahora
          </a>
        </motion.div>
      </div>
    </section>
  )
}
