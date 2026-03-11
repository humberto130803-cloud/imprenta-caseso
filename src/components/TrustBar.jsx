import { motion } from 'framer-motion'
import { MdStar, MdVerified, MdLocalParking, MdPeople } from 'react-icons/md'

const stats = [
  {
    icon: <MdStar size={28} />,
    value: '4.5 ★',
    label: 'Calificación en Google',
  },
  {
    icon: <MdVerified size={28} />,
    value: '101%',
    label: 'Recomendados por clientes',
  },
  {
    icon: <MdLocalParking size={28} />,
    value: 'Amplio',
    label: 'Estacionamiento disponible',
  },
  {
    icon: <MdPeople size={28} />,
    value: 'Personal',
    label: 'Atención individualizada',
  },
]

export default function TrustBar() {
  return (
    <section
      id="confianza"
      className="py-12 px-5"
      style={{ background: 'var(--color-primary)' }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex flex-col items-center text-center gap-2 py-4"
          >
            <div style={{ color: 'var(--color-kraft)' }}>{stat.icon}</div>
            <p
              className="text-2xl font-bold"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-accent)' }}
            >
              {stat.value}
            </p>
            <p
              className="text-xs opacity-80"
              style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)' }}
            >
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
