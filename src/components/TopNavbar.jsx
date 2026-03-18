import { motion } from 'framer-motion'
import { useState } from 'react'
import { Menu, Search, Bell, User, Sparkles, Flame, Zap, Settings, LogOut, HelpCircle, Target, Sun, Moon } from 'lucide-react'
import { useApp } from '../context/AppContext'
import NotificationDropdown from './NotificationDropdown'
import AvatarDropdown from './AvatarDropdown'
import ThemeToggle from './ThemeToggle'

export default function TopNavbar() {
  const { state, actions } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showAvatar, setShowAvatar] = useState(false)

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    // Command palette logic would go here
  }

  const unreadCount = state.notifications.filter(n => !n.read).length

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="top-navbar relative z-50 flex items-center gap-3 px-4 py-2.5 glass-solid border-b border-violet-700/20 flex-shrink-0"
    >
      {/* Sidebar toggle + Logo */}
      <button 
        onClick={actions.toggleSidebar}
        className="p-2 rounded-lg hover:bg-violet-700/20 transition-colors flex-shrink-0"
        title="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Modern Logo */}
        <div className="relative">
          <div className="w-7 h-7 bg-gradient-to-br from-violet-400 to-violet-600 rounded-lg flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <div className="absolute -inset-1 bg-gradient-to-br from-violet-400 to-violet-600 rounded-lg opacity-30 blur-sm"></div>
        </div>
        <span className="font-serif text-lg font-normal hidden sm:block">
          <span className="text-violet-400">Lumina</span>
          <span className="text-slate-400 text-sm font-sans font-light ml-1">• Forge</span>
        </span>
      </div>

      {/* Global search */}
      <div className="flex-1 max-w-md mx-auto relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
        <input 
          id="global-search"
          type="text" 
          placeholder="Search everything... ⌘K"
          value={searchQuery}
          onChange={handleSearch}
          className="w-full bg-navy-800/50 border border-violet-700/20 rounded-xl pl-10 pr-12 py-2 text-sm outline-none focus:border-violet-500/60 focus:shadow-[0_0_0_3px_rgba(124,58,237,0.15)] placeholder:text-slate-500 transition-all"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-mono">⌘K</span>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Ask Lumina AI button */}
        <button 
          onClick={actions.toggleAIChat}
          className="ai-sparkle btn-glow text-white text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 hidden sm:flex"
        >
          <Sparkles size={12} className="text-amber-300" />
          Ask Lumina
        </button>

        {/* Streak */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 glass px-3 py-1.5 rounded-xl cursor-pointer" 
          onClick={actions.incrementStreak} 
          title="Click to celebrate!"
        >
          <span className="streak-flame" id="streak-flame">
            <Flame size={16} className="text-amber-400" />
          </span>
          <span className="text-sm font-semibold text-amber-400">{state.streakCount}</span>
        </motion.div>

        {/* XP counter */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-xl hidden md:flex cursor-pointer" 
          onClick={() => actions.addXP(10)} 
          title="+10 XP"
        >
          <Zap size={14} className="text-violet-400" />
          <span className="text-sm font-semibold text-violet-300">{state.xpCount}</span>
          <span className="text-xs text-slate-500">XP</span>
        </motion.div>

        {/* Notification bell */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowAvatar(false)
            }}
            className="relative p-2 rounded-xl hover:bg-violet-700/20 transition-colors"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="notif-badge absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifications && (
            <NotificationDropdown 
              notifications={state.notifications}
              onClose={() => setShowNotifications(false)}
              onMarkRead={actions.markNotificationRead}
            />
          )}
        </div>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Avatar dropdown */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowAvatar(!showAvatar)
              setShowNotifications(false)
            }}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-amber-400 flex items-center justify-center text-sm font-bold text-white"
          >
            {state.user.avatar}
          </button>
          {showAvatar && (
            <AvatarDropdown 
              user={state.user}
              onClose={() => setShowAvatar(false)}
            />
          )}
        </div>
      </div>
    </motion.nav>
  )
}
