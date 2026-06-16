import { motion } from 'framer-motion'
import { site } from '../../data/site'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.92 }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-7 sm:right-7"
    >
      {/* Pulsing ring */}
      <span className="absolute right-0 grid h-14 w-14 place-items-center">
        <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-500/30" />
      </span>

      <span className="pointer-events-none hidden max-w-0 overflow-hidden whitespace-nowrap rounded-full glass-strong px-0 py-2.5 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:max-w-[180px] group-hover:px-4 group-hover:opacity-100 sm:block">
        Chat with us
      </span>

      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative grid h-14 w-14 place-items-center rounded-full border border-emerald-300/30 bg-emerald-500/90 text-white shadow-[0_10px_40px_-10px_rgba(16,185,129,0.7)] backdrop-blur"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white">
          <path d="M16.04 4C9.4 4 4 9.4 4 16.04c0 2.12.56 4.18 1.6 6L4 28l6.1-1.58a12 12 0 0 0 5.94 1.52h.01C22.7 27.94 28 22.6 28 15.96 28 9.4 22.68 4 16.04 4Zm0 21.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.62.95.97-3.53-.24-.36a9.86 9.86 0 0 1-1.5-5.27c0-5.46 4.44-9.9 9.92-9.9 2.65 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c-.01 5.46-4.45 9.9-9.92 9.9Zm5.45-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </motion.span>
    </motion.a>
  )
}
