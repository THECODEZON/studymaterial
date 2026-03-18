import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function ThemeToggle() {
  const { state, actions } = useApp()

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={actions.toggleTheme}
      className="relative w-12 h-6 bg-navy-800 rounded-full cursor-pointer transition-colors duration-300 border border-violet-700/30"
      title="Toggle theme"
    >
      <motion.div
        animate={{
          x: state.isDarkMode ? 24 : 0
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-lg flex items-center justify-center"
      >
        {state.isDarkMode ? (
          <Moon size={10} className="text-violet-600" />
        ) : (
          <Sun size={10} className="text-amber-500" />
        )}
      </motion.div>
    </motion.button>
  )
}
