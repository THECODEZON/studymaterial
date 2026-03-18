import { motion } from 'framer-motion'
import { Plus, Upload, FileText, Video, FileImage, Brain } from 'lucide-react'
import { useState } from 'react'

const resources = [
  { id: 1, title: 'Linear Algebra Notes', subject: 'Math', type: 'notes', icon: FileText, color: 'violet', summary: 'Comprehensive notes covering vector spaces, linear transformations, eigenvalues, and inner product spaces.', pages: '42 pages' },
  { id: 2, title: 'Organic Chem Reactions', subject: 'Chemistry', type: 'pdf', icon: FileImage, color: 'amber', summary: 'Complete reaction mechanism reference: SN1, SN2, E1, E2, addition, elimination, and rearrangements.', pages: '88 pages' },
  { id: 3, title: 'Backpropagation Explained', subject: 'ML/AI', type: 'video', icon: Video, color: 'emerald', summary: 'Visual walkthrough of backpropagation algorithm with animated computational graph examples.', pages: '45 min' },
  { id: 4, title: 'Quantum Mechanics Quiz', subject: 'Physics', type: 'quiz', icon: Brain, color: 'pink', summary: '25 adaptive questions on wave functions, Schrödinger equation, uncertainty principle, and spin states.', pages: '25 questions' },
  { id: 5, title: 'Calculus Problem Set', subject: 'Math', type: 'notes', icon: FileText, color: 'violet', summary: 'Practice problems on multivariable calculus, Green\'s theorem, Stokes theorem, and divergence.', pages: '60 pages' },
  { id: 6, title: 'Cell Biology Guide', subject: 'Biology', type: 'pdf', icon: FileImage, color: 'emerald', summary: 'Detailed exploration of cell organelles, membrane transport, signal transduction, and cell division.', pages: '130 pages' },
  { id: 7, title: 'World War II Timeline', subject: 'History', type: 'notes', icon: FileText, color: 'amber', summary: 'Chronological narrative with key events, leaders, battles, and turning points from 1939-1945.', pages: '28 pages' },
  { id: 8, title: 'Neural Networks Crash Course', subject: 'ML/AI', type: 'video', icon: Video, color: 'violet', summary: 'From perceptrons to CNNs and transformers — zero to hero in deep learning fundamentals.', pages: '2h 30min' }
]

const filterTypes = [
  { id: 'all', label: 'All', icon: null },
  { id: 'notes', label: '📝 Notes', icon: null },
  { id: 'pdf', label: '📄 PDFs', icon: null },
  { id: 'video', label: '🎬 Videos', icon: null },
  { id: 'quiz', label: '🧠 Quizzes', icon: null }
]

export default function Library() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [filteredResources, setFilteredResources] = useState(resources)

  const handleFilter = (type) => {
    setActiveFilter(type)
    if (type === 'all') {
      setFilteredResources(resources)
    } else {
      setFilteredResources(resources.filter(r => r.type === type))
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="section active"
    >
      <div className="flex items-center justify-between mb-6">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-serif text-2xl"
        >
          Study Library
        </motion.h1>
        <motion.button
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (typeof window !== 'undefined' && window.showToast) {
              window.showToast('📁 Upload modal coming soon!', 'info')
            }
          }}
          className="btn-glow text-white text-sm font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2"
        >
          <Upload size={14} />
          Add Smart Material
        </motion.button>
      </div>

      {/* Filter chips */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-6"
      >
        {filterTypes.map((filter) => (
          <motion.button
            key={filter.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFilter(filter.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
              activeFilter === filter.id
                ? 'border-violet-500/50 bg-violet-700/25 text-violet-300'
                : 'border-white/10 text-slate-400 hover:border-violet-500/40'
            }`}
          >
            {filter.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Resource grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {filteredResources.map((resource, index) => {
          const Icon = resource.icon
          const colorClasses = {
            violet: 'text-violet-400',
            amber: 'text-amber-400',
            emerald: 'text-emerald-400',
            pink: 'text-pink-400'
          }

          return (
            <motion.div
              key={resource.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="resource-card glass rounded-2xl p-4 cursor-pointer"
              style={{ perspective: '600px' }}
            >
              <div className={`text-3xl mb-3 ${colorClasses[resource.color]}`}>
                <Icon size={32} />
              </div>
              <h4 className="text-sm font-semibold mb-1 leading-snug">{resource.title}</h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-violet-700/20 text-violet-300">
                  {resource.subject}
                </span>
                <span className="text-xs text-slate-400">{resource.pages}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (typeof window !== 'undefined' && window.showToast) {
                    window.showToast('🔍 Opening full view...', 'info')
                  }
                }}
                className="w-full text-xs glass px-3 py-2 rounded-xl text-violet-300 hover:bg-violet-700/20 transition-colors"
              >
                Quick View →
              </motion.button>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
