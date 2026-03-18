import { motion, AnimatePresence } from 'framer-motion'
import { Settings, User, LogOut } from 'lucide-react'

export default function AvatarDropdown({ user, onClose }) {
  const handleAction = (action) => {
    if (typeof window !== 'undefined' && window.showToast) {
      switch(action) {
        case 'settings':
          window.showToast('⚙️ Settings coming soon!', 'info')
          break
        case 'profile':
          window.showToast('👤 Profile coming soon!', 'info')
          break
        case 'logout':
          window.showToast('👋 See you soon, ' + user.name + '!', 'success')
          break
      }
    }
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="hidden absolute right-0 top-12 w-44 glass-solid rounded-xl overflow-hidden shadow-2xl z-50"
      >
        <div className="px-4 py-3 border-b border-violet-700/20">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-slate-400">{user.email}</p>
        </div>
        <div className="py-1">
          <button className="w-full text-left px-4 py-2 text-sm hover:bg-violet-700/15 transition-colors flex items-center gap-2" onClick={() => handleAction('settings')}>
            <Settings size={14} />
            Settings
          </button>
          <button className="w-full text-left px-4 py-2 text-sm hover:bg-violet-700/15 transition-colors flex items-center gap-2" onClick={() => handleAction('profile')}>
            <User size={14} />
            Profile
          </button>
          <button className="w-full text-left px-4 py-2 text-sm hover:bg-red-500/10 text-red-400 transition-colors flex items-center gap-2" onClick={() => handleAction('logout')}>
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
