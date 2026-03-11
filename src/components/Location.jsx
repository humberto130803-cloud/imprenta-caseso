import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdLocationOn, MdPhone, MdWhatsapp, MdAccessTime } from 'react-icons/md'

export default function Location() {
  return (
    <section
      id="ubicacion"
      className="py-20 px-5"
      style={{ background: 'var(--color-accent)' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p
            className="text-sm uppercase tracking-widest mb-3 font-medium"
            style={{ color: 'var(--color-secondary-dark)', fontFamily: 'var(--font-body)' }}
          >
            ¿Cómo llegamos?
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-charcoal)' }}
          >
            Ubicación y Contacto
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {/* Address */}
            <div
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{ background: 'white', boxShadow: '0 2px 20px rgba(107,66,38,0.08)' }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--color-primary)', color: 'var(--color-accent)' }}
              >
                <MdLocationOn size={22} />
              </div>
              <div>
                <p
                  className="font-semibold text-sm mb-1"
                  style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
                  Dirección
                </p>
                <p
                  className="text-sm"
                  style={{ color: 'rgba(46,46,46,0.7)', fontFamily: 'var(--font-body)' }}
                >
                  {siteConfig.address}
                </p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold mt-1 inline-block hover:opacity-80"
                  style={{ color: 'var(--color-cta)' }}
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Phone */}
            <div
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{ background: 'white', boxShadow: '0 2px 20px rgba(107,66,38,0.08)' }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'var(--color-secondary)', color: 'white' }}
              >
                <MdPhone size={22} />
              </div>
              <div>
                <p
                  className="font-semibold text-sm mb-1"
                  style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
                  Teléfono
                </p>
                <a
                  href={`tel:5075130094`}
                  className="text-sm hover:opacity-80"
                  style={{ color: 'rgba(46,46,46,0.7)', fontFamily: 'var(--font-body)' }}
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div
              className="flex items-start gap-4 p-5 rounded-2xl"
              style={{ background: 'white', boxShadow: '0 2px 20px rgba(107,66,38,0.08)' }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: '#25D366', color: 'white' }}
              >
                <MdWhatsapp size={22} />
              </div>
              <div>
                <p
                  className="font-semibold text-sm mb-1"
                  style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
                  WhatsApp
                </p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:opacity-80"
                  style={{ color: 'rgba(46,46,46,0.7)', fontFamily: 'var(--font-body)' }}
                >
                  Escríbenos directamente
                </a>
              </div>
            </div>

            {/* Hours */}
            <div
              className="p-5 rounded-2xl"
              style={{ background: 'white', boxShadow: '0 2px 20px rgba(107,66,38,0.08)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-primary-light)', color: 'white' }}
                >
                  <MdAccessTime size={22} />
                </div>
                <p
                  className="font-semibold text-sm"
                  style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                >
                  Horario de Atención
                </p>
              </div>
              <div className="space-y-2">
                {siteConfig.hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span
                      className="font-medium"
                      style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
                    >
                      {h.day}
                    </span>
                    <span
                      style={{
                        color:
                          h.hours === 'Cerrado'
                            ? 'var(--color-cta)'
                            : h.hours === 'Por confirmar'
                            ? 'rgba(46,46,46,0.4)'
                            : 'var(--color-secondary-dark)',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {h.hours}
                    </span>
                  </div>
                ))}
              </div>
              <p
                className="mt-3 text-xs italic opacity-60"
                style={{ color: 'var(--color-charcoal)', fontFamily: 'var(--font-body)' }}
              >
                * Horario completo por confirmar. Consúltanos por WhatsApp.
              </p>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl overflow-hidden shadow-xl"
            style={{ minHeight: '450px' }}
          >
            <iframe
              title="Ubicación Imprenta CASESO"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d971.8!2d-79.5!3d8.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8e476f4b785%3A0x1!2sImprenta+CASESO%2C+Crisol%2C+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '450px', display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
