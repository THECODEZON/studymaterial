import { motion } from 'framer-motion'
import { BarChart3, Download, TrendingUp } from 'lucide-react'

export default function Analytics() {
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
          Analytics
        </motion.h1>
        <motion.button
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (typeof window !== 'undefined' && window.showToast) {
              window.showToast('📄 Generating your progress report...', 'info', 2000)
              setTimeout(() => {
                if (typeof window !== 'undefined' && window.showToast) {
                  window.showToast('✅ PDF exported successfully!', 'success')
                }
              }, 2200)
            }
          }}
          className="btn-glow text-white text-sm font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2"
        >
          <Download size={14} />
          Export PDF
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Hours Chart */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-violet-400" />
            Study Hours This Week
          </h3>
          <div className="h-64 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <BarChart3 size={48} className="mx-auto mb-2 opacity-50" />
              <p>Chart visualization</p>
            </div>
          </div>
        </motion.div>

        {/* Subject Distribution */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="font-semibold mb-4">Subject Distribution</h3>
          <div className="h-64 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <BarChart3 size={48} className="mx-auto mb-2 opacity-50" />
              <p>Donut chart</p>
            </div>
          </div>
        </motion.div>

        {/* Skills Radar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="font-semibold mb-4">Skills Assessment</h3>
          <div className="h-64 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <BarChart3 size={48} className="mx-auto mb-2 opacity-50" />
              <p>Radar chart</p>
            </div>
          </div>
        </motion.div>

        {/* Study Heatmap */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="font-semibold mb-4">Study Heatmap</h3>
          <div className="h-64 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <BarChart3 size={48} className="mx-auto mb-2 opacity-50" />
              <p>Calendar heatmap</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
