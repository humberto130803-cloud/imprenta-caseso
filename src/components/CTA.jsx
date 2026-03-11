import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdWhatsapp, MdPrint } from 'react-icons/md'

export default function CTA() {
  return (
    <section
      className="relative py-24 px-5 overflow-hidden isolate text-center"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1562564055-71e051d33c19?w=1920&q=80)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(107,66,38,0.93)' }}
      />

      {/* Decorative circles */}
      <div
        className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
        style={{ background: 'var(--color-accent)', filter: 'blur(60px)' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
          style={{ background: 'rgba(245,236,215,0.15)', color: 'var(--color-accent)' }}
        >
          <MdPrint size={32} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
        >
          ¿Listo para dar vida a tu próximo proyecto?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg mb-3"
          style={{ fontFamily: 'var(--font-accent)', color: 'rgba(245,236,215,0.85)', fontSize: '1.3rem' }}
        >
          Cuéntanos tu idea, nosotros la imprimimos.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-base mb-10 max-w-lg mx-auto"
          style={{ color: 'rgba(245,236,215,0.65)', fontFamily: 'var(--font-body)' }}
        >
          Tarjetas de presentación, flyers, etiquetas y más. Diseño profesional con resultados que impresionan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={`${siteConfig.whatsapp}?text=${encodeURIComponent('Hola, quiero solicitar un presupuesto para mi proyecto.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: '#25D366',
              color: 'white',
              boxShadow: '0 4px 24px rgba(37,211,102,0.3)',
            }}
          >
            <MdWhatsapp size={22} />
            Solicitar presupuesto
          </a>
          <a
            href={`tel:5075130094`}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base border-2 transition-all duration-300 hover:scale-105"
            style={{
              borderColor: 'var(--color-accent)',
              color: 'var(--color-accent)',
              background: 'transparent',
            }}
          >
            Llamar: {siteConfig.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
