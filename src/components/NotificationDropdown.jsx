import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'

export default function NotificationDropdown({ notifications, onClose, onMarkRead }) {
  const handleNotificationClick = (id) => {
    onMarkRead(id)
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast('📋 Notification opened!', 'info')
    }
  }

  const handleMarkAllRead = () => {
    notifications.forEach(n => onMarkRead(n.id))
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast('✅ All notifications marked as read!', 'success')
    }
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="hidden absolute right-0 top-12 w-72 glass-solid rounded-xl overflow-hidden shadow-2xl z-50"
      >
        <div className="px-4 py-3 border-b border-violet-700/20 flex items-center justify-between">
          <span className="text-sm font-semibold">Notifications</span>
          <button 
            onClick={handleMarkAllRead}
            className="text-xs text-violet-400 hover:underline"
          >
            Mark all read
          </button>
        </div>
        <div className="divide-y divide-violet-700/10 max-h-64 overflow-y-auto">
          {notifications.map((notification) => (
            <div 
              key={notification.id}
              className="px-4 py-3 hover:bg-violet-700/10 transition-colors cursor-pointer"
              onClick={() => handleNotificationClick(notification.id)}
            >
              <p className="text-sm font-medium">{notification.text}</p>
              <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
