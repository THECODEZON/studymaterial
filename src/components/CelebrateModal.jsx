import { motion } from 'framer-motion'
import { Trophy, Flame } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function CelebrateModal({ isOpen, onClose }) {
  const { state, actions } = useApp()

  if (!isOpen) return null

  const handleCelebrate = () => {
    actions.addXP(50)
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast('🎉 +50 XP for your streak!', 'success')
    }
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: 'rgba(5,7,26,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-solid rounded-3xl p-8 text-center max-w-sm mx-4 border border-amber-500/30 shadow-2xl"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-6xl mb-4"
        >
          🏆
        </motion.div>
        <h2 className="font-serif text-2xl mb-2 text-amber-400">
          {state.streakCount}-Day Streak!
        </h2>
        <p className="text-slate-400 text-sm mb-4">
          You're an absolute legend. Keep this fire burning!
        </p>
        <div className="flex justify-center gap-2 mb-5">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                repeatDelay: 0.5,
                delay: i * 0.1
              }}
              className="text-2xl"
            >
              {i % 2 === 0 ? '🔥' : '⭐'}
            </motion.span>
          ))}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCelebrate}
          className="btn-glow text-white text-sm font-semibold px-6 py-3 rounded-xl w-full"
        >
          Keep Grinding! 💪
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
