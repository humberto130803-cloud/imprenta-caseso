import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdAdd, MdRemove } from 'react-icons/md'

function FAQItem({ question, answer, isOpen, onClick }) {
  return (
    <div
      className="rounded-2xl overflow-hidden border transition-all duration-300"
      style={{
        borderColor: isOpen ? 'var(--color-primary)' : 'rgba(212,184,150,0.2)',
        background: isOpen ? 'rgba(107,66,38,0.12)' : 'rgba(255,255,255,0.03)',
      }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={onClick}
      >
        <span
          className="font-semibold text-base"
          style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-heading)' }}
        >
          {question}
        </span>
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: isOpen ? 'var(--color-primary)' : 'rgba(212,184,150,0.15)',
            color: 'var(--color-accent)',
          }}
        >
          {isOpen ? <MdRemove size={18} /> : <MdAdd size={18} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p
              className="px-6 pb-5 text-sm leading-relaxed"
              style={{ color: 'rgba(245,236,215,0.75)', fontFamily: 'var(--font-body)' }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      className="py-20 px-5"
      style={{ background: 'var(--color-charcoal)' }}
    >
      <div className="max-w-3xl mx-auto">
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
            Preguntas frecuentes
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
          >
            ¿Tienes dudas?
          </h2>
          <p
            className="mt-3 text-base max-w-md mx-auto"
            style={{ color: 'rgba(245,236,215,0.6)', fontFamily: 'var(--font-body)' }}
          >
            Aquí respondemos las preguntas más comunes. ¿No encuentras lo que buscas? Escríbenos.
          </p>
        </motion.div>

        <div className="space-y-3">
          {siteConfig.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p
            className="text-sm mb-4"
            style={{ color: 'rgba(245,236,215,0.6)', fontFamily: 'var(--font-body)' }}
          >
            ¿Tienes otra pregunta?
          </p>
          <a
            href={`${siteConfig.whatsapp}?text=${encodeURIComponent('Hola, tengo una pregunta sobre sus servicios.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
            style={{ background: 'var(--color-primary)', color: 'var(--color-accent)' }}
          >
            Pregúntanos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
