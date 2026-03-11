import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdStar, MdFormatQuote } from 'react-icons/md'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <MdStar
          key={s}
          size={18}
          style={{ color: s <= rating ? '#F5A623' : 'rgba(245,236,215,0.2)' }}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="relative py-20 px-5 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1544982503-9f984c14501a?w=1200&q=80)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(107,66,38,0.92)',
        }}
      />

      {/* Organic blobs */}
      <div
        className="absolute top-0 right-0 w-64 h-64 opacity-20 rounded-full"
        style={{
          background: 'var(--color-secondary)',
          filter: 'blur(50px)',
          transform: 'translate(20%, -20%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p
            className="text-sm uppercase tracking-widest mb-3 font-medium"
            style={{ color: 'var(--color-kraft)', fontFamily: 'var(--font-body)' }}
          >
            Lo que dicen de nosotros
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold mb-3"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
          >
            Reseñas de Clientes
          </h2>
          <div className="flex items-center justify-center gap-3 mt-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <MdStar key={s} size={22} style={{ color: s <= 4 ? '#F5A623' : 'rgba(245,236,215,0.3)' }} />
              ))}
            </div>
            <span
              className="text-lg font-semibold"
              style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-heading)' }}
            >
              4.5 / 5.0
            </span>
            <span
              className="text-sm opacity-70"
              style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)' }}
            >
              en Google
            </span>
          </div>
        </motion.div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl p-6"
              style={{
                background: 'rgba(245,236,215,0.08)',
                border: '1px solid rgba(245,236,215,0.2)',
                backdropFilter: 'blur(6px)',
              }}
            >
              {/* Big quote icon */}
              <MdFormatQuote
                size={40}
                className="absolute top-4 right-4 opacity-20"
                style={{ color: 'var(--color-accent)' }}
              />

              <StarRating rating={review.rating} />

              <p
                className="mt-4 mb-5 text-sm leading-relaxed italic"
                style={{
                  fontFamily: 'var(--font-accent)',
                  color: 'var(--color-accent)',
                  fontSize: '1.05rem',
                  opacity: 0.9,
                }}
              >
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 border-t pt-4" style={{ borderColor: 'rgba(245,236,215,0.15)' }}>
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: 'var(--color-primary)', color: 'var(--color-accent)' }}
                >
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p
                    className="font-semibold text-sm"
                    style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)' }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-xs opacity-60"
                    style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)' }}
                  >
                    Cliente verificado
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
