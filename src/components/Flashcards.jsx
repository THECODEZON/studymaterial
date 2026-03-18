import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCw } from 'lucide-react'
import { useApp } from '../context/AppContext'

const flashcardDecks = [
  {
    id: 0,
    name: 'Linear Algebra',
    icon: '📐',
    count: 24,
    cards: [
      { 
        front: "What is an eigenvalue?", 
        back: "A scalar λ such that Av = λv for some nonzero vector v. It represents how much a linear transformation stretches or shrinks along an eigenvector." 
      },
      { 
        front: "What is the determinant geometrically?", 
        back: "The signed area (2D) or volume (3D) scaling factor of the linear transformation. det(A) = 0 means the transformation collapses space to a lower dimension." 
      },
      { 
        front: "What is a basis?", 
        back: "A linearly independent set of vectors that spans a vector space. Every vector in the space can be uniquely expressed as a linear combination of basis vectors." 
      },
      { 
        front: "What does 'rank' of a matrix mean?", 
        back: "The dimension of the column space (or row space) — i.e., the number of linearly independent rows or columns. Rank + Nullity = number of columns." 
      }
    ]
  },
  {
    id: 1,
    name: 'Chemistry',
    icon: '🧪',
    count: 31,
    cards: [
      { 
        front: "What is an SN2 reaction?", 
        back: "Substitution Nucleophilic Bimolecular — a concerted mechanism where a nucleophile attacks from the backside, inverting configuration (Walden inversion)." 
      },
      { 
        front: "What makes a good leaving group?", 
        back: "Weak bases make the best leaving groups. I⁻ > Br⁻ > Cl⁻ > F⁻ in leaving group ability. The leaving group must be able to stabilize the negative charge it takes away." 
      },
      { 
        front: "Markovnikov's rule", 
        back: "In electrophilic addition of HX to an alkene, H adds to the less substituted carbon (the one with more H's), and X adds to the more substituted carbon." 
      }
    ]
  },
  {
    id: 2,
    name: 'ML / AI',
    icon: '🤖',
    count: 18,
    cards: [
      { 
        front: "What is the vanishing gradient problem?", 
        back: "In deep networks, gradients become exponentially small as they propagate backward through sigmoid/tanh activations, making early layers learn very slowly or not at all." 
      },
      { 
        front: "What is the purpose of dropout?", 
        back: "Dropout randomly zeroes out neurons during training to prevent co-adaptation and force the network to learn redundant representations, acting as regularization." 
      },
      { 
        front: "Difference between L1 and L2 regularization?", 
        back: "L1 (Lasso) promotes sparsity by pushing weights to exactly 0. L2 (Ridge) penalizes large weights but distributes error — usually better for generalization." 
      }
    ]
  }
]

export default function Flashcards() {
  const { actions } = useApp()
  const [currentDeck, setCurrentDeck] = useState(0)
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [stats, setStats] = useState({ again: 4, hard: 7, good: 11, easy: 2 })

  const selectDeck = (deckId) => {
    setCurrentDeck(deckId)
    setCurrentCard(0)
    setIsFlipped(false)
  }

  const flipCard = () => {
    setIsFlipped(!isFlipped)
  }

  const rateCard = (rating) => {
    setStats(prev => ({ ...prev, [rating]: prev[rating] + 1 }))
    
    const messages = { 
      again: '😰 Don\'t worry, you\'ll get it!', 
      hard: '💪 Keep pushing!', 
      good: '🙂 Solid!', 
      easy: '🌟 +5 XP!' 
    }
    
    if (typeof window !== 'undefined' && window.showToast) {
      window.showToast(messages[rating], rating === 'again' ? 'error' : 'success', 1500)
    }
    
    // Animate card out and load next
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentCard((prev) => (prev + 1) % flashcardDecks[currentDeck].cards.length)
      actions.addXP(5)
    }, 300)
  }

  const deck = flashcardDecks[currentDeck]
  const card = deck.cards[currentCard]

  const ratingButtons = [
    { rating: 'again', label: '😰 Again', color: 'text-red-400 border-red-500/40 hover:bg-red-500/15' },
    { rating: 'hard', label: '😓 Hard', color: 'text-amber-400 border-amber-500/40 hover:bg-amber-500/15' },
    { rating: 'good', label: '🙂 Good', color: 'text-blue-400 border-blue-500/40 hover:bg-blue-500/15' },
    { rating: 'easy', label: '😄 Easy', color: 'text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/15' }
  ]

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
        Flashcards
      </motion.h1>
      <motion.p 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-slate-400 text-sm mb-6"
      >
        Spaced repetition — review smarter, not harder 🧠
      </motion.p>

      {/* Deck selector */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-3 mb-6"
      >
        {flashcardDecks.map((deck) => (
          <motion.button
            key={deck.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => selectDeck(deck.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
              currentDeck === deck.id
                ? 'border-violet-500/50 bg-violet-700/25 text-violet-300'
                : 'border-white/10 text-slate-400 hover:border-violet-500/40'
            }`}
          >
            {deck.icon} {deck.name} ({deck.count})
          </motion.button>
        ))}
      </motion.div>

      {/* Stats bar */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-4 gap-3 mb-6"
      >
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-red-400">{stats.again}</p>
          <p className="text-xs text-slate-400">Again</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-amber-400">{stats.hard}</p>
          <p className="text-xs text-slate-400">Hard</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-blue-400">{stats.good}</p>
          <p className="text-xs text-slate-400">Good</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-emerald-400">{stats.easy}</p>
          <p className="text-xs text-slate-400">Easy</p>
        </div>
      </motion.div>

      {/* Flip card */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring" }}
        className="flex justify-center mb-6"
      >
        <div 
          className="flip-card w-full max-w-md h-52"
          onClick={flipCard}
        >
          <motion.div
            className="flip-card-inner w-full h-full"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front */}
            <div 
              className="flip-card-front glass rounded-2xl p-8 flex flex-col items-center justify-center h-full"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <p className="text-xs text-slate-400 mb-4 uppercase tracking-wider">Question</p>
              <p className="text-base font-medium text-center leading-relaxed">{card.front}</p>
              <p className="text-xs text-violet-400 mt-4 flex items-center gap-1">
                <RotateCw size={12} />
                Click to flip →
              </p>
            </div>

            {/* Back */}
            <div 
              className="flip-card-back glass rounded-2xl p-8 flex flex-col items-center justify-center h-full border-violet-500/30"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <p className="text-xs text-violet-400 mb-4 uppercase tracking-wider">Answer</p>
              <p className="text-sm text-center leading-relaxed">{card.back}</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Rating buttons */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-3"
      >
        {ratingButtons.map(({ rating, label, color }) => (
          <motion.button
            key={rating}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => rateCard(rating)}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border ${color} transition-all`}
          >
            {label}
          </motion.button>
        ))}
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-xs text-slate-500 mt-4"
      >
        Card {currentCard + 1} of {deck.cards.length}
      </motion.p>
    </motion.div>
  )
}
