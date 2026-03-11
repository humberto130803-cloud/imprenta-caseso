import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdCheckCircle } from 'react-icons/md'

const points = [
  'Calidad de impresión excepcional en cada proyecto',
  'Atención personalizada desde la consulta hasta la entrega',
  'Amplio estacionamiento para tu comodidad',
  'Diseño profesional que habla por tu marca',
]

export default function About() {
  return (
    <section
      id="nosotros"
      className="py-20 px-5 overflow-hidden isolate"
      style={{ background: 'var(--color-accent)', WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div
            className="absolute -top-4 -left-4 w-full h-full rounded-2xl"
            style={{ background: 'var(--color-secondary)', opacity: 0.3, zIndex: 0 }}
          />
          <div
            className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
            style={{ aspectRatio: '4/3' }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
              alt="Taller de diseño e impresión"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom right, transparent 60%, rgba(107,66,38,0.4))',
              }}
            />
          </div>
          {/* Accent badge */}
          <div
            className="absolute -bottom-5 -right-5 z-20 px-5 py-3 rounded-2xl shadow-xl"
            style={{ background: 'var(--color-primary)', color: 'var(--color-accent)' }}
          >
            <p
              className="text-2xl font-bold"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              10/10
            </p>
            <p className="text-xs opacity-80" style={{ fontFamily: 'var(--font-body)' }}>
              según nuestros clientes
            </p>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p
            className="text-sm uppercase tracking-widest mb-3 font-medium"
            style={{ color: 'var(--color-secondary-dark)', fontFamily: 'var(--font-body)' }}
          >
            ¿Quiénes somos?
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5 leading-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Imprimimos tu visión con <span style={{ color: 'var(--color-primary)' }}>detalle y pasión</span>
          </h2>
          <p
            className="text-base mb-4 leading-relaxed"
            style={{ color: 'var(--color-charcoal)', opacity: 0.8, fontFamily: 'var(--font-body)' }}
          >
            En Imprenta CASESO somos más que una imprenta. Somos el aliado creativo de emprendedores, empresas y personas que buscan materiales de impresión que realmente impresionen.
          </p>
          <p
            className="text-base mb-6 leading-relaxed"
            style={{ color: 'var(--color-charcoal)', opacity: 0.8, fontFamily: 'var(--font-body)' }}
          >
            Ubicados en Crisol, Panamá, combinamos tecnología de impresión con talento creativo para ofrecerte resultados que superan tus expectativas.
          </p>

          <ul className="space-y-3 mb-8">
            {points.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <MdCheckCircle
                  size={20}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: 'var(--color-secondary)' }}
                />
                <span
                  className="text-sm"
                  style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
                  {point}
                </span>
              </motion.li>
            ))}
          </ul>

          <a
            href={`${siteConfig.whatsapp}?text=${encodeURIComponent('Hola, me gustaría saber más sobre Imprenta CASESO.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{ background: 'var(--color-primary)', color: 'var(--color-accent)' }}
          >
            Conócenos más
          </a>
        </motion.div>
      </div>
    </section>
  )
}
