import { motion } from 'framer-motion'
import { X, Send, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

const aiResponses = [
  "Based on your recent performance, I'd suggest reviewing SN2 reactions — you got 3 wrong in the last quiz. Want me to create a targeted flashcard set? 🧪",
  "Great question! Your study session today has been 47% more efficient than your weekly average. Keep it up! ⚡",
  "I've analyzed your notes and found 5 key concepts you haven't reviewed in 7+ days. Generating a spaced repetition plan now... ✦",
  "Your streak is incredible! Consistent learners like you retain 73% more information over 30 days. 🔥",
  "I can generate a full quiz on this topic with adaptive difficulty. Just say 'generate quiz' and I'll start! 🧠",
]

export default function AIChat() {
  const { state, actions } = useApp()
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [responseIndex, setResponseIndex] = useState(0)

  const sendMessage = () => {
    if (!inputValue.trim()) return
    
    const userMessage = { text: inputValue, sender: 'user', timestamp: Date.now() }
    setMessages(prev => [...prev, userMessage])
    
    setTimeout(() => {
      const aiMessage = { 
        text: aiResponses[responseIndex % aiResponses.length], 
        sender: 'lumina', 
        timestamp: Date.now() 
      }
      setMessages(prev => [...prev, aiMessage])
      setResponseIndex(prev => prev + 1)
    }, 800)
    
    setInputValue('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  if (!state.aiChatOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="ai-chat glass-solid border border-violet-700/20 rounded-2xl shadow-2xl"
      style={{
        position: 'fixed',
        bottom: '90px',
        right: '24px',
        width: '320px',
        maxHeight: '480px',
        zIndex: 800,
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-violet-700/20">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-amber-300" />
          <span className="text-sm font-semibold">Lumina AI</span>
        </div>
        <button
          onClick={actions.toggleAIChat}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 text-sm py-8">
            <Sparkles size={32} className="mx-auto mb-2 text-amber-300 opacity-50" />
            <p>Ask me anything about your studies!</p>
          </div>
        )}
        
        {messages.map((message, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-xs p-3 rounded-xl max-w-xs ${
              message.sender === 'user'
                ? 'bg-navy-800/60 border border-violet-700/20 self-end ml-auto'
                : 'bg-violet-700/20 border border-violet-500/20 self-start'
            }`}
          >
            {message.text}
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-violet-700/20">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask Lumina..."
            className="flex-1 bg-navy-800/60 border border-violet-700/20 rounded-lg px-3 py-2 text-xs outline-none focus:border-violet-500/60 placeholder:text-slate-500"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            className="btn-glow text-white p-2 rounded-lg"
          >
            <Send size={12} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
