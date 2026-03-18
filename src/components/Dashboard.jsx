import { motion } from 'framer-motion'
import { Clock, TrendingUp, Target, Zap, Flame, Trophy, Plus } from 'lucide-react'
import { useApp } from '../context/AppContext'
import FocusCard from './FocusCard'
import SubjectPills from './SubjectPills'
import DailyXP from './DailyXP'
import CelebrateModal from './CelebrateModal'
import { useState } from 'react'

export default function Dashboard() {
  const { state, actions } = useApp()
  const [showCelebrate, setShowCelebrate] = useState(false)

  const stats = [
    { 
      label: 'Study Time', 
      value: '4h', 
      subValue: '32m', 
      change: '+18% vs last week', 
      color: 'text-white',
      subColor: 'text-violet-400',
      changeColor: 'text-emerald-400',
      delay: 0.05
    },
    { 
      label: 'Cards Reviewed', 
      value: '148', 
      change: '+32 today', 
      color: 'text-white',
      changeColor: 'text-emerald-400',
      delay: 0.1
    },
    { 
      label: 'Quiz Score', 
      value: '87', 
      subValue: '%', 
      change: '7-day average', 
      color: 'text-white',
      subColor: 'text-amber-400',
      changeColor: 'text-slate-400',
      delay: 0.15
    },
    { 
      label: 'XP Earned', 
      value: state.xpCount.toString(), 
      change: '+340 this week', 
      color: 'text-violet-300',
      changeColor: 'text-amber-400',
      delay: 0.2
    }
  ]

  const focusTasks = [
    {
      id: 1,
      title: 'Linear Algebra — Eigenvalues & Eigenvectors',
      duration: '45 min',
      color: 'bg-violet-400',
      description: 'Review chapter 5 notes, complete 3 practice problems, watch the 3Blue1Brown video on eigenvectors.',
      action: { label: 'Take Quiz →', section: 'quizzes' }
    },
    {
      id: 2,
      title: 'Organic Chemistry — Reaction Mechanisms',
      duration: '30 min',
      color: 'bg-amber-400',
      description: 'SN1 vs SN2 mechanisms. Focus on nucleophile strength & leaving group ability. Do flashcard deck.',
      action: { label: 'Open Flashcards →', section: 'flashcards' }
    },
    {
      id: 3,
      title: 'Machine Learning — Backpropagation',
      duration: '60 min',
      color: 'bg-emerald-400',
      description: 'Implement backprop from scratch in numpy. Read Chapter 6 of Deep Learning Book. Review your notes.',
      action: { label: 'Open Notes →', section: 'notes' }
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="section active"
    >
      {/* Hero greeting */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h1 className="font-serif text-3xl mb-1">
          Hey {state.user.name.split(' ')[0]} 👋 <span className="text-violet-400">Your {state.streakCount}-day streak is fire</span>
          <motion.span 
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            onClick={actions.incrementStreak}
            className="inline-block ml-2 cursor-pointer"
          >
            <Flame className="streak-flame" size={24} />
          </motion.span>
        </h1>
        <p className="text-slate-400 text-sm">Thursday · March 2026 · <span className="text-emerald-400">On track for your weekly goal</span></p>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: stat.delay }}
            className="glass rounded-2xl p-4"
          >
            <p className="text-xs text-slate-400 mb-1">{stat.label}</p>
            <p className={`text-2xl font-semibold ${stat.color}`}>
              {stat.value}
              {stat.subValue && <span className={`text-lg ${stat.subColor} ml-1`}>{stat.subValue}</span>}
            </p>
            <p className={`text-xs ${stat.changeColor} mt-1`}>{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Main dashboard grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Focus */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-base flex items-center gap-2">
              <Target size={18} className="text-violet-400" />
              Today's Focus
            </h2>
            <button className="text-xs text-violet-400 hover:underline flex items-center gap-1">
              <Plus size={12} />
              Add task
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {focusTasks.map((task) => (
              <FocusCard key={task.id} task={task} onAction={actions.setSection} />
            ))}
          </div>
        </motion.div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Streak celebrate */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="glass rounded-2xl p-5 text-center"
          >
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-5xl mb-2"
            >
              🔥
            </motion.div>
            <p className="text-2xl font-bold text-amber-400">{state.streakCount}</p>
            <p className="text-xs text-slate-400 mb-3">Day Streak</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCelebrate(true)}
              className="btn-glow text-white text-xs font-semibold px-4 py-2 rounded-xl w-full"
            >
              🎉 Celebrate streak!
            </motion.button>
          </motion.div>

          {/* Subject pills */}
          <SubjectPills />

          {/* Daily XP */}
          <DailyXP xpCount={state.xpCount} />
        </div>
      </div>

      {/* Celebrate Modal */}
      <CelebrateModal isOpen={showCelebrate} onClose={() => setShowCelebrate(false)} />
    </motion.div>
  )
}
