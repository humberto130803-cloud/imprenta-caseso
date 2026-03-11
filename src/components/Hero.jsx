import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdWhatsapp, MdKeyboardArrowDown } from 'react-icons/md'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex items-center justify-center overflow-hidden isolate"
      style={{
        minHeight: '100dvh',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80)',
        }}
      />
      {/* Layered overlays for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(46,46,46,0.88) 0%, rgba(107,66,38,0.75) 50%, rgba(46,46,46,0.92) 100%)',
        }}
      />
      {/* Organic texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 50%, var(--color-kraft) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, var(--color-secondary) 0%, transparent 50%)',
        }}
      />

      {/* Decorative ink-splash shapes */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-10 rounded-full"
        style={{
          background: 'var(--color-kraft)',
          filter: 'blur(80px)',
          transform: 'translate(30%, -30%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 opacity-10 rounded-full"
        style={{
          background: 'var(--color-secondary)',
          filter: 'blur(60px)',
          transform: 'translate(-30%, 30%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm uppercase tracking-widest mb-4 font-medium"
          style={{ color: 'var(--color-kraft)', fontFamily: 'var(--font-body)' }}
        >
          Panamá · Diseño e Impresión
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-bold leading-tight mb-3"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            color: 'var(--color-accent)',
          }}
        >
          Imprenta{' '}
          <span style={{ color: 'var(--color-kraft)' }}>CASESO</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl mb-3"
          style={{ fontFamily: 'var(--font-accent)', color: 'var(--color-accent)', opacity: 0.9 }}
        >
          Tu visión, impresa con pasión
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base md:text-lg mb-10 max-w-xl mx-auto"
          style={{ color: 'rgba(245,236,215,0.75)', fontFamily: 'var(--font-body)' }}
        >
          Tarjetas de presentación, flyers, etiquetas y más. Calidad premium con atención personalizada.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={`${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: '#25D366',
              color: 'white',
              boxShadow: '0 4px 24px rgba(37,211,102,0.35)',
            }}
          >
            <MdWhatsapp size={22} />
            Escríbenos por WhatsApp
          </a>
          <a
            href="#servicios"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base border-2 transition-all duration-300 hover:scale-105"
            style={{
              borderColor: 'var(--color-accent)',
              color: 'var(--color-accent)',
              background: 'transparent',
            }}
          >
            Ver servicios
          </a>
        </motion.div>
      </div>

      {/* Scroll arrow */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => document.getElementById('confianza')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-xs uppercase tracking-widest" style={{ color: 'rgba(245,236,215,0.5)', fontFamily: 'var(--font-body)' }}>
          Descubre más
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ color: 'rgba(245,236,215,0.5)' }}
        >
          <MdKeyboardArrowDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}
