import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'
import { MdWhatsapp } from 'react-icons/md'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.4, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-2xl"
      style={{
        background: '#25D366',
        color: 'white',
        boxShadow: '0 4px 24px rgba(37,211,102,0.45)',
      }}
      aria-label="Contactar por WhatsApp"
    >
      <MdWhatsapp size={30} />
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-30"
        style={{ background: '#25D366' }}
      />
    </motion.a>
  )
}
