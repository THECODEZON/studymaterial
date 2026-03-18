import { motion } from 'framer-motion'
import { AppProvider, useApp } from './context/AppContext'
import Dashboard from './components/Dashboard'
import Library from './components/Library'
import Quizzes from './components/Quizzes'
import Flashcards from './components/Flashcards'
import Notes from './components/Notes'
import Analytics from './components/Analytics'
import TopNavbar from './components/TopNavbar'
import Sidebar from './components/Sidebar'
import AIChat from './components/AIChat'
import AIOrb from './components/AIOrb'
import ToastContainer from './components/ToastContainer'

const sections = {
  dashboard: Dashboard,
  library: Library,
  quizzes: Quizzes,
  flashcards: Flashcards,
  notes: Notes,
  analytics: Analytics
}

function AppContent() {
  const { state } = useApp()
  const CurrentSection = sections[state.currentSection]

  return (
    <div className="relative min-h-screen bg-navy-950">
      {/* Background mesh */}
      <div 
        className="bg-mesh fixed inset-0 z-0 animate-mesh-shift"
        style={{
          background: state.isDarkMode 
            ? 'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(109,40,217,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 70% at 80% 80%, rgba(251,191,36,0.08) 0%, transparent 55%), radial-gradient(ellipse 70% 50% at 60% 30%, rgba(139,92,246,0.10) 0%, transparent 50%), #05071A'
            : 'radial-gradient(ellipse 80% 60% at 20% 10%, rgba(139,92,246,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 70% at 80% 80%, rgba(251,191,36,0.06) 0%, transparent 55%), #F0F4FF'
        }}
      />

      {/* Main layout */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <TopNavbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          
          {/* Main content */}
          <main className="main-content flex-1 overflow-y-auto relative z-10 p-6">
            <motion.div
              key={state.currentSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentSection />
            </motion.div>
          </main>
        </div>
      </div>

      {/* AI Chat */}
      <AIChat />
      
      {/* AI Orb */}
      <AIOrb />
      
      {/* Toast Container */}
      <ToastContainer />
    </div>
  )
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}

export default App
