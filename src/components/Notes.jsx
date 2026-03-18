import { useState } from 'react'
import { motion } from 'framer-motion'
import { Save, Sparkles, FileText, Map } from 'lucide-react'
import { useApp } from '../context/AppContext'

const noteContents = [
  {
    title: 'Linear Algebra',
    content: '<p><strong>Eigenvalues and Eigenvectors</strong></p><p><br></p><p>For a matrix A, if <em>Av = λv</em> for some nonzero vector v, then:</p><ul><li>λ is called an <strong>eigenvalue</strong></li><li>v is the corresponding <strong>eigenvector</strong></li></ul><p><br></p><p>To find eigenvalues, solve: det(A - λI) = 0</p><p>This is called the <strong>characteristic equation</strong>.</p>'
  },
  {
    title: 'Chemistry',
    content: '<p><strong>Reaction Mechanisms</strong></p><p><br></p><p>SN2 — Backside attack, inversion of configuration</p><ul><li>Requires: strong nucleophile, primary/secondary carbon</li><li>Solvent: polar aprotic (DMSO, acetone)</li></ul><p><br></p><p>E2 — Concerted elimination</p><ul><li>Requires: strong base, anti-periplanar geometry</li></ul>'
  },
  {
    title: 'New Note',
    content: ''
  }
]

export default function Notes() {
  const { actions } = useApp()
  const [activeNote, setActiveNote] = useState(0)
  const [noteContent, setNoteContent] = useState(noteContents[0].content)
  const [isMindmap, setIsMindmap] = useState(false)
  const [wordCount, setWordCount] = useState(0)

  const selectNote = (index) => {
    setActiveNote(index)
    setNoteContent(noteContents[index].content)
    setIsMindmap(false)
    updateWordCount(noteContents[index].content)
  }

  const updateWordCount = (content) => {
    const text = content.replace(/<[^>]*>/g, '') // Strip HTML
    const words = text.trim().split(/\s+/).filter(Boolean).length
    setWordCount(words)
  }

  const saveNote = () => {
    actions.addXP(5)
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast('💾 Note saved + synced to cloud!', 'success')
    }
  }

  const convertToMindmap = () => {
    setIsMindmap(true)
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast('🗺️ Mindmap generated!', 'success')
    }
  }

  const exitMindmap = () => {
    setIsMindmap(false)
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
          Notes & Mindmaps
        </motion.h1>
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex gap-2"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={convertToMindmap}
            className="ai-sparkle glass px-4 py-2 rounded-xl text-sm font-medium text-violet-300 flex items-center gap-2 hover:bg-violet-700/20 transition-colors"
          >
            <Sparkles size={14} className="text-amber-300" />
            Convert to Mindmap
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={saveNote}
            className="btn-glow text-white text-sm font-semibold px-4 py-2 rounded-xl flex items-center gap-2"
          >
            <Save size={14} />
            Save Note
          </motion.button>
        </motion.div>
      </div>

      {/* Note selector tabs */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-2 mb-4"
      >
        {noteContents.map((note, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => selectNote(index)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeNote === index
                ? 'text-violet-300 bg-violet-700/25'
                : 'text-slate-400 hover:bg-violet-700/10'
            }`}
          >
            {note.title === 'New Note' ? (
              <span className="flex items-center gap-1">
                <FileText size={12} />
                + New Note
              </span>
            ) : (
              note.title
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Editor or Mindmap */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {!isMindmap ? (
          <div className="glass rounded-2xl p-6">
            {/* Editor toolbar */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-violet-700/20">
              <div className="flex items-center gap-2">
                <button className="p-1.5 rounded hover:bg-violet-700/10 transition-colors">
                  <strong>B</strong>
                </button>
                <button className="p-1.5 rounded hover:bg-violet-700/10 transition-colors">
                  <em>I</em>
                </button>
                <button className="p-1.5 rounded hover:bg-violet-700/10 transition-colors">
                  <u>U</u>
                </button>
                <div className="w-px h-4 bg-violet-700/30 mx-1"></div>
                <button className="p-1.5 rounded hover:bg-violet-700/10 transition-colors">
                  <Map size={14} />
                </button>
              </div>
              <span className="text-xs text-slate-400">{wordCount} words</span>
            </div>

            {/* Editor */}
            <div
              contentEditable
              className="notes-editor min-h-[200px] outline-none caret-color-violet-400 leading-relaxed text-sm"
              dangerouslySetInnerHTML={{ __html: noteContent }}
              onInput={(e) => {
                setNoteContent(e.target.innerHTML)
                updateWordCount(e.target.innerHTML)
              }}
              data-placeholder="Start typing your notes..."
            />
          </div>
        ) : (
          <div className="glass rounded-2xl p-6 h-96 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Map size={48} className="text-violet-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Mindmap View</h3>
                <p className="text-slate-400 text-sm mb-4">Interactive mindmap visualization</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={exitMindmap}
                  className="text-xs text-violet-400 hover:underline"
                >
                  Back to Editor
                </motion.button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
