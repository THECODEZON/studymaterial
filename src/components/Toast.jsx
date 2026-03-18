import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, XCircle, Info } from 'lucide-react'
import { useEffect, useState } from 'react'

const toastTypes = {
  success: { icon: CheckCircle, className: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' },
  error: { icon: XCircle, className: 'border-red-500/40 bg-red-500/10 text-red-200' },
  info: { icon: Info, className: 'border-violet-500/40 bg-violet-500/10 text-violet-200' }
}

export default function Toast({ message, type = 'info', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const Icon = toastTypes[type].icon

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className={`toast glass border rounded-xl px-4 py-3 text-sm max-w-xs shadow-2xl flex items-center gap-3 ${toastTypes[type].className}`}
        >
          <Icon size={16} />
          <span className="flex-1">{message}</span>
          <button
            onClick={() => {
              setIsVisible(false)
              setTimeout(onClose, 300)
            }}
            className="text-current/60 hover:text-current transition-colors"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
