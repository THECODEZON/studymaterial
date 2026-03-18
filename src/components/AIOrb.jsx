import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function AIOrb() {
  const { actions } = useApp()

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", duration: 0.5, delay: 0.8 }}
      whileHover={{ scale: 1.1, rotate: 180 }}
      whileTap={{ scale: 0.9 }}
      onClick={actions.toggleAIChat}
      className="ai-orb"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 800,
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'conic-gradient(from 0deg, #7C3AED, #A78BFA, #FBBF24, #7C3AED)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 30px rgba(124,58,237,0.5)'
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles size={22} className="text-white" />
      </motion.div>
    </motion.button>
  )
}
