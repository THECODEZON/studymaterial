import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function FocusCard({ task, onAction }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="focus-card glass rounded-xl p-3 cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${task.color} flex-shrink-0`} />
        <span className="text-sm font-medium flex-1">{task.title}</span>
        <span className="text-xs text-slate-400">{task.duration}</span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={14} />
        </motion.div>
      </div>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="focus-card-body mt-3 ml-5 text-sm text-slate-300 border-l-2 border-violet-700/40 pl-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p>{task.description}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation()
                onAction(task.action.section)
                if (typeof window !== 'undefined' && window.showToast) {
                  window.showToast(`📋 Opening ${task.action.section}...`, 'info')
                }
              }}
              className="mt-2 text-xs btn-glow px-3 py-1.5 rounded-lg text-white"
            >
              {task.action.label}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
