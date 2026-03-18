import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Brain, Sparkles, Trophy } from 'lucide-react'
import { useApp } from '../context/AppContext'

const quizData = {
  'Linear Algebra': [
    { 
      q: "Which of the following is true about eigenvalues of a symmetric matrix?", 
      opts: ["They can be complex", "They are always real", "They are always positive", "They must equal 1"], 
      ans: 1, 
      hint: "Symmetric matrices have a special property related to the spectral theorem — their eigenvalues are always real numbers." 
    },
    { 
      q: "What does det(A - λI) = 0 represent?", 
      opts: ["The null space of A", "The characteristic equation of A", "The identity transformation", "A system with no solution"], 
      ans: 1, 
      hint: "This equation is known as the characteristic polynomial. Setting it to zero finds the values of λ that are eigenvalues." 
    },
    { 
      q: "If A is a 3×3 matrix with eigenvalues 2, 3, 4, what is det(A)?", 
      opts: ["9", "12", "24", "6"], 
      ans: 2, 
      hint: "The determinant of a matrix equals the product of all its eigenvalues: 2 × 3 × 4 = 24." 
    }
  ],
  'Organic Chemistry': [
    { 
      q: "In an SN2 reaction, the nucleophile attacks:", 
      opts: ["The same side as the leaving group", "The opposite side of the leaving group", "Any available position", "The carbonyl carbon"], 
      ans: 1, 
      hint: "SN2 involves backside attack, causing Walden inversion (inversion of configuration at the stereocenter)." 
    },
    { 
      q: "Which factor favors SN1 over SN2?", 
      opts: ["Strong nucleophile", "Primary carbon", "Tertiary carbon", "Polar aprotic solvent"], 
      ans: 2, 
      hint: "Tertiary carbons stabilize carbocations well, facilitating SN1. SN2 is hindered by the bulky tertiary carbon." 
    }
  ],
  'Machine Learning': [
    { 
      q: "What does the learning rate control in gradient descent?", 
      opts: ["Number of features", "Size of weight updates", "Loss function shape", "Batch size"], 
      ans: 1, 
      hint: "Learning rate α multiplies the gradient: w = w - α·∇L. Too large diverges, too small converges very slowly." 
    },
    { 
      q: "What is overfitting in ML?", 
      opts: ["Model performs well on both training and test data", "Model memorizes training data and fails on new data", "Model is too simple", "Gradient descent fails to converge"], 
      ans: 1, 
      hint: "Overfitting occurs when model complexity is too high — it captures noise in training data rather than the underlying pattern." 
    }
  ]
}

const quizSubjects = [
  { 
    id: 'Linear Algebra', 
    icon: '📐', 
    title: 'Linear Algebra', 
    questions: '20 adaptive questions', 
    duration: '~15 min', 
    difficulty: 'Medium',
    difficultyColor: 'bg-amber-700/20 text-amber-300',
    lastScore: '78%'
  },
  { 
    id: 'Organic Chemistry', 
    icon: '🧪', 
    title: 'Organic Chemistry', 
    questions: '25 adaptive questions', 
    duration: '~20 min', 
    difficulty: 'Hard',
    difficultyColor: 'bg-red-700/20 text-red-300',
    lastScore: '62%'
  },
  { 
    id: 'Machine Learning', 
    icon: '🤖', 
    title: 'Machine Learning', 
    questions: '15 adaptive questions', 
    duration: '~12 min', 
    difficulty: 'Easy',
    difficultyColor: 'bg-emerald-700/20 text-emerald-300',
    lastScore: '92%'
  }
]

export default function Quizzes() {
  const { state, actions } = useApp()
  const [quizState, setQuizState] = useState('lobby') // lobby, active, result
  const [currentQuiz, setCurrentQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const startQuiz = (subjectId) => {
    setCurrentQuiz(subjectId)
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
    setQuizState('active')
  }

  const handleAnswer = (answerIndex) => {
    if (answered) return
    
    setSelectedAnswer(answerIndex)
    setAnswered(true)
    
    const question = quizData[currentQuiz][currentQuestion]
    if (answerIndex === question.ans) {
      setScore(score + 1)
      actions.addXP(10)
      if (typeof window !== 'undefined' && window.showToast) {
        window.showToast('✅ Correct! +10 XP', 'success')
      }
    } else {
      if (typeof window !== 'undefined' && window.showToast) {
        window.showToast('❌ Not quite. Review your notes.', 'error')
      }
    }
  }

  const nextQuestion = () => {
    const nextQ = currentQuestion + 1
    if (nextQ >= quizData[currentQuiz].length) {
      setQuizState('result')
    } else {
      setCurrentQuestion(nextQ)
      setAnswered(false)
      setSelectedAnswer(null)
    }
  }

  const exitQuiz = () => {
    setQuizState('lobby')
    setCurrentQuiz(null)
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
  }

  if (quizState === 'lobby') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="section active"
      >
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-serif text-2xl mb-2"
        >
          Smart Quizzes
        </motion.h1>
        <motion.p 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 text-sm mb-6"
        >
          AI-adaptive questions that learn your weak spots 🧠
        </motion.p>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {quizSubjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass rounded-2xl p-5 cursor-pointer"
              style={{ perspective: '600px' }}
            >
              <div className="text-3xl mb-3">{subject.icon}</div>
              <h3 className="font-semibold mb-1">{subject.title}</h3>
              <p className="text-xs text-slate-400 mb-3">{subject.questions} · {subject.duration}</p>
              <div className="flex items-center gap-2 mb-4">
                <span className={`text-xs px-2 py-1 rounded-full ${subject.difficultyColor}`}>
                  {subject.difficulty}
                </span>
                <span className="text-xs text-slate-400">Last score: {subject.lastScore}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startQuiz(subject.id)}
                className="btn-glow text-white text-sm font-semibold px-4 py-2 rounded-xl w-full"
              >
                Start Adaptive Quiz →
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    )
  }

  if (quizState === 'active' && currentQuiz) {
    const question = quizData[currentQuiz][currentQuestion]
    const progress = ((currentQuestion + 1) / quizData[currentQuiz].length) * 100

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="section active"
      >
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center gap-4 mb-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={exitQuiz}
              className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1"
            >
              <ArrowLeft size={16} />
              Exit
            </motion.button>
            <div className="flex-1 h-1.5 bg-navy-800/60 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full"
              />
            </div>
            <span className="text-sm text-slate-400">
              {currentQuestion + 1}/{quizData[currentQuiz].length}
            </span>
          </div>

          {/* Question card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass rounded-2xl p-6 mb-4"
          >
            <p className="text-xs text-violet-400 mb-2 font-medium uppercase tracking-wider">
              {currentQuiz}
            </p>
            <h2 className="text-lg font-semibold mb-5 leading-relaxed">
              {question.q}
            </h2>
            <div className="flex flex-col gap-3">
              {question.opts.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAnswer(index)}
                  disabled={answered}
                  className={`quiz-option glass rounded-xl px-4 py-3 text-left text-sm border border-violet-700/20 w-full flex items-center gap-3 transition-all ${
                    answered && index === question.ans ? 'correct' : ''
                  } ${
                    answered && index === selectedAnswer && index !== question.ans ? 'wrong' : ''
                  }`}
                >
                  <span className="w-6 h-6 rounded-full border border-violet-500/40 flex items-center justify-center text-xs flex-shrink-0 font-semibold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Feedback + Hint */}
          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3"
            >
              <div className={`flex-1 text-sm rounded-xl px-4 py-2 ${
                selectedAnswer === question.ans
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-red-500/15 text-red-300 border border-red-500/30'
              }`}>
                {selectedAnswer === question.ans ? '✅ Correct! +10 XP' : '❌ Not quite. Review your notes.'}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (typeof window !== 'undefined' && window.showToast) {
                    window.showToast('💡 ' + question.hint, 'info', 5000)
                  }
                }}
                className="ai-sparkle glass px-4 py-2 rounded-xl text-sm text-violet-300 flex items-center gap-1.5 hover:bg-violet-700/20 transition-colors flex-shrink-0"
              >
                <Sparkles size={12} className="text-amber-300" />
                Hint (AI)
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextQuestion}
                className="btn-glow text-white text-sm font-semibold px-5 py-2 rounded-xl"
              >
                Next →
              </motion.button>
            </motion.div>
          )}
        </div>
      </motion.div>
    )
  }

  if (quizState === 'result') {
    const totalQuestions = quizData[currentQuiz].length
    const percentage = Math.round((score / totalQuestions) * 100)
    const xpEarned = score * 20

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="section active"
      >
        <div className="max-w-lg mx-auto text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.7 }}
            className="glass rounded-3xl p-8"
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl mb-4"
            >
              🏆
            </motion.div>
            <motion.h2
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-2xl mb-2"
            >
              Quiz Complete!
            </motion.h2>
            <p className="text-slate-400 mb-4">{currentQuiz}</p>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="text-5xl font-bold text-violet-400 mb-2"
            >
              {percentage}%
            </motion.div>
            <p className="text-slate-400 text-sm mb-6">Score</p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-3 mb-6"
            >
              <div className="glass rounded-xl p-3">
                <p className="text-lg font-semibold">{score}</p>
                <p className="text-xs text-slate-400">Correct</p>
              </div>
              <div className="glass rounded-xl p-3">
                <p className="text-lg font-semibold">{totalQuestions - score}</p>
                <p className="text-xs text-slate-400">Wrong</p>
              </div>
              <div className="glass rounded-xl p-3">
                <p className="text-lg font-semibold">+{xpEarned}</p>
                <p className="text-xs text-slate-400">XP earned</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="space-y-3"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (typeof window !== 'undefined' && window.showToast) {
                    window.showToast('🔗 Result link copied to clipboard!', 'success')
                  }
                }}
                className="btn-glow text-white text-sm font-semibold px-5 py-2.5 rounded-xl w-full"
              >
                🎉 Share Result
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={exitQuiz}
                className="w-full text-sm text-slate-400 hover:text-white transition-colors py-2"
              >
                Back to Quizzes
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    )
  }

  return null
}
