import { useState } from 'react'
import { motion } from 'framer-motion'

const subjects = [
  { name: 'Math 📐', color: 'violet', bgClass: 'bg-violet-700/30', borderClass: 'border-violet-500/30', textClass: 'text-violet-300' },
  { name: 'Chemistry 🧪', color: 'amber', bgClass: 'bg-amber-700/20', borderClass: 'border-amber-500/30', textClass: 'text-amber-300' },
  { name: 'ML/AI 🤖', color: 'emerald', bgClass: 'bg-emerald-700/20', borderClass: 'border-emerald-500/30', textClass: 'text-emerald-300' },
  { name: 'Physics ⚛️', color: 'pink', bgClass: 'bg-pink-700/20', borderClass: 'border-pink-500/30', textClass: 'text-pink-300' },
  { name: 'History 📜', color: 'blue', bgClass: 'bg-blue-700/20', borderClass: 'border-blue-500/30', textClass: 'text-blue-300' }
]

export default function SubjectPills() {
  const [pills, setPills] = useState(subjects)
  const [draggedIndex, setDraggedIndex] = useState(null)

  const handleDragStart = (e, index) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
    e.target.style.opacity = '0.5'
  }

  const handleDragEnd = (e) => {
    e.target.style.opacity = ''
    setDraggedIndex(null)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === dropIndex) return

    const newPills = [...pills]
    const draggedPill = newPills[draggedIndex]
    newPills.splice(draggedIndex, 1)
    newPills.splice(dropIndex, 0, draggedPill)
    setPills(newPills)
    
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast('🔄 Priority updated!', 'success', 1500)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass rounded-2xl p-4"
    >
      <p className="text-xs text-slate-400 mb-3 font-medium">Your Subjects</p>
      <div className="flex flex-wrap gap-2">
        {pills.map((subject, index) => (
          <motion.div
            key={subject.name}
            layout
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className={`subject-pill text-xs px-3 py-1.5 rounded-full ${subject.bgClass} border ${subject.borderClass} ${subject.textClass} cursor-grab active:cursor-grabbing`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {subject.name}
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-2">Drag to reorder priorities</p>
    </motion.div>
  )
}
