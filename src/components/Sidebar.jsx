import { motion } from 'framer-motion'
import { 
  LayoutGrid, 
  BookOpen, 
  HelpCircle, 
  CreditCard, 
  FileText, 
  BarChart3, 
  Target, 
  HelpCircle as HelpIcon 
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'quizzes', label: 'Smart Quizzes', icon: HelpCircle },
  { id: 'flashcards', label: 'Flashcards', icon: CreditCard },
  { id: 'notes', label: 'Notes & Mindmaps', icon: FileText },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

export default function Sidebar() {
  const { state, actions } = useApp()

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className={`sidebar glass-solid border-r border-violet-700/20 flex flex-col py-4 px-2 gap-1 overflow-y-auto flex-shrink-0 transition-all duration-300 ${
        state.sidebarCollapsed ? 'collapsed' : ''
      }`}
      style={{ width: state.sidebarCollapsed ? '60px' : '220px' }}
    >
      {/* User greeting */}
      <div className="px-3 py-3 mb-2">
        <div className={`transition-opacity ${state.sidebarCollapsed ? 'opacity-0' : 'opacity-100'}`}>
          <p className="text-xs text-slate-400 sidebar-label">Welcome back 👋</p>
          <p className="text-sm font-semibold sidebar-label text-violet-300">Hey {state.user.name.split(' ')[0]} 🔥</p>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-0.5">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = state.currentSection === item.id
          
          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => actions.setSection(item.id)}
                className={`nav-item w-full ${isActive ? 'active' : ''}`}
                title={state.sidebarCollapsed ? item.label : ''}
              >
                <Icon size={17} className="flex-shrink-0" />
                <span className="sidebar-label">{item.label}</span>
                {state.sidebarCollapsed && (
                  <span className="tooltip absolute left-full ml-2 px-2 py-1 bg-navy-900 text-white text-xs rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    {item.label}
                  </span>
                )}
              </button>
            </motion.div>
          )
        })}
      </nav>

      <div className="flex-1"></div>

      {/* Bottom sidebar stuff */}
      <div className="flex flex-col gap-1 border-t border-violet-700/15 pt-3 mt-2">
        <motion.button
          whileHover={{ scale: 1.02, x: 2 }}
          whileTap={{ scale: 0.98 }}
          onClick={actions.toggleFocusMode}
          className="nav-item text-slate-400"
          title={state.sidebarCollapsed ? 'Focus Mode' : ''}
        >
          <Target size={17} className="flex-shrink-0" />
          <span className="sidebar-label">Focus Mode</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02, x: 2 }}
          whileTap={{ scale: 0.98 }}
          className="nav-item text-slate-400"
          title={state.sidebarCollapsed ? 'Help' : ''}
        >
          <HelpIcon size={17} className="flex-shrink-0" />
          <span className="sidebar-label">Help</span>
        </motion.button>
      </div>

      {/* XP bar at bottom */}
      <div className="px-3 py-2">
        <div className={`flex justify-between text-xs text-slate-400 mb-1 sidebar-label transition-opacity ${
          state.sidebarCollapsed ? 'opacity-0' : 'opacity-100'
        }`}>
          <span>Level 12</span>
          <span>{state.xpCount}/3000</span>
        </div>
        <div className={`h-1.5 bg-navy-800/60 rounded-full overflow-hidden sidebar-label transition-opacity ${
          state.sidebarCollapsed ? 'opacity-0' : 'opacity-100'
        }`}>
          <div 
            className="xp-bar-fill" 
            style={{ width: `${Math.min((state.xpCount / 3000) * 100, 100)}%` }}
          />
        </div>
      </div>
    </motion.aside>
  )
}
