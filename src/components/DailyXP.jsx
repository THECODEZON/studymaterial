import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

export default function DailyXP({ xpCount }) {
  const dailyGoal = 600
  const currentXP = xpCount % dailyGoal
  const percentage = (currentXP / dailyGoal) * 100
  const remaining = dailyGoal - currentXP

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass rounded-2xl p-4"
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
          <Zap size={12} className="text-violet-400" />
          Daily XP Goal
        </p>
        <span className="text-xs text-violet-300">{currentXP}/{dailyGoal}</span>
      </div>
      <div className="h-2 bg-navy-800/60 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-violet-600 to-amber-400 rounded-full"
        />
      </div>
      <p className="text-xs text-slate-500 mt-2">{remaining} XP to complete daily goal ✨</p>
    </motion.div>
  )
}
